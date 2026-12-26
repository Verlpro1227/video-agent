// 用阿里云 MaaS 的 qwen3-tts-flash 生成《冰箱里的罐头》旁白。
// 运行： $env:MAAS_API_KEY="..." ; node tools/tts.mjs
// Key 只从环境变量读取，不写入仓库。
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "voice");
mkdirSync(outDir, { recursive: true });

const host = process.env.MAAS_HOST || "https://ws-xxq1qh5s2apgcjty.cn-beijing.maas.aliyuncs.com";
const key = process.env.MAAS_API_KEY;
if (!key) throw new Error("MAAS_API_KEY is not set");
const voice = process.env.TTS_VOICE || "Serena";

const lines = [
  "他在外工作，很少回家。",
  "每次通话，奶奶总说自己吃得很好，不用挂念。",
  "这天他临时回家，奶奶出门买菜了。",
  "他拉开冰箱，最里面整齐摆着一排黄桃罐头，",
  "罐身用铅笔写着他往年回家的日期。",
  "奶奶记性很差，",
  "却一直记得他小时候爱吃这个。",
  "他提前买好存着，等着他回来。",
  "不少罐头早就过期了，她舍不得扔。",
  "奶奶回来看见他，惊喜地笑着。",
  "原来有些牵挂，从不说出口，",
  "就静静藏在冰箱深处。",
];

// 注意：第 8 句原稿是“她提前买好存着”，这里必须用“她”。
lines[7] = "她提前买好存着，等着他回来。";

const fp = process.env.HYPERFRAMES_FFPROBE_PATH || "ffprobe";

async function synth(text) {
  const res = await fetch(`${host}/api/v1/services/aigc/multimodal-generation/generation`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "qwen3-tts-flash",
      input: { text, voice, language_type: "Chinese" },
    }),
  });
  if (!res.ok) throw new Error(`TTS ${res.status}: ${(await res.text()).slice(0, 500)}`);
  const data = await res.json();
  const url = data?.output?.audio?.url;
  if (!url) throw new Error(`No audio url: ${JSON.stringify(data).slice(0, 500)}`);
  return url;
}

function duration(file) {
  const out = execFileSync(fp, [
    "-v", "error", "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1", file,
  ], { encoding: "utf8" });
  return Number(out.trim());
}

const manifest = [];
for (let i = 0; i < lines.length; i++) {
  const n = String(i + 1).padStart(2, "0");
  const file = join(outDir, `line-${n}.wav`);
  process.stdout.write(`line ${n}: ${lines[i]} ... `);
  const url = await synth(lines[i]);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`download ${r.status}`);
  writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  const d = duration(file);
  manifest.push({ id: `line-${n}`, text: lines[i], file: `assets/voice/line-${n}.wav`, duration: Number(d.toFixed(3)) });
  console.log(`${d.toFixed(2)}s`);
}

writeFileSync(join(outDir, "manifest.json"), JSON.stringify({ voice, model: "qwen3-tts-flash", lines: manifest }, null, 2));
const total = manifest.reduce((a, b) => a + b.duration, 0);
console.log(`total speech: ${total.toFixed(2)}s`);
