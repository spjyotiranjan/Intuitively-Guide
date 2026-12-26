"""S13 sound edit. The voice is one uninterrupted file. All cues use A1 seconds."""

from pathlib import Path
import json, numpy as np, subprocess
from scipy.signal import butter, sosfilt
from scipy.io import wavfile

R = 48000
N = 1562 * 1600
media = Path("../../../public/S13")
rng = np.random.default_rng(13)


def read(name, ch):
    data = np.frombuffer(
        subprocess.check_output(
            [
                "ffmpeg",
                "-loglevel",
                "error",
                "-i",
                str(media / name),
                "-ar",
                "48000",
                "-ac",
                str(ch),
                "-f",
                "f32le",
                "-",
            ]
        ),
        "f4",
    ).reshape(-1, ch)
    return np.pad(data[:N], ((0, max(0, N - len(data))), (0, 0)))


db = lambda x: 10 ** (x / 20)
rms = lambda x: np.sqrt(np.mean(x * x))
voice = read("narration-v2.mp3", 1) * db(-2)
score = read("score.wav", 2)
sec = np.arange(N) / R
# Preserve transients and gently control only the loudest peaks before the final bus lift.
from scipy.ndimage import maximum_filter1d, uniform_filter1d

peak = maximum_filter1d(abs(voice[:, 0]), int(0.018 * R))
compress = uniform_filter1d(
    np.minimum(1, (0.19 / (peak + 0.000001)) ** 0.62), int(0.012 * R)
)
voice *= compress[:, None] * db(6.0)
active = np.zeros(N, bool)
for w in json.load(open("words.json")):
    active[int(w["s"] * R) : int((w["e"] + 0.045) * R)] = True
pts = []
levels = []
for a, b in [
    (0, 5.5),
    (5.5, 11.45),
    (11.45, 17.4),
    (17.4, 22),
    (22, 26.5),
    (26.5, 32),
    (32, 38),
    (38, 43),
    (43, 47),
    (47, 52.1),
]:
    m = (sec >= a) & (sec < b) & active
    pts.append((a + b) / 2)
    levels.append(20 * np.log10(rms(voice[m]) / rms(score[m])) - 25)
print("A2 section gains", np.round(levels, 2))
score *= db(np.interp(sec, pts, levels))[:, None]
score *= (np.clip(sec / 0.08, 0, 1) * np.clip((N / R - sec) / 1.1, 0, 1))[:, None]
tracks = {k: np.zeros((N, 2), "f4") for k in ["interface", "transitions", "foley"]}
log = []


def cue(at, kind, d=0.12, pitch=550, gain=-32, pan=0):
    n = round(d * R)
    u = np.arange(n) / n
    t = u * d
    phase = lambda f: np.cumsum(np.broadcast_to(f, t.shape)) * 2 * np.pi / R
    noise = rng.normal(size=n)

    def band(lo, hi):
        x = sosfilt(butter(2, [lo, hi], btype="bandpass", fs=R, output="sos"), noise)
        return x / rms(x)

    track = "foley"
    if kind == "drive":
        f = pitch * (
            0.66 + 0.47 * u + 0.18 * np.sin(np.pi * u) + 0.011 * np.sin(54 * t)
        )
        ph = phase(f)
        x = (
            np.sin(ph)
            + 0.52 * np.sin(ph * 1.99)
            + 0.28 * np.sin(ph * 3.01)
            + 0.21 * band(160, 820)
            + 0.09 * band(1150, 3200)
        ) * np.sin(u * np.pi) ** 0.78
    elif kind == "sweep" or kind == "paper":
        track = "transitions"
        x = (band(160, 850) + 0.32 * band(1050, 4200)) * np.sin(u * np.pi) ** 2
        if kind == "paper":
            x += (
                0.6
                * band(3200, 6000)
                * np.sin(u * np.pi) ** 3
                * (0.6 + 0.45 * np.cos(t * 135))
            )
    elif kind == "impact":
        x = (
            np.sin(phase(120 * np.exp(-u * 12) + 58)) * 1.2
            + 0.8 * band(180, 520)
            + 0.35 * band(2100, 4500)
        ) * np.exp(-u * 6)
        x += np.where(
            t > 0.045,
            0.55 * np.sin(phase(780)) * np.exp(-np.maximum(t - 0.045, 0) * 20),
            0,
        )
    elif kind == "pencil":
        x = band(1500, 4900) * (0.6 + 0.3 * np.sin(t * 55)) * np.sin(u * np.pi)
    elif kind == "tyre":
        x = (
            0.7 * band(1200, 2900) + 0.22 * np.sin(phase(780 + 120 * np.sin(u * np.pi)))
        ) * np.sin(u * np.pi) ** 2
    else:
        track = "interface"
        f = phase(pitch * (1 - 0.14 * u))
        x = (
            0.46 * band(1200, 5200) * np.exp(-u * 17)
            + np.sin(f) * np.exp(-u * 6)
            + 0.45 * np.sin(f * 1.61) * np.exp(-u * 10)
        )
        if kind == "latch":
            x += 0.74 * band(180, 1000) * np.exp(-u * 9)
        if kind == "click":
            x += 0.8 * band(500, 3400) * np.exp(-u * 14)
    x *= np.clip(t / 0.002, 0, 1) * np.clip((d - t) / 0.007, 0, 1)
    x = x / rms(x) * db(gain)
    i = round(at * R)
    tracks[track][i : i + n] += x[:, None] * np.sqrt([1 - pan, 1 + pan])
    log.append([at, kind, track, d, gain])


for at, d, p, g in [
    (0, 1.55, 143, -34),
    (2.55, 2.32, 123, -34),
    (25.43, 1.05, 121, -34),
    (27.66, 2.66, 145, -33),
    (36.12, 1.14, 145, -33),
    (40.35, 1.05, 135, -34),
    (42.77, 2.25, 140, -35),
    (45.3, 3.9, 151, -34),
]:
    cue(at, "drive", d, p, g)
for at in [0.8, 3.9, 28.63, 36.95, 46.44]:
    cue(at, "tyre", 0.34, gain=-40)
for at, d in [
    (4.85, 0.6),
    (7.69, 0.45),
    (11.19, 0.53),
    (15.16, 0.55),
    (17.07, 0.4),
    (21.59, 0.51),
    (25.94, 0.62),
    (30.29, 0.32),
    (31.93, 0.25),
    (33.48, 0.46),
    (35.65, 0.49),
    (37.84, 0.42),
    (39.37, 0.39),
    (43.72, 0.48),
    (46.72, 0.48),
    (49.92, 0.6),
]:
    cue(at, "paper" if at in [4.85, 7.69, 11.19] else "sweep", d, gain=-41, pan=0.18)
for at in [8.25, 9.12, 9.62, 18.05]:
    cue(at, "pencil", 0.39, gain=-40)
for at in [
    2.36,
    4.04,
    6.91,
    8.81,
    10.65,
    11.14,
    11.64,
    12.44,
    13.12,
    13.23,
    13.48,
    13.67,
    13.9,
    14.25,
    14.66,
    18.75,
    19.33,
    22.51,
    23.76,
    25.29,
    32.18,
    32.32,
    33.09,
    34.28,
    34.57,
    35.05,
    38.95,
    40.23,
    42.37,
    44.59,
    45.52,
    46.02,
    46.52,
    48.88,
    49.37,
]:
    cue(at, "click", 0.086, rng.uniform(330, 740), -35, rng.uniform(-0.18, 0.18))
for at in [
    14.94,
    17.63,
    19.06,
    20.53,
    20.78,
    21.03,
    21.28,
    25.56,
    35.35,
    39.16,
    48.95,
    49.49,
]:
    cue(at, "latch", 0.16, rng.uniform(200, 480), -33)
cue(37.22, "impact", 0.43, gain=-28)
cue(37.34, "latch", 0.16, 240, -32)
cue(50.6, "contact", 0.24, 920, -39)
mix = voice + score + sum(tracks.values())
print(
    "active speech",
    20 * np.log10(rms(voice[active])),
    "music",
    20 * np.log10(rms(score[active])),
    "mix peak",
    20 * np.log10(abs(mix).max()),
)


def write(file, x):
    wavfile.write(
        str(media / (file + ".wav")), R, (np.clip(x, -1, 1) * 32767).astype("int16")
    )


for key, a in dict(A1=voice, A2=score, **tracks).items():
    write(key, a * db(1))
write("check", mix * db(1))
json.dump(sorted(log), open("sound-cues.json", "w"), indent=1)
