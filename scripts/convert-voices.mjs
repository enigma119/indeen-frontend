// Prépare les voix enregistrées sur /record : npm run voices -- <dossier>
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync } from "node:fs";
import { join, parse } from "node:path";

const source = process.argv[2];
if (!source) throw new Error("Usage : npm run voices -- <dossier>");

const target = "public/audio/letters";
const trimStart =
  "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1";
// Le silence de fin se coupe en retournant le son, pour garder la pause du milieu.
const filters = [
  trimStart,
  "areverse",
  trimStart,
  "areverse",
  "loudnorm=I=-18:TP=-2",
].join(",");

mkdirSync(target, { recursive: true });
for (const file of readdirSync(source)) {
  const { name, ext } = parse(file);
  if (![".webm", ".m4a", ".ogg"].includes(ext)) continue;
  const output = join(target, `${name}.mp3`);
  execFileSync("ffmpeg", [
    ...["-v", "error", "-y", "-i", join(source, file)],
    ...["-af", filters, "-ac", "1", "-ar", "44100", "-b:a", "96k", output],
  ]);
  console.log(output);
}
