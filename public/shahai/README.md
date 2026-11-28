# 沙海枪魂 · 卡通第一人称肉鸽射击

Three.js 做的卡通风第一人称肉鸽（roguelite）射击网页游戏，敌人、武器、刀和玩家模型用 Blender 脚本生成。
线上地址：https://lloydgarmadonxxxxxx.github.io/Claude-Code/shahai/

## 两种模式
- **开始冒险（单人）**：四关 + 商人 + 卷轴 + 轮回，终关打巨像。
- **联机对战（红蓝团队死斗）**：一人点「创建房间」拿到 4 位房间码，朋友点「加入」输入房间码。房主选击杀目标、时长、场景后开战。
  联机用 PeerJS（WebRTC 点对点，PeerJS 公共信令服务器），不需要自己的服务器；必须在 https 网页（本 GitHub Pages）或本地打开才能联网。

## 操作
WASD 移动 · 鼠标瞄准/开火 · 右键开镜 · Shift 闪避 · C/Ctrl 滑铲 · 空格跳 · 1/2/滚轮 换枪 · V/3 切刀 · Y 把玩/转刀
Q 雷 · E 大招（单人）· Tab 计分板（联机）· Esc 菜单
冲刺中挥刀 = 疾风斩，疾风斩后 0.45 秒内再挥刀 = 回旋斩。

`index.html` 是打包好的单文件（代码和模型都在里面），Vite 构建时原样复制到 `dist/shahai/`。
