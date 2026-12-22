# 码上开花 · QR Grove（v3，2026-12-22）

静态页面，不用打包，放到任何网页空间都能开。

- `index.html` / `style.css` / `app.js`：界面、输入、保存、分享
- `world.js`：3D 画面和「码 ⇄ 树」的时间线；`shaders.js`：天空云海、草地、叶子等着色器
- `tree.js` / `prep.js` / `tree-worker.js`：长树（樱、樟、枫、雪松）、种草、排好起飞位置，都在后台线程算；`island.js`：浮岛和署名 Kɪɴɢ
- `seasons.js`：四季颜色；`qr.js`：生成、画、识别二维码；`glyphs.js`：标题的像素字
- 分享链接格式没变：`#c=内容(base64url)&s=季节`

用到的开源库：three.js（MIT）、qrcode-generator（MIT）、jsQR（Apache-2.0）；像素字形取自 GNU Unifont（SIL OFL 1.1）。
