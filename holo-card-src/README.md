# 立体卡牌（2.5D 全息卡）

上传一张图片（或短视频），自动变成一张会随手机倾斜、鼠标移动而立体变化的全息卡牌。

- 远近关系由浏览器本地运行的 AI 深度模型（Depth Anything V2）估算，图片不会上传到任何服务器。
- 第一次使用会下载约 25MB 的模型，之后浏览器会缓存。
- 支持随机抽卡（可锁定任意项再重抽）和完全自定义。

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build      # 输出到 dist/
```

## 部署

构建产物放在 Claude-Code 仓库的 `public/holo-card/` 里，推送到 main 后由该仓库的 GitHub Actions 自动发布。

## 文件说明

- `src/scene.js`：3D 场景、模板窗口、玻璃覆膜、泛光
- `src/shaders.js`：全部着色器（卡框材质、深度位移、光照、天气、粒子）
- `src/process.js`：深度估算、主体分离、背景补全
- `src/art.js`：卡框、文字、卡背的贴图
- `src/input.js`：鼠标、触摸、陀螺仪
- `src/extras.js`：前置摄像头环境反射、眼睛识别
- `src/main.js`：界面、随机与自定义
