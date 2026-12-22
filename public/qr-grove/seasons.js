// 四季的颜色。所有东西（天空、云海、草、土、叶子、界面）都从这里取色，
// 换季节时数字之间慢慢过渡，天色和地面是连着变的。
// code / finder 是二维码里要被扫到的深色，必须足够深。
export const SEASONS = {
  spring: {
    key: 'spring', zh: '春', tree: 'cherry',
    code: ['#b0245f', '#7d1f63'], finder: '#8d1a55', paper: '#fffdfb',
    sky: ['#2f7fdc', '#74b8f0', '#d3ebf8'], haze: '#e6eef8', abyss: '#86bdec',
    cloud: ['#fffdfa', '#f3eefb', '#b9c4ea', '#8fb4e6'],
    sunCol: '#fff4dc', sunAt: [-0.30, 0.50], sunGlow: 0.75, night: 0, aurora: 0, cover: 0.45,
    light: [-0.42, 0.95, 0.62], sun: [1.08, 1.04, 0.99], shade: [0.62, 0.62, 0.86],
    leaf: ['#b0689f', '#ee9cc0', '#ffd0df', '#fff4f5'], alt: '#ffffff',
    bark: ['#3a2430', '#8f6256'], grass: ['#4c9a3f', '#82c84b', '#c8ea74'],
    dirt: ['#8d5637', '#c98a57'], stone: ['#8b8798', '#bdb8c4'], root: '#a97f56',
    flowers: ['#ffffff', '#ffd94f', '#ff9fc0'], flowerAmt: 1, snow: 0,
    fall: ['#ffdbe7', '#ffb9d0'], fallAmt: 1,
    ui: { ink: '#17243d', soft: 'rgba(23,36,61,.72)', face: '#ffffff', on: '#17243d', line: 'rgba(23,36,61,.16)', key: '#b0245f', keyOn: '#ffffff', bg: '#9fcdf2' },
  },
  summer: {
    key: 'summer', zh: '夏', tree: 'camphor',
    code: ['#0f6b3c', '#0b4f55'], finder: '#0a5240', paper: '#fffefa',
    sky: ['#0a57c9', '#2f93ee', '#a9dcfb'], haze: '#cfeafb', abyss: '#4da4ea',
    cloud: ['#ffffff', '#eef6ff', '#9dbbe6', '#5fa4e2'],
    sunCol: '#fffbe6', sunAt: [-0.26, 0.62], sunGlow: 0.6, night: 0, aurora: 0, cover: 0.42,
    light: [-0.38, 1.15, 0.52], sun: [1.12, 1.09, 0.98], shade: [0.48, 0.60, 0.78],
    leaf: ['#17584f', '#2c8f45', '#76c742', '#d8f27c'], alt: '#a9dd55',
    bark: ['#33241f', '#8d6646'], grass: ['#2c8136', '#55ad38', '#a8dc52'],
    dirt: ['#7d4c2f', '#b97a48'], stone: ['#7f8390', '#b3b6bd'], root: '#9a7449',
    flowers: ['#ffffff', '#ffe15a', '#9fb4ff'], flowerAmt: 0.7, snow: 0,
    fall: ['#b9e66a', '#7ccf4a'], fallAmt: 0.22,
    ui: { ink: '#0b2347', soft: 'rgba(11,35,71,.74)', face: '#ffffff', on: '#0b2347', line: 'rgba(11,35,71,.16)', key: '#0f6b3c', keyOn: '#ffffff', bg: '#6cb7f3' },
  },
  autumn: {
    key: 'autumn', zh: '秋', tree: 'maple',
    code: ['#b03a12', '#7f1f33'], finder: '#8c2618', paper: '#fffaf2',
    sky: ['#37407f', '#b56a94', '#ffc78a'], haze: '#ffd09a', abyss: '#c8789a',
    cloud: ['#ffe9c2', '#ffb995', '#9a6aa6', '#7d5b9f'],
    sunCol: '#ffd798', sunAt: [-0.20, 0.13], sunGlow: 1.15, night: 0.12, aurora: 0, cover: 0.42,
    light: [-0.80, 0.70, 0.52], sun: [1.16, 1.02, 0.84], shade: [0.62, 0.48, 0.68],
    leaf: ['#7a1f3c', '#d23f22', '#fb8a2a', '#ffd765'], alt: '#ffc23c',
    bark: ['#2f1c24', '#8c5a44'], grass: ['#96652b', '#d29a38', '#f6d06c'],
    dirt: ['#74402f', '#b56e47'], stone: ['#83727f', '#b9a29c'], root: '#93683f',
    flowers: ['#fff0d0', '#ffb84a', '#e8623a'], flowerAmt: 0.25, snow: 0,
    fall: ['#ff9a35', '#e2502a'], fallAmt: 0.8,
    ui: { ink: '#fff6e6', soft: 'rgba(255,246,230,.86)', face: '#fff7ea', on: '#3d1a22', line: 'rgba(61,26,34,.18)', key: '#b03a12', keyOn: '#ffffff', bg: '#d98a8e' },
  },
  winter: {
    key: 'winter', zh: '冬', tree: 'pine',
    code: ['#134a72', '#123260'], finder: '#a3243a', paper: '#fbfdff',
    sky: ['#060d2c', '#14306b', '#4f83bd'], haze: '#5f90c6', abyss: '#142a63',
    cloud: ['#b4cbf3', '#7496d2', '#34509a', '#1b3272'],
    sunCol: '#dce9ff', sunAt: [0.17, 0.56], sunGlow: 0.42, night: 1, aurora: 1, cover: 0.42,
    light: [0.86, 0.95, 0.10], sun: [0.96, 1.00, 1.10], shade: [0.34, 0.42, 0.72],
    leaf: ['#0b2b3a', '#17564f', '#2f7f63', '#8fc4a8'], alt: '#f4f9ff',
    bark: ['#231a22', '#5f4640'], grass: ['#a9bfe0', '#dbe8f8', '#ffffff'],
    dirt: ['#5b4348', '#8d6d66'], stone: ['#6d7b97', '#a6b4c8'], root: '#7a6358',
    flowers: ['#ffffff', '#ffffff', '#ffffff'], flowerAmt: 0, snow: 1,
    fall: ['#ffffff', '#dfeaff'], fallAmt: 1,
    ui: { ink: '#eef4ff', soft: 'rgba(238,244,255,.8)', face: '#f4f8ff', on: '#10244f', line: 'rgba(16,36,79,.18)', key: '#134a72', keyOn: '#ffffff', bg: '#254a88' },
  },
};

export const ORDER = ['spring', 'summer', 'autumn', 'winter'];

export function seasonByDate(d = new Date()) {
  const m = d.getMonth() + 1;
  if (m >= 3 && m <= 5) return 'spring';
  if (m >= 6 && m <= 8) return 'summer';
  if (m >= 9 && m <= 11) return 'autumn';
  return 'winter';
}
