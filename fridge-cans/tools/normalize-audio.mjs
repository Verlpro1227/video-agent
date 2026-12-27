// 把配音逐句归一到 -16 LUFS、BGM 归一到 -20 LUFS（真峰值限制 -1.5 dBTP）。
// 两遍：先测响度 → 施加差值增益 + 限幅器（关闭自动增益）→ 复测，必要时补一次残余增益。
// 运行： node tools/normalize-audio.mjs
import { readdirSync, renameSync, unlinkSync, writeFileSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync, spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ffmpeg = process.env.HYPERFRAMES_FFMPEG_PATH || "ffmpeg";
const LIMIT_DB = -1.5;
const LIMIT_LINEAR = Math.pow(10, LIMIT_DB / 20).toFixed(4);

function measure(file) {
  // ebur128 的 Summary 块里有 Integrated loudness 与 True peak。
  const result = spawnSync(ffmpeg, [
    "-hide_banner", "-nostats", "-i", file,
    "-filter_complex", "ebur128=peak=true", "-f", "null", "-",
  ], { encoding: "utf8" });
  const out = `${result.stdout || ""}${result.stderr || ""}`;
  const i = [...out.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop();
  const p = [...out.matchAll(/Peak:\s+(-?[\d.]+) dBFS/g)].pop();
  if (!i || !p) throw new Error("no ebur128 summary for " + file);
  return { i: Number(i[1]), tp: Number(p[1]) };
}

function apply(file, filters) {
  const tmp = file + ".norm.wav";
  execFileSync(ffmpeg, [
    "-y", "-hide_banner", "-loglevel", "error", "-i", file,
    "-af", filters, "-c:a", "pcm_s16le", tmp,
  ]);
  unlinkSync(file);
  renameSync(tmp, file);
}

function normalize(file, target) {
  const before = measure(file);
  const gain = target - before.i;
  let filters = `volume=${gain.toFixed(2)}dB`;
  const predictedPeak = before.tp + gain;
  if (predictedPeak > LIMIT_DB) {
    // 关掉 alimiter 的自动增益（level），否则它会悄悄把整体电平抬回上限。
    filters += `,alimiter=limit=${LIMIT_LINEAR}:level=disabled:attack=5:release=80`;
  }
  apply(file, filters);
  let after = measure(file);
  // 限幅会略压低整体响度；补一次小增益（仍带限幅保护）。
  const residual = target - after.i;
  if (Math.abs(residual) > 0.3) {
    apply(file, `volume=${residual.toFixed(2)}dB,alimiter=limit=${LIMIT_LINEAR}:level=disabled:attack=5:release=80`);
    after = measure(file);
  }
  return {
    in_i: +before.i.toFixed(1),
    gain: +gain.toFixed(1),
    in_tp: +before.tp.toFixed(1),
    out_i: +after.i.toFixed(1),
    out_tp: +after.tp.toFixed(1),
  };
}

const report = [];
for (const name of readdirSync(join(root, "assets", "voice")).filter((n) => /^line-\d+\.wav$/.test(n)).sort()) {
  const file = join(root, "assets", "voice", name);
  const r = normalize(file, -16);
  report.push({ name, ...r });
  console.log(`${name}: ${r.in_i} LUFS (TP ${r.in_tp}) -> ${r.out_i} LUFS (TP ${r.out_tp})`);
}
const bed = join(root, "assets", "bgm", "bed.wav");
const rb = normalize(bed, -20);
console.log(`bed.wav: ${rb.in_i} LUFS (TP ${rb.in_tp}) -> ${rb.out_i} LUFS (TP ${rb.out_tp})`);
writeFileSync(join(root, "assets", "audio-normalize-report.json"), JSON.stringify({ voices: report, bed: rb }, null, 2));
