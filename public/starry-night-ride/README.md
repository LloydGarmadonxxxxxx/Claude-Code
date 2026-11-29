# 星夜骑行 · Nuit Étoilée

骑着自行车穿过梵高《星月夜》（1889，公有领域）里的小镇：收集漂浮的星光，送到教堂尖塔下，点亮夜空中的 11 颗星。
线上地址：https://lloydgarmadonxxxxxx.github.io/Claude-Code/starry-night-ride/

这个文件夹不需要构建：`index.html` 通过 importmap 从 jsDelivr 加载 three.js r160（固定版本），游戏代码都在 `index.html` 里。
Vite 构建时 `public/` 里的文件会原样复制到 `dist/starry-night-ride/`。

| 文件 | 内容 |
| --- | --- |
| `index.html` | 游戏本体（渲染、物理、界面、音效） |
| `assets.js` | Blender 建的模型（骑手、自行车、教堂、6 种房子、柏树、灌木、路灯、栅栏），meshopt 压缩后 base64 内嵌 |
| `sky.jpg` `moon.png` `cypress.jpg` `fill.jpg` `painting.jpg` | 从原画切出的天空、月亮、柏树笔触、笔触纹理、标题页底图 |

操作：A/D 转向 · W 按住冲刺 · S 按住刹车 · Space 跳跃 · F 飞行（Space 升 / Shift 降）· E(+W/S/A/D) 空翻侧翻 · Q 超人 · R 踢腿 · T 电影镜头 · B 车铃 · H 隐藏界面 · Esc 暂停。也支持手柄和手机触屏。

本地预览：在本文件夹运行 `python3 -m http.server`，打开 http://localhost:8000/

调试：控制台里的 `window.__debug` 提供 `advance(秒)`、`P`（骑手状态）、`S`（得分状态）、`press(按键)`、`toggleFly()`。
