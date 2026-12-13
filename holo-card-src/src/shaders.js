// 所有卡面效果的着色器。坐标约定：卡片本地坐标 x∈[-CW/2,CW/2]，y∈[-CH/2,CH/2]，卡面 z=0，
// 卡面 uv：u=x/CW+.5，v=y/CH+.5（v 向上）。
export const CW = 0.63, CH = 0.88;
export const SDW = 480, SDH = 670;   // 主体深度/遮罩贴图尺寸

export const COMMON = /* glsl */`
#define CW ${CW.toFixed(4)}
#define CH ${CH.toFixed(4)}
#define PI 3.14159265
uniform float uTime;
uniform vec2 uTilt;
uniform float uShine;
uniform vec3 uLightW;      // 世界空间光方向（指向光源）
uniform vec3 uLightL;      // 卡片本地空间光方向
uniform vec3 uViewL;       // 卡片本地空间里观察者方向
uniform vec3 uLightCol;
uniform vec3 uAmbCol;
uniform float uNight, uDusk;
uniform sampler2D uCamTex;
uniform float uCamOn;
uniform vec4 uRip[4];

float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec2 hash22(vec2 p){ float n = hash21(p); return vec2(n, hash21(p+n+7.13)); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),u.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.03+17.1; a*=.5; } return s; }
float fbm3(vec2 p){ float a=.5, s=0.; for(int i=0;i<3;i++){ s+=a*vnoise(p); p=p*2.07+11.3; a*=.5; } return s; }
vec3 rainbow(float t){ return .5+.5*cos(6.28318*(t+vec3(0.,.33,.67))); }
vec3 rainbowD(float t, float d){ return vec3(rainbow(t-d).r, rainbow(t).g, rainbow(t+d).b); }

vec3 envProc(vec3 d){
  float y = d.y;
  vec3 c = mix(vec3(.010,.010,.012), vec3(.11,.105,.10), smoothstep(-.5, .95, y));
  float sb = max(dot(d, normalize(vec3(-.55,.55,.65))),0.);
  c += vec3(1.7,1.6,1.45) * pow(sb, 60.) + vec3(.34,.32,.29) * pow(sb, 9.);
  c += vec3(.42,.45,.5) * pow(max(dot(d, normalize(vec3(.75,.2,.6))),0.), 14.);
  c += vec3(.35,.24,.15) * pow(max(dot(d, normalize(vec3(.1,-.6,.8))),0.), 6.) * .5;
  c += vec3(.06) * smoothstep(.06,.0,abs(y-.05));
  return c * mix(vec3(1.), uLightCol*.9+.1, .6);
}
vec3 env(vec3 d){
  vec3 c = envProc(d);
  if (uCamOn > 0.) {
    vec2 uv = vec2(.5 - d.x*.48, .5 + d.y*.48);
    vec3 cam = texture(uCamTex, uv).rgb * 1.5;
    c = mix(c, cam + c*.25, uCamOn*.85);
  }
  return c;
}

// 触摸涟漪：返回 uv 偏移，h 为高度
vec2 ripple(vec2 uv, out float h){
  vec2 off = vec2(0.); h = 0.;
  for (int i=0;i<4;i++){
    vec4 r = uRip[i];
    float age = uTime - r.z;
    if (r.w <= 0. || age < 0. || age > 4.) continue;
    vec2 d = (uv - r.xy) * vec2(CW/CH, 1.);
    float dist = length(d);
    float front = age * .33;
    float env1 = exp(-age*1.1) * exp(-abs(dist-front)*16.) * r.w * smoothstep(0.,.03,dist+.01);
    float w = sin((dist - front) * 95.) * env1;
    h += w;
    off += (d/(dist+1e-4)) * w;
  }
  return off;
}

float caustic(vec2 uv, float t){
  vec2 p = mod(uv*6.28318, 6.28318) - 250.0;
  vec2 i = p; float c = 1.0; float inten = .005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n+1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0/length(vec2(p.x / (sin(i.x+tt)/inten), p.y / (cos(i.y+tt)/inten)));
  }
  c /= 4.; c = 1.17 - pow(c, 1.4);
  return clamp(pow(abs(c), 8.0), 0., 3.);
}

// 镭射暗纹：x=图案强度，y=相位
vec2 foilPat(vec2 uv, int type){
  vec2 p = uv * vec2(CW/CH, 1.);
  if (type == 0) { // 星空
    vec2 g = p*46.; vec2 id = floor(g); vec2 f = fract(g)-.5; vec2 h = hash22(id);
    float star = smoothstep(.09*h.y+.02, 0., length(f-(h-.5)*.7)) * step(.55, h.x);
    vec2 g2 = p*13.; vec2 id2=floor(g2); vec2 f2=fract(g2)-.5; vec2 h2=hash22(id2+3.);
    float big = smoothstep(.12, 0., length(f2-(h2-.5)*.6)) * step(.8, h2.x);
    float cross1 = big*0. + smoothstep(.015,0.,abs(f2.x-(h2.x-.5)*.6))*smoothstep(.2,0.,abs(f2.y-(h2.y-.5)*.6))*step(.8,h2.x);
    float neb = smoothstep(.5,.85,fbm3(p*5.)) * .3;
    return vec2(clamp(star+big*1.5+cross1+neb,0.,1.6), fbm3(p*2.5)*1.5 + p.y*.8);
  } else if (type == 1) { // 碎冰
    vec2 g = p*9.; vec2 id = floor(g); vec2 f = fract(g);
    float d1 = 8., d2 = 8.; vec2 cid = vec2(0.);
    for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++){
      vec2 o = vec2(x,y); vec2 h = hash22(id+o); vec2 r = o + h - f; float d = dot(r,r);
      if (d < d1){ d2 = d1; d1 = d; cid = id+o; } else if (d < d2) d2 = d;
    }
    float edge = smoothstep(.06, .0, sqrt(d2)-sqrt(d1));
    float facet = hash21(cid);
    return vec2(edge*1.2 + .45*step(.5, fract(facet*7.+uTilt.x*1.5+uTilt.y)), facet*.35 + p.x*.6);
  } else if (type == 2) { // 鳞片
    vec2 g = p*vec2(16.,20.); float row = floor(g.y); g.x += mod(row,2.)*.5;
    vec2 f = fract(g); vec2 id = floor(g);
    float d = length((f-vec2(.5,.0))*vec2(1.,1.25));
    float scale = smoothstep(.62,.56,d) - smoothstep(.5,.44,d)*.7;
    return vec2(scale + .3*smoothstep(.55,.0,d), p.y*1.2 + f.y*.25);
  } else if (type == 4) { // 扭索纹（钞票上的细线花纹）
    vec2 q = p - vec2(.315, .5);
    float a = atan(q.y, q.x), r = length(q);
    float l1 = r*64. + sin(a*12.)*1.6 + sin(a*5. + r*20.)*.8;
    float l2 = r*64. - sin(a*12.)*1.6 + sin(a*7. - r*16.)*.8;
    float w = smoothstep(.12, .0, abs(fract(l1)-.5)-.36) + smoothstep(.12, .0, abs(fract(l2)-.5)-.36);
    return vec2(w*.55, r*3. + a*.08);
  } else { // 波纹
    vec2 q = p - vec2(.36, .5);
    float w = fbm3(p*3.)*1.6;
    float r = length(q)*38. + w*3.;
    float s = smoothstep(.75, 1., sin(r)) ;
    return vec2(s, r*.03);
  }
}

float sdRoundBox(vec2 p, vec2 b, float r){ vec2 q = abs(p)-b+r; return length(max(q,0.)) + min(max(q.x,q.y),0.) - r; }
`;

// ---------------------------------------------------------------------------
// 卡框 / 卡背
export const FRAME_VERT = /* glsl */`
uniform float uBack;
varying vec2 vUv; varying vec3 vWPos; varying vec3 vWN; varying vec3 vWT; varying vec3 vWB;
void main(){
  vUv = position.xy / vec2(${CW.toFixed(4)}, ${CH.toFixed(4)}) + .5;
  vec4 wp = modelMatrix * vec4(position, 1.);
  vWPos = wp.xyz;
  mat3 m = mat3(modelMatrix);
  vWN = normalize(m * vec3(0., 0., 1.));
  vWT = normalize(m * vec3(1., 0., 0.));
  vWB = normalize(m * vec3(0., 1., 0.));
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export const FRAME_FRAG = /* glsl */`
uniform sampler2D uH;      // R 高度 G 刻槽 B 烫金 A 符文
uniform vec2 uTexel;
uniform int uMat;          // 0 镭射 1 金属 2 磨砂黑 3 水晶
uniform vec3 uTint;
uniform vec3 uFoilCol;
uniform float uGold, uGlow, uBurn, uFoil, uSweep, uDisp, uShadowOn, uLift, uBack;
uniform vec3 uRuneCol;
uniform int uFoilType; uniform vec2 uFoilAngle;
uniform sampler2D uArt; uniform sampler2D uSD; uniform float uWinB;
varying vec2 vUv; varying vec3 vWPos; varying vec3 vWN; varying vec3 vWT; varying vec3 vWB;

void main(){
  vec2 uv = vUv;
  float burnGlow = 0., charF = 0.;
  if (uBurn > 0.) {
    vec2 p = (uv - .5) * vec2(CW, CH);
    float sd = sdRoundBox(p, vec2(CW, CH)*.5, .03);
    float n = fbm(uv*vec2(6.,8.5) + vec2(0., -uTime*.06));
    float edge = -sd - (.004 + n*.035*uBurn + .004*sin(uTime*.8 + uv.y*11. + uv.x*7.));
    if (edge < 0.) discard;
    burnGlow = smoothstep(.006, .0, edge);
    charF = smoothstep(.03, .0, edge);
  }
  vec4 tx = texture(uH, uv);
  float hL = texture(uH, uv - vec2(uTexel.x,0.)).r, hR = texture(uH, uv + vec2(uTexel.x,0.)).r;
  float hD = texture(uH, uv - vec2(0.,uTexel.y)).r, hU = texture(uH, uv + vec2(0.,uTexel.y)).r;
  vec3 nT = normalize(vec3((hL-hR)*5.5, (hD-hU)*5.5, 1.));
  vec3 Nw = normalize(vWN);
  vec3 N = normalize(normalize(vWT)*nT.x + normalize(vWB)*nT.y + Nw*nT.z);
  vec3 V = normalize(cameraPosition - vWPos);
  vec3 L = uLightW;
  vec3 R = reflect(-V, N);
  vec3 H = normalize(L + V);
  float ndl = max(dot(N,L),0.), ndh = max(dot(N,H),0.), ndv = max(dot(N,V),0.);
  float ao = mix(.5, 1., smoothstep(.15, .7, tx.r));
  float fres = pow(1.-ndv, 4.);
  vec3 col;
  float tv = dot(V, normalize(vWT))*1.6 + dot(V, normalize(vWB))*1.1;

  if (uMat == 0) { // 珠光：缎面珍珠底，只在反光里透出很淡的薄膜虹彩
    float film = ndv*1.35 + tx.r*.9 + fbm3(uv*3.)*.35 + tv*.35;
    // 黑珍珠：深色底，反光里是很淡的香槟金到冷银的过渡，不出现彩虹绿
    vec3 rb = rainbowD(film, .03);
    vec3 sheen = mix(vec3(1.,.87,.76), vec3(.84,.86,1.), .5 + .5*sin(film*2.6));
    vec3 irid = uDisp > 0. ? mix(vec3(1.), rb*rb*1.5, .2) : mix(vec3(1.), sheen*1.12, .6);
    vec3 alb = vec3(.034,.033,.036);
    vec3 e = env(normalize(R + normalize(vWT)*(fbm3(uv*9.)-.5)*.12));
    col = alb * (uAmbCol*.5 + uLightCol*(ndl*.5 + .1)) * ao + e * irid * (.06 + .26*fres) * ao;
    col += uLightCol * irid * (pow(ndh, 46.)*.42 + pow(ndh, 7.)*.03);
  } else if (uMat == 1) { // 金属浮雕
    float brush = vnoise(vec2(uv.x*2.5, uv.y*520.))*.5 + vnoise(vec2(uv.x*6., uv.y*1300.))*.5;
    vec2 warp = vec2(fbm3(uv*vec2(2.2,1.6)+3.), fbm3(uv*vec2(1.7,2.4)+9.)) - .5;
    vec3 Rb = normalize(R + normalize(vWT)*((brush-.5)*.18 + warp.x*.55) + normalize(vWB)*warp.y*.55);
    vec3 e = env(Rb) * .68 + .003;
    vec3 alb = uTint;
    float streak = .7 + .3*brush;
    col = alb * (e*ao*ao*streak + uLightCol*(pow(ndh, 48.)*1.1 + pow(ndh, 9.)*.1 + ndl*.05) + uAmbCol*.025);
    col += alb * fres * .1;
  } else if (uMat == 2) { // 磨砂黑
    float grain = hash21(floor(uv*900.))*.012;
    vec3 base = vec3(.011,.0105,.01) + grain;
    float sheen = pow(1.-ndv, 3.) * .08;
    float raised = smoothstep(.56, .7, tx.r);
    col = base*(uAmbCol + uLightCol*ndl) + sheen*vec3(.55,.5,.45);
    col += uLightCol * raised * pow(ndh, 36.) * .32;
    col += env(R) * raised * .05;
  } else { // 透明水晶
    vec2 refr = nT.xy * .045;
    vec3 art = texture(uArt, uv + refr).rgb;
    float facet = length(vec2(hL-hR, hD-hU))*10.;
    col = art * .42 * vec3(.9,.95,1.02) * (uAmbCol*.5+.45);
    col += env(R) * (.05 + .55*fres);
    vec3 cr = rainbowD(tv*1.5 + uv.y*2., .05); col += cr*cr * clamp(facet, 0., 1.) * (uDisp > 0. ? .12 : .04) + vec3(.55,.6,.65)*clamp(facet,0.,1.)*pow(ndh,6.)*.18;
    col += uLightCol * pow(ndh, 160.) * 1.6;
  }

  // 信息框、名字条下沉处更暗一些，文字更清楚
  float panel = smoothstep(.43, .38, tx.r);
  if (uMat != 2) col = mix(col, col*.42 + env(R)*.02, panel*.7);

  // 刻槽：流金 或 暗槽
  if (tx.g > .01) {
    if (uGold > 0.) {
      // 金丝镶嵌：抛光的实金，只靠反光显形，不自己发光
      float shim = .92 + .08*vnoise(uv*vec2(40.,56.) + uTime*.05);
      vec3 goldA = vec3(1., .66, .27);
      vec3 inlay = goldA * (env(R)*.85*shim + uLightCol*(pow(ndh, 60.)*1.8 + pow(ndh, 10.)*.12) + uAmbCol*.02);
      col = mix(col, inlay, tx.g * uGold);
    } else {
      col *= 1. - tx.g*.6;
    }
  }

  // 烫金
  if (tx.b > .01) {
    vec3 fc = uFoilCol;
    vec3 e = env(R);
    vec3 foil = fc * (e*.8 + uLightCol*(pow(ndh, 50.)*1.6 + pow(ndh, 8.)*.08) + uAmbCol*.035);
    if (uMat == 1) foil = col * .07 + vec3(.012,.011,.01) + uTint * uLightCol * pow(ndh, 60.) * .35;  // 金属上用黑色珐琅填字，清楚又克制
    col = mix(col, foil, tx.b);
  }

  // 夜光符文
  if (tx.a > .01) {
    float pulse = .9 + .1*sin(uTime*.7 + uv.y*6.);
    col += tx.a * uRuneCol * uGlow * .9 * pulse;
    col = mix(col, col*.6, tx.a*(1.-uGlow)*.4);
  }

  // 镭射暗纹（只在特定角度闪出）
  if (uFoil > 0. && (uMat == 0 || uMat == 3)) {
    vec2 fp = foilPat(uv, uFoilType);
    float vis = smoothstep(.65, .05, length(uTilt - uFoilAngle));
    vec3 frb = rainbowD(fp.y*2. + tv, .04);
    vec3 tone = mix(vec3(.55), frb*frb, uDisp > 0. ? .7 : .4);
    col *= 1. + fp.x * .02 * uFoil;
    col += tone * fp.x * (.004 + .045*vis) * uFoil * ao * (.4 + dot(env(R), vec3(.4)));
  }

  // 破框人物的影子落在卡框上
  if (uShadowOn > 0. && uLift > 0. && uBack < .5) {
    vec2 so = uLightL.xy / max(uLightL.z, .25) * uLift / vec2(CW, CH);
    vec2 suv = uv + so;
    float sh = 0.;
    // 只有真正探出画框的部分才投影：画框下沿以下、图片边缘的部分藏在卡框后面，不投影
    if (suv.x > 0. && suv.x < 1. && suv.y > 0. && suv.y < 1.)
      sh = texture(uSD, suv, 2.5).g * smoothstep(uWinB - .02, uWinB + .06, suv.y)
         * smoothstep(.0, .05, suv.x) * smoothstep(1., .95, suv.x) * smoothstep(1., .95, suv.y);
    col *= 1. - sh * .55 * uShadowOn;
  }

  // 扫光
  if (uSweep > 0.) {
    float s0 = dot(uv - .5, normalize(vec2(.8, .6))) - (uTilt.x*.8 - uTilt.y*.6) + .62;
    vec3 band = uDisp > 0. ? vec3(exp(-pow((s0-.012)*11.,2.)), exp(-pow(s0*11.,2.)), exp(-pow((s0+.012)*11.,2.))) : vec3(exp(-pow(s0*11.,2.)));
    col += band * uSweep * .07 * uLightCol * (.4 + .6*ao) * (uMat == 2 ? .5 : 1.);
  }

  // 抽卡时扫过整张卡的一道光
  if (uShine > -5.) {
    float s1 = dot(uv - .5, normalize(vec2(.75, .66))) - uShine;
    float bS = exp(-pow(s1*6.,2.)), cS = exp(-pow(s1*28.,2.));
    col += (bS*.14 + cS*.42) * vec3(1.,.95,.86) * (.45 + .55*ao) * (.6 + .6*fres + .4*tx.b);
  }

  // 燃烧边缘
  if (uBurn > 0.) {
    col = mix(col, vec3(.015,.008,.004), charF*.9);
    float fl = .75 + .25*sin(uTime*13. + uv.x*47. + uv.y*31.);
    col += burnGlow * vec3(4.2, 1.5, .35) * fl;
  }
  gl_FragColor = vec4(col, 1.);
}`;

// 卡边（厚度）
export const EDGE_VERT = /* glsl */`
varying vec3 vWPos; varying vec3 vWN; varying vec2 vP;
void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWPos = wp.xyz; vWN = normalize(mat3(modelMatrix)*normal); vP = position.xy;
  gl_Position = projectionMatrix*viewMatrix*wp; }`;
export const EDGE_FRAG = /* glsl */`
uniform vec3 uTint; uniform float uBurn;
varying vec3 vWPos; varying vec3 vWN; varying vec2 vP;
void main(){
  vec2 uv = vP / vec2(CW, CH) + .5;
  vec3 N = normalize(vWN); vec3 V = normalize(cameraPosition - vWPos); vec3 R = reflect(-V, N);
  vec3 H = normalize(uLightW + V);
  float brush = .88 + .12*fract(sin(floor(vP.y*900.)*12.9898)*43758.5453);
  vec3 col = uTint * brush * (env(R)*.75 + uLightCol*(pow(max(dot(N,H),0.),36.)*1.1 + pow(max(dot(N,H),0.),6.)*.08) + uAmbCol*.1);

  if (uBurn > 0.) col *= .25;
  gl_FragColor = vec4(col, 1.);
}`;

// ---------------------------------------------------------------------------
// 背景层（补全后的远景）
export const BG_VERT = /* glsl */`
uniform sampler2D uBgD;
uniform float uPad, uCamD, uZNear, uZFar;
varying vec2 vUv; varying vec2 vCuv; varying float vZ;
void main(){
  float d = textureLod(uBgD, uv, 0.).r;
  float z = mix(uZFar, uZNear, d);
  vec2 cuv = uv*(1.+2.*uPad) - uPad;
  float s = (uCamD - z) / uCamD;
  vec3 p = vec3((cuv - .5) * vec2(CW, CH) * s, z);
  vUv = uv; vCuv = cuv; vZ = z;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`;

export const BG_FRAG = /* glsl */`
uniform sampler2D uBg, uBgBlur, uBgD, uSD, uVid, uWin;
uniform vec4 uVidXf; uniform float uVidOn;
uniform float uPad, uDof, uFocus, uShadowOn, uSubjZ, uFlash, uRain, uDaynight;
uniform int uElem; // 0 无 1 火 2 水 3 雷 4 冰
varying vec2 vUv; varying vec2 vCuv; varying float vZ;
void main(){
  float rh; vec2 off = ripple(vCuv, rh) * .014;
  vec2 cuv = vCuv + off;
  vec2 uv = vUv + off/(1.+2.*uPad);
  vec2 e = vec2(1./512., 1./700.);
  float d = texture(uBgD, uv).r;
  float blurAmt = uDof * clamp(.2 * (1.15 - d*.6), 0., .24);
  vec3 c = mix(texture(uBg, uv).rgb, texture(uBgBlur, uv).rgb, blurAmt);
  if (uVidOn > 0.5 && cuv.x > 0. && cuv.x < 1. && cuv.y > 0. && cuv.y < 1.) {
    float hole = texture(uSD, cuv, 1.5).b;
    vec3 vc = texture(uVid, cuv*uVidXf.xy + uVidXf.zw).rgb;
    c = mix(vc, c, smoothstep(.05, .4, hole));
  }
  float dx = texture(uBgD, uv + vec2(e.x,0.)).r - texture(uBgD, uv - vec2(e.x,0.)).r;
  float dy = texture(uBgD, uv + vec2(0.,e.y)).r - texture(uBgD, uv - vec2(0.,e.y)).r;
  vec3 N = normalize(vec3(-dx*9., -dy*9., 1.));
  float lum = dot(c, vec3(.299,.587,.114));
  float sky = smoothstep(.32, .06, d) * smoothstep(.3, .75, cuv.y);

  // 光照（按天色）
  vec3 lit = uAmbCol*.72 + uLightCol*(.2 + .34*max(dot(N, uLightL), 0.));
  c *= mix(vec3(1.), lit, .55);
  // 空气透视：越远越暗、越灰，层次拉开
  float far = smoothstep(.62, .05, d);
  c = mix(c, mix(vec3(lum), c, .75) * .62 + uAmbCol*.02, far * .55);
  // 窗框在里面投下的影子：贴着窗口边缘最暗，朝光的一侧更宽
  vec2 ao2 = -uLightL.xy / max(uLightL.z, .35) * .028 * (.5 - vZ);
  float inWin = texture(uWin, cuv + ao2).g;
  c *= mix(.32, 1., smoothstep(.0, .85, inWin));

  // 倾斜换时间
  if (uDaynight > 0.) {
    vec3 duskSky = mix(vec3(1.25,.55,.35), vec3(.55,.3,.6), smoothstep(.45, 1., cuv.y));
    c = mix(c, c*vec3(1.18,.78,.55) + duskSky*sky*.35, uDusk);
    vec3 nightC = lum*vec3(.16,.22,.42) + sky*vec3(.004,.012,.04) + vec3(.004,.006,.014);
    c = mix(c, nightC, uNight*.92);
    if (uNight > 0.) {
      vec2 sg = floor(cuv*vec2(240., 335.));
      float st = step(.9935, hash21(sg)) * (.55 + .45*sin(uTime*2.3 + hash21(sg+1.)*40.));
      c += st * sky * uNight * vec3(1.6,1.7,2.);
      float moon = smoothstep(.06, .055, length((cuv - vec2(.74, .8))*vec2(CW/CH,1.)));
      float halo = exp(-length((cuv - vec2(.74, .8))*vec2(CW/CH,1.))*9.);
      c += (moon*vec3(1.8,1.75,1.5) + halo*vec3(.12,.16,.3)) * uNight * sky;
      float lights = smoothstep(.62, .9, lum) * (1. - sky) * (1. - smoothstep(.5,.9,d));
      float fl = .85 + .15*sin(uTime*3. + hash21(floor(cuv*80.))*20.);
      c += lights * vec3(2.2, 1.35, .55) * uNight * fl;
    }
  }

  // 人物投影
  if (uShadowOn > 0.) {
    float hz = max(uSubjZ - vZ, 0.);
    vec2 so = uLightL.xy / max(uLightL.z, .25) * hz / vec2(CW, CH);
    vec2 suv = cuv + so;
    float sh = 0.;
    if (suv.x > 0. && suv.x < 1. && suv.y > 0. && suv.y < 1.) sh = texture(uSD, suv, 1.5 + hz*14.).g;
    c *= 1. - sh * .6 * uShadowOn * (1. - uNight*.4);
  }

  // 元素
  if (uElem == 1) {
    float fl = .7 + .3*sin(uTime*9.) * sin(uTime*5.3+1.);
    c += c * vec3(1.,.42,.12) * smoothstep(.75, .0, cuv.y) * .7 * fl;
  } else if (uElem == 2) {
    float ca = caustic(cuv*vec2(1.4, 1.9) + vec2(uTime*.02, 0.), uTime*.55);
    c += c * ca * vec3(.35,.75,1.) * .55;
    c = mix(c, c*vec3(.75,.95,1.1), .35);
  } else if (uElem == 4) {
    c = mix(c, c*vec3(.85,.95,1.15) + vec3(.03,.05,.08), .5);
  }
  if (uRain > 0.) {
    vec2 rp = cuv*vec2(70., 6.) + vec2(cuv.y*9., uTime*vec2(0.,7.).y);
    float streak = smoothstep(.97, 1., vnoise(vec2(floor(rp.x), rp.y))) * smoothstep(.0,.5,fract(rp.x)) * smoothstep(1.,.5,fract(rp.x));
    c = mix(c, c*vec3(.82,.88,.95), .3*uRain);
    c += streak * .12 * uRain * (uLightCol*.5 + .2);
  }
  c += rh * .25 * (c + .05);
  c += c * uFlash * vec3(1.6,1.7,2.2) + uFlash*vec3(.05,.06,.1)*sky;
  gl_FragColor = vec4(c, 1.);
}`;

// ---------------------------------------------------------------------------
// 主体层（人物/物体），带厚度壳层与破框
export const SUBJ_VERT = /* glsl */`
uniform sampler2D uSDv;
uniform float uCamD, uZNear, uZFar, uPush, uSway, uShell, uShellStep, uVtf, uFlatZ;
varying vec2 vUv; varying vec3 vWPos; varying float vZ; varying float vStr;
void main(){
  vec4 sd = textureLod(uSDv, uv, 0.);
  vec2 te = vec2(3./${SDW}., 3./${SDH}.);
  vStr = max(abs(textureLod(uSDv, uv+vec2(te.x,0.), 0.).r - textureLod(uSDv, uv-vec2(te.x,0.), 0.).r), abs(textureLod(uSDv, uv+vec2(0.,te.y), 0.).r - textureLod(uSDv, uv-vec2(0.,te.y), 0.).r));
  float z = (uVtf > .5 ? mix(uZFar, uZNear, sd.r) : uFlatZ + .06) + uPush - uShell*uShellStep;
  if (uVtf < .5) vStr = 0.;
  float edgeW = 1. - smoothstep(.0, .55, sd.a);
  vec2 sw = vec2(vnoise(uv*3.2 + vec2(uTime*.45, 0.)) - .5, vnoise(uv*3.2 + vec2(17., uTime*.38)) - .5);
    sw *= uSway * edgeW * .008 * smoothstep(.0, .25, uv.y);
  float s = (uCamD - z) / uCamD;
  vec3 p = vec3((uv - .5) * vec2(CW, CH) * s + sw, z);
  vUv = uv; vZ = z;
  vec4 wp = modelMatrix * vec4(p, 1.);
  vWPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export const SUBJ_FRAG = /* glsl */`
uniform sampler2D uSD, uDet, uArt, uArtBlur, uWin;
uniform vec4 uArtXf;
uniform float uDof, uFocus, uRim, uShell, uShellN, uBreak, uFlash, uWinBottom, uA2C;
uniform vec4 uEyes[2]; uniform float uEyeOn;
uniform int uElem;
varying vec2 vUv; varying vec3 vWPos; varying float vZ; varying float vStr;

vec2 eyeWarp(vec2 uv){
  if (uEyeOn < .5) return uv;
  for (int i=0;i<2;i++){
    vec4 E = uEyes[i];
    if (E.z <= 0.) continue;
    vec2 q = (uv - E.xy) / E.zw;
    float r2 = dot(q,q);
    if (r2 < 1.) { float w = 1. - r2; w = w*w*(3.-2.*w); uv -= uViewL.xy * vec2(E.z*.42, E.w*.32) * w * uEyeOn; }
  }
  return uv;
}
void main(){
  vec2 uv = vUv;
  if (uBreak > .5) {
    if (texture(uWin, vUv).r > .5 || vZ < .003 || vUv.y < uWinBottom) discard;
  }
  float rh; vec2 off = ripple(uv, rh) * .014;
  uv += off;
  uv = eyeWarp(uv);
  vec4 sd = texture(uSD, uv);
  float m = sd.g;
  if (uBreak > .5) m *= smoothstep(.0, .04, vUv.x) * smoothstep(1., .96, vUv.x) * smoothstep(1., .96, vUv.y);
  // 深度突变处在倾斜时会被拉丝，直接挖掉，露出后面补全的背景
  m *= 1. - smoothstep(.035, .07, vStr * length(uTilt) * 1.5);
  if (m < mix(.5, .04, uA2C)) discard;
  vec2 auv = uv*uArtXf.xy + uArtXf.zw;
  float blurS = 0.;
  vec3 alb = mix(texture(uArt, auv).rgb, texture(uArtBlur, uv).rgb, blurS);
  vec2 e = vec2(1./${SDW}., 1./${SDH}.);
  // 法线：近处细节 + 稍远的大起伏，两种尺度叠加，脸和身体的弧面更明显
  float dl = texture(uSD, uv - vec2(e.x,0.)*1.5).r, dr = texture(uSD, uv + vec2(e.x,0.)*1.5).r;
  float dd = texture(uSD, uv - vec2(0.,e.y)*1.5).r, du = texture(uSD, uv + vec2(0.,e.y)*1.5).r;
  float Dl = texture(uSD, uv - vec2(e.x,0.)*6.).r, Dr = texture(uSD, uv + vec2(e.x,0.)*6.).r;
  float Dd = texture(uSD, uv - vec2(0.,e.y)*6.).r, Du = texture(uSD, uv + vec2(0.,e.y)*6.).r;
  float inner = smoothstep(.0, .25, sd.a);
  float hl = texture(uDet, uv - vec2(e.x,0.)*2.).r, hr = texture(uDet, uv + vec2(e.x,0.)*2.).r;
  float hd = texture(uDet, uv - vec2(0.,e.y)*2.).r, hu = texture(uDet, uv + vec2(0.,e.y)*2.).r;
  vec2 gN = (vec2(dl-dr, dd-du)*16. + vec2(Dl-Dr, Dd-Du)*5. + vec2(hl-hr, hd-hu)*3.) * mix(.35, 1., inner);
  vec3 N = normalize(vec3(gN, 1.));
  // 凹处自然变暗（眼窝、衣褶、手臂和身体之间）
  float ring = 0.;
  for (int k = 0; k < 8; k++) { float a = float(k)*.785; ring += texture(uSD, uv + vec2(cos(a),sin(a))*e*9.).r; }
  float cav = clamp((ring/8. - sd.r)*9. + (.5 - texture(uDet, uv).r)*1.6, 0., 1.);
  float ao = 1. - cav*.45*inner;
  float ml = texture(uSD, uv - vec2(e.x,0.)*2.).g, mr = texture(uSD, uv + vec2(e.x,0.)*2.).g;
  float mdn = texture(uSD, uv - vec2(0.,e.y)*2.).g, mup = texture(uSD, uv + vec2(0.,e.y)*2.).g;
  vec2 outward = -vec2(mr-ml, mup-mdn);
  float og = length(outward); outward = og > 1e-4 ? outward/og : vec2(0.);
  vec3 L = uLightL;
  float diff = max(dot(N, L), 0.);
  float wrap = max((dot(N, L) + .45)/1.45, 0.);
  vec3 col = alb * (uAmbCol*.56*ao + uLightCol*(.3*wrap + .3*diff)*mix(1., ao, .5));
  vec3 Hh = normalize(L + uViewL);
  float gl = pow(max(dot(N,Hh),0.), 24.);
  col += uLightCol * gl * .1 * inner * (.5 + .5*dot(alb, vec3(.33)));

  // 轮廓光：侧着看时边缘亮起
  float edgeW = 1. - smoothstep(.0, .14, sd.a);
  float side = max(dot(outward, -uViewL.xy*1.8 + L.xy*.4), 0.);
  vec3 rimCol = mix(vec3(1.,.93,.82), vec3(.55,.75,1.4), uNight) * mix(vec3(1.), vec3(1.3,.75,.45), uDusk);
  col += rimCol * edgeW * (.02 + .6*side) * uRim * (.35 + .65*length(uViewL.xy)*2.2);

  if (uElem == 1) {
    float fl = .7 + .3*sin(uTime*9.) * sin(uTime*5.3+1.);
    col += alb * vec3(1.,.45,.12) * smoothstep(.8, .0, vUv.y) * .55 * fl;
  } else if (uElem == 2) {
    float ca = caustic(vUv*vec2(1.4,1.9) + vec2(uTime*.02,0.), uTime*.55);
    col += alb * ca * vec3(.35,.75,1.) * .5;
  } else if (uElem == 4) {
    col = mix(col, col*vec3(.88,.97,1.12), .4);
  }
  col += alb * uFlash * vec3(1.7,1.8,2.3);
  col += rh * .25 * (col + .05);
  if (uShell > 0.) {
    // 厚度侧面：用柔化后的颜色，一层层看不出重影，像卡片立牌的切边
    float k = uShell / uShellN;
    vec3 sideA = texture(uArtBlur, uv).rgb;
    col = sideA * (uAmbCol*.4 + uLightCol*.18) * (.8 - .25*k);
  }
  gl_FragColor = vec4(col, smoothstep(.2, .6, m));
}`;

// ---------------------------------------------------------------------------
// 玻璃覆膜（第二遍，采样已渲染的画面做折射）
export const GLASS_VERT = /* glsl */`
varying vec2 vUv; varying vec3 vWPos; varying vec3 vWN; varying vec3 vWT; varying vec3 vWB;
void main(){
  vUv = position.xy / vec2(CW, CH) + .5;
  vec4 wp = modelMatrix * vec4(position, 1.);
  vWPos = wp.xyz; mat3 m = mat3(modelMatrix);
  vWN = normalize(m*vec3(0,0,1)); vWT = normalize(m*vec3(1,0,0)); vWB = normalize(m*vec3(0,1,0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export const GLASS_FRAG = /* glsl */`
uniform sampler2D uScene, uWin;
uniform vec2 uRes;
uniform float uGlass, uRain, uFoil, uSweep, uDisp, uFrost, uHolo;
uniform int uFoilType; uniform vec2 uFoilAngle;
varying vec2 vUv; varying vec3 vWPos; varying vec3 vWN; varying vec3 vWT; varying vec3 vWB;

// 玻璃上的水珠：xy 法线，z 遮罩
vec3 drops(vec2 uv){
  vec2 asp = vec2(CW/CH, 1.);
  vec3 res = vec3(0.);
  // 静止的小水珠
  vec2 g = uv*asp*26.; vec2 id = floor(g); vec2 f = fract(g) - .5;
  vec2 h = hash22(id);
  float life = fract(uTime*.06 + h.x*3.);
  float r = max(mix(.12, .3, hash21(id+3.)) * smoothstep(0., .08, life) * smoothstep(1., .7, life) * step(.68, h.y), .001);
  vec2 dv = f - (h - .5)*.5;
  float dist = length(dv);
  float m = smoothstep(r, r*.75, dist);
  if (m > 0.) res = vec3(dv/(r+1e-4)*1.1, m);
  // 滑落的水珠和拖尾
  vec2 g2 = uv*asp*vec2(7., 1.);
  float cx = floor(g2.x); vec2 hh = hash22(vec2(cx, 7.));
  if (hh.x > .35) {
    float sp = .12 + hh.y*.15;
    float yy = 1.15 - fract(uTime*sp + hh.x*5.)*1.4;
    float wob = sin(uv.y*40. + hh.y*10.)*.08;
    vec2 q = vec2(fract(g2.x) - .5 - wob, (uv.y - yy)*7.*.9);
    q.y *= q.y > 0. ? 1.4 : .9;
    float rr = .22;
    float dd = length(q);
    float mm = smoothstep(rr, rr*.78, dd);
    if (mm > res.z) res = vec3(q/rr*1.2, mm);
    // 拖尾小水滴
    if (uv.y > yy) {
      float ty = (uv.y - yy)*30.;
      vec2 tq = vec2((fract(g2.x)-.5-wob)*3.2, fract(ty) - .5);
      float tr = max(.23 * smoothstep(.55, .0, uv.y - yy) * step(.4, hash21(vec2(cx, floor(ty)))), .001);
      float tm = smoothstep(tr, tr*.7, length(tq));
      if (tm > res.z) res = vec3(tq/(tr+1e-4)*.8, tm);
    }
  }
  return res;
}

float scratches(vec2 uv){
  float s = 0.;
  for (int i=0;i<3;i++){
    float fi = float(i);
    vec2 g = uv*vec2(5.+fi*2., 7.+fi*3.) + fi*13.1;
    vec2 id = floor(g); vec2 f = fract(g);
    vec2 h = hash22(id);
    float a = h.x*PI;
    vec2 dir = vec2(cos(a), sin(a));
    vec2 p = f - .5 - (h - .5)*.3;
    float along = dot(p, dir), across = dot(p, vec2(-dir.y, dir.x));
    float len = .25 + .3*hash21(id+5.);
    s += smoothstep(.004, .0, abs(across)) * smoothstep(len, len*.6, abs(along)) * step(.45, h.y);
  }
  return s;
}

void main(){
  vec2 suv = gl_FragCoord.xy / uRes;
  vec2 uv = vUv;
  vec2 win = texture(uWin, uv).rg;
  vec3 nL = vec3(0., 0., 1.);
  nL.xy += (vec2(vnoise(uv*5.), vnoise(uv*5.+9.)) - .5) * .006 * uGlass;
  float rh; vec2 ro = ripple(uv, rh);
  nL.xy += ro * .5;
  float dm = 0.;
  if (uRain > 0.) {
    vec3 dr = drops(uv);
    dm = dr.z * uRain;
    nL.xy += dr.xy * dm * .9;
  }
  if (uFrost > 0.) {
    float fe = 1. - smoothstep(.15, .75, win.g);
    float fn = fbm(uv*vec2(30., 42.));
    nL.xy += (vec2(fbm3(uv*80.), fbm3(uv*80.+3.)) - .5) * .35 * fe * uFrost;
  }
  nL = normalize(nL);
  float asp = uRes.x/uRes.y;
  vec2 roff = nL.xy * vec2(.018/asp, .018) * 1.2;
  roff -= nL.xy * dm * vec2(.05/asp, .05);
  vec3 sc;
  if (uDisp > 0.) {
    sc.r = texture(uScene, suv + roff*1.2).r;
    sc.g = texture(uScene, suv + roff).g;
    sc.b = texture(uScene, suv + roff*.8).b;
  } else sc = texture(uScene, suv + roff).rgb;

  vec3 N = normalize(normalize(vWT)*nL.x + normalize(vWB)*nL.y + normalize(vWN)*nL.z);
  vec3 V = normalize(cameraPosition - vWPos);
  vec3 R = reflect(-V, N);
  float ndv = max(dot(N,V), 0.);
  float fres = .04 + .96*pow(1. - ndv, 5.);
  vec3 col = sc;
  // 窗口内侧阴影（窗口有深度）
  col *= mix(.5, 1., smoothstep(.0, .55, win.g));
  vec3 e = env(R);
  col += e * fres * .32 * uGlass + e * .018 * uGlass;
  float rl = max(dot(R, uLightW), 0.);
  col += uLightCol * (pow(rl, 420.)*1.4 + scratches(uv)*pow(rl, 6.)*.16) * uGlass;
  if (dm > 0.) {
    col += uLightCol * pow(max(dot(R, uLightW),0.), 60.) * 2.2 * dm;
    col *= 1. - smoothstep(.55, 1., length(nL.xy)*1.6)*.25*dm;
  }
  if (uFrost > 0.) {
    float fe = 1. - smoothstep(.12, .7, win.g);
    float cr = fbm(uv*vec2(26.,36.)+3.);
    float fr = fe * (.55 + .45*cr) * uFrost;
    col = mix(col, vec3(.75,.88,1.)*(.35 + .5*dot(e,vec3(.33))) + col*.25, fr*.75);
    col += smoothstep(.62,.7,fbm(uv*vec2(90.,125.))) * fe * uFrost * .6 * vec3(.8,.9,1.);
  }
  // 镭射暗纹覆膜
  if (uFoil > 0.) {
    vec2 fp = foilPat(uv, uFoilType);
    float vis = smoothstep(.6, .05, length(uTilt - uFoilAngle));
    float tv = dot(V, normalize(vWT))*2.2 + dot(V, normalize(vWB))*1.4;
    vec3 rb = rainbowD(fp.y*2. + tv + uv.y, .04);
    vec3 tone = mix(vec3(.5), rb*rb, uDisp > 0. ? .35 : 0.);
    col += tone * fp.x * (.002 + .024*vis) * uFoil;
  }
  // 整面镭射（镭射材质）
  if (uHolo > 0.) {
    float tv = dot(V, normalize(vWT))*2.6 + dot(V, normalize(vWB))*1.8;
    float band = smoothstep(.0, 1., sin((uv.x*1.4 + uv.y*.9 + tv)*3.1)*.5+.5);
    vec3 rb = rainbowD(uv.x*1.3 - uv.y*.6 + tv, .04);
    float l = dot(sc, vec3(.33));
    col += mix(vec3(.5), rb*rb, .45) * band * (.006 + .045*l) * uHolo;
  }
  // 扫光
  if (uSweep > 0.) {
    float s0 = dot(uv - .5, normalize(vec2(.8, .6))) - (uTilt.x*.8 - uTilt.y*.6) + .62;
    float w = 9.;
    vec3 band = uDisp > 0. ? vec3(exp(-pow((s0-.02)*w,2.)), exp(-pow(s0*w,2.)), exp(-pow((s0+.02)*w,2.))) : vec3(exp(-pow(s0*w,2.)));
    float core = exp(-pow(s0*40.,2.));
    col += (band*.035 + core*.03) * uSweep * uLightCol * (.6 + .8*dot(sc, vec3(.33)));
  }
  // 影棚柔光箱在玻璃上的倒影：一块很淡、边缘柔和的长方形，跟着倾斜滑过
  {
    vec2 sb = uv - vec2(.5 - uTilt.x*.95, .74 + uTilt.y*.75);
    sb = mat2(.94, -.34, .34, .94) * sb;
    float box = smoothstep(.3, .16, abs(sb.x)) * smoothstep(.12, .05, abs(sb.y));
    col += box * (.028 + .03*uGlass) * uLightCol;
  }
  if (uShine > -5.) {
    float s1 = dot(uv - .5, normalize(vec2(.75, .66))) - uShine;
    vec3 bS = vec3(exp(-pow((s1-.01)*6.,2.)), exp(-pow(s1*6.,2.)), exp(-pow((s1+.01)*6.,2.)));
    float cS = exp(-pow(s1*30.,2.));
    col += (bS*.07 + cS*.2) * vec3(1.,.96,.9) * (.5 + .9*dot(sc, vec3(.33)));
  }
  gl_FragColor = vec4(col, 1.);
}`;

// ---------------------------------------------------------------------------
// 粒子（浮尘、元素粒子、余烬）
export const PTS_VERT = /* glsl */`
attribute vec4 aSeed;   // x,y,z 随机，w 层
uniform vec3 uBoxMin, uBoxMax;
uniform float uMode;    // 0 浮尘 1 火星 2 气泡 3 雪 4 电火花 5 余烬
uniform float uPR, uSize, uSpeed;
varying float vA; varying float vK; varying float vLife;
void main(){
  vec3 sz = uBoxMax - uBoxMin;
  vec3 p = uBoxMin + aSeed.xyz * sz;
  float t = uTime * uSpeed;
  float life = 0.;
  if (uMode < .5) {
    p.y = uBoxMin.y + fract(aSeed.y + t*.012*(1.+aSeed.w)) * sz.y;
    p.x += sin(t*.3 + aSeed.x*30.)*.015; p.z += cos(t*.23 + aSeed.y*20.)*.01;
    vA = .65 + .35*sin(uTime*.45 + aSeed.x*50.);
  } else if (uMode < 1.5) {
    life = fract(aSeed.w*7.3 + t*(.35 + aSeed.x*.4));
    p.y = uBoxMin.y + life * sz.y * (.7 + aSeed.z*.5);
    p.x += sin(life*9. + aSeed.y*20.)*.03 + (vnoise(vec2(aSeed.x*10., t))-.5)*.05;
    vA = smoothstep(0., .1, life) * (1. - life);
  } else if (uMode < 2.5) {
    life = fract(aSeed.w*5.1 + t*(.12 + aSeed.x*.1));
    p.y = uBoxMin.y + life * sz.y;
    p.x += sin(life*14. + aSeed.y*20.)*.01;
    vA = smoothstep(0., .1, life) * smoothstep(1., .85, life);
  } else if (uMode < 3.5) {
    life = fract(aSeed.w*3.7 + t*(.05 + aSeed.x*.05));
    p.y = uBoxMax.y - life * sz.y;
    p.x += sin(life*8. + aSeed.y*20. + uTime*.5)*.03;
    vA = smoothstep(0., .1, life) * smoothstep(1., .9, life);
  } else if (uMode < 4.5) {
    float k = floor(uTime*12. + aSeed.w*10.);
    vec2 h = hash22(vec2(k, aSeed.x*100.));
    p += (vec3(h, hash21(h)) - .5) * .04;
    vA = step(.7, hash21(vec2(k, aSeed.y))) ;
  } else if (uMode > 5.5) {
    p.x += sin(t*.07 + aSeed.x*20.)*.02; p.y += cos(t*.05 + aSeed.y*20.)*.015;
    vA = .55 + .45*sin(uTime*.35 + aSeed.w*30.);
  } else {
    life = fract(aSeed.w*9.1 + t*(.25 + aSeed.x*.35));
    p.y += life * .16 * (.6 + aSeed.z);
    p.x += sin(life*7. + aSeed.y*30.)*.015;
    vA = smoothstep(0., .08, life) * (1. - life);
  }
  vLife = life; vK = aSeed.x;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  float size = uSize * (.5 + aSeed.z) * uPR / -mv.z;
  if (uMode > 3.5 && uMode < 4.5) size *= .6;
  gl_PointSize = min(size, (uMode > 5.5 ? 140. : 28.)*uPR);
  gl_Position = projectionMatrix * mv;
}`;

export const PTS_FRAG = /* glsl */`
uniform float uMode, uInt;
uniform vec3 uCol;
varying float vA; varying float vK; varying float vLife;
void main(){
  vec2 q = gl_PointCoord - .5;
  float d = length(q);
  float a;
  vec3 c = uCol;
  if (uMode > 1.5 && uMode < 2.5) { a = smoothstep(.5, .4, d) * (smoothstep(.25, .45, d) + .15); }
  else if (uMode > 2.5 && uMode < 3.5) { a = smoothstep(.5, .1, d); }
  else if (uMode > 5.5) { a = smoothstep(.5, .3, d); a *= a * (.8 + .2*smoothstep(.2, .45, d)); }
  else { a = smoothstep(.5, .0, d); a *= a; }
  if (uMode > .5 && uMode < 1.5) c = mix(vec3(2.2,1.,.32), vec3(1.1,.25,.06), vLife);
  if (uMode > 4.5 && uMode < 5.5) c = mix(vec3(4.5,2.,.5), vec3(1.8,.3,.05), vLife);
  if (uMode > 3.5 && uMode < 4.5) c = vec3(1.3,1.5,2.4);
  float l = a * vA * uInt;
  if (l < .003) discard;
  gl_FragColor = vec4(c * l, 1.);
}`;

// 体积光束
export const BEAM_VERT = /* glsl */`
varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
export const BEAM_FRAG = /* glsl */`
uniform vec3 uCol; uniform float uInt, uSeed;
varying vec2 vUv;
void main(){
  float across = smoothstep(0., .5, vUv.x) * smoothstep(1., .5, vUv.x);
  across = pow(across, 1.6);
  float along = smoothstep(1., .75, vUv.y) * pow(vUv.y, .6);
  float n = fbm3(vec2(vUv.x*5. + uSeed, vUv.y*1.2 - uTime*.05));
  float streak = .55 + .45*smoothstep(.3, .8, vnoise(vec2(vUv.x*14. + uSeed*3., uTime*.08)));
  float a = across * along * (.5 + .7*n) * streak * uInt;
  gl_FragColor = vec4(uCol * a, 1.);
}`;

// 闪电
export const BOLT_FRAG = /* glsl */`
uniform float uInt; varying vec2 vUv;
void main(){
  float a = smoothstep(1., 0., abs(vUv.x - .5)*2.);
  float core = smoothstep(.25, 0., abs(vUv.x - .5));
  vec3 c = vec3(1.6,1.8,3.2)*a*a + vec3(4.)*core;
  gl_FragColor = vec4(c * uInt, 1.);
}`;

// 窗口内壁：像画框的衬板一样往里退进去，倾斜时能看到内壁和一圈金边
export const WALL_VERT = /* glsl */`
varying vec3 vN; varying float vD; varying vec3 vP;
void main(){ vN = normal; vD = uv.y; vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
export const WALL_FRAG = /* glsl */`
uniform vec3 uTint;
varying vec3 vN; varying float vD; varying vec3 vP;
void main(){
  vec3 N = normalize(vN);
  vec3 V = normalize(uViewL);
  vec3 L = normalize(uLightL);
  float ndl = max(dot(N, L), 0.);
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.);
  float back = smoothstep(.0, 1., vD);
  float grain = .88 + .12*vnoise(vec2((vP.x + vP.y)*900., vD*4.));
  vec3 c = vec3(.02,.018,.016) * (uAmbCol*.7 + uLightCol*(.2 + ndl*1.1)) * grain * (1. - back*.8);
  c += uLightCol * (pow(nh, 50.)*.06 + pow(nh, 8.)*.01) * (1. - back);
  float lip = smoothstep(.2, .08, vD);
  vec3 gold = uTint * (uAmbCol*.25 + uLightCol*(.18 + ndl*.75)) + uTint*uLightCol*pow(nh, 26.)*1.1;
  c = mix(c, gold, lip);
  c += uTint * .05 * smoothstep(.05, .0, vD);
  gl_FragColor = vec4(c, 1.);
}`;
