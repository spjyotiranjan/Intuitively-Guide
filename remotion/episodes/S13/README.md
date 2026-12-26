# S13 · Cut 03

[Episode record](../../../Intuitively/Episodes/INTU-24.md) · [Drive working media](https://drive.google.com/drive/folders/1i8A20g8deo9pbuGTTbXHolQJ0BLroVh3)

The portrait timeline runs for 1,562 frames at 30 fps. The raw Fish recording is continuous. Do not send the saved request back to the provider when rebuilding the timeline.

## Play the edit

From a fresh studio checkout, extract the working media archive at the repository root. It restores public/S13 with the silent picture, the two original audio files, the five mix stems and the font and emblem. Run the following at the root with Node 22 or newer.

```sh
npm ci
npm run browser:ensure
npm run studio
```

Choose S13-Cut03. Cut.jsx composes the picture, the active English words and the top-left emblem. AudioMix.jsx exposes the independent stems. The source files for the original lettering and corner mark retain their SVG paths.

## Rebuild a changed scene

Use the installed [Explainer Video](https://github.com/doorlessai/explainer-video/tree/59c67820c7d50dedc981f2fb9fe688d1c129d707) runtime, FFmpeg, Python with NumPy, SciPy and Pillow, and a headless Chromium installation. Set EXPLAINER_ROOT to the runtime checkout with its dependencies installed. Use CHROME_PATH when the studio supplies a dedicated executable. From this episode directory run the applicable commands.

```sh
mkdir -p ../../../out ../../../public/S13
cp Circuit.svg Manrope.ttf ../../../public/S13/
python captions.py
python sound.py
node "$EXPLAINER_ROOT/core/render/readcheck.mjs" scene.html --aspect both --samples 110
node build-picture.mjs
```

The source of the shot animation is race.js. All three render ranges share the same time origin. The renderer uses the stock Explainer Video render function and concatenates the ranges without audio. Words in words.json are aligned to the 1.1× Fish take at 100% playback speed. captions.py groups them for reading. sound.py reads narration-v2.mp3 and score.wav, generates the original effects from the cue definitions and produces the five WAVs with the +1 dB mix increase applied once. The check WAV is for local listening only.

For an authorized review render, run this at the studio root.

```sh
npx remotion render remotion/index.jsx S13-Cut03 out/S13-Remotion.mp4 --codec=h264 --crf=16 --jpeg-quality=96 --audio-codec=aac --audio-bitrate=256k --sample-rate=48000 --concurrency=3 --pixel-format=yuv420p --x264-preset=veryfast
bash remotion/episodes/S13/finish.sh
```

The second step copies the rendered picture and mixes the five WAV stems into out/S13-Cut-03.mp4. It sends A1 to both channels at unity to avoid a 3 dB reduction when the mono voice is panned to stereo. All stems already include the programme gain. To keep a previous review cut, supply separate input and output paths to finish.sh.

## Credits

Original vector assets, animation and Foley for this episode. Intuitively Identity v3 artwork supplied by the creator. Manrope and Instrument Serif use the included OFL licences. Original instrumental music generated with Sound. The numbered coupe and fictional course are an illustrated example. No footage from an external reference is included.
