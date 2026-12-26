import json

src = json.load(open("words.json"))
groups = [
    0,
    4,
    7,
    10,
    13,
    17,
    21,
    25,
    31,
    34,
    37,
    39,
    42,
    46,
    51,
    53,
    56,
    59,
    63,
    66,
    68,
    71,
    73,
    77,
    80,
    85,
    90,
    93,
    95,
    98,
    100,
    103,
    105,
    108,
    111,
    114,
    118,
    121,
    125,
    127,
    129,
    132,
    135,
    137,
    139,
    141,
    144,
    146,
    149,
    151,
    154,
]


def stamp(ms):
    return "00:00:%02d,%03d" % (ms // 1000, ms % 1000)


pages = []
with open("English.srt", "w") as out:
    for i, (a, b) in enumerate(zip(groups, groups[1:])):
        tokens = []
        for j in range(a, b):
            w = src[j]
            start = round(1000 * w["s"])
            end = round(1000 * w["e"])
            if j + 1 < b:
                end = round(1000 * src[j + 1]["s"])
            else:
                end = min(
                    end + 315, round(src[b]["s"] * 1000) - 6 if b < len(src) else 52066
                )
            tokens.append(
                dict(
                    text=w["w"],
                    startMs=start,
                    endMs=end,
                    timestampMs=round(w["s"] * 1000),
                    confidence=None,
                )
            )
        text = " ".join(w["text"] for w in tokens)
        pages.append(tokens)
        print(
            i + 1,
            stamp(tokens[0]["startMs"]) + " --> " + stamp(tokens[-1]["endMs"]),
            text,
            file=out,
            end="\n\n" if b < len(src) else "\n",
            sep="\n",
        )
        if len(text) > 22 or tokens[-1]["endMs"] - tokens[0]["startMs"] < 520:
            print(text, tokens[-1]["endMs"] - tokens[0]["startMs"])
json.dump(pages, open("captions.json", "w"), indent=2, ensure_ascii=False)
