---
name: maas-tts
description: Generate Chinese voiceover narration with Alibaba Cloud Model Studio (MaaS) qwen3-tts-flash and trim/normalize the lines for HyperFrames. Use when a video needs TTS narration from a supplied MaaS endpoint and key.
---

# 用阿里云 MaaS 的 qwen3-tts-flash 做旁白

## 接口

- Host：`https://ws-xxq1qh5s2apgcjty.cn-beijing.maas.aliyuncs.com`（也可用环境变量 `MAAS_HOST` 覆盖）
- 端点：`POST {host}/api/v1/services/aigc/multimodal-generation/generation`
- 请求体：
  ```json
  {
    "model": "qwen3-tts-flash",
    "input": { "text": "……", "voice": "Serena", "language_type": "Chinese" }
  }
  ```
- 认证：`Authorization: Bearer $env:MAAS_API_KEY`
- 返回：`output.audio.url`，再下载音频。
- 模型/音色可用环境变量 `TTS_VOICE` 覆盖，默认 `Serena`。
- 同一个 MaaS 应用还提供图像生成：`POST {host}/compatible-mode/v1/images/generations`（`model: "qwen-image-3.0"`，`size: "1920x1080"`）。

## Key 不要写进仓库

- 只从环境变量读：`MAAS_API_KEY`。不要打印、不要提交、不要写进 `.env` 之外的任何文件。
- 仓库里要放 `.gitignore`，忽略 `.env`、`*.key`、音频临时文件。
- 每次生成前检查变量是否已设置：`Test-Path env:MAAS_API_KEY`。

## 逐句生成（推荐做法）

1. 先把旁白按停顿标记拆成逐句，一句一个文件，存到 `assets/voice/line-NN.wav`。
2. 一句一请求：请求失败会只影响这一句，不用整篇重来。
3. 生成后读时长，写 `assets/voice/manifest.json`：`{ voice, model, lines: [{ id, text, file, duration }] }`。
4. 把每句音频裁掉首尾静音，得到稳定的起播时间（例如 FFmpeg `silenceremove` 或按 `silencedetect` 结果裁切）；再归一响度，旁白约 -16 LUFS、BGM 约 -20 LUFS。
5. 在 `index.html` 里用 `<audio>` 挂载，`data-start` 按「上一句结束 + 停顿」排；每句必须 `id`，时长用 `data-duration` 对齐。

## 校验

- 用 FFprobe 核对每句时长和采样率（一般 44.1 kHz、单声道、pcm_s16le）。
- 随机抽 2–3 句听一下，确认没有截头去尾。
- 若某句读错字（多音字、错词），只重生成那一句。

## 命令提示

```powershell
$env:MAAS_API_KEY = "..."    # 只在当前会话设置
node tools/tts.mjs            # 逐句生成
node tools/normalize-audio.mjs
```
