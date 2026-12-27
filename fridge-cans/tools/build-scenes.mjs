// Builds the 12 scene compositions and the root index.html for 《冰箱里的罐头》.
// Run: node tools/build-scenes.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const compDir = join(root, "compositions");
mkdirSync(compDir, { recursive: true });

// Voice clips: measured duration (s) after atempo/trim/normalize.
const voiceDur = [1.913, 3.856, 3.388, 4.449, 2.954, 1.695, 2.12, 2.439, 2.138, 2.968, 2.2, 3.039];
const PRE = 0.12; // voice starts this far into each scene
const POST = 0.22; // tail after the voice before the cut
const TITLE_HOLD = 2.17; // extra tail on the last scene for the title card

const sceneDefs = [
  {
    id: "s01",
    shots: [
      { img: "img01_yard_dusk.jpg", dur: 2.253, origin: "50% 58%", from: [1.06, 0, 0], to: [1.1, -16, -6] },
    ],
    caption: ["他在外工作，", "很少回家。"],
    capTop: true,
  },
  {
    id: "s02",
    shots: [
      { img: "img02_son_window.jpg", dur: 2.05, origin: "50% 50%", from: [1.05, 0, 0], to: [1.09, -10, 0] },
      { img: "img02_grandma_kitchen.jpg", dur: 2.146, origin: "50% 42%", from: [1.04, 12, 0], to: [1.1, -8, 0] },
    ],
    caption: ["每次通话，奶奶总说自己", "吃得很好，不用挂念。"],
  },
  {
    id: "s03",
    shots: [
      { img: "img03_yard_day.jpg", dur: 3.728, origin: "50% 55%", from: [1.04, -10, 0], to: [1.1, 10, 0] },
    ],
    caption: ["这天他临时回家，", "奶奶出门买菜了。"],
  },
  {
    id: "s04",
    shots: [
      { img: "img04_fridge_hand.jpg", dur: 1.85, origin: "50% 50%", from: [1.05, 0, 0], to: [1.1, -8, 0] },
      { img: "img04_fridge_inside.jpg", dur: 2.939, origin: "50% 45%", from: [1.02, 0, 0], to: [1.1, 0, 6] },
    ],
    caption: ["他拉开冰箱，最里面", "整齐摆着一排黄桃罐头，"],
  },
  {
    id: "s05",
    shots: [
      { img: "img05_cans_dates.jpg", dur: 3.294, origin: "50% 45%", from: [1.05, 24, 0], to: [1.09, -24, 0] },
    ],
    caption: ["罐身用铅笔写着", "他往年回家的日期。"],
  },
  {
    id: "s06",
    shots: [
      { img: "img06_notes.jpg", dur: 2.035, origin: "50% 45%", from: [1.05, 0, 0], to: [1.1, -14, 0] },
    ],
    caption: ["奶奶记性很差，"],
  },
  {
    id: "s07",
    shots: [
      { img: "img07_boy_photo.jpg", dur: 2.46, origin: "45% 50%", from: [1.03, 0, 0], to: [1.09, -8, 0] },
    ],
    caption: ["却一直记得他", "小时候爱吃这个。"],
  },
  {
    id: "s08",
    shots: [
      { img: "img08_hand_jar.jpg", dur: 2.779, origin: "55% 55%", from: [1.02, 20, 0], to: [1.07, -10, 0] },
    ],
    caption: ["她提前买好存着，", "等着他回来。"],
  },
  {
    id: "s09",
    shots: [
      { img: "img09_expired.jpg", dur: 2.478, origin: "34% 52%", from: [1.05, 0, 0], to: [1.11, -10, 0] },
    ],
    caption: ["不少罐头早就过期了，", "她舍不得扔。"],
    capTop: true,
  },
  {
    id: "s10",
    shots: [
      { img: "img10_grandma_door.jpg", dur: 3.308, origin: "26% 42%", from: [1.04, 0, 0], to: [1.11, 18, 0] },
    ],
    caption: ["奶奶回来看见他，", "惊喜地笑着。"],
  },
  {
    id: "s11",
    shots: [
      { img: "img11_table.jpg", dur: 2.54, origin: "50% 52%", from: [1.04, 0, 0], to: [1.09, -14, 0] },
    ],
    caption: ["原来有些牵挂，", "从不说出口，"],
  },
  {
    id: "s12",
    shots: [
      { img: "img12_fridge_deep.jpg", dur: 2.0, origin: "50% 50%", from: [1.1, 0, 0], to: [1.02, 0, 0] },
      {
        img: "img12_bokeh.jpg",
        dur: 3.549,
        origin: "50% 50%",
        from: [1.02, 0, 0],
        to: [1.06, 0, 0],
        fadeIn: 0.95,
      },
    ],
    caption: ["就静静藏在冰箱深处。"],
    captionDur: 2.93,
    title: "冰箱里的罐头",
    credit: "音乐：Heartbreaking · Kevin MacLeod · CC BY 4.0",
    titleStart: 3.1,
    creditStart: 3.05,
    creditFade: 0.22,
  },
];

// --- schedule ------------------------------------------------------------
let t = 0;
const scenes = sceneDefs.map((def, i) => {
  const dur = PRE + voiceDur[i] + POST + (i === 11 ? TITLE_HOLD : 0);
  const s = {
    ...def,
    start: t,
    dur: +dur.toFixed(3),
    voice: { start: PRE, dur: voiceDur[i] },
    captionDur: def.captionDur ?? +(voiceDur[i] + 0.08).toFixed(3),
  };
  t = +(t + s.dur).toFixed(3);
  return s;
});
const TOTAL = t;

// --- scene file generation ----------------------------------------------
const capStart = PRE;
const fadeIn = 0.16;
const fadeOut = 0.14;

function prevDur(s, i) {
  let n = 0;
  for (let k = 0; k < i; k++) n += s.shots[k].dur;
  return +n.toFixed(3);
}

function shotMarkup(s, i) {
  const sh = s.shots[i];
  return `    <img
      id="${s.id}-hero${i}"
      class="clip hf-hero"
      src="../assets/img/${sh.img}"
      data-start="${i === 0 ? 0 : prevDur(s, i)}"
      data-duration="${sh.dur}"
      data-track-index="0"
      alt=""
    />`;
}

function sceneHtml(s) {
  const imgs = s.shots.map((_, i) => shotMarkup(s, i)).join("\n");
  const originCss = s.shots
    .map((sh, i) => `    #${s.id}-hero${i} { transform-origin: ${sh.origin}; }`)
    .join("\n");
  const caption = `    <div class="hf-capband${s.capTop ? " hf-capband-top" : ""}" data-track-kind="captions">
      <p id="${s.id}-cap" class="clip hf-cap" data-start="${capStart}" data-duration="${s.captionDur}" data-track-index="1">${s.caption.join("<br />")}</p>
    </div>`;

  let extra = "";
  const titleStart = s.titleStart ?? 3;
  const creditStart = s.creditStart ?? 3.25;
  if (s.title) {
    extra = `
    <div class="hf-endcard">
      <p id="${s.id}-title" class="clip hf-title" data-start="${titleStart}" data-duration="${+(s.dur - titleStart).toFixed(3)}" data-track-index="2">${s.title}</p>
      <p id="${s.id}-credit" class="clip hf-credit" data-start="${creditStart}" data-duration="${+(s.dur - creditStart).toFixed(3)}" data-track-index="2">${s.credit}</p>
    </div>`;
  }

  const tweens = [];
  s.shots.forEach((sh, i) => {
    const at = i === 0 ? 0 : prevDur(s, i);
    tweens.push(
      `    tl.fromTo("#${s.id}-hero${i}", { scale: ${sh.from[0]}, x: ${sh.from[1]}, y: ${sh.from[2]} }, { scale: ${sh.to[0]}, x: ${sh.to[1]}, y: ${sh.to[2]}, duration: ${sh.dur}, ease: "none" }, ${at});`,
    );
    if (sh.fadeIn) {
      tweens.push(
        `    tl.fromTo("#${s.id}-hero${i}", { opacity: 0 }, { opacity: 1, duration: ${sh.fadeIn}, ease: "sine.inOut" }, ${at});`,
      );
    }
  });

  const capEnd = +(capStart + s.captionDur).toFixed(3);
  tweens.push(
    `    tl.fromTo("#${s.id}-cap", { opacity: 0 }, { opacity: 1, duration: ${fadeIn}, ease: "power2.out" }, ${capStart});`,
  );
  tweens.push(
    `    tl.to("#${s.id}-cap", { opacity: 0, duration: ${fadeOut}, ease: "power2.in" }, ${+(capEnd - fadeOut).toFixed(3)});`,
  );
  if (s.title) {
    tweens.push(
      `    tl.fromTo("#${s.id}-title", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, ${titleStart});`,
    );
    tweens.push(
      `    tl.fromTo("#${s.id}-credit", { opacity: 0 }, { opacity: 1, duration: ${s.creditFade ?? 0.4}, ease: "power2.out" }, ${creditStart});`,
    );
  }

  return `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; }
${originCss}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080">
${imgs}
    <div class="hf-vignette"></div>
${caption}${extra}
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
${tweens.join("\n")}
    window.__timelines["${s.id}"] = tl;
  </script>
</template>
`;
}

for (const s of scenes) {
  writeFileSync(join(compDir, `${s.id}.html`), sceneHtml(s), "utf8");
}

// --- BGM automation ------------------------------------------------------
const baseAt = (time) => 0.4 + 0.32 * Math.min(Math.max(time / 36.5, 0), 1);
const pts = [];
const push = (time, v) => {
  const tt = +Math.max(0, time).toFixed(3);
  const vv = +Math.max(0, Math.min(1, v)).toFixed(3);
  if (pts.length === 0 || tt > pts[pts.length - 1][0]) pts.push([tt, vv]);
};
push(0, 0);
push(0.55, baseAt(0.55));
for (let i = 0; i < 12; i++) {
  const s = scenes[i];
  const vStart = s.start + s.voice.start;
  const vEnd = vStart + s.voice.dur;
  push(vStart - 0.42, baseAt(vStart));
  push(vStart - 0.08, baseAt(vStart) * 0.68);
  push(vEnd + 0.06, baseAt(vEnd) * 0.68);
  push(vEnd + 0.5, baseAt(vEnd + 0.5));
}
const lift = scenes[11].start + scenes[11].voice.start + scenes[11].voice.dur; // 37.019
push(lift - 0.3, baseAt(37));
push(lift + 0.7, 0.76);
push(lift + 1.4, 0.84);
push(TOTAL - 1.1, 0.84);
push(TOTAL - 0.25, 0.28);
push(TOTAL, 0);
const automation = JSON.stringify({
  version: 1,
  lanes: [{ target: "volume", points: pts.map(([tt, v]) => ({ t: tt, v })) }],
});

// --- root index.html -----------------------------------------------------
const hosts = scenes
  .map(
    (s) => `      <div
        id="${s.id}"
        data-composition-id="${s.id}"
        data-composition-src="compositions/${s.id}.html"
        data-start="${s.start}"
        data-duration="${s.dur}"
        data-track-index="1"
        data-width="1920"
        data-height="1080"
      ></div>`,
  )
  .join("\n");

const voices = scenes
  .map(
    (s, i) =>
      `      <audio
        id="vo-${String(i + 1).padStart(2, "0")}"
        class="clip"
        src="assets/voice/line-${String(i + 1).padStart(2, "0")}.wav"
        data-start="${+(s.start + s.voice.start).toFixed(3)}"
        data-duration="${s.voice.dur}"
        data-track-index="2"
        data-volume="1"
      ></audio>`,
  )
  .join("\n");

const sfx = [
  { id: "sfx-fridge", file: "click-soft.mp3", at: scenes[3].start + 0.55, dur: 0.36, vol: 0.3 },
  { id: "sfx-jar", file: "pop.mp3", at: scenes[10].start + 0.32, dur: 0.7, vol: 0.2 },
].map(
  (x) => `      <audio
        id="${x.id}"
        class="clip"
        src="assets/sfx/${x.file}"
        data-start="${+x.at.toFixed(3)}"
        data-duration="${x.dur}"
        data-track-index="3"
        data-volume="${x.vol}"
      ></audio>`,
);

const indexHtml = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>冰箱里的罐头</title>
    <script src="assets/vendor/gsap.min.js"></script>
    <link rel="stylesheet" href="assets/fonts/lxgwwenkai-regular.css" />
    <link rel="stylesheet" href="assets/fonts/lxgwwenkai-bold.css" />
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body {
        margin: 0;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: #0f0a06;
      }
      #root { width: 100%; height: 100%; background: #0f0a06; font-family: "LXGW WenKai", serif; }

      .hf-hero {
        position: absolute;
        left: 0;
        top: 0;
        width: 1920px;
        height: 1080px;
        object-fit: cover;
        z-index: 0;
      }
      .hf-vignette {
        position: absolute;
        inset: 0;
        z-index: 5;
        pointer-events: none;
        background: radial-gradient(ellipse at 50% 46%, rgba(10, 6, 3, 0) 52%, rgba(10, 6, 3, 0.34) 100%);
      }
      .hf-capband {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 96px;
        z-index: 20;
        display: flex;
        justify-content: center;
      }
      .hf-capband-top {
        top: 72px;
        bottom: auto;
      }
      .hf-cap {
        margin: 0;
        padding: 20px 48px 24px;
        font-family: "LXGW WenKai", serif;
        font-weight: 700;
        font-size: 60px;
        line-height: 1.32;
        letter-spacing: 0.03em;
        text-align: center;
        color: #fff8ec;
        background: rgba(26, 17, 11, 0.8);
        border-radius: 14px;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55);
      }
      .hf-endcard {
        position: absolute;
        inset: 0;
        z-index: 30;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 40px;
        padding-bottom: 60px;
      }
      .hf-title {
        margin: 0;
        padding: 34px 74px 40px;
        font-family: "LXGW WenKai", serif;
        font-weight: 700;
        font-size: 124px;
        line-height: 1.2;
        letter-spacing: 0.12em;
        color: #fff5e2;
        background: rgba(20, 13, 8, 0.78);
        border-radius: 18px;
        text-shadow: 0 4px 24px rgba(0, 0, 0, 0.6);
      }
      .hf-credit {
        margin: 0;
        padding: 14px 34px 16px;
        font-family: "LXGW WenKai", serif;
        font-weight: 400;
        font-size: 34px;
        line-height: 1.3;
        letter-spacing: 0.04em;
        color: #f2e5d2;
        background: rgba(16, 10, 6, 0.9);
        border-radius: 10px;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
      }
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
${voices}
${sfx.join("\n")}
      <audio
        id="bgm"
        class="clip"
        src="assets/bgm/bed.wav"
        data-start="0"
        data-duration="${TOTAL}"
        data-track-index="4"
        data-volume="1"
        data-automation='${automation}'
      ></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;

writeFileSync(join(root, "index.html"), indexHtml, "utf8");

console.log("total", TOTAL);
for (const s of scenes) {
  console.log(s.id, "start", s.start, "dur", s.dur, "voice", +(s.start + s.voice.start).toFixed(3), "+", s.voice.dur);
}
console.log("bgm points", pts.length);
