// 着色器。颜色直接按屏幕色（sRGB）来调，不做额外换算，跟画画一样。
export const COMMON = /* glsl */`
precision highp float;
uniform float uTime, uT, uCam, uGrow, uBlow, uBlowDir;
uniform vec3 uSunC, uShadeC, uL, uHaze;
#define PI 3.14159265
float hash1(float n){ return fract(sin(n)*43758.5453123); }
float hash2(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y); }
// 每一格离开地面的时间：中间先走，一圈圈往外
float liftAt(float r){ return 0.015 + r*0.20; }
`;

// ---------- 云海用的噪声贴图：只在打开时画一次 ----------
export const NOISE_FS = /* glsl */`
precision highp float;
varying vec2 vUv;
vec2 h22(vec2 p){ vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); p3+=dot(p3,p3.yzx+33.33); return fract((p3.xx+p3.yz)*p3.zy); }
float h21(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
// 一个个鼓起来的圆包（可以无缝拼接）
float puff(vec2 uv,float n,float s){ vec2 p=uv*n,i=floor(p),f=p-i; float b=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),c=mod(i+g,n); vec2 o=h22(c+s); float r=.55+.45*h21(c+s*1.7);
    float d=length(g+o-f)/r; b=max(b,sqrt(max(0.,1.-d*d))*r); }
  return b; }
float vn(vec2 uv,float n,float s){ vec2 p=uv*n,i=floor(p),f=p-i; f=f*f*(3.-2.*f);
  #define H(a) h21(mod(i+a,n)+s)
  return mix(mix(H(vec2(0,0)),H(vec2(1,0)),f.x),mix(H(vec2(0,1)),H(vec2(1,1)),f.x),f.y); }
float fb(vec2 uv,float n,float s){ float a=.5,r=0.; for(int k=0;k<5;k++){ r+=a*vn(uv,n,s); n*=2.; s+=7.; a*=.5; } return r; }
void main(){
  vec2 w=vec2(fb(vUv,6.,3.),fb(vUv,6.,19.))-.5;
  vec2 q=vUv+w*.05;
  float big=puff(q,5.,11.)*.62+puff(q,10.,23.)*.30;
  float h=big+puff(q,22.,31.)*.17*(.4+big)+puff(q,46.,47.)*.09*(.4+big)+puff(q,90.,59.)*.045;
  float mask=fb(vUv,4.,71.);
  float wisp=fb(vec2(vUv.x,vUv.y)+w*.12,8.,91.);
  float fine=puff(q,16.,83.)*.6+puff(q,36.,97.)*.3+puff(q,80.,101.)*.12;
  gl_FragColor=vec4(h/1.15,mask,wisp,fine);
}`;
export const QUAD_VS = /* glsl */`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }`;

// ---------- 天空 + 云海 ----------
export const SKY_FS = /* glsl */`
uniform sampler2D uNoise; uniform vec2 uTan; uniform float uPitch,uYaw,uCamH,uShiftY;
uniform vec3 uSky0,uSky1,uSky2,uAbyss,uCl0,uCl1,uCl2,uCl3,uSunCol; uniform vec2 uSunAt; uniform float uGlow,uNight,uAurora,uCover;
varying vec2 vUv;
vec2 rot(vec2 v,float a){ float c=cos(a),s=sin(a); return vec2(c*v.x-s*v.y,s*v.x+c*v.y); }
uniform vec2 uOff;
float gAmp,gLod;
float H(vec2 p){ p+=uOff*(1.-uCam);
  vec2 d=vec2(uTime*.007,uTime*.003);
  float m=textureLod(uNoise,p*.0125+d*.24+.37,0.).g;
  vec4 a=textureLod(uNoise,p*.031+d,max(0.,gLod-2.));
  float x=clamp((m-.5)*2.6+(uCover+.10*(1.-uCam)-.5)*2.,-1.,.30)+a.r*1.12-.52; if(x<=-.2) return 0.;
  float f=textureLod(uNoise,p*.115+d*1.6,gLod).a;
  x+=f*.24-.09; if(x<=0.) return 0.;
  return pow(x,.60)*1.62*gAmp;
}
void main(){
  vec2 nd=(vUv*2.-1.)*uTan;
  vec3 rd=normalize(vec3(nd.x,nd.y+uShiftY,-1.));
  rd.yz=rot(rd.yz,-uPitch); rd.xz=rot(rd.xz,uYaw);
  vec3 sun=normalize(vec3(sin(uSunAt.x)*cos(uSunAt.y),sin(uSunAt.y),-cos(uSunAt.x)*cos(uSunAt.y)));
  float up=rd.y;
  vec3 sky=mix(uSky2,uSky1,smoothstep(-.02,.26,up)); sky=mix(sky,uSky0,smoothstep(.16,.80,up));
  float sd=max(dot(rd,sun),0.);
  // 星星、月亮、极光
  if(uNight>.01 && up>-.1){
    vec2 sp=vec2(atan(rd.x,-rd.z),asin(clamp(up,-1.,1.)))*46.; vec2 ic=floor(sp); vec2 fc=fract(sp)-.5;
    float rnd=hash2(ic+7.); vec2 off=(vec2(hash2(ic+1.3),hash2(ic+4.1))-.5)*.7;
    float s=smoothstep(.13*(.25+rnd*rnd),.0,length(fc-off))*step(.72,rnd);
    s*=.55+.45*sin(uTime*(1.+rnd*2.)+rnd*40.);
    sky+=s*uNight*smoothstep(.02,.35,up)*vec3(.95,.97,1.)*(.35+rnd*.65);
    if(uAurora>.01){
      float ax=atan(rd.x,-rd.z); float base=.24+.05*sin(ax*3.+uTime*.05)+.07*(texture2D(uNoise,vec2(ax*.35+uTime*.004,.3)).b-.5)*2.;
      float hgt=up-base; float cur=texture2D(uNoise,vec2(ax*1.3+uTime*.01,.7)).b; float fine=texture2D(uNoise,vec2(ax*5.,.12)).b;
      float band=smoothstep(-.015,.03,hgt)*exp(-max(hgt,0.)*(5.+6.*cur))*(.35+.9*smoothstep(.3,.7,cur))*(.6+.7*fine);
      sky+=uAurora*band*mix(vec3(.10,.62,.52),vec3(.38,.30,.82),smoothstep(0.,.30,hgt))*.72;
    }
  }
  // 高空的细云丝
  if(up>.03){ vec2 cp=rd.xz/(up+.16); float c1=texture2D(uNoise,rot(cp,.5)*vec2(.05,.17)+vec2(uTime*.0012,0.)).b; float c2=texture2D(uNoise,rot(cp,.4)*vec2(.16,.42)).b;
    float ci=smoothstep(.52,.86,c1*.72+c2*.34)*smoothstep(.04,.22,up)*(1.-smoothstep(.55,.95,up)); sky=mix(sky,uCl0,ci*(.55-.35*uNight)); }
  // 太阳和它周围的光
  float glow=pow(sd,5.)*.20+pow(sd,28.)*.34+pow(sd,260.)*.55;
  sky=mix(sky,uSunCol,clamp(glow*uGlow,0.,1.));
  float disc=smoothstep(.99925,.99955,sd); sky=mix(sky,vec3(1.,.995,.96),disc*(.55+.45*uNight));
  vec3 col=sky;
  // 云海：一片高低起伏的云，沿着视线一步步走过去找到它
  float hi=2.3; vec3 ro=vec3(0.,uCamH,0.);
  if(up<.22){
    float t=up<0.?max(0.,(uCamH-hi)/(-up)):5.; t=min(t,8.); float tp=t; bool hit=false; vec3 p; float d=1.;
    for(int i=0;i<54;i++){
      p=ro+rd*t; gAmp=1.+smoothstep(10.,50.,t)*1.7; gLod=log2(max(1.,t*.20));
      d=p.y-H(p.xz); if(d<.0){hit=true;break;}
      if(p.y<0.||t>90.) break;
      tp=t; t+=max(d*.42,.010*t+.01);
    }
    if(hit){ float lo=tp,hh=t; for(int i=0;i<5;i++){ t=(lo+hh)*.5; p=ro+rd*t; if(p.y<H(p.xz)) hh=t; else lo=t; } }
    float tg=up<-.0005?uCamH/(-up):400.; float fog=1.-exp(-(hit?t:tg)*.020);
    vec3 low=mix(uAbyss,uHaze,clamp(fog,0.,1.));
    vec3 base=mix(sky,low,smoothstep(.01,-.06,up));
    if(hit){
      float e=.075+.011*t; float h0=p.y,hx=H(p.xz+vec2(e,0.))-H(p.xz-vec2(e,0.)),hz=H(p.xz+vec2(0.,e))-H(p.xz-vec2(0.,e));
      vec3 n=normalize(vec3(-hx,e*2.,-hz));
      vec3 L=normalize(vec3(sun.x<0.?-.85:.85,.62,-.12));
      float ndl=dot(n,L);
      float sh=1.; for(int k=1;k<5;k++){ float s=float(k)*float(k)*.075*gAmp; vec3 q=p+L*s; sh=min(sh,smoothstep(-.30,.08,(q.y-H(q.xz))/gAmp)); }
      float rel=clamp(p.y/(1.6*gAmp),0.,1.);
      float v=smoothstep(-.45,1.0,ndl)*mix(.60,1.,sh)*(.56+.44*rel)+.04;
      vec3 c=mix(uCl3,uCl2,smoothstep(.02,.22,v)); c=mix(c,uCl1,smoothstep(.22,.44,v)); c=mix(c,uCl0,smoothstep(.44,.72,v));
      c=mix(mix(uCl3,uCl2,.4),c,smoothstep(.0,.30,rel));
      float rim=pow(1.-max(dot(n,-rd),0.),3.)*pow(sd,4.); c+=uSunCol*rim*.45*uGlow;
      c=mix(c,uHaze,fog*.72);
      c=mix(c,uSunCol,pow(sd,12.)*.34*uGlow);
      col=mix(base,c,smoothstep(.0,.20,p.y/gAmp));
    } else col=base;
  }
  // 码的画面：最上面压一点天色，标题看得清
  col=mix(col,mix(uSky0,uSky1,.25),(1.-uCam)*.62*smoothstep(.70,1.,vUv.y));
  // 斜斜的光束
  if(uNight<.9){
    vec2 a=vec2(rd.x-sun.x,rd.y-sun.y); float an=atan(a.x,-a.y); float r=length(a);
    float ray=texture2D(uNoise,vec2(an*.42+uTime*.0015,.5)).b*.6+texture2D(uNoise,vec2(an*1.1-uTime*.002,.2)).b*.4;
    ray=smoothstep(.46,.74,ray)*exp(-r*1.9)*smoothstep(.0,.12,r); col+=uSunCol*ray*.20*uGlow*(1.-uNight)*uCam;
  }
  gl_FragColor=vec4(col+(hash2(gl_FragCoord.xy)-.5)/255.,1.);
}`;
export const BLIT_FS = /* glsl */`uniform sampler2D uMap; uniform vec2 uSz; varying vec2 vUv;
void main(){ // 平滑放大：云画得小一点也没有锯齿
  vec2 p=vUv*uSz-.5,f=fract(p),i=p-f; vec2 f2=f*f,f3=f2*f; vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3; vec2 h0=(i-.5+w1/g0)/uSz+.0,h1=(i+1.5+w3/g1)/uSz;
  vec3 c=(texture2D(uMap,vec2(h0.x,h0.y)).rgb*g0.x+texture2D(uMap,vec2(h1.x,h0.y)).rgb*g1.x)*g0.y+(texture2D(uMap,vec2(h0.x,h1.y)).rgb*g0.x+texture2D(uMap,vec2(h1.x,h1.y)).rgb*g1.x)*g1.y;
  gl_FragColor=vec4(c,1.); }`;

// ---------- 地面：同一块方片，从码的纸面变成草地 ----------
export const GROUND_VS = /* glsl */`varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
export const GROUND_FS = /* glsl */`
uniform sampler2D uCode,uShadow,uNoise; uniform vec3 uPaper,uG0,uG1,uG2; uniform float uCells,uCodeIn,uSnow;
varying vec2 vUv; varying vec3 vP;
void main(){
  vec2 q=vP.xz; vec2 cell=floor(vUv*uCells); vec2 cc=((cell+.5)/uCells-.5)*20.; float rc=length(cc)*.1;
  // 圆角纸片 → 方方正正的一块地
  float rad=mix(1.1,.02,smoothstep(.1,.5,uT)); vec2 dq=abs(q)-(10.-rad); float sdf=length(max(dq,0.))+min(max(dq.x,dq.y),0.)-rad;
  float aa=fwidth(sdf)+1e-5; float cov=1.-smoothstep(-aa,aa*.2,sdf); if(cov<.01) discard;
  vec3 code=texture2D(uCode,vUv).rgb;
  float gone=smoothstep(0.,.02,uT-liftAt(rc));
  vec3 paper=mix(mix(uPaper,code,uCodeIn),uPaper,gone);
  // 草从中间一圈圈铺开
  float r=length(q)*.1+ (texture2D(uNoise,q*.05).b-.5)*.28; float front=smoothstep(.14,.56,uT)*1.95-.2;
  float gr=smoothstep(0.,.10,front-r); float lip=gr*(1.-smoothstep(.10,.34,front-r));
  vec4 nz=texture2D(uNoise,q*.045+.2); vec4 n2=texture2D(uNoise,q*.21);
  vec3 g=mix(uG0,uG1,smoothstep(.30,.66,nz.g*.55+n2.b*.5)); g=mix(g,uG2,smoothstep(.55,.85,n2.a*.7+nz.b*.3)*.34);
  g=mix(g,uG2,lip*.55);
  vec4 sh=texture2D(uShadow,vUv); float sv=mix(1.,sh.r,uGrow); float ao=mix(1.,sh.g,uGrow);
  vec3 lit=g*mix(uShadeC,uSunC,sv)*mix(.72,1.,ao);
  if(uSnow>.01){ float sp=step(.985,hash2(floor(q*26.))); lit+=uSnow*sp*.18*sv; }
  vec3 col=mix(paper,lit,gr);
  gl_FragColor=vec4(col,cov);
}`;

// ---------- 叶子：每一片都是从码上飞起来的一小格 ----------
export const LEAF_VS = /* glsl */`
attribute vec2 aSq; attribute vec2 aLf; attribute float aV;
attribute vec3 iEnd,iNrm; attribute vec3 iStart; attribute vec4 iRnd; attribute vec4 iLit; // iLit: 受光 遮挡 变色 出生
uniform float uSub,uSize,uRoll,uFlat0;
varying float vV; varying vec4 vLit; varying vec3 vN; varying float vMix; varying vec2 vS; varying float vFin; varying float vR; varying vec3 vW;
mat3 basis(vec3 n,vec3 hint,float a){ vec3 t=normalize(cross(hint,n)+vec3(1e-4,0.,0.)); vec3 b=cross(n,t); float c=cos(a),s=sin(a); return mat3(c*t+s*b,-s*t+c*b,n); }
void main(){
  float r0=length(iStart.xy)*.1;
  float d0=liftAt(r0)+iRnd.x*.11; float dur=.50+iRnd.y*.14; float s=clamp((uT-d0)/dur,0.,1.);
  float e=s*s*s*(s*(s*6.-15.)+10.);
  // 绕着树干盘旋上升
  float a0=atan(iStart.y,iStart.x),a1=atan(iEnd.z,iEnd.x); float da=mod(a1-a0+PI,2.*PI)-PI; da+=2.*PI*step(da,.6);
  float ang=a0+da*e; float R0=length(iStart.xy),R1=length(iEnd.xz);
  float rad=mix(R0,R1,e)+sin(PI*e)*(.6+iRnd.z*2.4);
  float hy=smoothstep(.04,1.,s); float y=mix(.02,iEnd.y,hy*hy*(1.6-.6*hy))+sin(PI*s)*(.5+iRnd.y*1.6);
  vec3 p=vec3(cos(ang)*rad,y,sin(ang)*rad);
  // 起飞、落定时回到准确的位置
  p=mix(p,iEnd,smoothstep(.93,1.,s)); p=mix(vec3(iStart.x,.02,iStart.y),p,smoothstep(0.,.05,s));
  float done=smoothstep(.80,1.,s);
  // 风
  float w=sin(uTime*1.15+iEnd.x*.33+iEnd.z*.21)+.5*sin(uTime*2.3+iEnd.y*.7+iRnd.x*6.);
  float hf=smoothstep(2.,14.,iEnd.y); p+=vec3(.075,.0,-.05)*w*hf*done;
  vec3 n=normalize(iNrm+(iRnd.xyz-.5)*1.25);
  float flut=sin(uTime*(2.+iRnd.y*2.5)+iRnd.x*40.)*.16*done;
  mat3 B1=basis(normalize(n+vec3(flut,0.,flut)),normalize(vec3(iEnd.x,-3.,iEnd.z)+.01),(iRnd.w-.5)*uRoll);
  float tum=s*(1.-s)*4.; float ta=(iRnd.x*9.+uT*10.)*tum;
  // 从平躺在码上转到树上的朝向
  vec3 n0=normalize(mix(vec3(0.,1.,0.),n,smoothstep(.02,.6,s))+vec3(sin(ta),0.,cos(ta*1.3))*tum*.9);
  mat3 Bf=mat3(vec3(1,0,0),vec3(0,0,-1),vec3(0,1,0)); mat3 Bm=basis(n0,vec3(0.,0.,1.),0.);
  float k=smoothstep(.0,.35,s);
  vec2 sq=aSq*uSub; vec2 lf=aLf*uSize*(.72+iRnd.z*.62)*mix(.66,1.,step(.5,iEnd.y));
  float mid=mix(1.,.8,tum);
  vec3 o0=Bf*vec3(sq,0.); vec3 o1=B1*vec3(lf,aV*.10*uSize); vec3 om=Bm*vec3(mix(sq,lf,k)*mid,0.);
  vec3 off=mix(o0,om,smoothstep(0.,.10,s)); off=mix(off,o1,smoothstep(.62,.95,s));
  // 换季：被一阵风吹走 / 吹来
  float bd=iRnd.z*.35+(.5-iEnd.x*.03)*.25*uBlowDir+.12; float bl=clamp((uBlow-bd*.7)/(1.-bd*.7+.001),0.,1.); float b2=bl*bl;
  p+=uBlowDir*b2*vec3(13.+iRnd.x*10.,3.*sin(iRnd.y*6.3+bl*3.)+2.,-13.-iRnd.w*10.); off*=1.-smoothstep(.72,1.,bl);
  p+=off;
  vV=aV; vLit=iLit; vN=normalize(mix(iNrm,n,.35)); vMix=smoothstep(.12,.72,s); vS=iStart.xy; vFin=iStart.z; vR=iRnd.w; vW=p;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
export const LEAF_FS = /* glsl */`
uniform vec3 uLf0,uLf1,uLf2,uLf3,uAlt,uC0,uC1,uFin; uniform vec3 uEye; uniform float uSnow;
varying float vV; varying vec4 vLit; varying vec3 vN; varying float vMix; varying vec2 vS; varying float vFin; varying float vR; varying vec3 vW;
void main(){
  float ndl=dot(normalize(vN),uL); float v=smoothstep(-.35,.95,ndl);
  v*=mix(1.,.30+.70*vLit.x,uGrow); v=v*.86+(vR-.5)*.24+vV*.07; v*=mix(1.,.55+.45*vLit.y,uGrow);
  vec3 c=mix(uLf0,uLf1,smoothstep(.02,.34,v)); c=mix(c,uLf2,smoothstep(.30,.60,v)); c=mix(c,uLf3,smoothstep(.62,.92,v));
  vec3 alt=mix(mix(uLf1,uAlt*uShadeC*1.12,.35+.65*uSnow),uAlt,smoothstep(.05,.60,v)); c=mix(c,alt,vLit.z);
  // 逆光时叶子透亮
  vec3 V=normalize(uEye-vW); float back=pow(max(dot(-V,uL),0.),2.)*vLit.x; c+=uLf3*back*.22;
  vec3 code=mix(uC0,uC1,clamp((vS.x+vS.y)*.025+.5,0.,1.)); code=mix(code,uFin,vFin);
  gl_FragColor=vec4(mix(code,c,vMix),1.);
}`;

// ---------- 飘落的花瓣 / 叶 / 雪 ----------
export const FALL_VS = /* glsl */`
attribute vec2 aLf; attribute float aV; attribute vec4 iRnd; attribute vec4 iRn2;
uniform float uSize,uFallAmt,uSnow; varying float vC; varying float vV;
void main(){
  float sp=mix(.035,.05,iRnd.y)*mix(1.,.8,uSnow); float f=fract(iRnd.x+uTime*sp);
  float on=step(iRn2.w,uFallAmt)*smoothstep(.72,1.,uGrow*step(.5,uT)*uT);
  float R=mix(9.,16.,uSnow)*sqrt(iRnd.z); float a=iRnd.w*6.283; float H=mix(14.,24.,uSnow);
  vec3 p=vec3(cos(a)*R,H-f*(H+7.),sin(a)*R);
  float ph=iRnd.y*20.; p.x+=sin(uTime*.7+ph)*1.1+f*3.2; p.z+=cos(uTime*.55+ph)*.9-f*3.2; p.y+=sin(uTime*1.3+ph)*.25;
  float an=uTime*(1.+iRnd.z*1.5)+ph; vec3 n=normalize(vec3(sin(an),.6+cos(an*.7),cos(an*1.1))); vec3 t=normalize(cross(n,vec3(.3,1.,.2))); vec3 b=cross(n,t);
  float sc=uSize*mix(.85,.42+iRn2.x*.35,uSnow)*on*smoothstep(0.,.08,f)*smoothstep(1.,.88,f);
  p+=(t*aLf.x+b*aLf.y)*sc; vC=iRn2.y; vV=.5+.5*n.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
export const FALL_FS = /* glsl */`uniform vec3 uF0,uF1; varying float vC; varying float vV; void main(){ vec3 c=mix(uF0,uF1,vC); gl_FragColor=vec4(c*mix(mix(uShadeC,vec3(1.),.55),uSunC,vV),1.); }`;

// ---------- 树干、枝条、垂下来的根 ----------
export const WOOD_VS = /* glsl */`
attribute vec3 aC; attribute vec4 aInfo; // 粗细 出生 受光 种类(0树 1根)
varying vec3 vN; varying vec4 vI; varying vec3 vP;
void main(){
  float isl=aInfo.w; float g=mix(uGrow,smoothstep(.45,1.,uT),isl);
  float k=smoothstep(0.,.22,g*1.22-aInfo.y); vec3 p=aC+normal*aInfo.x*k;
  float hf=smoothstep(3.,14.,aC.y); p+=vec3(.075,0.,-.05)*sin(uTime*1.15+aC.x*.33+aC.z*.21)*hf;
  if(isl>.5) p.xz+=sin(uTime*.9+aC.x*2.+aC.y)*.05*clamp(-aC.y-1.,0.,4.)*vec2(1.,.6);
  if(k<.004) p=aC;
  vN=normal; vI=aInfo; vP=aC+normal*aInfo.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
export const WOOD_FS = /* glsl */`
uniform vec3 uB0,uB1,uRoot; uniform float uSnow; varying vec3 vN; varying vec4 vI; varying vec3 vP;
void main(){
  vec3 n=normalize(vN); float v=smoothstep(-.35,.9,dot(n,uL))*mix(1.,.25+.75*vI.z,1.-vI.w);
  float gr=vnoise(vec2(atan(n.x,n.z)*4.,vP.y*1.1))*.6+vnoise(vec2(atan(n.x,n.z)*9.,vP.y*2.6))*.4;
  vec3 c=mix(uB0,uB1,clamp(v*.85+gr*.45-.12,0.,1.)); c=mix(c,uRoot*(.7+.5*gr),vI.w);
  c*=mix(uShadeC*1.15,uSunC,v); c=mix(c,vec3(.95,.97,1.),uSnow*smoothstep(.45,.8,n.y)*(1.-vI.w));
  gl_FragColor=vec4(c,1.);
}`;

// ---------- 浮岛的石块和土块 ----------
export const ISLE_VS = /* glsl */`
attribute vec3 iPos,iScl; attribute vec4 iK; // 种类 随机 遮挡 深度
varying vec3 vN; varying vec4 vK; varying vec3 vP; varying vec3 vO;
void main(){
  float d=.16+iK.w*.30+iK.y*.10; float s=clamp((uT-d)/.34,0.,1.); float e=1.-pow(1.-s,3.);
  vec3 p=position*iScl*mix(.2,1.,e); p+=iPos*vec3(mix(.55,1.,e),1.,mix(.55,1.,e)); p.y-=(1.-e)*(2.5+iK.y*6.);
  if(s<=0.) p=vec3(0.,-2.,0.);
  vN=normal; vK=iK; vP=position*iScl+iPos; vO=position*2.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
export const ISLE_FS = /* glsl */`
uniform vec3 uG0,uG1,uG2,uD0,uD1,uS0,uS1,uSkyUp,uBounce; uniform float uSnow; varying vec3 vN; varying vec4 vK; varying vec3 vP; varying vec3 vO;
void main(){
  vec3 n=normalize(vN); vec3 an=abs(n); vec2 uv=an.y>.6?vP.xz:(an.x>an.z?vP.zy:vP.xy);
  float br=vnoise(uv*vec2(2.2,3.4)+vK.y*31.)*.6+vnoise(uv*vec2(6.,9.)+vK.y*17.)*.4;
  float t=clamp(vK.y*.78+br*.62-.16,0.,1.); vec3 c;
  if(vK.x<.5) c=mix(uG0,uG1,clamp(t*1.25,0.,1.)); else if(vK.x<1.5) c=mix(uD0,uD1,t); else if(vK.x<2.5) c=mix(uS0,uS1,t); else c=mix(vec3(.93,.87,.76),vec3(1.,.98,.94),t);
  float v=smoothstep(-.15,.85,dot(n,uL));
  float bev=1.-smoothstep(.90,.995,max(an.x,max(an.y,an.z)));
  c=mix(c,c*1.18+.02,bev*step(.2,n.y)*(.3+.7*v)); c*=1.-.16*bev*step(n.y,.2);
  vec3 li=mix(uShadeC,uSunC,v); li=mix(li,uBounce,.34*smoothstep(.2,-.9,n.y)+(.14+.26*vK.w)*(1.-v));
  float ao=mix(.60,1.,vK.z)*mix(.84,1.,smoothstep(-1.1,.6,vO.y)); if(vK.x>2.5) ao=1.;
  c*=li*ao;
  if(vK.x>.5 && uSnow>.01) c=mix(c,vec3(.93,.96,1.)*mix(uShadeC*1.25,uSunC,v),uSnow*smoothstep(.55,.9,n.y));
  c=mix(c,uHaze,.20*vK.w*vK.w);
  if(vK.x>2.5) c=mix(c,vec3(1.,.97,.90)*mix(.80,1.,v),.55);
  gl_FragColor=vec4(c,1.);
}`;

// ---------- 草叶 ----------
export const GRASS_VS = /* glsl */`
attribute vec4 iA; attribute vec4 iB; // x z 高 朝向 | 随机 受光 边缘 色块
uniform float uSnow; varying float vH; varying vec4 vB; 
void main(){
  float r=length(iA.xy)*.1; float front=smoothstep(.14,.60,uT)*1.95-.2; float k=smoothstep(.02,.42,front-r-iB.x*.12);
  k*=1.+.25*sin(PI*clamp((front-r)*1.6,0.,1.));
  float h=iA.z*k*mix(1.,.30,uSnow); float y=position.y; float c=cos(iA.w),s=sin(iA.w);
  vec3 p=vec3(position.x*c,y*h,position.x*s)*vec3(mix(.6,1.,k),1.,mix(.6,1.,k));
  float w=sin(uTime*1.6-iA.x*.55+iA.y*.40)+.45*sin(uTime*3.1+iB.x*20.); vec2 lean=vec2(-s,c)*(.22+iB.x*.35)*h+vec2(.10,-.07)*w*h;
  p.xz+=lean*y*y; if(iB.z>.5){ vec2 o=normalize(iA.xy)*step(9.3,max(abs(iA.x),abs(iA.y))); p.xz+=o*y*h*.7; p.y-=y*y*h*.55; }
  p+=vec3(iA.x,0.,iA.y); if(k<.01) p=vec3(iA.x,-.5,iA.y);
  vH=y; vB=iB; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
export const GRASS_FS = /* glsl */`
uniform vec3 uG0,uG1,uG2; varying float vH; varying vec4 vB;
void main(){ vec3 c=mix(uG0,uG1,clamp(vB.w+vH*.35,0.,1.)); c=mix(c,uG2,vH*vH*(.40+.5*vB.x)); float v=mix(1.,vB.y,uGrow);
  gl_FragColor=vec4(c*mix(uShadeC,uSunC,v),1.); }`;

// ---------- 小花 ----------
export const FLOWER_VS = /* glsl */`
attribute vec3 aCol; attribute vec4 iA; attribute vec4 iB; uniform vec3 uFl0,uFl1,uFl2,uG0,uG1; uniform float uFlowerAmt; varying vec3 vC; varying float vL;
void main(){ float r=length(iA.xy)*.1; float k=smoothstep(.55+iB.x*.2,.80+iB.x*.2,uT)*step(iB.x,uFlowerAmt); k*=1.+.3*sin(PI*k);
  float c=cos(iA.w),s=sin(iA.w); vec3 q=position; q.y*=iA.z; vec3 p=vec3(q.x*c-q.z*s,q.y,q.x*s+q.z*c)*k;
  p.xz+=vec2(.10,-.07)*sin(uTime*1.6-iA.x*.55+iA.y*.40)*p.y*1.2; p+=vec3(iA.x,0.,iA.y); if(k<.01)p=vec3(iA.x,-.5,iA.y);
  vec3 pc=iB.y<.45?uFl0:(iB.y<.75?uFl1:uFl2); vC=aCol.x>.5?pc*(.86+.14*aCol.y):(aCol.y>.5?vec3(1.,.78,.22):mix(uG0,uG1,.55)); vL=iB.z;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const FLOWER_FS = /* glsl */`varying vec3 vC; varying float vL; void main(){ gl_FragColor=vec4(vC*mix(uShadeC*1.1,uSunC,mix(1.,vL,uGrow)),1.); }`;

// ---------- 光点：冬天的灯、空中的微光 ----------
export const GLOW_VS = /* glsl */`
attribute vec3 aCol; attribute vec4 aP; // 大小 相位 漂浮 归属(0通用 1彩灯)
uniform float uPx,uLamp,uMote; varying vec3 vC; varying float vA; varying float vK;
void main(){ vec3 p=position; float on;
  if(aP.w>.5){ on=uLamp*smoothstep(.80,1.,uT)*smoothstep(.5,1.,uGrow)*(1.-uBlow); float tw=.62+.38*sin(uTime*(.8+aP.y*1.6)+aP.y*40.); on*=tw;
    p+=vec3(.075,0.,-.05)*sin(uTime*1.15+p.x*.33+p.z*.21)*smoothstep(2.,14.,p.y); }
  else { float fly=smoothstep(.12,.34,uT)*(1.-smoothstep(.62,.95,uT))*(1.-uBlow); float f=fract(uTime*(.02+aP.y*.03)+aP.y*7.+uT*fly*.8); p.y+=f*9.; p.x+=sin(uTime*.4+aP.y*30.)*1.2; p.z+=cos(uTime*.35+aP.y*50.)*1.2; on=uMote*sin(f*PI)*smoothstep(.7,1.,uT)*(.4+.6*sin(uTime*1.5+aP.y*60.)); on+=fly*sin(f*PI)*(.55+.45*sin(uTime*7.+aP.y*60.)); }
  vC=aCol; vA=max(on,0.); vK=aP.w; vec4 mv=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=aP.x*uPx/(-mv.z); }`;
export const GLOW_FS = /* glsl */`varying vec3 vC; varying float vA; varying float vK; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard;
  if(vK>1.5){ // 树顶的星星
    vec2 q=gl_PointCoord-.5; q.y=-q.y; const vec2 k1=vec2(.809017,-.587785),k2=vec2(-.809017,-.587785); q.x=abs(q.x); q-=2.*max(dot(k1,q),0.)*k1; q-=2.*max(dot(k2,q),0.)*k2; q.x=abs(q.x); q.y-=.155; vec2 ba=.45*vec2(-k1.y,k1.x)-vec2(0.,1.); float h=clamp(dot(q,ba)/dot(ba,ba),0.,.155); float sd=length(q-ba*h)*sign(q.y*ba.x-q.x*ba.y);
    float st=1.-smoothstep(-.012,.006,sd); float o=smoothstep(.0,.25,vA); float gl=exp(-d*d*4.5)*.75*(1.-d*d)*vA; vec3 c=mix(vec3(1.,.80,.34),vec3(1.,.98,.80),smoothstep(.0,-.06,sd)); gl_FragColor=vec4(mix(vC*gl,c,st*o),max(gl*.3,st*o)); return; }
  float a=exp(-d*d*6.)*.55+exp(-d*d*70.)*1.0; a*=vA*(1.-d*d); gl_FragColor=vec4(mix(vC,vec3(1.),exp(-d*d*70.)*.75)*a,a*.35); }`;
