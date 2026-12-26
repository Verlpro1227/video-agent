// Registers this bundle's two skills into the preset's scope.
import { readFileSync } from "node:fs";

export const name = "video-agent-skills";
export const inject = ["skills"];

const SKILLS = [
  {
    name: "video-storyboard",
    description:
      "Turn written material into a voiced HyperFrames video: storyboard design and iteration, TTS narration, asset preparation, check, review and render. Use when the user gives a script, story or notes and asks for a video.",
    content: readFileSync(new URL("./assets/skills/video-storyboard.md", import.meta.url), "utf8"),
    source: "bundled",
    invocation: { modelInvocable: true, userInvocable: true },
  },
  {
    name: "maas-tts",
    description:
      "Generate Chinese voiceover narration with Alibaba Cloud Model Studio (MaaS) qwen3-tts-flash and trim/normalize the lines for HyperFrames. Use when a video needs TTS narration from a supplied MaaS endpoint and key.",
    content: readFileSync(new URL("./assets/skills/maas-tts.md", import.meta.url), "utf8"),
    source: "bundled",
    invocation: { modelInvocable: true, userInvocable: true },
  },
];

export function apply(ctx) {
  for (const skill of SKILLS) {
    ctx.skills.register(skill);
  }
}
