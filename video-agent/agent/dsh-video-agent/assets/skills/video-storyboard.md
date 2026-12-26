---
name: video-storyboard
description: Turn written material into a voiced HyperFrames video — storyboard design and iteration, TTS narration, asset preparation, check, review and render. Use when the user gives a script, story or notes and asks for a video.
---

# 素材成片：分镜 → 迭代 → 配音 → 渲染

这条技能把「一段文字素材」变成一条可渲染的 HyperFrames 视频。按顺序做，每一步都留下文件；不要跳过检查直接渲染。

## 0. 先看清素材

- 通读素材，逐字保留原稿（包括停顿标记）。不要新增原稿以外的旁白。
- 确认目标：时长、画幅（默认 1920×1080 / 30fps）、语言、是否有 BGM、是否需要字幕。
- 确认工具环境：`hyperframes` CLI 可用（`hyperframes --version`），FFmpeg/FFprobe 可用。CLI 的每一项命令按 HyperFrames 技能的运行规则调用。

## 1. 设计分镜（先写文件，再动手）

在项目根目录写三个文件：

- `STORYLINES.md`：至少三条不同的故事线（世界、装置、形式都不同，不只是换标题），标出推荐项和理由。
- `SPEC.md`：把形容词全部换成数字——画幅、帧率、时长、色值、字体与字号、镜头运动、禁用项、QA 检查点。
- `STORYBOARD.md`：一个 Frame 一条，含 `scene`、`duration`、`poster`、`transition_in`、`status`、`voiceover`、`reads`、`sound`；`reads` 里给出每段内容可读的窗口。

分镜本身要满足的硬约束：

- 每 2–4 秒有新的画面信息；每个镜头只有一个主运动，其余元素定住。
- 画外音不写新台词；停顿标记决定节奏。
- 屏幕文字少而准，能读清；标题落定后不再漂移。
- `status` 从 `outline` → `built` → `animated`，如实更新。

## 2. 迭代分镜

- 拿第一版分镜对照素材逐条复核：有没有漏掉细节、有没有前后矛盾、画面能不能真的做出来。
- 用 `hyperframes` 的 storyboard 预览（`preview` 的 Storyboard 标签页）把分镜给用户看；用户有意见时只改被点到的 Frame，并更新 `STORYBOARD.md`。
- 容易翻车的点：画面里文字与旁白冲突、镜头运动方向乱、转场没有原因、字体缺失字形。逐个修掉。
- 迭代完把 `STORYBOARD.md` 里的 `status` 改成 `built` 或 `animated`，再进入下一步。

## 3. 准备素材

- 画面：优先用用户提供的真实素材；没有就生成，按 `SPEC.md` 的画风与构图来。每张图保存到 `assets/img/`，并在 `SPEC.md` 里记下对应分镜。
- 配音：加载 `maas-tts` 技能生成逐句旁白，存到 `assets/voice/`，记录每句时长。
- 字体：中文用项目内 `@font-face`（`assets/fonts/`），不要依赖只装了本机才有的字体。
- 音乐/音效：放进 `assets/bgm/`、`assets/sfx/`；使用 CC 授权音乐要保留署名。

## 4. 写成 HyperFrames 工程

- `index.html` 是根合成：声明 `data-composition-id`、`data-duration`、`data-width`、`data-height`；场景用 `data-composition-src` 挂载到 `compositions/`。
- 每个场景一个文件，用 `<template>` 包裹，根元素 `#root`，并注册 `window.__timelines["<composition-id>"] = gsap.timeline({ paused: true })`。
- 每个计时元素有 `data-start`、`data-duration`，并加 `class="clip"`；音频每个都要有 `id`。
- 时间轴按配音时长排：旁白在前，场景切点放在句间停顿处，结尾字幕/片名留足阅读时间。
- 遵守 HyperFrames 契约：不用 `Date.now()`、不随机、不联网；不 tween `display`/`visibility`/`autoAlpha`；不要给被 GSAP 变换的元素加 CSS `transform`。

## 5. 检查与复核

1. `hyperframes check --json`：修掉每个 error；warning 要逐一权衡（如构图溢出、文件过大）。
2. `hyperframes snapshot --at <关键时间点>`：亲自看截帧（封面、每句旁白中点、转场、片名）。
3. 渲染前先 `preview --background` 交给用户确认（除非用户说了直接出片）；之后 `render --quality delivery -o out/<name>.mp4`。
4. 渲染后用 FFprobe 核对时长、分辨率、帧率、音轨，并解出几帧看一眼。

## 6. 交付

- 成片路径、分镜文件路径、配音文件路径；
- 检查结果（`check` 是否通过、有没有保留的 warning）；
- 还没做或没法验证的事如实说明。
