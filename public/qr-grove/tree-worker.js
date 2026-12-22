// 在后台把树和草算好，打开页面、换季、改内容的时候画面都不会卡一下
import { prepare, buffers } from './prep.js?v=1797906407';
self.onmessage = (e) => { const { id, a } = e.data; const t = prepare(a); self.postMessage({ id, t }, buffers(t)); };
