# 素材成片智能体 bundle

## 它做什么

安装后，新建会话时可以在智能体预设里选择 **素材成片智能体**（`video-agent`）。它自带两个技能：

- `video-storyboard`：接收一段素材（脚本、故事、笔记），按 HyperFrames 的 storyboard 流程产出 `STORYLINES.md`、`SPEC.md`、`STORYBOARD.md`；迭代分镜、准备素材、配音、检查并渲染成片。
- `maas-tts`：用阿里云 MaaS 的 `qwen3-tts-flash` 生成中文旁白，并裁切静音、归一响度，供 HyperFrames 项目挂载。

预设同时挂载了运行这条流水线需要的工具：技能加载、文件读写与搜索、PowerShell、后台任务、子智能体、todo、网页搜索/抓取、present、Office 工具和插件管理。

## 环境要求

- HyperFrames CLI（已验证 0.10.74）：分镜、检查、预览、渲染都通过它的 `hyperframes` 命令完成。
- Node.js 22.19+，FFmpeg/FFprobe（渲染必需，检查中会报告）。
- 配音：环境变量 `MAAS_API_KEY`（阿里云 MaaS 的 Key），可选 `MAAS_HOST`、`TTS_VOICE`（默认 `Serena`）。Key 只从环境变量读取，不要写进仓库。

## 怎么用

1. 在 Plugins 页面安装本 bundle（本地目录或打包后的 tgz）。
2. 新建会话，在智能体预设里选择「素材成片智能体」。
3. 把素材直接发给它，例如：`这是视频素材：……，请设计分镜、配音并渲染成片。`

示例成片在 `examples/fridge-cans/`（《冰箱里的罐头》，1920×1080 / 30fps / 39.3s），可以直接用 HyperFrames 打开、检查或重新渲染。
