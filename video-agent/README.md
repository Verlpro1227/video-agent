# video-agent — 素材成片智能体

把一段文字素材做成一条带配音的 HyperFrames 视频：**设计分镜 → 迭代分镜 → TTS 配音 → 渲染成片**。

这个文件夹整体是 `D:\Git-Test` 仓库里新增的一个独立目录，不修改仓库原有的 `README.md`、`.gitignore`、`notes/` 和 `fridge-cans/`。

## 目录

| 路径 | 内容 |
| --- | --- |
| `agent/dsh-video-agent/` | DSH 智能体 bundle：`video-agent` 预设 + 内置技能 `video-storyboard`、`maas-tts` |
| `examples/fridge-cans/` | 用这条流水线做出来的验收成片《冰箱里的罐头》（1920×1080 / 30fps / 39.3s） |
| `examples/fridge-cans/out/fridge-cans.mp4` | 渲染好的成片 |
| `examples/fridge-cans/compositions/` | 12 个分镜场景 + 字幕层（可继续编辑） |
| `examples/fridge-cans/STORYLINES.md` `SPEC.md` `STORYBOARD.md` | 分镜三件套 |
| `examples/fridge-cans/tools/` | 分镜生成脚本 `build-comps.mjs`、TTS 脚本 `tts.mjs`、配图脚本 `gen-images.mjs`、响度归一 `normalize-audio.mjs` |

## 安装智能体

在 DeepSeek Harness 的 Plugins 页面用「Add plugin」选择本地目录：

```
D:\Git-Test\video-agent\agent\dsh-video-agent
```

安装后新建会话，在智能体预设里选「素材成片智能体」。它内置两个技能：

- `video-storyboard`：按 HyperFrames 的 storyboard 流程设计并迭代分镜、准备素材、检查、渲染。
- `maas-tts`：用阿里云 MaaS 的 `qwen3-tts-flash` 生成中文旁白，裁静音、归一响度。

## 环境

- HyperFrames CLI（验证版本 0.10.74），FFmpeg / FFprobe，Node.js 22.19+。
- 配音需要环境变量 `MAAS_API_KEY`（阿里云 MaaS 的 Key）；`MAAS_HOST`、`TTS_VOICE` 可选。Key 不写进仓库。

## 验收成片

```powershell
cd D:\Git-Test\video-agent\examples\fridge-cans
hyperframes check --json
hyperframes render --quality delivery -o out/fridge-cans.mp4
```

成片规格：H.264 1920×1080 / 30 fps，AAC 48 kHz 双声道，时长 39.3 s。
