// 生成《冰箱里的罐头》的 12 个分镜场景、字幕层和根合成 index.html。
// 运行：node tools/build-comps.mjs
// 只写入 compositions/ 与 index.html，素材保持不变。
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const compDir = join(root, "compositions");
mkdirSync(compDir, { recursive: true });

const TOTAL = 39.3;

// 旁白时间轴：trim 后逐句时长，句间留 0.1 s。
const voiceDur = [
  2.077211, 4.148889, 3.663447, 4.792653, 3.188163, 1.828503, 2.281497,
  2.619909, 2.306712, 3.189093, 2.38805, 3.276009,
];
const voiceStart = [];
const voiceEnd = [];
let t = 0.1;
for (let i = 0; i < voiceDur.length; i++) {
  voiceStart.push(+t.toFixed(3));
  voiceEnd.push(+(t + voiceDur[i]).toFixed(3));
  t += voiceDur[i] + 0.1;
}

// 场景切点（与句间停顿对齐），最后一个到片尾。
const cuts = [0, 2.24, 6.48, 10.24, 15.13, 18.42, 20.35, 22.77, 25.45, 27.86, 31.15, 33.63, TOTAL];
const sceneDur = cuts.slice(1).map((c, i) => +(c - cuts[i]).toFixed(3));

// 字幕：每句一个窗口，前后各压到句间中点；第 7 句略放宽到 2.45 s。
const capStart = [0.05, 2.227, 6.476, 10.24, 15.132, 18.42, 20.32, 22.77, 25.45, 27.857, 31.146, 33.634];
const capEnd = [2.227, 6.476, 10.24, 15.132, 18.42, 20.32, 22.77, 25.45, 27.857, 31.146, 33.634, 37.06];

const manifest = JSON.parse(readFileSync(join(root, "assets", "voice", "manifest.json"), "utf8"));
const lines = manifest.lines.map((l) => l.text);

const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

// 每一场：一张或多张图片，每张一个镜头运动。
// move: "push" 推近 / "pull" 拉回 / "pan" 横移；最慢 0.1 倍速度也保持可感知。
const scenes = [
  {
    id: "s01",
    shots: [
      { key: "a", img: "img01_yard_dusk.jpg", start: 0, dur: 2.24, move: "push", a: 1.02, b: 1.07, ox: 62, oy: 78 },
    ],
  },
  {
    id: "s02",
    shots: [
      { key: "a", img: "img02_son_window.jpg", start: 0, dur: 2.0, move: "push", a: 1.0, b: 1.05, ox: 50, oy: 42 },
      { key: "b", img: "img02_grandma_kitchen.jpg", start: 1.85, dur: 2.39, move: "fadein", a: 1.06, b: 1.0, ox: 50, oy: 45 },
    ],
  },
  {
    id: "s03",
    shots: [
      { key: "a", img: "img03_yard_day.jpg", start: 0, dur: 3.76, move: "push", a: 1.0, b: 1.06, ox: 50, oy: 55 },
    ],
  },
  {
    id: "s04",
    shots: [
      { key: "a", img: "img04_fridge_hand.jpg", start: 0, dur: 1.75, move: "push", a: 1.02, b: 1.08, ox: 50, oy: 50 },
      { key: "b", img: "img04_fridge_inside.jpg", start: 1.55, dur: 3.34, move: "fadein", a: 1.06, b: 1.12, ox: 50, oy: 55 },
    ],
  },
  {
    id: "s05",
    shots: [
      { key: "a", img: "img05_cans_dates.jpg", start: 0, dur: 3.29, move: "pan", a: 1.1, b: 1.1, ox: 50, oy: 50 },
    ],
  },
  {
    id: "s06",
    shots: [
      { key: "a", img: "img06_notes.jpg", start: 0, dur: 1.93, move: "push", a: 1.03, b: 1.09, ox: 48, oy: 48 },
    ],
  },
  {
    id: "s07",
    shots: [
      { key: "a", img: "img07_boy_photo.jpg", start: 0, dur: 2.42, move: "push", a: 1.0, b: 1.07, ox: 50, oy: 55 },
    ],
  },
  {
    id: "s08",
    shots: [
      { key: "a", img: "img08_hands_jar.jpg", start: 0, dur: 2.68, move: "push", a: 1.0, b: 1.07, ox: 55, oy: 50 },
    ],
  },
  {
    id: "s09",
    shots: [
      { key: "a", img: "img09_expired.jpg", start: 0, dur: 2.41, move: "pull", a: 1.08, b: 1.02, ox: 45, oy: 55 },
    ],
  },
  {
    id: "s10",
    shots: [
      { key: "a", img: "img10_grandma_door.jpg", start: 0, dur: 3.29, move: "push", a: 1.0, b: 1.06, ox: 62, oy: 45 },
    ],
  },
  {
    id: "s11",
    shots: [
      { key: "a", img: "img11_table.jpg", start: 0, dur: 2.48, move: "push", a: 1.0, b: 1.05, ox: 50, oy: 50 },
    ],
  },
  {
    id: "s12",
    shots: [
      { key: "a", img: "img12_fridge_deep.jpg", start: 0, dur: 5.67, move: "push", a: 1.0, b: 1.04, ox: 50, oy: 50 },
    ],
    endcard: { start: 3.15, dur: 2.52 },
  },
];

function shotMarkup(scene, shot) {
  const id = `${scene.id}-${shot.key}`;
  return `      <div class="shot clip" id="${id}" data-start="${shot.start}" data-duration="${shot.dur}">
        <div class="frame" id="${id}-frame" data-layout-allow-overflow style="transform-origin:${shot.ox}% ${shot.oy}%">
          <img src="assets/img/${shot.img}" alt="" />
        </div>
      </div>`;
}

function shotTween(scene, shot) {
  const sel = `#${scene.id}-${shot.key}-frame`;
  if (shot.move === "pan") {
    return `    tl.fromTo("${sel}", { scale: ${shot.a}, x: 70 }, { scale: ${shot.b}, x: -70, duration: ${shot.dur}, ease: "power1.inOut" }, ${shot.start});`;
  }
  if (shot.move === "fadein") {
    return `    tl.fromTo("${sel}", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.55, ease: "power2.out" }, ${shot.start});
    tl.fromTo("${sel}", { scale: ${shot.a} }, { scale: ${shot.b}, duration: ${shot.dur}, ease: "power2.out" }, ${shot.start});`;
  }
  if (shot.move === "pull") {
    return `    tl.fromTo("${sel}", { scale: ${shot.a} }, { scale: ${shot.b}, duration: ${shot.dur}, ease: "power2.out" }, ${shot.start});`;
  }
  return `    tl.fromTo("${sel}", { scale: ${shot.a} }, { scale: ${shot.b}, duration: ${shot.dur}, ease: "power2.inOut" }, ${shot.start});`;
}

for (const scene of scenes) {
  const idx = scenes.indexOf(scene);
  const d = sceneDur[idx];
  const shots = scene.shots.map((s) => shotMarkup(scene, s)).join("\n");
  const tweens = scene.shots.map((s) => shotTween(scene, s)).join("\n");

  let endcard = "";
  let endcardCss = "";
  let endcardTweens = "";
  if (scene.endcard) {
    endcardCss = `
      #root .endcard { position: absolute; inset: 0; }
      #root .endcard .plate { position: absolute; inset: 0; background: rgba(14, 11, 9, 0.72); }
      #root .endcard .endtext { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; }
      #root .endcard .title { font-family: "LXGW WenKai", serif; font-weight: 700; font-size: 104px; letter-spacing: 0.08em; color: #FBF0DC; line-height: 1.1; }
      #root .endcard .credit { font-family: "LXGW WenKai", serif; font-weight: 400; font-size: 30px; letter-spacing: 0.02em; color: #E9D7B8; }
    `;
    endcard = `      <div class="endcard clip" id="${scene.id}-end" data-start="${scene.endcard.start}" data-duration="${scene.endcard.dur}">
        <div class="plate" id="${scene.id}-plate"></div>
        <div class="endtext">
          <div class="title" id="${scene.id}-title">冰箱里的罐头</div>
          <div class="credit" id="${scene.id}-credit">BGM: Heartbreaking — Kevin MacLeod (CC BY 4.0)</div>
        </div>
      </div>`;
    endcardTweens = `
    tl.fromTo("#${scene.id}-plate", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.inOut" }, ${scene.endcard.start});
    tl.fromTo(["#${scene.id}-title", "#${scene.id}-credit"], { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "expo.out", stagger: 0.06 }, ${scene.endcard.start}+0.06);`;
  }

  const html = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #141210; }
    #root .shot { position: absolute; inset: 0; overflow: hidden; }
    #root .frame { position: absolute; inset: 0; width: 100%; height: 100%; will-change: transform; }
    #root .frame img { display: block; width: 100%; height: 100%; object-fit: cover; }${endcardCss}
  </style>
  <div id="root" data-composition-id="${scene.id}" data-width="1920" data-height="1080">
${shots}${endcard ? "\n" + endcard : ""}
  </div>
  <script>
    (() => {
    const tl = gsap.timeline({ paused: true });
${tweens}${endcardTweens}
    window.__timelines = window.__timelines || {};
    window.__timelines["${scene.id}"] = tl;
    })();
  </script>
</template>
`;
  writeFileSync(join(compDir, `${scene.id}.html`), html);
}

// ── 字幕层 ──
const caps = lines
  .map((text, i) => {
    const n = String(i + 1).padStart(2, "0");
    const start = capStart[i];
    const dur = +(capEnd[i] - capStart[i]).toFixed(3);
    return `      <div class="cap clip" id="cap-${n}" data-start="${start}" data-duration="${dur}" data-track-index="2">
        <div class="cap-inner" id="cap-${n}-inner">${esc(text)}</div>
      </div>`;
  })
  .join("\n");

const capTweens = lines
  .map((_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return `    tl.fromTo("#cap-${n}-inner", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.16, ease: "power2.out" }, ${capStart[i]});`;
  })
  .join("\n");

const captionsHtml = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; }
    #root .cap { position: absolute; left: 0; right: 0; bottom: 86px; display: flex; justify-content: center; }
    #root .cap-inner {
      font-family: "LXGW WenKai", serif;
      font-weight: 400;
      font-size: 56px;
      line-height: 1.35;
      letter-spacing: 0.02em;
      color: #FFF6E8;
      background: rgba(20, 16, 13, 0.62);
      padding: 12px 34px 16px;
      border-radius: 10px;
      white-space: nowrap;
    }
  </style>
  <div id="root" data-composition-id="captions" data-width="1920" data-height="1080">
${caps}
  </div>
  <script>
    (() => {
    const tl = gsap.timeline({ paused: true });
${capTweens}
    window.__timelines = window.__timelines || {};
    window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`;
writeFileSync(join(compDir, "captions.html"), captionsHtml);

// ── 根合成 ──
const hosts = scenes
  .map(
    (scene, i) => `      <div
        id="${scene.id}"
        class="clip"
        data-composition-id="${scene.id}"
        data-composition-src="compositions/${scene.id}.html"
        data-start="${cuts[i]}"
        data-duration="${sceneDur[i]}"
        data-track-index="1"
        data-track-kind="graphics"
        data-width="1920"
        data-height="1080"
      ></div>`,
  )
  .join("\n");

const voices = lines
  .map((_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return `      <audio
        id="voice-${n}"
        class="clip"
        data-start="${voiceStart[i]}"
        data-duration="${voiceDur[i]}"
        data-track-index="3"
        src="assets/voice/line-${n}-trim.wav"
        data-volume="1"
      ></audio>`;
  })
  .join("\n");

// 配乐压低 + 旁白期间自动闪避。
const bgmPoints = [{ t: 0, v: 0.55 }];
for (let i = 0; i < voiceStart.length; i++) {
  bgmPoints.push({ t: +(voiceStart[i] - 0.15).toFixed(3), v: 0.55 });
  bgmPoints.push({ t: +(voiceStart[i] - 0.02).toFixed(3), v: 0.3 });
  bgmPoints.push({ t: +(voiceEnd[i] + 0.02).toFixed(3), v: 0.3 });
  bgmPoints.push({ t: +(voiceEnd[i] + 0.15).toFixed(3), v: 0.55 });
}
bgmPoints.push({ t: TOTAL, v: 0.55 });
const bgmAutomation = JSON.stringify({ version: 1, lanes: [{ target: "volume", points: bgmPoints }] }).replaceAll('"', "&quot;");

const indexHtml = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <link rel="stylesheet" href="assets/fonts/lxgwwenkai-regular.css" />
    <link rel="stylesheet" href="assets/fonts/lxgwwenkai-bold.css" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #0E0B09; }
      #root { position: relative; width: 100%; height: 100%; background: #0E0B09; overflow: hidden; }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${TOTAL}"
      data-width="1920"
      data-height="1080"
    >
${hosts}
      <div
        id="captions"
        class="clip"
        data-composition-id="captions"
        data-composition-src="compositions/captions.html"
        data-start="0"
        data-duration="${TOTAL}"
        data-track-index="2"
        data-track-kind="captions"
        data-width="1920"
        data-height="1080"
      ></div>
${voices}
      <audio
        id="bgm"
        class="clip"
        data-start="0"
        data-duration="${TOTAL}"
        data-track-index="4"
        src="assets/bgm/bed.wav"
        data-volume="1"
        data-fade-in="0.8"
        data-fade-out="1.2"
        data-automation="${bgmAutomation}"
      ></audio>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      (() => {
        const tl = gsap.timeline({ paused: true });
        window.__timelines["main"] = tl;
      })();
    </script>
  </body>
</html>
`;
writeFileSync(join(root, "index.html"), indexHtml);

console.log("wrote", scenes.length, "scenes + captions + index.html");
console.log("voice starts:", voiceStart.join(", "));
console.log("voice ends:  ", voiceEnd.join(", "));
console.log("scene durations:", sceneDur.join(", "));
