// 倾斜输入：鼠标 / 触摸拖动 / 陀螺仪，统一成 [-1, 1] 的倾斜值
import * as THREE from 'three';

export class TiltInput {
  constructor(el, { onTap } = {}) {
    this.el = el;
    this.target = new THREE.Vector2();
    this.value = new THREE.Vector2();
    this.gyro = false; this.gyroBase = null; this.gyroRaw = new THREE.Vector2();
    this.lastInput = -10; this.drag = null; this.onTap = onTap;
    this.override = null;
    el.addEventListener('pointermove', (e) => this.move(e));
    el.addEventListener('pointerdown', (e) => this.down(e));
    window.addEventListener('pointerup', (e) => this.up(e));
    window.addEventListener('pointercancel', () => { this.drag = null; });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') this.lastInput = performance.now() / 1000 - 1.2; });
  }
  now() { return performance.now() / 1000; }
  move(e) {
    const r = this.el.getBoundingClientRect();
    if (e.pointerType === 'mouse') {
      if (this.gyro) return;
      const x = ((e.clientX - r.left) / r.width) * 2 - 1, y = ((e.clientY - r.top) / r.height) * 2 - 1;
      this.target.set(THREE.MathUtils.clamp(x * 1.25, -1, 1), THREE.MathUtils.clamp(-y * 1.25, -1, 1));
      this.lastInput = this.now();
    } else if (this.drag && this.drag.id === e.pointerId) {
      const dx = (e.clientX - this.drag.x) / Math.min(r.width, 420), dy = (e.clientY - this.drag.y) / Math.min(r.height, 520);
      if (Math.hypot(e.clientX - this.drag.x, e.clientY - this.drag.y) > 8) this.drag.moved = true;
      this.target.set(THREE.MathUtils.clamp(this.drag.tx + dx * 2.6, -1, 1), THREE.MathUtils.clamp(this.drag.ty - dy * 2.2, -1, 1));
      this.lastInput = this.now();
    }
  }
  down(e) {
    if (e.pointerType !== 'mouse') this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: this.target.x, ty: this.target.y, moved: false, t: this.now() };
    else this.onTap?.(e.clientX, e.clientY);
  }
  up(e) {
    if (this.drag && this.drag.id === e.pointerId) {
      if (!this.drag.moved && this.now() - this.drag.t < .4) this.onTap?.(e.clientX, e.clientY);
      this.drag = null; this.lastInput = this.now();
    }
  }
  // iOS 需要用户点一下才能打开体感
  async enableGyro() {
    try {
      const D = window.DeviceOrientationEvent;
      if (!D) return 'none';
      if (typeof D.requestPermission === 'function') {
        const r = await D.requestPermission();
        if (r !== 'granted') return 'denied';
      }
      let got = false;
      window.addEventListener('deviceorientation', (e) => {
        if (e.beta == null) return;
        got = true; this.onOrient(e);
      });
      await new Promise(r => setTimeout(r, 900));
      if (!got) return 'none';
      this.gyro = true; return 'ok';
    } catch { return 'denied'; }
  }
  onOrient(e) {
    let b = e.beta, g = e.gamma;
    const ang = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    let x = g, y = b;
    if (ang === 90) { x = b; y = -g; } else if (ang === -90 || ang === 270) { x = -b; y = g; } else if (ang === 180) { x = -g; y = -b; }
    this.gyroRaw.set(x, y);
    if (!this.gyroBase) this.gyroBase = new THREE.Vector2(x, y);
    this.gyro = true;
  }
  recenter() { if (this.gyroBase) this.gyroBase.copy(this.gyroRaw); }
  update(dt) {
    const t = this.now();
    if (this.override) { this.value.copy(this.override); return this.value; }
    if (this.gyro && this.gyroBase && !this.drag) {
      let dx = this.gyroRaw.x - this.gyroBase.x, dy = this.gyroRaw.y - this.gyroBase.y;
      if (dx > 180) dx -= 360; if (dx < -180) dx += 360;
      // 基准缓慢跟上手机姿势，长时间斜拿也会回正
      this.gyroBase.x += dx * Math.min(1, dt * .18); this.gyroBase.y += dy * Math.min(1, dt * .18);
      this.target.set(THREE.MathUtils.clamp(dx / 24, -1, 1), THREE.MathUtils.clamp(-dy / 24, -1, 1));
      this.lastInput = t;
    }
    const idle = t - this.lastInput;
    const tgt = this.target.clone();
    if (idle > 2.5) {
      const k = Math.min(1, (idle - 2.5) / 2);
      const ix = Math.sin(t * .45) * .55 + Math.sin(t * .17) * .2, iy = Math.sin(t * .31 + 1) * .4;
      tgt.lerp(new THREE.Vector2(ix, iy), k);
      if (!this.gyro && !this.drag) this.target.lerp(new THREE.Vector2(), Math.min(1, dt * .5));
    }
    const s = 1 - Math.exp(-dt * (this.gyro ? 9 : 7));
    this.value.lerp(tgt, s);
    return this.value;
  }
}
