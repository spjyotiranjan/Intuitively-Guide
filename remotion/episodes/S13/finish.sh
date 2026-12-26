#!/usr/bin/env bash
# Recombine the rendered picture and the five lossless stems without a center pan law.
set -euo pipefail
media="$(cd "$(dirname "$0")/../../../public/S13" && pwd)"
picture="${1:-out/S13-Remotion.mp4}"
output="${2:-out/S13-Cut-03.mp4}"
ffmpeg -hide_banner -loglevel error -n -i "$picture" \
  -i "$media/A1.wav" -i "$media/A2.wav" -i "$media/interface.wav" \
  -i "$media/transitions.wav" -i "$media/foley.wav" \
  -filter_complex '[1:a]pan=stereo|c0=c0|c1=c0[voice];[voice][2:a][3:a][4:a][5:a]amix=inputs=5:normalize=0:duration=first[out]' \
  -map 0:v:0 -map '[out]' -c:v copy -c:a aac -b:a 256k -ar 48000 -ac 2 \
  -movflags +faststart "$output"
