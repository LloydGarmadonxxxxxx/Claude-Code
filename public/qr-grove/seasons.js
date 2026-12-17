// 四季配色。flat / finder 是“码”模式里能被扫描的深色，必须足够深。
export const SEASONS = {
  spring: {
    key: 'spring', zh: '春', name: '樱', hint: '樱花开了',
    flat: ['#a22e5c', '#b02d63', '#a13b60', '#c2306b'],
    finder: ['#9a2256', '#a4275a', '#af2a61'],
    tileFlat: '#f7f3ec',
    tileIso: ['#eeeae2', '#e7e2d8', '#f3efe8', '#e2ddd2'],
    grass: ['#86cc4e', '#69b83a', '#a2d95f', '#58a632', '#79c246'],
    stone: ['#cfc9bd', '#c4beb1', '#d8d2c6'],
    trunk: ['#5a3224', '#6a3c2b', '#4c2a1f', '#73442f'],
    leaves: ['#f7c4d3', '#f2acc2', '#fbd8e2', '#ea96b0', '#fde6ee', '#f5b8ca'],
    leafDark: 0.86,
    tree: 'blossom',
    fall: { kind: 'fall', colors: ['#f6b3c7', '#fbd3df', '#ef9ab4', '#ffffff'], count: 130, speed: 0.55, sway: 1.4 },
    decor: ['#f4b0c4', '#f9cddb', '#ee9cb5'],
    slab: ['#efeae0', '#d8d0c1', '#b8ad9a'],
  },
  summer: {
    key: 'summer', zh: '夏', name: '荫', hint: '满树浓荫',
    flat: ['#287a25', '#2e7d28', '#2a8723', '#35862e'],
    finder: ['#1e691c', '#227020', '#227b1f'],
    tileFlat: '#f7f3ec',
    tileIso: ['#ece8df', '#e5e0d5', '#f2eee6', '#dfdacf'],
    grass: ['#4fae2f', '#3d9426', '#66c23a', '#2f7d20', '#58b833'],
    stone: ['#c9c3b6', '#bfb9ab', '#d3cdc1'],
    trunk: ['#4e3322', '#5d3d29', '#43291c', '#694733'],
    leaves: ['#5cbf3a', '#49a82e', '#7ad24a', '#3b8f25', '#8fdc5a', '#2f7d22'],
    leafDark: 0.8,
    tree: 'broad',
    fall: { kind: 'float', colors: ['#fff7a6', '#f0ff8c', '#fffbd6'], count: 46, speed: 0.25, sway: 0.8 },
    decor: ['#ffffff', '#ffe15a', '#ff9db4', '#c9b6ff'],
    slab: ['#efeae0', '#d6cebf', '#a99c86'],
  },
  autumn: {
    key: 'autumn', zh: '秋', name: '枫', hint: '叶子红了',
    flat: ['#a74717', '#a15116', '#bf471b', '#b45419'],
    finder: ['#96331b', '#9e391b', '#af3a1e'],
    tileFlat: '#f7f3ec',
    tileIso: ['#ede7dc', '#e6dfd2', '#f2ede4', '#ded6c8'],
    grass: ['#e3b23c', '#d49a2a', '#f0c94e', '#c4862a', '#e8bd45'],
    stone: ['#cbc2b2', '#c1b8a7', '#d5cdbf'],
    trunk: ['#4f2f20', '#5e3826', '#43281b', '#6b4130'],
    leaves: ['#f2a42a', '#e8851f', '#f5c03e', '#d6621c', '#c94a18', '#f7d25a', '#e0731e'],
    leafDark: 0.84,
    tree: 'broad',
    fall: { kind: 'fall', colors: ['#e8851f', '#f2a42a', '#d6621c', '#f5c03e'], count: 90, speed: 0.75, sway: 1.1 },
    decor: ['#e8851f', '#d6621c', '#f2a42a', '#c94a18', '#f5c03e'],
    slab: ['#eee8dd', '#d6ccba', '#a8977c'],
  },
  winter: {
    key: 'winter', zh: '冬', name: '雪', hint: '下雪了，挂上灯',
    flat: ['#1c535e', '#20595b', '#1e5e68', '#256360'],
    finder: ['#a22931', '#a82f36', '#c02d38'],
    tileFlat: '#f7f3ec',
    tileIso: ['#c6d1db', '#bcc8d3', '#cfd8e1', '#b4c1cd'],
    grass: ['#f4f7fa', '#e8eff5', '#fbfcfd', '#dde7ef'],
    stone: ['#a9b6c2', '#9eacb9', '#b3bfca'],
    trunk: ['#4a2f22', '#583827', '#3f271c'],
    leaves: ['#1f5e3a', '#2a7044', '#174d30', '#246640', '#1b5535'],
    snow: ['#ffffff', '#f2f6fa', '#e6eef5'],
    lights: ['#ffd35a', '#ff6b5a', '#6ad1ff', '#fff4d0', '#ff9be0'],
    leafDark: 0.85,
    tree: 'pine',
    fall: { kind: 'fall', colors: ['#ffffff', '#f4f8fc', '#e8f0f8'], count: 170, speed: 0.4, sway: 0.9 },
    decor: ['#ffffff', '#f3f7fb'],
    slab: ['#e9eef3', '#cdd6df', '#94a2b0'],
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
