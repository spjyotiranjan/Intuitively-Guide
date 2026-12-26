import { pathToFileURL } from "node:url";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
const root = process.env.EXPLAINER_ROOT;
if (!root) throw new Error("Set EXPLAINER_ROOT to the installed explainer-video directory");
const { renderExplainer } = await import(pathToFileURL(path.join(root, "core/render/render-video.mjs")));
const dir = fs.mkdtempSync(path.resolve("../../../out/s13-parts-"));
const starts = [0, 521, 1042, 1562],
  files = starts.slice(0, -1).map((_, i) => path.join(dir, i + ".mp4"));
await Promise.all(
  files.map((outMp4, i) =>
    renderExplainer({
      target: "scene.html",
      aspect: "9:16",
      fps: 30,
      startTime: starts[i] / 30,
      duration: (starts[i + 1] - starts[i]) / 30,
      outMp4,
    }),
  ),
);
fs.writeFileSync(dir + "/files.txt", files.map((n) => "file '" + n + "'").join("\n"));
execFileSync("ffmpeg", [
  "-v",
  "error",
  "-y",
  "-f",
  "concat",
  "-safe",
  "0",
  "-i",
  dir + "/files.txt",
  "-map",
  "0:v",
  "-c",
  "copy",
  "-movflags",
  "+faststart",
  "../../../public/S13/short.mp4",
]);
