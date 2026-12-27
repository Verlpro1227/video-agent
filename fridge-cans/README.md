# 冰箱里的罐头 — HyperFrames 视频工程

39.4 秒叙事短片。当前阶段：**已出片**（12 场 HTML + 旁白 + BGM，`check` 全部通过，已渲染 MP4）。

成片：`renders/fridge-cans.mp4`（1920×1080，30 fps，39.409 s / 1183 帧，H.264 + AAC）。
审片记录：`REVIEW.md`。

## 文件

| 文件 | 内容 |
| --- | --- |
| `SCRIPT.md` | 用户提供的原始素材（逐字保留，含停顿标记） |
| `STORYLINES.md` | 三个故事线方案及推荐理由（采用方案 A《冰箱深处》） |
| `SPEC.md` | 导演说明：色调、字体、物件、运动、逐镜清单、QA |
| `STORYBOARD.md` | 12 帧分镜表：画面、时长、画外音、观看要点、音效（已写代码） |
| `index.html` | HyperFrames 根合成：12 个场景 host + 12 条旁白 + BGM + 2 个音效 |
| `compositions/s01.html` … `s12.html` | 12 个子合成（每场一个 `<template>`，镜头与字幕都在此） |
| `REVIEW.md` | 审片记录：检查结果、逐场截图观察、已知瑕疵 |
| `assets/img/` | 15 张 1920×1080 分镜插图（AI 生成，qwen-image-3.0） |
| `assets/voice/` | 12 条旁白 WAV（MaaS TTS，qwen3-tts-flash，Serena）与 `manifest.json` |
| `assets/bgm/` | `bed.wav`（39.5 s，−20 LUFS，从 Kevin MacLeod “Heartbreaking” 截取） |
| `assets/sfx/` | 2 个音效（HyperFrames 自带 Pixabay 素材） |
| `assets/fonts/` | 霞鹜文楷 LXGW WenKai（400/700，自托管 woff2，OFL） |
| `assets/vendor/` | GSAP 3.14.2 本地副本 |
| `tools/` | `build-scenes.mjs` 生成 12 场与根合成；`tts.mjs` 生成旁白；`gen-images.mjs` 生成插图；`normalize-audio.mjs` 响度归一 |

## 规格

- 画幅：1920×1080，30 fps
- 时长：39.409 s（1183 帧），以根 `data-duration` 为准
- 风格：彩铅＋水粉绘本；暖赭院子 × 冷白冰箱；唯一强调色黄桃金 `#E7A93F`
- 字体：霞鹜文楷 LXGW WenKai（主字 124/96 px、字幕 60 px、署名 34 px）
- 声音：**单女声旁白**（Serena，冷静克制）+ 钢琴 BGM（开始压低、后半段抬起、旁白处闪避）+ 2 个轻音效

## 声音说明

- 旁白：12 句，逐句对应原稿；`assets/voice/line-NN.wav`，单声道 44.1 kHz，1.08× 语速，−16 LUFS，句首尾静音已裁。
- BGM：Kevin MacLeod《Heartbreaking》（incompetech.com），**CC BY 4.0**，需署名：
  > “Heartbreaking” Kevin MacLeod (incompetech.com)  
  > Licensed under Creative Commons: By Attribution 4.0 License  
  > http://creativecommons.org/licenses/by/4.0/
  片尾署名条已上屏：`音乐：Heartbreaking · Kevin MacLeod · CC BY 4.0`。
- BGM 音量曲线写在 `index.html` 的 `#bgm` `data-automation` 里（旁白时 0.68×，句间回升，36.5 s 后抬到 0.84 起情绪，片尾淡出）。

## 时间轴（39.409 s）

| # | 场景 | 起点 | 时长 | 旁白起点 | 画面 |
| --- | --- | --- | --- | --- | --- |
| 01 | s01 | 0.000 | 2.253 | 0.120 | 空院子，竹椅上手机亮「妈」 |
| 02 | s02 | 2.253 | 4.196 | 2.373 | 冷蓝窗边儿子 → 暖黄厨房奶奶 |
| 03 | s03 | 6.449 | 3.728 | 6.569 | 临时回家，行李箱与“买菜去了”纸条 |
| 04 | s04 | 10.177 | 4.789 | 10.297 | 拉开冰箱门 → 推进到一排黄桃罐头 |
| 05 | s05 | 14.966 | 3.294 | 15.086 | 罐身铅笔日期横移扫过 |
| 06 | s06 | 18.260 | 2.035 | 18.380 | 冰箱门便签：吃药/关火/钥匙 → 黄桃便签与旧照片 |
| 07 | s07 | 20.295 | 2.460 | 20.415 | 门槛上 8 岁男孩挖黄桃 |
| 08 | s08 | 22.755 | 2.779 | 22.875 | 奶奶的手把新罐头推到最里面 |
| 09 | s09 | 25.534 | 2.478 | 25.654 | 过期日期「2022.6 过期」特写 |
| 10 | s10 | 28.012 | 3.308 | 28.132 | 奶奶提袋进门，抬头看见儿子，笑 |
| 11 | s11 | 31.320 | 2.540 | 31.440 | 矮桌，儿子舀黄桃，奶奶推碗 |
| 12 | s12 | 33.860 | 5.549 | 33.980 | 冰箱深处拉远、虚焦，36.91/36.96 s 起署名与片名 |

旁白结束后均留 0.22 s 尾音再切；第 12 场另留 2.17 s 给片名停留。

## 复现

```powershell
$env:Path = "C:\Users\Administrator\AppData\Roaming\npm;$env:Path"
cd D:\Git-Test\fridge-cans
hyperframes check --json
hyperframes snapshot --review
hyperframes render --output renders/fridge-cans.mp4 --skill=hyperframes --quality looks
```

重新生成画面：`node tools/build-scenes.mjs`（改 `build-scenes.mjs` 顶部 `sceneDefs` 后重跑）。
重新生成旁白（需 `MAAS_API_KEY`，不入库）：`node tools/tts.mjs`，随后 `node tools/normalize-audio.mjs`。

## 下一步

1. 看片确认：语速、字幕停留、BGM 情绪推进是否符合预期；
2. 已知可改：第 8 场罐身日期是 2023.10.24（不是当今年份），第 12 场罐身标签是英文 “PEACHES”；第 9 场字幕压住了罐身“过期”二字的下半；
3. 配置远端后推送：`git remote add origin <url> && git push -u origin main`。
