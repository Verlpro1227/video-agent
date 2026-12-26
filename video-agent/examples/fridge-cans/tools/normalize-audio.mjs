// 把配音逐句归一到 -16 LUFS、BGM 归一到 -20 LUFS（峰值限制 -1.5 dBTP）。
// 运行： node tools/normalize-audio.mjs
import { readdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync, spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ffmpeg = process.env.HYPERFRAMES_FFMPEG_PATH || "ffmpeg";

function loudness(file) {
  const result = spawnSync(ffmpeg, [
    "-hide_banner", "-nostats", "-i", file,
    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
    "-f", "null", "-",
  ], { encoding: "utf8" });
  const out = `${result.stdout || ""}${result.stderr || ""}`;
  const m = out.match(/\{[\s\S]*"input_i"[\s\S]*\}/);
  if (!m) throw new Error("no loudnorm json for " + file);
  const j = JSON.parse(m[0]);
  return { input_i: Number(j.input_i), input_tp: Number(j.input_tp) };
}

function normalize(file, target) {
  const { input_i, input_tp } = loudness(file);
  const gain = target - input_i;
  const peak = input_tp + gain;
  let filters = `volume=${gain.toFixed(2)}dB`;
  if (peak > -1.5) filters += `,alimiter=limit=${Math.pow(10, -1.5 / 20).toFixed(3)}`;
  const tmp = file + ".norm.wav";
  execFileSync(ffmpeg, ["-y", "-hide_banner", "-loglevel", "error", "-i", file, "-af", filters, "-c:a", "pcm_s16le", tmp]);
  unlinkSync(file);
  renameSync(tmp, file);
  return { in_i: +input_i.toFixed(1), gain: +gain.toFixed(1), peak: +peak.toFixed(1) };
}

const report = [];
for (const name of readdirSync(join(root, "assets", "voice")).filter((n) => /^line-\d+\.wav$/.test(n)).sort()) {
  const file = join(root, "assets", "voice", name);
  const r = normalize(file, -16);
  report.push({ name, ...r });
  console.log(`${name}: ${r.in_i} LUFS -> -16 (gain ${r.gain} dB)`);
}
const bed = join(root, "assets", "bgm", "bed.wav");
const rb = normalize(bed, -20);
console.log(`bed.wav: ${rb.in_i} LUFS -> -20 (gain ${rb.gain} dB)`);
writeFileSync(join(root, "assets", "audio-normalize-report.json"), JSON.stringify({ voices: report, bed: rb }, null, 2));
