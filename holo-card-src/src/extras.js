// 可选功能：前置摄像头做环境反射（只在本机用，不上传不保存），以及找眼睛位置
import * as THREE from 'three';

export class CamEnv {
  constructor() { this.stream = null; this.video = null; this.tex = null; this.dark = 0; this.c = document.createElement('canvas'); this.c.width = 16; this.c.height = 12; this.t = 0; }
  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 320 }, height: { ideal: 240 } }, audio: false });
    const v = document.createElement('video'); v.playsInline = true; v.muted = true; v.srcObject = this.stream; await v.play();
    this.video = v;
    this.tex = new THREE.VideoTexture(v); this.tex.colorSpace = THREE.SRGBColorSpace;
    return this.tex;
  }
  stop() { this.stream?.getTracks().forEach(t => t.stop()); this.stream = null; this.tex?.dispose(); this.tex = null; this.video = null; this.dark = 0; }
  update(dt) {
    if (!this.video) return 0;
    this.t += dt; if (this.t < .5) return this.dark; this.t = 0;
    const g = this.c.getContext('2d', { willReadFrequently: true });
    g.drawImage(this.video, 0, 0, 16, 12);
    const d = g.getImageData(0, 0, 16, 12).data; let s = 0;
    for (let i = 0; i < d.length; i += 4) s += d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11;
    const lum = s / (d.length / 4) / 255;
    const target = THREE.MathUtils.smoothstep(.28, .08, lum);
    this.dark += (target - this.dark) * .4;
    return this.dark;
  }
}

let landmarker = null;
// 返回两只眼睛在画面里的位置与大小（uv，原点在左下）；没有找到人脸返回 null
export async function findEyes(canvas) {
  try {
    if (!landmarker) {
      const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
      const fs = await FilesetResolver.forVisionTasks(`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm`);
      landmarker = await FaceLandmarker.createFromOptions(fs, {
        baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task', delegate: 'CPU' },
        runningMode: 'IMAGE', numFaces: 1,
      });
    }
    const r = landmarker.detect(canvas);
    const lm = r.faceLandmarks?.[0]; if (!lm || lm.length < 478) return null;
    // 468 左虹膜中心，473 右虹膜中心；眼角 33/133 与 362/263
    const eye = (c, a, b, top, bot) => {
      const w = Math.hypot(lm[a].x - lm[b].x, lm[a].y - lm[b].y);
      const h = Math.abs(lm[top].y - lm[bot].y);
      if (w < .012) return null;
      return [lm[c].x, 1 - lm[c].y, w * .42, Math.max(h * .9, w * .22 * (canvas.width / canvas.height))];
    };
    const e1 = eye(468, 33, 133, 159, 145), e2 = eye(473, 362, 263, 386, 374);
    const out = [e1, e2].filter(Boolean);
    while (out.length < 2) out.push([0, 0, 0, 0]);
    return out[0][2] ? out : null;
  } catch (e) { console.warn('眼睛识别不可用', e); return null; }
}
