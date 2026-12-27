# 审片记录（REVIEW）

成片：`renders/fridge-cans.mp4` — 1920×1080，30 fps，39.409 s（1183 帧），H.264 + AAC，55.3 MB。
工程根：`D:\Git-Test\fridge-cans`。`hyperframes check --json` 全绿：lint 0 error / 0 warning，runtime、layout、contrast（5/5）、craft、audio 全部通过；唯一一条 info 是 `timeline_track_too_dense`（s12 有 5 个 timing 元素，仅提示）。

## 工具检查结果

| 项 | 结果 |
| --- | --- |
| `check --json` | ok=true；lint error 0 / warning 0（info 1）；runtime ok；layout 0 issue；craft 316 样本 0 finding |
| 对比度 | 5/5 通过（含片尾署名条，已把背景压到 `rgba(16,10,6,0.9)`） |
| 音频 | `check` audio ok；成片 ebur128 −13.3 LUFS，真峰值 −1.3 dBFS；旁白源文件逐条 −16 LUFS，BGM −20 LUFS |
| 视频参数 | 1183 帧 / 30 fps / 39.434 s 容器时长，视频 1920×1080 h264，音频 AAC 48 kHz 立体声 |

## 逐场视觉核对（`snapshot --review` 的 24 个 beat + 11 个 seam）

- 01 空院子：竹椅、蓝布、虚掩厨房门齐全；手机「妈」在 1.6 s 帧清楚可读。字幕原在下方挡住手机，已移到画面上方，手机完整露出。
- 02 两次通话：冷蓝窗边儿子 → 暖黄厨房奶奶，字幕「每次通话，奶奶总说自己 / 吃得很好，不用挂念。」不压人物脸。
- 03 临时回家：行李箱、纸条「买菜去了」、空竹椅都在；字幕在下三分之一，不压纸条。
- 04 拉开冰箱：先手拉门（10.18–12.03 s），再切冰箱内景一排罐头（12.03 s 起），字幕不压 `黄桃` 标签。
- 05 罐身日期：五个铅笔日期（2021.10.2 / 2022.1.31 / 2023.10.1 / 2024.2.9 / 2025.10.3）与空白标签＋铅笔；横移 24 → −24 px。
- 06 记性很差：便签「吃药」「关火」「钥匙」＋黄桃便签＋旧照片；字幕只占一行「奶奶记性很差，」。
- 07 一眼记起：门槛上 8 岁男孩抱罐挖黄桃，构图完整。
- 08 提前存好：奶奶的手扶住新罐头，标签 2023.10.24 可读。已知瑕疵：罐身日期不是当今年份；插图中还有几只不同颜色的腌渍罐（与“整齐一排黄桃”略有出入）。作为“往年日期”的延续可接受，未重画。
- 09 过期不舍：标签「2022.6 过期」清楚；字幕原压住「过期」二字，已移到上方，现完整可读。
- 10 奶奶回来：奶奶提袋进门、抬头笑；儿子侧身回头；「岁岁平安」春联在。
- 11 不说出口：矮桌、儿子舀黄桃、奶奶推碗，字幕不压手部。
- 12 冰箱深处：33.86–35.86 s 是实焦罐头，35.86 s 起 0.95 s 淡入虚焦板（`img12_bokeh.jpg`，由 `img12_fridge_deep.jpg` 高斯模糊生成）；36.91 s 起署名、36.96 s 起片名，两者与字幕（36.91 s 收）无重叠；片名停 2.45 s、署名停 2.50 s 到片尾。片名/署名条对比度均通过（AA）。

## 音频核对

- 12 条旁白单声道 44.1 kHz，句首 0.12 s 起、句尾 0.22 s 切，段间无重叠（`check` audio ok）。
- 响度：旁白 −16 LUFS、BGM −20 LUFS；成片 −13.3 LUFS / −1.3 dBTP（旁白与 BGM 叠加后的合成值）。
- BGM：`assets/bgm/bed.wav`（Kevin MacLeod “Heartbreaking”，39.5 s，−20 LUFS）。`#bgm` `data-automation` 曲线：旁白时 ×0.68 闪避，句间回升，36.8 s 后抬到 0.84 起情绪，片尾 1.1 s 渐出到 0。
- 音效：`click-soft`（10.73 s 开冰箱门）、`pop`（31.64 s 开罐），音量分别 0.3 / 0.2；素材来自 HyperFrames 自带 Pixabay 包，`assets/sfx/CREDITS.md` 已随附。
- 字幕按 caption 轨（`data-track-kind="captions"`），停留时长＝旁白时长＋0.08 s（12 场中 11 场；第 12 场 2.93 s，为给片名让位）。

## 已知瑕疵与后续可改

1. 第 8 场罐身日期 2023.10.24，不是“今年”；第 8 场还有多只不同颜色的腌渍罐。
2. 第 12 场罐身标签是英文 “PEACHES”，与前面中文「黄桃」标签略不一致；虚焦后基本不可辨。
3. 第 9 场插图的“2022.6 过期”标签写得偏手写，非印刷体——符合“罐身铅笔字”设定。
4. `img04_fridge_hand` 打开的门里能看到其他颜色的罐子，与“一排黄桃”略有出入；推进后即切内景，影响很小。
5. 旁白语速 1.08×，总长 39.4 s；若要更慢可把 `tools/tts.mjs` 的 atempo 调回 1.0 并重排时间轴（各场时长由 `build-scenes.mjs` 的 `voiceDur` 表驱动）。
6. 片尾署名只在画面出现一次（36.91–39.41 s），如需更显眼可在 README 之外再加片头卡。

## 复现与校验

```powershell
$env:Path = "C:\Users\Administrator\AppData\Roaming\npm;$env:Path"
cd D:\Git-Test\fridge-cans
node tools/build-scenes.mjs                 # 改 sceneDefs 后重建 12 场 + index.html
hyperframes check --json                    # 全绿
hyperframes snapshot --review              # 24 beat + 11 seam
hyperframes render --output renders/fridge-cans.mp4 --skill=hyperframes --quality looks
```

`renders/` 与 `.hyperframes/` 不进 git（见 `.gitignore`）：`renders/` 为 55 MB 成片，`.hyperframes/` 是 240 MB 审片缓存，均可上命令重建。
