import { CardScene } from './scene.js';
import { TiltInput } from './input.js';
import { CamEnv, findEyes } from './extras.js';
import { demoScene } from './art.js';
import { processArt, coverCanvas, frameCanvas, preparedMaps, AW, AH } from './process.js';
import * as THREE from 'three';

// ---------------- 选项 ----------------
const OPT = {
  rarity: { label: '稀有度', items: [['N', 'N 普通'], ['R', 'R 稀有'], ['SR', 'SR 史诗'], ['SSR', 'SSR 传说']], w: [50, 30, 15, 5] },
  material: { label: '材质', items: [['matte', '黑金'], ['holo', '珠光'], ['metal', '古金拉丝'], ['crystal', '水晶']] },
  style: { label: '卡框', items: [['classic', '古典'], ['scifi', '科幻'], ['minimal', '极简']] },
  element: { label: '元素', items: [['none', '无'], ['fire', '火'], ['water', '水'], ['thunder', '雷'], ['ice', '冰']] },
  foilPattern: { label: '暗纹', items: [['guilloche', '扭索纹'], ['waves', '波纹'], ['stars', '星空'], ['ice', '碎冰'], ['scales', '鳞片']] },
  weather: { label: '天气', items: [['clear', '晴'], ['rain', '雨']], w: [85, 15] },
};
const FX = [
  ['breakout', '破框而出'], ['thick', '人物厚度'], ['shadow', '真实投影'], ['rim', '轮廓光'],
  ['dof', '背景虚化'], ['daynight', '倾斜换时间'], ['beam', '体积光'], ['dust', '浮尘'],
  ['sway', '微动'], ['eyes', '眼睛跟随'], ['glass', '玻璃覆膜'], ['sweep', '扫光'],
  ['foil', '隐纹'], ['dispersion', '虹彩色散'], ['gold', '金丝镶嵌'], ['runes', '夜光符文'],
  ['burn', '燃烧边缘'], ['ripple', '触摸涟漪'],
];
const ELC = { fire: '炎焰赤烬煌', water: '澜潮汐渊漪', thunder: '雷霆震鸣电', ice: '霜雪凛晶寒', none: '星月光风灵' };
const NOUN = ['守望者', '旅人', '歌者', '行者', '骑士', '巫女', '猎手', '使徒', '君王', '信使', '游侠', '织梦者'];
const DESC = {
  fire: ['以余烬为誓，于黎明前点燃最后一盏灯。', '火光所至之处，阴影无处藏身。', '心跳与烈焰同频，从不退后半步。'],
  water: ['潮起时归来，潮落时远行。', '深海的回声里，藏着失落之城的名字。', '一滴雨，也能映出整片天空。'],
  thunder: ['云层之上，雷霆为它让路。', '一瞬的光，劈开千年的夜。', '当天空低吼，便是它启程的号角。'],
  ice: ['沉睡于永冬之境，呼吸皆成霜花。', '冰封的不是时间，是不愿醒来的梦。', '寒光一闪，万物静默。'],
  none: ['在星与星之间，独自守望。', '风经过的地方，都留下了它的名字。', '看见它的人，会记住那一瞬的光。'],
};
const TOTAL = { N: 999, R: 500, SR: 200, SSR: 50 };
const STAT = { N: [800, 1500], R: [1400, 2200], SR: [2100, 2900], SSR: [2800, 4000] };
const LOCKS = [['rarity', '稀有度'], ['material', '材质'], ['style', '卡框'], ['element', '元素'], ['foilPattern', '暗纹'], ['weather', '天气'], ['text', '名字和描述'], ['stats', '攻守数值'], ['fx', '特效组合']];

const pick = a => a[Math.floor(Math.random() * a.length)];
const wpick = (items, w) => { if (!w) return pick(items)[0]; let s = w.reduce((a, b) => a + b, 0), r = Math.random() * s; for (let i = 0; i < items.length; i++) { r -= w[i]; if (r <= 0) return items[i][0]; } return items[0][0]; };
const stat = r => { const [a, b] = STAT[r]; return a + Math.round(Math.random() * (b - a) / 50) * 50; };
const label = (k, v) => OPT[k].items.find(i => i[0] === v)?.[1] || v;

function rollName(el) { return pick([...ELC[el]]) + pick(['翼', '影', '羽', '歌', '刃', '瞳', '冠', '魂']) + '·' + pick(NOUN); }
// 克制：基础质感每张都有，点睛效果按稀有度只挑一两个
function rollFx(r) {
  const p = (x) => Math.random() < x;
  const fx = {
    breakout: r === 'SSR' || (r === 'SR' && p(.4)),
    burn: r === 'SSR' && p(.08),
    thick: true, shadow: true, rim: true, dof: true, sway: true, eyes: true, glass: true, ripple: true,
    sweep: p(.7), daynight: false, beam: false, dust: false, foil: false, dispersion: false, gold: false, runes: false,
  };
  const accents = ['foil', 'foil', 'gold', 'gold', 'dust', 'beam', 'runes', 'dispersion'];
  const n = { N: p(.5) ? 1 : 0, R: 1, SR: p(.5) ? 2 : 1, SSR: 2 }[r];
  for (let i = 0; i < n; i++) fx[pick(accents)] = true;
  return fx;
}

const state = {
  mode: 'random', locks: new Set(),
  cfg: {
    rarity: 'SSR', material: 'matte', style: 'classic', element: 'none', foilPattern: 'guilloche', weather: 'clear',
    name: '永夜·不归', desc: '有些故事，只在夜里发生。', atk: 3200, def: 2650, serial: 'No.007 / 050',
    fx: Object.fromEntries(FX.map(([k]) => [k, true])),
  },
};
Object.assign(state.cfg.fx, { burn: false, dust: false, beam: false, daynight: false, runes: false, dispersion: false });

function roll(all = false) {
  const c = state.cfg, L = all ? new Set() : state.locks;
  if (!L.has('rarity')) c.rarity = wpick(OPT.rarity.items, OPT.rarity.w);
  if (!L.has('material')) c.material = wpick(OPT.material.items, [32, 28, 25, 15]);
  if (!L.has('style')) c.style = wpick(OPT.style.items);
  if (!L.has('element')) c.element = wpick(OPT.element.items, [44, 14, 14, 14, 14]);
  if (!L.has('foilPattern')) c.foilPattern = wpick(OPT.foilPattern.items, [36, 22, 16, 13, 13]);
  if (!L.has('weather')) c.weather = wpick(OPT.weather.items, OPT.weather.w);
  if (!L.has('text')) { c.name = rollName(c.element); c.desc = pick(DESC[c.element]); }
  if (!L.has('stats')) { c.atk = stat(c.rarity); c.def = stat(c.rarity); }
  const tot = TOTAL[c.rarity]; c.serial = `No.${String(1 + Math.floor(Math.random() * tot)).padStart(3, '0')} / ${String(tot).padStart(3, '0')}`;
  if (!L.has('fx')) c.fx = rollFx(c.rarity);
}

// ---------------- 界面 ----------------
const $ = (s, el = document) => el.querySelector(s);
const ICON = {
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  unlock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 7.7-1.5"/></svg>',
};
const canvas = $('#c');
let scene;
try { scene = new CardScene(canvas); }
catch (e) {
  console.error(e);
  $('#busy').classList.add('on'); $('#busy').classList.remove('spin');
  $('#busyTxt').textContent = '这个浏览器没法开启 3D 显示（WebGL）。换 Chrome、Safari 或 Edge 的最新版再打开试试。';
  window.__nogl = 1;
  throw e;
}
{ const v = $('#ver'); const upd = () => { if (v) v.textContent = `版本 ${__BUILD__} · ${({ high: '高画质', mid: '标准画质', low: '省电画质' })[scene.tierName] || ''}${scene.vtfOK === false ? ' · 兼容模式' : ''}`; }; upd(); setInterval(upd, 3000); }
// 卡要居中在底部玻璃控件上方；打开设置时跟着平滑上移
scene.insetFn = () => {
  const H = window.innerHeight; let top = H;
  for (const e of [$('.dock .actions'), $('.dock .caption')]) {
    if (!e || !e.offsetHeight) continue;
    const ty = parseFloat((getComputedStyle(e).translate || '').split(' ')[1]) || 0;
    top = Math.min(top, e.getBoundingClientRect().top - ty);
  }
  const open = document.body.classList.contains('open'), wide = window.innerWidth >= 900;
  if (open && !wide) {
    const p = $('.panel'); top = Math.min(top, H - (parseFloat(getComputedStyle(p).bottom) || 0) - p.offsetHeight);
  }
  return [Math.max(0, H - top + 12), open && wide ? 420 : 0];
};
new MutationObserver(() => { scene.insetT = scene.insetFn(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
scene.resize();
const input = new TiltInput($('#stage'), { onTap: (x, y) => scene.addRipple(x, y) });
const cam = new CamEnv();
let current = null, eyesFor = null, busy = false;

function buildPanel() {
  // 随机页：锁定列表
  const lockList = $('#locks');
  lockList.innerHTML = LOCKS.map(([k, n]) => `<button class="lockrow" data-k="${k}"><span class="lk-n">${n}</span><span class="lk-v"></span><span class="lk-i"></span></button>`).join('');
  lockList.querySelectorAll('.lockrow').forEach(b => b.onclick = () => { const k = b.dataset.k; state.locks.has(k) ? state.locks.delete(k) : state.locks.add(k); refreshPanel(); });
  // 自定义页
  const cust = $('#custom');
  let h = '';
  for (const k in OPT) h += `<div class="grp"><div class="gl">${OPT[k].label}</div><div class="seg" data-k="${k}">${OPT[k].items.map(([v, n]) => `<button data-v="${v}">${n}</button>`).join('')}</div></div>`;
  h += `<div class="grp"><div class="gl">文字</div><div class="txt">
    <label><span>名字</span><input id="t-name" maxlength="9"></label>
    <label class="wide"><span>描述</span><input id="t-desc" maxlength="36"></label>
    <label><span>攻</span><input id="t-atk" type="number" inputmode="numeric" min="0" max="9999" step="50"></label>
    <label><span>守</span><input id="t-def" type="number" inputmode="numeric" min="0" max="9999" step="50"></label></div></div>`;
  h += `<div class="grp"><div class="gl">特效</div><div class="fxg">${FX.map(([k, n]) => `<button data-fx="${k}">${n}</button>`).join('')}</div></div>`;
  cust.innerHTML = h;
  cust.querySelectorAll('.seg').forEach(s => s.querySelectorAll('button').forEach(b => b.onclick = () => {
    const k = s.dataset.k; state.cfg[k] = b.dataset.v;
    if (k === 'rarity') { const tot = TOTAL[b.dataset.v]; state.cfg.serial = `No.${String(1 + Math.floor(Math.random() * tot)).padStart(3, '0')} / ${String(tot).padStart(3, '0')}`; }
    state.locks.add(k === 'name' ? 'text' : k); apply();
  }));
  cust.querySelectorAll('[data-fx]').forEach(b => b.onclick = () => { const k = b.dataset.fx; state.cfg.fx[k] = !state.cfg.fx[k]; state.locks.add('fx'); apply(); });
  const bindTxt = (id, key, num) => { const el = $(id); el.oninput = () => { state.cfg[key] = num ? Math.max(0, Math.min(9999, parseInt(el.value || '0', 10))) : el.value.trim() || ' '; state.locks.add(num ? 'stats' : 'text'); applySoon(); }; };
  bindTxt('#t-name', 'name'); bindTxt('#t-desc', 'desc'); bindTxt('#t-atk', 'atk', true); bindTxt('#t-def', 'def', true);
}

const RNAME = { SSR: '传说', SR: '史诗', R: '稀有', N: '普通' };
// 标签上的条码：由编号算出来，每张卡不一样
function barcode(str) {
  let a = [...str].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) | 0, 7), x = 0, out = '';
  const rnd = () => { a = (a * 1103515245 + 12345) | 0; return ((a >>> 16) & 32767) / 32767; };
  while (x < 118) { const w = rnd() < .6 ? 1 : rnd() < .7 ? 2 : 3; out += `<rect x="${x}" y="0" width="${w * .9}" height="22"/>`; x += w + (rnd() < .6 ? 1.2 : 2.4); }
  return out;
}
function refreshPanel() {
  const c = state.cfg;
  document.body.dataset.mode = state.mode;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.m === state.mode));
  const val = {
    rarity: label('rarity', c.rarity), material: label('material', c.material), style: label('style', c.style), element: label('element', c.element),
    foilPattern: label('foilPattern', c.foilPattern), weather: label('weather', c.weather), text: c.name, stats: `攻 ${c.atk} · 守 ${c.def}`,
    fx: `${FX.filter(([k]) => c.fx[k]).length} / ${FX.length} 种`,
  };
  document.querySelectorAll('.lockrow').forEach(b => {
    const k = b.dataset.k, on = state.locks.has(k);
    b.classList.toggle('locked', on); b.querySelector('.lk-v').textContent = val[k];
    b.querySelector('.lk-i').innerHTML = on ? ICON.lock : ICON.unlock;
  });
  document.querySelectorAll('#custom .seg').forEach(s => s.querySelectorAll('button').forEach(b => b.classList.toggle('on', state.cfg[s.dataset.k] === b.dataset.v)));
  document.querySelectorAll('#custom [data-fx]').forEach(b => b.classList.toggle('on', !!c.fx[b.dataset.fx]));
  const set = (id, v) => { const el = $(id); if (document.activeElement !== el) el.value = v; };
  set('#t-name', c.name); set('#t-desc', c.desc); set('#t-atk', c.atk); set('#t-def', c.def);
  $('#rollBtn .rb-sub').textContent = state.locks.size ? `已锁定 ${state.locks.size} 项` : '全部随机';
  $('#rarityBadge').textContent = c.rarity; document.body.dataset.r = c.rarity;
  $('#serialTxt').textContent = c.serial; $('#lhGrade').textContent = c.rarity; $('#lhWord').textContent = RNAME[c.rarity];
  $('#lhName').textContent = c.name; $('#lhSerial').textContent = c.serial; $('#lhBar').innerHTML = barcode(c.serial + c.name);
}

// 卡框文字要等字体就绪再画，不然会先闪一下默认字体
async function fontsFor(text) {
  if (!document.fonts) return;
  const t = text + '攻守No.0123456789/·';
  const ps = [document.fonts.load(`900 64px "Noto Serif SC"`, t), document.fonts.load(`500 31px "Noto Serif SC"`, t), document.fonts.load(`700 44px "Cinzel"`, 'ATKDEF0123456789No./ ')];
  await Promise.race([Promise.allSettled(ps), new Promise(r => setTimeout(r, 2500))]);
}
let applyTimer = 0, applySeq = 0;
function applySoon() { clearTimeout(applyTimer); applyTimer = setTimeout(apply, 220); refreshPanel(); }
async function apply() {
  const seq = ++applySeq;
  refreshPanel();
  const c = state.cfg;
  await fontsFor(c.name + c.desc);
  if (seq !== applySeq) return;
  scene.applyConfig(structuredClone(c));
  maybeEyes();
}

async function maybeEyes() {
  if (!state.cfg.fx.eyes || !current || eyesFor === current) return;
  const art = current; eyesFor = art;
  const e = await findEyes(art.res.art);
  if (art !== current) return;
  scene.eyes = e; if (e) scene.applyConfig(scene.cfg);
}

// ---------------- 读图 ----------------
const overlay = $('#busy'), busyTxt = $('#busyTxt'), ring = $('#ringFg');
function showBusy(t, p = null) {
  overlay.classList.add('on'); busyTxt.textContent = t;
  ring.style.strokeDashoffset = p == null ? 0 : (1 - p) * 163;
  overlay.classList.toggle('spin', p == null);
}
async function useArt(canvasArt, opts = {}) {
  busy = true; const dl = {};
  try {
    const res = await processArt(canvasArt, {
      depth: opts.depth, matte: opts.matte, onStage: (s, p, total) => {
        if (s === 'download' || s === 'download2') {
          dl[s] = { p, t: total || dl[s]?.t || 0 };
          const a = dl.download || { p: 0, t: 0 }, b = dl.download2 || { p: 0, t: 0 };
          const T = a.t + b.t, P = T ? (a.p * a.t + b.p * b.t) / T : (a.p + b.p) / 2;
          if (P < .999) { showBusy(`第一次使用，正在下载识别模型 ${Math.round(P * 100)}%${T ? `（约 ${Math.round(T / 1048576)}MB，之后不用再下）` : ''}`, P); return; }
        }
        const downloading = Object.values(dl).some(v => v.p < .999);
        if (downloading) return;
        if (s === 'depth') showBusy('正在分析远近关系');
        else if (s === 'mask') showBusy('正在把人物和背景分开');
        else if (s === 'fill') showBusy('正在补全人物后面的背景');
      },
    });
    current = { res }; eyesFor = null; scene.eyes = null;
    scene.setArt(res, { video: opts.video || null, xf: opts.xf || [1, 1, 0, 0] });
    await apply();
    if (!opts.silent) scene.play({ intro: true, onEnd: () => reveal(state.cfg.rarity) });
    if (res.depthSource === 'quick' && !opts.depth) toast('立体分析模型没能加载，先用了简化的深度，网络好时再传一次会更立体');
  } catch (e) { console.error(e); toast('这张图没能处理好，换一张试试'); }
  overlay.classList.remove('on'); busy = false;
}

async function onFile(file) {
  if (!file || busy) return;
  if (scene.flipTarget) scene.flip();
  if (file.type.startsWith('video/')) {
    const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.crossOrigin = 'anonymous';
    v.src = URL.createObjectURL(file);
    showBusy('正在读取视频');
    await new Promise((ok, bad) => { v.onloadeddata = ok; v.onerror = bad; }).catch(() => null);
    if (!v.videoWidth) { overlay.classList.remove('on'); toast('这个视频格式浏览器打不开，换成 MP4 试试'); return; }
    v.currentTime = Math.min(.1, (v.duration || 1) / 2); await new Promise(r => { v.onseeked = r; setTimeout(r, 800); });
    const { canvas: cc, xf } = coverCanvas(v, v.videoWidth, v.videoHeight, AW, AH);
    await useArt(cc, { video: v, xf });
    v.play().catch(() => { });
    return;
  }
  showBusy('正在读取图片');
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch { try { const img = new Image(); img.src = URL.createObjectURL(file); await img.decode(); bmp = img; } catch { overlay.classList.remove('on'); toast('这张图片打不开，换一张试试'); return; } }
  const { canvas: cc } = frameCanvas(bmp, bmp.width || bmp.naturalWidth, bmp.height || bmp.naturalHeight);
  await useArt(cc);
}

let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 4200); }

// ---------------- 事件 ----------------
buildPanel();
$('#file').onchange = (e) => { onFile(e.target.files[0]); e.target.value = ''; };
$('#upBtn').onclick = () => $('#file').click();
$('#rollBtn').onclick = () => {
  if (busy || (scene.deal && !scene.deal.intro && !scene.deal.midDone)) return;
  if (scene.flipTarget) { scene.flip(); $('#flipBtn').classList.remove('on'); }
  roll(); pulse(); hideHint();
  scene.play({ onMid: () => apply(), onEnd: () => reveal(state.cfg.rarity) });
};
document.querySelectorAll('.tab').forEach(t => t.onclick = () => { state.mode = t.dataset.m; refreshPanel(); });
$('#flipBtn').onclick = () => { scene.flip(); $('#flipBtn').classList.toggle('on', !!scene.flipTarget); };
$('#sheetHandle').onclick = () => document.body.classList.toggle('open');
const gyroBtn = $('#gyroBtn');
if (matchMedia('(pointer: coarse)').matches && 'DeviceOrientationEvent' in window) gyroBtn.hidden = false;
gyroBtn.onclick = async () => {
  if (input.gyro) { input.recenter(); toast('已把现在的角度设为正面'); return; }
  const r = await input.enableGyro();
  if (r === 'ok') { gyroBtn.classList.add('on'); gyroBtn.querySelector('span').textContent = '回正'; toast('转动手机看看，点“回正”可以重设正面角度'); }
  else if (r === 'denied') toast('没有拿到体感权限，可以用手指拖动卡片来倾斜');
  else toast('这台设备没有体感数据，可以用手指拖动卡片来倾斜');
};
const camBtn = $('#camBtn');
if (!navigator.mediaDevices?.getUserMedia) camBtn.hidden = true;
camBtn.onclick = async () => {
  if (cam.stream) { cam.stop(); scene.setCamEnv(null); camBtn.classList.remove('on'); return; }
  try { const t = await cam.start(); scene.setCamEnv(t); camBtn.classList.add('on'); toast('金属边框会映出你身边的环境，画面只在本机使用，不上传不保存'); }
  catch { toast('没有拿到摄像头权限，镜面反射没打开'); }
};
const stage = $('#stage');
stage.addEventListener('dragover', e => { e.preventDefault(); document.body.classList.add('drag'); });
stage.addEventListener('dragleave', () => document.body.classList.remove('drag'));
stage.addEventListener('drop', e => { e.preventDefault(); document.body.classList.remove('drag'); onFile(e.dataTransfer.files[0]); });
// 抽到 SR / SSR 时，画面中央落下一枚评级标签
let revealT = 0;
function reveal(r) {
  if (r !== 'SSR' && r !== 'SR') return;
  const el = $('#reveal'); el.dataset.r = r;
  el.querySelector('.rv-r').textContent = r; el.querySelector('.rv-s').textContent = RNAME[r];
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  clearTimeout(revealT); revealT = setTimeout(() => el.classList.remove('on'), 2600);
}
function hideHint() { document.body.classList.add('hinted'); }
['pointermove', 'touchstart', 'deviceorientation'].forEach(e => window.addEventListener(e, () => setTimeout(hideHint, 1800), { once: true, passive: true }));
function pulse() { const b = $('#rollBtn'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); }
scene.onTier = (t) => console.info('画质自动调整为', t);

// ---------------- 循环 ----------------
let last = performance.now(), paused = false, manual = false;
function loop(now) {
  const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = Math.max(last, now);
  if (!paused && !manual) {
    scene.camDark = cam.update(dt);
    scene.frame(dt, input.update(dt));
  }
  requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', () => { paused = document.hidden; last = performance.now(); });

// 测试用钩子
window.__debug = {
  scene, state, input,
  ready: false,
  setTilt(x, y) { input.override = new THREE.Vector2(x, y); },
  set(p) { const fx = { ...state.cfg.fx, ...(p.fx || {}) }; Object.assign(state.cfg, p); state.cfg.fx = fx; return apply(); },
  roll() { roll(true); return apply(); },
  manual(on = true) { manual = on; scene.autoQ = !on; scene.dealClamp = on ? 10 : 1 / 30; },
  finish() { if (scene.deal) { scene.deal.t = scene.deal.dur; scene.frame(0.0001, input.update(0.0001)); } },
  advance(s, steps = 1) { for (let i = 0; i < steps; i++) { const dt = s / steps; scene.frame(dt, input.update(dt)); } },
  quality(t) { scene.setQuality(t); scene.applyConfig(scene.cfg); },
  useArt, onFile,
};

(async () => {
  showBusy('正在准备');
  try {
    if (document.fonts) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]);
    // 首页展示卡：图、遮罩、深度都是事先算好的，打开就能看
    const load = (u) => new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = u; });
    try {
      const [img, mi, di] = await Promise.all([load('./showcase.jpg'), load('./showcase_m.png'), load('./showcase_d.png')]);
      // 展示图左边有标题字，整体往右挪一点，倾斜时字也不被画框切掉
      const SHIFT = .035;
      const maps = preparedMaps(mi, di, SHIFT);
      await useArt(frameCanvas(img, img.naturalWidth, img.naturalHeight, { shift: SHIFT }).canvas, { ...maps, silent: true });
    } catch (e) {
      const d = demoScene(AW, AH);
      await useArt(d.canvas, { depth: { d: d.depth, w: d.w, h: d.h }, silent: true });
    }
  } catch (e) { console.error(e); showBusy('出了点问题：' + (e && e.message || e)); return; }
  window.__debug.ready = true;
  // 开场：灯慢慢亮起，卡从暗处转身浮上来
  scene.introK = 0; scene.play({ intro: true, fade: true, onEnd: () => reveal(state.cfg.rarity) });
  document.body.classList.add('ready');
  last = performance.now();
  requestAnimationFrame(loop);
})();
