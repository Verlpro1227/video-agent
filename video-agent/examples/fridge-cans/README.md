# 《冰箱里的罐头》— 成片工程

素材成片智能体的验收样例：一段 12 句的旁白素材，做成了 39.3 s 的绘本风短片。

## 规格

- 画幅：1920×1080，30 fps
- 时长：39.3 s（1179 帧）
- 声音：中文女声旁白（qwen3-tts-flash / Serena）+ 钢琴 BGM（Heartbreaking — Kevin MacLeod，CC BY 4.0）
- 成片：`out/fridge-cans.mp4`

## 文件

| 文件 | 内容 |
| --- | --- |
| `index.html` | 根合成：12 个场景 + 字幕层 + 12 句旁白 + BGM |
| `compositions/s01.html` … `s12.html` | 逐镜场景（缓推 / 横移 / 叠化 / 结尾片名） |
| `compositions/captions.html` | 字幕层，`data-track-kind="captions"` |
| `assets/img/` | 14 张分镜插画 |
| `assets/voice/` | 12 句旁白（原件 + trim 后），`manifest.json` 记录文本与时长 |
| `assets/bgm/bed.wav` | 旁白闪避后的 BGM 床 |
| `assets/fonts/` | 霞鹜文楷子集 + 字体授权文件 |
| `tools/build-comps.mjs` | 重新生成场景与根合成（改分镜时间就改它） |
| `tools/tts.mjs` | 逐句调用 MaaS 生成旁白（从环境变量读 Key） |
| `tools/gen-images.mjs` | 调用 MaaS 图像模型生成分镜插画 |
| `tools/normalize-audio.mjs` | 旁白与 BGM 响度归一 |

## 继续改

```powershell
node tools/build-comps.mjs      # 改完分镜时间后重新生成场景
hyperframes check --json         # 必须 0 error
hyperframes snapshot --at 1,4,8  # 截帧看效果
hyperframes render --quality delivery -o out/fridge-cans.mp4
```

`STORYLINES.md`、`SPEC.md`、`STORYBOARD.md` 是分镜的原始文档，`build-comps.mjs` 里是它们的落地时间轴。
