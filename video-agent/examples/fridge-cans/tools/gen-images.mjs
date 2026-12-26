// 用 MaaS 的 qwen-image-3.0 生成《冰箱里的罐头》14 张绘本风分镜图。
// 运行：$env:MAAS_API_KEY="..."; node tools/gen-images.mjs [name...]
// Key 只从环境变量读取，不写入仓库。
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "img");
mkdirSync(outDir, { recursive: true });

const host = process.env.MAAS_HOST || "https://ws-xxq1qh5s2apgcjty.cn-beijing.maas.aliyuncs.com";
const key = process.env.MAAS_API_KEY;
if (!key) throw new Error("MAAS_API_KEY is not set");

const style =
  "彩铅与水粉绘本插画风格，柔和纸张纹理，手绘质感，低饱和色调，柔和自然光，16:9 横构图，无边框无水印。";

const shots = {
  "img01_yard_dusk":
    "傍晚的中国乡村农家小院，土黄色土墙，水泥地面，一把空竹椅，晾衣绳上搭着蓝布，一侧是虚掩的厨房木门，矮木桌上放着一部老式按键手机，手机屏幕亮着，显示大字「妈」。没有人。夕阳暖黄，安静。" + style,
  "img02_son_window":
    "城市出租屋窗边，30 岁左右的中国年轻男子，黑色短发，深灰色外套，坐在窗前把老式手机贴在耳边打电话，侧脸，窗外是灰蓝色城市傍晚，窗帘半拉，冷蓝色调，窗台上只有一只水杯和一本合着的书，没有烟、没有烟灰缸。" + style,
  "img02_grandma_kitchen":
    "中国农村老厨房，70 岁左右的奶奶，灰白短发低髻，藏蓝色碎花罩衫和棉布围裙，坐在小饭桌前，一手拿着老式手机贴在耳边笑着打电话，另一手扶着一碗饭，桌上有两碟简单小菜，暖黄色灯光，热气。" + style,
  "img03_yard_day":
    "白天的中国乡村农家小院，土黄色土墙，水泥地，一把空竹椅，一只行李箱立在地上，旁边矮木桌上压着一张手写纸条，纸条上写着中文「买菜去了」，字迹朴素，厨房木门虚掩，院里安静，没有人。" + style,
  "img04_fridge_hand":
    "一只手拉开一台老式奶油白色双门冰箱的门，冰箱门打开一条缝，冷白色的光从门缝里漫出来照在手背上，冰箱内隐约露出一排玻璃罐，家庭厨房昏暗暖色背景。" + style,
  "img04_fridge_inside":
    "老式冰箱内部，玻璃层架的最里面整齐摆着一排 6 只透明玻璃黄桃罐头，金色糖水，泡着黄桃瓣，旧牛皮纸标签，顶部一盏冷白色小灯照着，冰箱内壁冷白偏绿。" + style,
  "img05_cans_dates":
    "冰箱内一排黄桃罐头的特写，六只透明玻璃罐整齐排列，金色糖水和黄桃瓣，旧牛皮纸标签，标签上用铅笔写着日期：2021.10.2、2022.1.31、2023.10.1、2024.2.9、2025.10.3，最后一只标签空白，旁边靠着半截铅笔，冷白色冰箱灯光。" + style,
  "img06_notes":
    "冰箱门上的便签和台历特写，便签上写着「吃药」「关火」「钥匙」，还有一张画着一颗黄桃的便签，一张夹着的旧照片露出照片边缘，一只手的手指正点在那张画黄桃的便签上，暖光。" + style,
  "img07_boy_photo":
    "一张 2000 年代中国农村夏天的老照片：8 岁左右的中国男孩，白背心蓝短裤，坐在门槛上，怀里抱着一只透明玻璃黄桃罐头，用铝勺挖黄桃吃，阳光斑驳，院子老土墙，照片边缘泛黄。" + style,
  "img08_hands_jar":
    "一双老人的手，皮肤有皱纹，把一个新买的黄桃罐头推进冰箱最里面的一排罐头中间，玻璃罐互相轻轻靠着，牛皮纸标签上写着日期，冷白色冰箱内光，只拍到手和罐头，不拍脸。" + style,
  "img09_expired":
    "一只玻璃装黄桃罐头的特写，旧牛皮纸标签上有一行手写的中文日期「2022.6 过期」，罐子表面有一层薄灰，一根老人的手指正轻轻抹过灰尘，背景是冰箱层架和其他黄桃罐头，冷光。玻璃罐，不是金属罐。" + style,
  "img10_grandma_door":
    "中国乡村农家小院的院门口，70 岁的奶奶，灰白短发低髻，藏蓝色碎花罩衫，提着塑料袋买菜回来，袋里露出青菜和两罐黄桃罐头，她抬头看见院子里的儿子，先愣住然后惊喜地笑；30 岁的儿子站在院子另一边回头看她。暖色黄昏。" + style,
  "img11_table":
    "农家小院的矮木桌旁，30 岁的儿子正打开一罐黄桃罐头，用勺子挖出一块黄桃；奶奶坐在旁边，把一只碗轻轻推到他面前，慈爱地看他吃，桌上还有另外几罐黄桃和两碟小菜，暖色灯下，安静。" + style,
  "img12_fridge_deep":
    "冰箱最里面一排黄桃罐头的特写，六只透明玻璃罐，金色糖水黄桃，牛皮纸标签，冷白色灯光，景深很浅，前景和背景略微虚化，安静。" + style,
};

const only = process.argv.slice(2);
const names = only.length ? only : Object.keys(shots);

async function gen(name, prompt) {
  const res = await fetch(`${host}/compatible-mode/v1/images/generations`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: "qwen-image-3.0", prompt, n: 1, size: "1920x1080" }),
  });
  if (!res.ok) throw new Error(`image ${res.status}: ${(await res.text()).slice(0, 400)}`);
  const data = await res.json();
  const url = data?.data?.[0]?.url;
  if (!url) throw new Error("no url in " + JSON.stringify(data).slice(0, 300));
  const img = await fetch(url);
  if (!img.ok) throw new Error("download " + img.status);
  const file = join(outDir, name + ".png");
  writeFileSync(file, Buffer.from(await img.arrayBuffer()));
  console.log(`${name} ok`);
}

for (const name of names) {
  if (!shots[name]) throw new Error("unknown shot " + name);
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await gen(name, shots[name]);
      break;
    } catch (err) {
      console.log(`${name} attempt ${attempt} failed: ${err.message}`);
      if (attempt === 2) process.exitCode = 1;
    }
  }
}
