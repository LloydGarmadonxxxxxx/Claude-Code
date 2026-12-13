(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mo="187",qu=0,ul=1,Yu=2,ss=1,Zu=2,sr=3,pi=0,jt=1,mn=2,fi=0,cr=1,Bi=2,hl=3,fl=4,Ku=5,Fi=100,$u=101,Ju=102,Qu=103,ju=104,eh=200,th=201,nh=202,ih=203,Fc=204,Oc=205,rh=206,sh=207,ah=208,oh=209,lh=210,ch=211,uh=212,hh=213,fh=214,Ma=0,ya=1,ba=2,mr=3,Ea=4,Ta=5,wa=6,Aa=7,Bc=0,dh=1,ph=2,Cn=0,yo=1,bo=2,Eo=3,To=4,wo=5,Ao=6,Ps=7,zc=300,Hi=301,gr=302,ks=303,Gs=304,Ra=1e3,vn=1001,Ca=1002,Ft=1003,mh=1004,Pr=1005,wt=1006,Hs=1007,wn=1008,ln=1009,kc=1010,Gc=1011,vr=1012,Ro=1013,Pn=1014,An=1015,Jt=1016,Co=1017,Po=1018,Vi=1020,Hc=35902,Vc=35899,Wc=1021,Xc=1022,cn=1023,ii=1026,Qn=1027,qc=1028,Lo=1029,mi=1030,Do=1031,No=1033,as=33776,os=33777,ls=33778,cs=33779,Pa=35840,La=35841,Da=35842,Na=35843,Ia=36196,Ua=37492,Fa=37496,Oa=37488,Ba=37489,gs=37490,za=37491,ka=37808,Ga=37809,Ha=37810,Va=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,Za=37816,Ka=37817,$a=37818,Ja=37819,Qa=37820,ja=37821,eo=36492,to=36494,no=36495,io=36283,ro=36284,vs=36285,so=36286,gh=3200,dl=0,vh=1,Jn="",Ht="srgb",_s="srgb-linear",xs="linear",dt="srgb",zi=7680,_h=7681,xh=514,Yc=519,Sh=512,Mh=513,yh=514,Zc=515,bh=516,Eh=517,Kc=518,$c=519,Th=35044,pl="300 es",_n=2e3,Ss=2001;function wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ah(){const i=Ms("canvas");return i.style.display="block",i}const ml={};function gl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Jc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Jc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Jc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function us(...i){const e=i.join(" ");e in ml||(ml[e]=!0,We(...i))}function Rh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Ch={[Ma]:Ma,[ba]:wa,[Ea]:Ea,[mr]:Ta,[ya]:ya,[wa]:ba,[Aa]:Aa,[Ta]:mr};class xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vl=1234567;const ur=Math.PI/180,_r=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Io(i,e){return(i%e+e)%e}function Ph(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Lh(i,e,t){return i!==e?(t-i)/(e-i):0}function hr(i,e,t){return(1-t)*i+t*e}function Dh(i,e,t,n){return hr(i,e,1-Math.exp(-t*n))}function Nh(i,e=1){return e-Math.abs(Io(i,e*2)-e)}function Ih(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Uh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Oh(i,e){return i+Math.random()*(e-i)}function Bh(i){return i*(.5-Math.random())}function zh(i){i!==void 0&&(vl=i);let e=vl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kh(i){return i*ur}function Gh(i){return i*_r}function Hh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wh(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),f=a((e-n)/2),u=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Uo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jc(i,e){if(e.constructor===Float32Array)return i;const t=Uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function eu(i,e){if(e.constructor===Float32Array)return i;const t=Uo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const sn={DEG2RAD:ur,RAD2DEG:_r,generateUUID:Si,clamp:tt,euclideanModulo:Io,mapLinear:Ph,inverseLerp:Lh,lerp:hr,damp:Dh,pingpong:Nh,smoothstep:Ih,smootherstep:Uh,randInt:Fh,randFloat:Oh,randFloatSpread:Bh,seededRandom:zh,degToRad:kh,radToDeg:Gh,isPowerOfTwo:Hh,ceilPowerOfTwo:Vh,floorPowerOfTwo:Qc,setQuaternionFromProperEuler:Wh,normalize:eu,denormalize:jc},Ko=class Ko{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ko.prototype.isVector2=!0;let ce=Ko;class Ki{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],f=s[a+0],u=s[a+1],p=s[a+2],x=s[a+3];if(d!==x||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*x;m<0&&(f=-f,u=-u,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,o=Math.sin(o*y)/T,l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+f*o,c=c*g+u*o,h=h*g+p*o,d=d*g+x*o;const y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],f=s[a+1],u=s[a+2],p=s[a+3];return e[t]=o*p+h*d+l*u-c*f,e[t+1]=l*p+h*f+c*d-o*u,e[t+2]=c*p+h*u+o*f-l*d,e[t+3]=h*p-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),f=l(n/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $o=class $o{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vs.copy(this).projectOnVector(e),this.sub(Vs)}reflect(e){return this.sub(Vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$o.prototype.isVector3=!0;let k=$o;const Vs=new k,_l=new Ki,Jo=class Jo{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],x=r[0],m=r[3],g=r[6],y=r[1],T=r[4],b=r[7],A=r[2],w=r[5],_=r[8];return s[0]=a*x+o*y+l*A,s[3]=a*m+o*T+l*w,s[6]=a*g+o*b+l*_,s[1]=c*x+h*y+d*A,s[4]=c*m+h*T+d*w,s[7]=c*g+h*b+d*_,s[2]=f*x+u*y+p*A,s[5]=f*m+u*T+p*w,s[8]=f*g+u*b+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,p=t*d+n*f+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=d*x,e[1]=(r*c-h*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jo.prototype.isMatrix3=!0;let Ye=Jo;const Ws=new Ye,xl=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xh(){const i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=kn(r.r),r.g=kn(r.g),r.b=kn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Jn?xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:xs,toXYZ:xl,fromXYZ:Sl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:xl,fromXYZ:Sl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const st=Xh();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yi;class qh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yi===void 0&&(yi=Ms("canvas")),yi.width=e.width,yi.height=e.height;const r=yi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ms("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=kn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yh=0;class Fo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xs(r[a].image)):s.push(Xs(r[a]))}else s=Xs(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Xs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Zh=0;const qs=new k;class Ot extends xi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=vn,r=vn,s=wt,a=wn,o=cn,l=ln,c=Ot.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Si(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qs).x}get height(){return this.source.getSize(qs).y}get depth(){return this.source.getSize(qs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=zc;Ot.DEFAULT_ANISOTROPY=1;const Qo=class Qo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,b=(u+1)/2,A=(g+1)/2,w=(h+f)/4,_=(d+x)/4,E=(p+m)/4;return T>b&&T>A?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=w/n,s=_/n):b>A?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=w/r,s=E/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=_/s,r=E/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qo.prototype.isVector4=!0;let gt=Qo;class Kh extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Ot({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wt extends Kh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class tu extends Ot{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $h extends Ot{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Cs=class Cs{constructor(e,t,n,r,s,a,o,l,c,h,d,f,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,f,u,p,x,m)}set(e,t,n,r,s,a,o,l,c,h,d,f,u,p,x,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cs().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/bi.setFromMatrixColumn(e,0).length(),s=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*h,u=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,u=l*d,p=c*h,x=c*d;t[0]=f+x*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,u=l*d,p=c*h,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,u=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-u,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-f*d,t[8]=p*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+p,t[10]=f-x*d}else if(e.order==="XZY"){const f=a*l,u=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=a*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jh,e,Qh)}lookAt(e,t,n){const r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Vn.crossVectors(n,tn),Vn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Vn.crossVectors(n,tn)),Vn.normalize(),Lr.crossVectors(tn,Vn),r[0]=Vn.x,r[4]=Lr.x,r[8]=tn.x,r[1]=Vn.y,r[5]=Lr.y,r[9]=tn.y,r[2]=Vn.z,r[6]=Lr.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],T=n[7],b=n[11],A=n[15],w=r[0],_=r[4],E=r[8],B=r[12],C=r[1],N=r[5],V=r[9],D=r[13],R=r[2],O=r[6],H=r[10],z=r[14],te=r[3],G=r[7],Y=r[11],$=r[15];return s[0]=a*w+o*C+l*R+c*te,s[4]=a*_+o*N+l*O+c*G,s[8]=a*E+o*V+l*H+c*Y,s[12]=a*B+o*D+l*z+c*$,s[1]=h*w+d*C+f*R+u*te,s[5]=h*_+d*N+f*O+u*G,s[9]=h*E+d*V+f*H+u*Y,s[13]=h*B+d*D+f*z+u*$,s[2]=p*w+x*C+m*R+g*te,s[6]=p*_+x*N+m*O+g*G,s[10]=p*E+x*V+m*H+g*Y,s[14]=p*B+x*D+m*z+g*$,s[3]=y*w+T*C+b*R+A*te,s[7]=y*_+T*N+b*O+A*G,s[11]=y*E+T*V+b*H+A*Y,s[15]=y*B+T*D+b*z+A*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*u-c*f,T=o*u-c*d,b=o*f-l*d,A=a*u-c*h,w=a*f-l*h,_=a*d-o*h;return t*(x*y-m*T+g*b)-n*(p*y-m*A+g*w)+r*(p*T-x*A+g*_)-s*(p*b-x*w+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*o-n*a,T=t*l-r*a,b=t*c-s*a,A=n*l-r*o,w=n*c-s*o,_=r*c-s*l,E=h*x-d*p,B=h*m-f*p,C=h*g-u*p,N=d*m-f*x,V=d*g-u*x,D=f*g-u*m,R=y*D-T*V+b*N+A*C-w*B+_*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/R;return e[0]=(o*D-l*V+c*N)*O,e[1]=(r*V-n*D-s*N)*O,e[2]=(x*_-m*w+g*A)*O,e[3]=(f*w-d*_-u*A)*O,e[4]=(l*C-a*D-c*B)*O,e[5]=(t*D-r*C+s*B)*O,e[6]=(m*b-p*_-g*T)*O,e[7]=(h*_-f*b+u*T)*O,e[8]=(a*V-o*C+c*E)*O,e[9]=(n*C-t*V-s*E)*O,e[10]=(p*w-x*b+g*y)*O,e[11]=(d*b-h*w-u*y)*O,e[12]=(o*B-a*N-l*E)*O,e[13]=(t*N-n*B+r*E)*O,e[14]=(x*T-p*A-m*y)*O,e[15]=(h*A-d*T+f*y)*O,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,p=s*d,x=a*h,m=a*d,g=o*d,y=l*c,T=l*h,b=l*d,A=n.x,w=n.y,_=n.z;return r[0]=(1-(x+g))*A,r[1]=(u+b)*A,r[2]=(p-T)*A,r[3]=0,r[4]=(u-b)*w,r[5]=(1-(f+g))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(p+T)*_,r[9]=(m-y)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=bi.set(r[0],r[1],r[2]).length();const o=bi.set(r[4],r[5],r[6]).length(),l=bi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),hn.copy(this);const c=1/a,h=1/o,d=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,t.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=_n,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),u=(n+r)/(n-r);let p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===_n)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ss)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=_n,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),u=-(n+r)/(n-r);let p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===_n)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ss)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Cs.prototype.isMatrix4=!0;let St=Cs;const bi=new k,hn=new St,Jh=new k(0,0,0),Qh=new k(1,1,1),Vn=new k,Lr=new k,tn=new k,Ml=new St,yl=new Ki;class gi{constructor(e=0,t=0,n=0,r=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yl.setFromEuler(this),this.setFromQuaternion(yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class Oo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jh=0;const bl=new k,Ei=new Ki,Nn=new St,Dr=new k,Qi=new k,ef=new k,tf=new Ki,El=new k(1,0,0),Tl=new k(0,1,0),wl=new k(0,0,1),Al={type:"added"},nf={type:"removed"},Ti={type:"childadded",child:null},Ys={type:"childremoved",child:null};class en extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new k,t=new gi,n=new Ki,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Ye}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(wl,e)}translateOnAxis(e,t){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(wl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Qi,Dr,this.up):Nn.lookAt(Dr,Qi,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Ei.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Al),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Al),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,e,ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}en.DEFAULT_UP=new k(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jn extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class Zs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Ks(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ot{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Io(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ks(a,s,e+1/3),this.g=Ks(a,s,e),this.b=Ks(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return st.workingToColorSpace(Gt.copy(this),e),Math.round(tt(Gt.r*255,0,255))*65536+Math.round(tt(Gt.g*255,0,255))*256+Math.round(tt(Gt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,r=Gt.g,s=Gt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Ht){st.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,r=Gt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Nr);const n=hr(Wn.h,Nr.h,t),r=hr(Wn.s,Nr.s,t),s=hr(Wn.l,Nr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new ot;ot.NAMES=nu;class Rl extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fn=new k,In=new k,$s=new k,Un=new k,wi=new k,Ai=new k,Cl=new k,Js=new k,Qs=new k,js=new k,ea=new gt,ta=new gt,na=new gt;class gn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fn.subVectors(e,t),r.cross(fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){fn.subVectors(r,t),In.subVectors(n,t),$s.subVectors(e,t);const a=fn.dot(fn),o=fn.dot(In),l=fn.dot($s),c=In.dot(In),h=In.dot($s),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,s.x),a.addScaledVector(ta,s.y),a.addScaledVector(na,s.z),a}static isFrontFacing(e,t,n,r){return fn.subVectors(n,t),In.subVectors(e,t),fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;wi.subVectors(r,n),Ai.subVectors(s,n),Js.subVectors(e,n);const l=wi.dot(Js),c=Ai.dot(Js);if(l<=0&&c<=0)return t.copy(n);Qs.subVectors(e,r);const h=wi.dot(Qs),d=Ai.dot(Qs);if(h>=0&&d<=h)return t.copy(r);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(wi,a);js.subVectors(e,s);const u=wi.dot(js),p=Ai.dot(js);if(p>=0&&u<=p)return t.copy(s);const x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ai,o);const m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Cl.subVectors(s,r),o=(d-h)/(d-h+(u-p)),t.copy(r).addScaledVector(Cl,o);const g=1/(m+x+f);return a=x*g,o=f*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Er{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ji),Ur.subVectors(this.max,ji),Ri.subVectors(e.a,ji),Ci.subVectors(e.b,ji),Pi.subVectors(e.c,ji),Xn.subVectors(Ci,Ri),qn.subVectors(Pi,Ci),oi.subVectors(Ri,Pi);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-oi.z,oi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,oi.z,0,-oi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-oi.y,oi.x,0];return!ia(t,Ri,Ci,Pi,Ur)||(t=[1,0,0,0,1,0,0,0,1],!ia(t,Ri,Ci,Pi,Ur))?!1:(Fr.crossVectors(Xn,qn),t=[Fr.x,Fr.y,Fr.z],ia(t,Ri,Ci,Pi,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fn=[new k,new k,new k,new k,new k,new k,new k,new k],dn=new k,Ir=new Er,Ri=new k,Ci=new k,Pi=new k,Xn=new k,qn=new k,oi=new k,ji=new k,Ur=new k,Fr=new k,li=new k;function ia(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){li.fromArray(i,s);const o=r.x*Math.abs(li.x)+r.y*Math.abs(li.y)+r.z*Math.abs(li.z),l=e.dot(li),c=t.dot(li),h=n.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Rt=new k,Or=new ce;let sf=0;class xn extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Uo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):eu(e,this.array)}}class iu extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ru extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Et extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const af=new Er,er=new k,ra=new k;class Ls{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):af.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);const t=er.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(er,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(ra)),this.expandByPoint(er.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let of=0;const an=new St,sa=new en,Li=new k,nn=new Er,tr=new Er,Nt=new k;class Vt extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?ru:iu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return sa.lookAt(e),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(nn.min,tr.min),nn.expandByPoint(Nt),Nt.addVectors(nn.max,tr.max),nn.expandByPoint(Nt)):(nn.expandByPoint(tr.min),nn.expandByPoint(tr.max))}nn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(e,c),Nt.add(Li)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new k,l[B]=new k;const h=new k,d=new k,f=new k,u=new ce,p=new ce,x=new ce,m=new k,g=new k;function y(B,C,N){c[B]=c[C]=c[N]=1,h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),u.fromBufferAttribute(s,B),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,N),d.sub(h),f.sub(h),p.sub(u),x.sub(u);const V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(V),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(V),o[B].add(m),o[C].add(m),o[N].add(m),l[B].add(g),l[C].add(g),l[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let B=0,C=T.length;B<C;++B){const N=T[B],V=N.start,D=N.count;for(let R=V,O=V+D;R<O;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const b=new k,A=new k,w=new k,_=new k;function E(B){w.fromBufferAttribute(r,B),_.copy(w);const C=o[B];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),A.crossVectors(_,C);const V=A.dot(l[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,V)}for(let B=0,C=n.count;B<C;++B)c[B]&&E(B);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let f=0,u=e.count;f<u;f+=3){const p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new xn(f,h,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const aa=new k,lf=new k,cf=new Ye;class Kn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=aa.subVectors(n,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(aa),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cf.getNormalMatrix(e),r=this.coplanarPoint(aa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uf=0;class Tr extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=cr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const On=new k,oa=new k,Br=new k,zr=new k;class Bo{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oa.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(oa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=zr.dot(this.direction),l=-zr.dot(Br),c=zr.lengthSq(),h=Math.abs(1-a*a);let d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=s*h,d>=0)if(f>=-p)if(f<=p){const x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(oa).addScaledVector(Br,f),u}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);const n=On.dot(this.direction),r=On.dot(On)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,u=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,T=n.z-a.z,b=Math.abs(l),A=Math.abs(c),w=Math.abs(h);let _,E,B,C,N,V,D,R,O,H,z,te;if(b>=A&&b>=w?(B=l,V=d,O=p,te=g,l>=0?(_=c,E=h,C=f,N=u,D=x,R=m,H=y,z=T):(_=h,E=c,C=u,N=f,D=m,R=x,H=T,z=y)):A>=w?(B=c,V=f,O=x,te=y,c>=0?(_=h,E=l,C=u,N=d,D=m,R=p,H=T,z=g):(_=l,E=h,C=d,N=u,D=p,R=m,H=g,z=T)):(B=h,V=u,O=m,te=T,h>=0?(_=l,E=c,C=d,N=f,D=p,R=x,H=g,z=y):(_=c,E=l,C=f,N=d,D=x,R=p,H=y,z=g)),B===0)return null;const G=_/B,Y=E/B,$=1/B,_e=C-G*V,Te=N-Y*V,K=D-G*O,L=R-Y*O,se=H-G*te,oe=z-Y*te,ae=se*L-oe*K,le=_e*oe-Te*se,Ne=K*Te-L*_e;if(r){if(ae<0||le<0||Ne<0)return null}else if((ae<0||le<0||Ne<0)&&(ae>0||le>0||Ne>0))return null;const Ae=ae+le+Ne;if(Ae===0)return null;const ke=$*(ae*V+le*O+Ne*te);return(Ae>0?ke<0:ke>0)?null:this.at(ke/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ys extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pl=new St,ci=new Bo,kr=new Ls,Ll=new k,Gr=new k,Hr=new k,Vr=new k,la=new k,Wr=new k,Dl=new k,Xr=new k;class Tt extends en{constructor(e=new Vt,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Wr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(la.fromBufferAttribute(d,e),a?Wr.addScaledVector(la,h):Wr.addScaledVector(la.sub(t),h))}t.add(Wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),ci.copy(e.ray).recast(e.near),!(kr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(kr,Ll)===null||ci.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Pl.copy(s).invert(),ci.copy(e.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,A=T;b<A;b+=3){const w=o.getX(b),_=o.getX(b+1),E=o.getX(b+2);r=qr(this,g,e,n,c,h,d,w,_,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){const y=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);r=qr(this,a,e,n,c,h,d,y,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=a[m.materialIndex],y=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,A=T;b<A;b+=3){const w=b,_=b+1,E=b+2;r=qr(this,g,e,n,c,h,d,w,_,E),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){const y=m,T=m+1,b=m+2;r=qr(this,a,e,n,c,h,d,y,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function hf(i,e,t,n,r,s,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===pi,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Gr),i.getVertexPosition(l,Hr),i.getVertexPosition(c,Vr);const h=hf(i,e,t,n,Gr,Hr,Vr,Dl);if(h){const d=new k;gn.getBarycoord(Dl,Gr,Hr,Vr,d),r&&(h.uv=gn.getInterpolatedAttribute(r,o,l,c,d,new ce)),s&&(h.uv1=gn.getInterpolatedAttribute(s,o,l,c,d,new ce)),a&&(h.normal=gn.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};gn.getNormal(Gr,Hr,Vr,f.normal),h.face=f,h.barycoord=d}return h}class bs extends Ot{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ft,h=Ft,d,f){super(null,a,o,l,c,h,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ui=new Ls,ff=new ce(.5,.5),Yr=new k;class Es{constructor(e=new Kn,t=new Kn,n=new Kn,r=new Kn,s=new Kn,a=new Kn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],x=s[9],m=s[10],g=s[11],y=s[12],T=s[13],b=s[14],A=s[15];if(r[0].setComponents(c-a,u-h,g-p,A-y).normalize(),r[1].setComponents(c+a,u+h,g+p,A+y).normalize(),r[2].setComponents(c+o,u+d,g+x,A+T).normalize(),r[3].setComponents(c-o,u-d,g-x,A-T).normalize(),n)r[4].setComponents(l,f,m,b).normalize(),r[5].setComponents(c-l,u-f,g-m,A-b).normalize();else if(r[4].setComponents(c-l,u-f,g-m,A-b).normalize(),t===_n)r[5].setComponents(c+l,u+f,g+m,A+b).normalize();else if(t===Ss)r[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);const t=ff.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Yr.x=r.normal.x>0?e.max.x:e.min.x,Yr.y=r.normal.y>0?e.max.y:e.min.y,Yr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nl=new St;class zo{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Nl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Es),n[r].setFromProjectionMatrix(Nl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Es),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new zo().copy(this)}}class df extends Tr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Il=new St,ao=new Bo,Zr=new Ls,Kr=new k;class Ul extends en{constructor(e=new Vt,t=new df){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Zr.radius+=s,e.ray.intersectsSphere(Zr)===!1)return;Il.copy(r).invert(),ao.copy(e.ray).applyMatrix4(Il);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,x=u;p<x;p++){const m=c.getX(p);Kr.fromBufferAttribute(d,m),Fl(Kr,m,l,r,e,t,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,x=u;p<x;p++)Kr.fromBufferAttribute(d,p),Fl(Kr,p,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Fl(i,e,t,n,r,s,a){const o=ao.distanceSqToPoint(i);if(o<t){const l=new k;ao.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class su extends Ot{constructor(e,t,n,r,s=wt,a=wt,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class au extends Ot{constructor(e=[],t=Hi,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pf extends Ot{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wi extends Ot{constructor(e,t,n=Pn,r,s,a,o=Ft,l=Ft,c,h=ii,d=1){if(h!==ii&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ou extends Wi{constructor(e,t=Pn,n=Hi,r,s,a=Ft,o=Ft,l,c=ii){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lu extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wr extends Vt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function p(x,m,g,y,T,b,A,w,_,E,B){const C=b/_,N=A/E,V=b/2,D=A/2,R=w/2,O=_+1,H=E+1;let z=0,te=0;const G=new k;for(let Y=0;Y<H;Y++){const $=Y*N-D;for(let _e=0;_e<O;_e++){const Te=_e*C-V;G[x]=Te*y,G[m]=$*T,G[g]=R,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(_e/_),d.push(1-Y/E),z+=1}}for(let Y=0;Y<E;Y++)for(let $=0;$<_;$++){const _e=f+$+O*Y,Te=f+$+O*(Y+1),K=f+($+1)+O*(Y+1),L=f+($+1)+O*Y;l.push(_e,Te,L),l.push(Te,K,L),te+=6}o.addGroup(u,te,B),u+=te,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const h=n[r],f=n[r+1]-h,u=(a-h)/f;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ce:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,r=[],s=[],a=[],o=new k,l=new St;for(let u=0;u<=e;u++){const p=u/e;r[u]=this.getTangentAt(p,new k)}s[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(tt(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(tt(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ko extends Ln{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mf extends ko{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Go(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,r(a,o,f,u)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const Ol=new k,Bl=new k,ca=new Go,ua=new Go,ha=new Go;class gf extends Ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Bl.subVectors(r[0],r[1]).add(r[0]),c=Bl);const d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Ol.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ol),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),ca.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,x,m),ua.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,x,m),ha.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ua.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ha.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(ca.calc(l),ua.calc(l),ha.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function zl(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function vf(i,e){const t=1-i;return t*t*e}function _f(i,e){return 2*(1-i)*i*e}function xf(i,e){return i*i*e}function fr(i,e,t,n){return vf(i,e)+_f(i,t)+xf(i,n)}function Sf(i,e){const t=1-i;return t*t*t*e}function Mf(i,e){const t=1-i;return 3*t*t*i*e}function yf(i,e){return 3*(1-i)*i*i*e}function bf(i,e){return i*i*i*e}function dr(i,e,t,n,r){return Sf(i,e)+Mf(i,t)+yf(i,n)+bf(i,r)}class cu extends Ln{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,r.x,s.x,a.x,o.x),dr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ef extends Ln{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,r.x,s.x,a.x,o.x),dr(e,r.y,s.y,a.y,o.y),dr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uu extends Ln{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tf extends Ln{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Ln{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(fr(e,r.x,s.x,a.x),fr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends Ln{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(fr(e,r.x,s.x,a.x),fr(e,r.y,s.y,a.y),fr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fu extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(zl(o,l.x,c.x,h.x,d.x),zl(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var oo=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:gf,CubicBezierCurve:cu,CubicBezierCurve3:Ef,EllipseCurve:ko,LineCurve:uu,LineCurve3:Tf,QuadraticBezierCurve:hu,QuadraticBezierCurve3:wf,SplineCurve:fu});class Af extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new oo[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class lo extends Af{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new uu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new hu(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new cu(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new fu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new ko(e,t,n,r,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ds extends lo{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new lo().fromJSON(r))}return this}}function Rf(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=du(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Nf(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let f=t;f<r;f+=t){const u=i[f],p=i[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return xr(s,a,t,o,l,c,0),a}function du(i,e,t,n,r){let s;if(r===Wf(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=kl(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=kl(a/n|0,i[a],i[a+1],s);return s&&Xi(s,s.next)&&(Mr(s),s=s.next),s}function vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xi(t,t.next)||bt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Bf(i,n,r,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Pf(i,n,r,s):Cf(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lf(vi(i),e),xr(i,e,t,n,r,s,2)):a===2&&Df(i,e,t,n,r,s):xr(vi(i),e,t,n,r,s,1);break}}}function Cf(i){const e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),u=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&ar(r,o,s,l,a,c,p.x,p.y)&&bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pf(i,e,t,n){const r=i.prev,s=i,a=i.next;if(bt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),x=Math.max(o,l,c),m=Math.max(h,d,f),g=co(u,p,e,t,n),y=co(x,m,e,t,n);let T=i.prevZ,b=i.nextZ;for(;T&&T.z>=g&&b&&b.z<=y;){if(T.x>=u&&T.x<=x&&T.y>=p&&T.y<=m&&T!==r&&T!==a&&ar(o,h,l,d,c,f,T.x,T.y)&&bt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=u&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==a&&ar(o,h,l,d,c,f,b.x,b.y)&&bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=u&&T.x<=x&&T.y>=p&&T.y<=m&&T!==r&&T!==a&&ar(o,h,l,d,c,f,T.x,T.y)&&bt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=y;){if(b.x>=u&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==a&&ar(o,h,l,d,c,f,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Lf(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Xi(n,r)&&mu(n,t,t.next,r)&&Sr(n,r)&&Sr(r,n)&&(e.push(n.i,t.i,r.i),Mr(t),Mr(t.next),t=i=r),t=t.next}while(t!==i);return vi(t)}function Df(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gf(a,o)){let l=gu(a,o);a=vi(a,a.next),l=vi(l,l.next),xr(a,e,t,n,r,s,0),xr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Nf(i,e,t,n){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(kf(c))}r.sort(If);for(let s=0;s<r.length;s++)t=Uf(r[s],t);return t}function If(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Uf(i,e){const t=Ff(i,e);if(!t)return e;const n=gu(t,i);return vi(n,n.next),vi(t,t.next)}function Ff(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,a;if(Xi(i,t))return t;do{if(Xi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pu(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const d=Math.abs(r-t.y)/(n-t.x);Sr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Of(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Of(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function Bf(i,e,t,n){let r=i;do r.z===0&&(r.z=co(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,zf(r)}function zf(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function co(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pu(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function ar(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&pu(i,e,t,n,r,s,a,o)}function Gf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hf(i,e)&&(Sr(i,e)&&Sr(e,i)&&Vf(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||Xi(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xi(i,e){return i.x===e.x&&i.y===e.y}function mu(i,e,t,n){const r=Jr(bt(i,e,t)),s=Jr(bt(i,e,n)),a=Jr(bt(t,n,i)),o=Jr(bt(t,n,e));return!!(r!==s&&a!==o||r===0&&$r(i,t,e)||s===0&&$r(i,n,e)||a===0&&$r(t,i,n)||o===0&&$r(t,e,n))}function $r(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jr(i){return i>0?1:i<0?-1:0}function Hf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Sr(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function Vf(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gu(i,e){const t=uo(i.i,i.x,i.y),n=uo(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function kl(i,e,t,n){const r=uo(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wf(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Xf{static triangulate(e,t,n=2){return Rf(e,t,n)}}class zn{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return zn.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Gl(e),Hl(n,e);let a=e.length;t.forEach(Gl);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Hl(n,t[l]);const o=Xf.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Gl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ho extends Vt{constructor(e=new Ds([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:qf;let T,b=!1,A,w,_,E;if(g){T=g.getSpacedPoints(h),b=!0,f=!1;const re=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,re),w=new k,_=new k,E=new k}f||(m=0,u=0,p=0,x=0);const B=o.extractPoints(c);let C=B.shape;const N=B.holes;if(!zn.isClockWise(C)){C=C.reverse();for(let re=0,ue=N.length;re<ue;re++){const he=N[re];zn.isClockWise(he)&&(N[re]=he.reverse())}}function D(re){const he=10000000000000001e-36;let Re=re[0];for(let me=1;me<=re.length;me++){const Ve=me%re.length,Ie=re[Ve],Ge=Ie.x-Re.x,Xe=Ie.y-Re.y,at=Ge*Ge+Xe*Xe,F=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Re.x),Math.abs(Re.y)),Mt=he*F*F;if(at<=Mt){re.splice(Ve,1),me--;continue}Re=Ie}}D(C),N.forEach(D);const R=N.length,O=C;for(let re=0;re<R;re++){const ue=N[re];C=C.concat(ue)}function H(re,ue,he){return ue||ct("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ue,he)}const z=C.length;function te(re,ue,he){let Re,me,Ve;const Ie=re.x-ue.x,Ge=re.y-ue.y,Xe=he.x-re.x,at=he.y-re.y,F=Ie*Ie+Ge*Ge,Mt=Ie*at-Ge*Xe;if(Math.abs(Mt)>Number.EPSILON){const $e=Math.sqrt(F),ut=Math.sqrt(Xe*Xe+at*at),ve=ue.x-Ge/$e,_t=ue.y+Ie/$e,Oe=he.x-at/ut,He=he.y+Xe/ut,S=((Oe-ve)*at-(He-_t)*Xe)/(Ie*at-Ge*Xe);Re=ve+Ie*S-re.x,me=_t+Ge*S-re.y;const v=Re*Re+me*me;if(v<=2)return new ce(Re,me);Ve=Math.sqrt(v/2)}else{let $e=!1;Ie>Number.EPSILON?Xe>Number.EPSILON&&($e=!0):Ie<-Number.EPSILON?Xe<-Number.EPSILON&&($e=!0):Math.sign(Ge)===Math.sign(at)&&($e=!0),$e?(Re=-Ge,me=Ie,Ve=Math.sqrt(F)):(Re=Ie,me=Ge,Ve=Math.sqrt(F/2))}return new ce(Re/Ve,me/Ve)}const G=[];for(let re=0,ue=O.length,he=ue-1,Re=re+1;re<ue;re++,he++,Re++)he===ue&&(he=0),Re===ue&&(Re=0),G[re]=te(O[re],O[he],O[Re]);const Y=[];let $,_e=G.concat();for(let re=0,ue=R;re<ue;re++){const he=N[re];$=[];for(let Re=0,me=he.length,Ve=me-1,Ie=Re+1;Re<me;Re++,Ve++,Ie++)Ve===me&&(Ve=0),Ie===me&&(Ie=0),$[Re]=te(he[Re],he[Ve],he[Ie]);Y.push($),_e=_e.concat($)}let Te;if(m===0)Te=zn.triangulateShape(O,N);else{const re=[],ue=[];for(let he=0;he<m;he++){const Re=he/m,me=u*Math.cos(Re*Math.PI/2),Ve=p*Math.sin(Re*Math.PI/2)+x;for(let Ie=0,Ge=O.length;Ie<Ge;Ie++){const Xe=H(O[Ie],G[Ie],Ve);le(Xe.x,Xe.y,-me),Re===0&&re.push(Xe)}for(let Ie=0,Ge=R;Ie<Ge;Ie++){const Xe=N[Ie];$=Y[Ie];const at=[];for(let F=0,Mt=Xe.length;F<Mt;F++){const $e=H(Xe[F],$[F],Ve);le($e.x,$e.y,-me),Re===0&&at.push($e)}Re===0&&ue.push(at)}}Te=zn.triangulateShape(re,ue)}const K=Te.length,L=p+x;for(let re=0;re<z;re++){const ue=f?H(C[re],_e[re],L):C[re];b?(_.copy(A.normals[0]).multiplyScalar(ue.x),w.copy(A.binormals[0]).multiplyScalar(ue.y),E.copy(T[0]).add(_).add(w),le(E.x,E.y,E.z)):le(ue.x,ue.y,0)}for(let re=1;re<=h;re++)for(let ue=0;ue<z;ue++){const he=f?H(C[ue],_e[ue],L):C[ue];b?(_.copy(A.normals[re]).multiplyScalar(he.x),w.copy(A.binormals[re]).multiplyScalar(he.y),E.copy(T[re]).add(_).add(w),le(E.x,E.y,E.z)):le(he.x,he.y,d/h*re)}for(let re=m-1;re>=0;re--){const ue=re/m,he=u*Math.cos(ue*Math.PI/2),Re=p*Math.sin(ue*Math.PI/2)+x;for(let me=0,Ve=O.length;me<Ve;me++){const Ie=H(O[me],G[me],Re);le(Ie.x,Ie.y,d+he)}for(let me=0,Ve=N.length;me<Ve;me++){const Ie=N[me];$=Y[me];for(let Ge=0,Xe=Ie.length;Ge<Xe;Ge++){const at=H(Ie[Ge],$[Ge],Re);b?le(at.x,at.y+T[h-1].y,T[h-1].x+he):le(at.x,at.y,d+he)}}}se(),oe();function se(){const re=r.length/3;if(f){let ue=0,he=z*ue;for(let Re=0;Re<K;Re++){const me=Te[Re];Ne(me[2]+he,me[1]+he,me[0]+he)}ue=h+m*2,he=z*ue;for(let Re=0;Re<K;Re++){const me=Te[Re];Ne(me[0]+he,me[1]+he,me[2]+he)}}else{for(let ue=0;ue<K;ue++){const he=Te[ue];Ne(he[2],he[1],he[0])}for(let ue=0;ue<K;ue++){const he=Te[ue];Ne(he[0]+z*h,he[1]+z*h,he[2]+z*h)}}n.addGroup(re,r.length/3-re,0)}function oe(){const re=r.length/3;let ue=0;ae(O,ue),ue+=O.length;for(let he=0,Re=N.length;he<Re;he++){const me=N[he];ae(me,ue),ue+=me.length}n.addGroup(re,r.length/3-re,1)}function ae(re,ue){let he=re.length;for(;--he>=0;){const Re=he;let me=he-1;me<0&&(me=re.length-1);for(let Ve=0,Ie=h+m*2;Ve<Ie;Ve++){const Ge=z*Ve,Xe=z*(Ve+1),at=ue+Re+Ge,F=ue+me+Ge,Mt=ue+me+Xe,$e=ue+Re+Xe;Ae(at,F,Mt,$e)}}}function le(re,ue,he){l.push(re),l.push(ue),l.push(he)}function Ne(re,ue,he){ke(re),ke(ue),ke(he);const Re=r.length/3,me=y.generateTopUV(n,r,Re-3,Re-2,Re-1);qe(me[0]),qe(me[1]),qe(me[2])}function Ae(re,ue,he,Re){ke(re),ke(ue),ke(Re),ke(ue),ke(he),ke(Re);const me=r.length/3,Ve=y.generateSideWallUV(n,r,me-6,me-3,me-2,me-1);qe(Ve[0]),qe(Ve[1]),qe(Ve[3]),qe(Ve[1]),qe(Ve[2]),qe(Ve[3])}function ke(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function qe(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yf(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new oo[r.type]().fromJSON(r)),new Ho(n,e.options)}}const qf={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ce(s,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[r*3],u=e[r*3+1],p=e[r*3+2],x=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(f,1-p),new ce(x,1-g)]:[new ce(o,1-l),new ce(h,1-d),new ce(u,1-p),new ce(m,1-g)]}};function Yf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ei extends Vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,f=t/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const y=g*f-a;for(let T=0;T<c;T++){const b=T*d-s;p.push(b,-y,0),x.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){const T=y+c*g,b=y+c*(g+1),A=y+1+c*(g+1),w=y+1+c*g;u.push(T,b,w),u.push(b,A,w)}this.setIndex(u),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Oi extends Vt{constructor(e=new Ds([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(s,3)),this.setAttribute("uv",new Et(a,2));function c(h){const d=r.length/3,f=h.extractPoints(t);let u=f.shape;const p=f.holes;zn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){const y=p[m];zn.isClockWise(y)===!0&&(p[m]=y.reverse())}const x=zn.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){const y=p[m];u=u.concat(y)}for(let m=0,g=u.length;m<g;m++){const y=u[m];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){const y=x[m],T=y[0]+d,b=y[1]+d,A=y[2]+d;n.push(T,b,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Zf(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];n.push(a)}return new Oi(n,e.curveSegments)}}function Zf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}function qi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Vl(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Vl(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=qi(i[t]);for(const r in n)e[r]=n[r]}return e}function Vl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Yi={clone:qi,merge:qt};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class It extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(r.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new k().fromArray(r.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[n].value=new St().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class _u extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qf extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jf extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qr=new k,jr=new Ki,Sn=new k;class Vo extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qr,jr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Sn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qr,jr,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new k,Wl=new ce,Xl=new ce;class pn extends Vo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,Wl,Xl),t.subVectors(Xl,Wl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class xu extends Vo{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Di=-90,Ni=1;class ho extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pn(Di,Ni,e,t);r.layers=this.layers,this.add(r);const s=new pn(Di,Ni,e,t);s.layers=this.layers,this.add(s);const a=new pn(Di,Ni,e,t);a.layers=this.layers,this.add(a);const o=new pn(Di,Ni,e,t);o.layers=this.layers,this.add(o);const l=new pn(Di,Ni,e,t);l.layers=this.layers,this.add(l);const c=new pn(Di,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ed extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class td{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=nd.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function nd(){this._document.hidden===!1&&this.reset()}const ql=new St;class id{constructor(e,t,n=0,r=1/0){this.ray=new Bo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ql.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ql),this}intersectObject(e,t=!0,n=[]){return fo(e,this,n,t),n.sort(Yl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)fo(e[r],this,n,t);return n.sort(Yl),n}}function Yl(i,e){return i.distance-e.distance}function fo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)fo(s[a],e,t,!0)}}function Zl(i,e,t,n){const r=rd(n);switch(t){case Wc:return i*e;case qc:return i*e/r.components*r.byteLength;case Lo:return i*e/r.components*r.byteLength;case mi:return i*e*2/r.components*r.byteLength;case Do:return i*e*2/r.components*r.byteLength;case Xc:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case No:return i*e*4/r.components*r.byteLength;case as:case os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ls:case cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:case Na:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case Da:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Ua:case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case gs:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eo:case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16;case io:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vs:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rd(i){switch(i){case ln:case kc:return{byteLength:1,components:1};case vr:case Gc:case Jt:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case Pn:case Ro:case An:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mo}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Su(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function sd(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){const p=d[f],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){const x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,xd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Jd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ip=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,em=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,fm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,pm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ym=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Em=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Am=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Pm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Um=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:ad,alphahash_pars_fragment:od,alphamap_fragment:ld,alphamap_pars_fragment:cd,alphatest_fragment:ud,alphatest_pars_fragment:hd,aomap_fragment:fd,aomap_pars_fragment:dd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:vd,bsdfs:_d,iridescence_fragment:xd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Ed,color_fragment:Td,color_pars_fragment:wd,color_pars_vertex:Ad,color_vertex:Rd,common:Cd,defaultnormal_vertex:Pd,displacementmap_pars_vertex:Ld,displacementmap_vertex:Dd,emissivemap_fragment:Nd,emissivemap_pars_fragment:Id,colorspace_fragment:Ud,colorspace_pars_fragment:Fd,envmap_fragment:Od,envmap_common_pars_fragment:Bd,envmap_pars_fragment:zd,envmap_pars_vertex:kd,envmap_physical_pars_fragment:Jd,envmap_vertex:Gd,fog_vertex:Hd,fog_pars_vertex:Vd,fog_fragment:Wd,fog_pars_fragment:Xd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Kd,lights_pars_begin:$d,lights_toon_fragment:Qd,lights_toon_pars_fragment:jd,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:rp,lights_fragment_maps:sp,lights_fragment_end:ap,lightprobes_pars_fragment:op,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:hp,map_fragment:fp,map_pars_fragment:dp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:vp,morphinstance_vertex:_p,morphcolor_vertex:xp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Mp,morphtarget_vertex:yp,normal_fragment_begin:bp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:wp,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:Np,packing:Ip,premultiplied_alpha_fragment:Up,project_vertex:Fp,dithering_fragment:Op,dithering_pars_fragment:Bp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:Zp,specularmap_fragment:Kp,specularmap_pars_fragment:$p,tonemapping_fragment:Jp,tonemapping_pars_fragment:Qp,transmission_fragment:jp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:rm,background_vert:sm,background_frag:am,backgroundCube_vert:om,backgroundCube_frag:lm,cube_vert:cm,cube_frag:um,depth_vert:hm,depth_frag:fm,distance_vert:dm,distance_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:vm,linedashed_frag:_m,meshbasic_vert:xm,meshbasic_frag:Sm,meshlambert_vert:Mm,meshlambert_frag:ym,meshmatcap_vert:bm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:wm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Nm,points_frag:Im,shadow_vert:Um,shadow_frag:Fm,sprite_vert:Om,sprite_frag:Bm},Ee={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Tn={basic:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:qt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:qt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:qt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ot(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:qt([Ee.points,Ee.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:qt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:qt([Ee.common,Ee.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:qt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:qt([Ee.sprite,Ee.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:qt([Ee.common,Ee.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:qt([Ee.lights,Ee.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Tn.physical={uniforms:qt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const es={r:0,b:0,g:0},zm=new St,Mu=new Ye;Mu.set(-1,0,0,0,1,0,0,0,1);function km(i,e,t,n,r,s){const a=new ot(0);let o=r===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){const b=y.backgroundBlurriness>0;T=e.get(T,b)}return T}function p(y){let T=!1;const b=u(y);b===null?m(a,o):b&&b.isColor&&(m(b,1),T=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,T){const b=u(T);b&&b.isCubeTexture?(c===void 0&&(c=new Tt(new wr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:qi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mu),c.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,(h!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Tt(new ei(2,2),new It({name:"BackgroundMaterial",uniforms:qi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=st.getTransfer(b.colorSpace)!==dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(es,vu(i)),t.buffers.color.setClear(es.r,es.g,es.b,T,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Gm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(N,V,D,R,O){let H=!1;const z=d(N,R,D,V);s!==z&&(s=z,c(s.object)),H=u(N,R,D,O),H&&p(N,R,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(N,V,D,R),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,V,D,R){const O=R.wireframe===!0;let H=n[V.id];H===void 0&&(H={},n[V.id]=H);const z=N.isInstancedMesh===!0?N.id:0;let te=H[z];te===void 0&&(te={},H[z]=te);let G=te[D.id];G===void 0&&(G={},te[D.id]=G);let Y=G[O];return Y===void 0&&(Y=f(l()),G[O]=Y),Y}function f(N){const V=[],D=[],R=[];for(let O=0;O<t;O++)V[O]=0,D[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:D,attributeDivisors:R,object:N,attributes:{},index:null}}function u(N,V,D,R){const O=s.attributes,H=V.attributes;let z=0;const te=D.getAttributes();for(const G in te)if(te[G].location>=0){const $=O[G];let _e=H[G];if(_e===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),$===void 0||$.attribute!==_e||_e&&$.data!==_e.data)return!0;z++}return s.attributesNum!==z||s.index!==R}function p(N,V,D,R){const O={},H=V.attributes;let z=0;const te=D.getAttributes();for(const G in te)if(te[G].location>=0){let $=H[G];$===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&($=N.instanceColor));const _e={};_e.attribute=$,$&&$.data&&(_e.data=$.data),O[G]=_e,z++}s.attributes=O,s.attributesNum=z,s.index=R}function x(){const N=s.newAttributes;for(let V=0,D=N.length;V<D;V++)N[V]=0}function m(N){g(N,0)}function g(N,V){const D=s.newAttributes,R=s.enabledAttributes,O=s.attributeDivisors;D[N]=1,R[N]===0&&(i.enableVertexAttribArray(N),R[N]=1),O[N]!==V&&(i.vertexAttribDivisor(N,V),O[N]=V)}function y(){const N=s.newAttributes,V=s.enabledAttributes;for(let D=0,R=V.length;D<R;D++)V[D]!==N[D]&&(i.disableVertexAttribArray(D),V[D]=0)}function T(N,V,D,R,O,H,z){z===!0?i.vertexAttribIPointer(N,V,D,O,H):i.vertexAttribPointer(N,V,D,R,O,H)}function b(N,V,D,R){x();const O=R.attributes,H=D.getAttributes(),z=V.defaultAttributeValues;for(const te in H){const G=H[te];if(G.location>=0){let Y=O[te];if(Y===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){const $=Y.normalized,_e=Y.itemSize,Te=e.get(Y);if(Te===void 0)continue;const K=Te.buffer,L=Te.type,se=Te.bytesPerElement,oe=L===i.INT||L===i.UNSIGNED_INT||Y.gpuType===Ro;if(Y.isInterleavedBufferAttribute){const ae=Y.data,le=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ne=Y.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ae=0;Ae<G.locationSize;Ae++)g(G.location+Ae,ae.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ae=0;Ae<G.locationSize;Ae++)m(G.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ae=0;Ae<G.locationSize;Ae++)T(G.location+Ae,_e/G.locationSize,L,$,le*se,(Ne+_e/G.locationSize*Ae)*se,oe)}else{if(Y.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)g(G.location+ae,Y.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ae=0;ae<G.locationSize;ae++)m(G.location+ae);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ae=0;ae<G.locationSize;ae++)T(G.location+ae,_e/G.locationSize,L,$,_e*se,_e/G.locationSize*ae*se,oe)}}else if(z!==void 0){const $=z[te];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(G.location,$);break;case 3:i.vertexAttrib3fv(G.location,$);break;case 4:i.vertexAttrib4fv(G.location,$);break;default:i.vertexAttrib1fv(G.location,$)}}}}y()}function A(){B();for(const N in n){const V=n[N];for(const D in V){const R=V[D];for(const O in R){const H=R[O];for(const z in H)h(H[z].object),delete H[z];delete R[O]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const V=n[N.id];for(const D in V){const R=V[D];for(const O in R){const H=R[O];for(const z in H)h(H[z].object),delete H[z];delete R[O]}}delete n[N.id]}function _(N){for(const V in n){const D=n[V];for(const R in D){const O=D[R];if(O[N.id]===void 0)continue;const H=O[N.id];for(const z in H)h(H[z].object),delete H[z];delete O[N.id]}}}function E(N){for(const V in n){const D=n[V],R=N.isInstancedMesh===!0?N.id:0,O=D[R];if(O!==void 0){for(const H in O){const z=O[H];for(const te in z)h(z[te].object),delete z[te];delete O[H]}delete D[R],Object.keys(D).length===0&&delete n[V]}}}function B(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Hm(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Vm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==cn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const E=_===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ln&&_!==An&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:w}}function Wm(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Kn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||r;return r=f,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){const p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{const y=s?0:n,T=y*4;let b=g.clippingState||null;l.value=b,b=h(p,f,T,u);for(let A=0;A!==T;++A)b[A]=t[A];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,p){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const g=u+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=u;T!==x;++T,b+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}class Wo extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new au(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wr(5,5,5),s=new It({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:fi});s.uniforms.tEquirect.value=t;const a=new Tt(r,s),o=t.minFilter;return t.minFilter===wn&&(t.minFilter=wt),new ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const Kl=256,Xm=3,qm=20,yu=256,bu=16,Ym=3,Zm=new k,Km=new ot;class Ts{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ho(1,10,null),this._boxMesh=new Tt(new wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Zm}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Km));const m=new ho(n,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kl,Qc(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===gr?this._setSize(e.image.length===0?Kl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=$l(e,!1,!1),n=Math.log2(e)-Xm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hi||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$m(),this._integrationMaterial=Jm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/bu);for(let a=0;a<=n;a++){const o=Ts.lodToRoughness(a,n);if(a>n-Ym)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(yu*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qm());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function $l(i,e,t){return new Wo(i,{minFilter:wn,generateMipmaps:e,type:Jt,colorSpace:_s,depthBuffer:t})}function Ar(i,e,t){return new It({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:jt,blending:fi,depthTest:!1,depthWrite:!1})}function $m(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jm(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qm(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jl(){return Ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ql(){return Ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){const u=f.mapping;if(u===ks||u===Gs)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Wo(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,p=u===ks||u===Gs,x=u===Hi||u===gr;if(p||x){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ts(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Ts(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===ks?f.mapping=Hi:u===Gs&&(f.mapping=gr),f}function l(f){let u=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function c(f){const u=f.target;u.removeEventListener("dispose",c);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&us("WebGLRenderer: "+n+" extension not supported."),r}}}function tg(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);const x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?ru:iu,b=new T(Math.ceil(y/3)*6,1),A=b.array;if(x!==null){const _=x.array;g=x.version;for(let E=0,B=0;E<y;E+=3){const C=_[E+0],N=_[E+1],V=_[E+2];A[B++]=C,A[B++]=N,A[B++]=N,A[B++]=V,A[B++]=V,A[B++]=C}}else{g=m.version;for(let _=0,E=0;_<y;_+=3){const B=_+0,C=_+1,N=_+2;A[E++]=B,A[E++]=C,A[E++]=C,A[E++]=N,A[E++]=N,A[E++]=B}}b.version=g;const w=s.get(p);w&&e.remove(w),s.set(p,b)}function f(p){const x=s.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function u(){for(const p in r){const x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function ng(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,s,d*a,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ig(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function rg(i,e,t){const n=new WeakMap,r=new gt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let B=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();const u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let T=0;u===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let b=o.attributes.position.count*T,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*A*4*d),_=new tu(w,b,A,d);_.type=An,_.needsUpdate=!0;const E=T*4;for(let C=0;C<d;C++){const N=m[C],V=g[C],D=y[C],R=b*A*4*C;for(let O=0;O<N.count;O++){const H=O*E;u===!0&&(r.fromBufferAttribute(N,O),w[R+H+0]=r.x,w[R+H+1]=r.y,w[R+H+2]=r.z,w[R+H+3]=0),p===!0&&(r.fromBufferAttribute(V,O),w[R+H+4]=r.x,w[R+H+5]=r.y,w[R+H+6]=r.z,w[R+H+7]=0),x===!0&&(r.fromBufferAttribute(D,O),w[R+H+8]=r.x,w[R+H+9]=r.y,w[R+H+10]=r.z,w[R+H+11]=D.itemSize===4?r.w:1)}}f={count:d,texture:_,size:new ce(b,A)},n.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];const p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function sg(i,e,t,n,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const ag={[yo]:"LINEAR_TONE_MAPPING",[bo]:"REINHARD_TONE_MAPPING",[Eo]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Ps]:"NEUTRAL_TONE_MAPPING",[wo]:"CUSTOM_TONE_MAPPING"};function og(i,e,t,n,r,s){const a=new Wt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Vt;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));const d=new _u({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Tt(h,d),u=new xu(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,y=null,T=[],b=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let _=0;_<T.length;_++){const E=T[_];E.setSize&&E.setSize(A,w)}},this.setEffects=function(A){T=A,b=T.length>0&&T[0].isRenderPass===!0;const w=a.width,_=a.height;T.length>0&&o===null&&(o=new Wt(w,_,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(w,_,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&T.some(B=>B.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Wi(w,_),s===!0&&(c.format=Qn,c.type=Vi)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let B=0;B<T.length;B++){const C=T[B];C.setSize&&C.setSize(w,_),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,w){if(m||A.toneMapping===Cn&&T.length===0)return!1;if(y=w,w!==null){const _=w.width,E=w.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return b===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Cn,!0},this.hasRenderPass=function(){return b},this.end=function(A,w){A.toneMapping=g,m=!0;let _=a,E=o;for(let B=0;B<T.length;B++){const C=T[B];C.enabled!==!1&&(C.render(A,E,_,w),C.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,d.defines={},st.getTransfer(p)===dt&&(d.defines.SRGB_TRANSFER="");const B=ag[x];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Eu=new Ot,Tu=new Wi(1,1),wu=new ou(1),Au=new tu,Ru=new $h,Cu=new au,jl=[],ec=[],tc=new Float32Array(16),nc=new Float32Array(9),ic=new Float32Array(4);function $i(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=jl[r];if(s===void 0&&(s=new Float32Array(r),jl[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ns(i,e){let t=ec[e];t===void 0&&(t=new Int32Array(e),ec[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;ic.set(n),i.uniformMatrix2fv(this.addr,!1,ic),Pt(t,n)}}function dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;nc.set(n),i.uniformMatrix3fv(this.addr,!1,nc),Pt(t,n)}}function pg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;tc.set(n),i.uniformMatrix4fv(this.addr,!1,tc),Pt(t,n)}}function mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function xg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Is(i){return i.version===0&&(i.compareFunction=$c,i.needsUpdate=!0),i}function bg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Is(Tu):s=Eu,t.setTexture2D(e||s,r)}function Eg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ru,r)}function Tg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Is(wu):s=Cu,t.setTextureCube(e||s,r)}function wg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Au,r)}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return ug;case 35666:return hg;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return Sg;case 36295:return Mg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){const t=$i(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){const t=$i(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){const t=$i(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){const t=$i(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ng(i,e){const t=$i(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ig(i,e){const t=$i(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ug(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Og(i,e){i.uniform3iv(this.addr,e)}function Bg(i,e){i.uniform4iv(this.addr,e)}function zg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Gg(i,e){i.uniform3uiv(this.addr,e)}function Hg(i,e){i.uniform4uiv(this.addr,e)}function Vg(i,e,t){const n=this.cache,r=e.length,s=Ns(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Is(Tu):a=Eu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Wg(i,e,t){const n=this.cache,r=e.length,s=Ns(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ru,s[a])}function Xg(i,e,t){const n=this.cache,r=e.length,s=Ns(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Is(wu):a=Cu;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function qg(i,e,t){const n=this.cache,r=e.length,s=Ns(t,r);Ct(n,s)||(i.uniform1iv(this.addr,s),Pt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Au,s[a])}function Yg(i){switch(i){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ig;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class Zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}}class Kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}}class $g{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function rc(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){const n=i.name,r=n.length;for(fa.lastIndex=0;;){const s=fa.exec(n),a=fa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){rc(t,c===void 0?new Zg(o,i,e):new Kg(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new $g(o),rc(t,d)),t=d}}}class hs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Jg(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function sc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Qg=37297;let jg=0;function e0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ac=new Ye;function t0(i){st._getMatrix(ac,st.workingColorSpace,i);const e=`mat3( ${ac.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case xs:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function oc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+e0(i.getShaderSource(e),o)}else return s}function n0(i,e){const t=t0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const i0={[yo]:"Linear",[bo]:"Reinhard",[Eo]:"Cineon",[To]:"ACESFilmic",[Ao]:"AgX",[Ps]:"Neutral",[wo]:"Custom"};function r0(i,e){const t=i0[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ts=new k;function s0(){st.getLuminanceCoefficients(ts);const i=ts.x.toFixed(4),e=ts.y.toFixed(4),t=ts.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function o0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function lc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(i){return i.replace(c0,u0)}function u0(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return po(t)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uc(i){return i.replace(h0,f0)}function f0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const d0={[ss]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function p0(i){return d0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const m0={[gr]:"ENVMAP_MODE_REFRACTION"};function g0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const v0={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[dh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};function _0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v0[i.combine]||"ENVMAP_BLENDING_NONE"}function x0(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=p0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g0(t),d=_0(t),f=a0(t),u=o0(s),p=r.createProgram();let x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(or).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(or).join(`
`),m.length>0&&(m+=`
`)):(x=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?je.tonemapping_pars_fragment:"",t.toneMapping!==Cn?r0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,n0("linearToOutputTexel",t.outputColorSpace),s0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=po(a),a=lc(a,t),a=cc(a,t),o=po(o),o=lc(o,t),o=cc(o,t),a=uc(a),o=uc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+x+a,T=g+m+o,b=sc(r,r.VERTEX_SHADER,y),A=sc(r,r.FRAGMENT_SHADER,T);r.attachShader(p,b),r.attachShader(p,A),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(C){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(p)||"",V=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(A)||"",R=N.trim(),O=V.trim(),H=D.trim();let z=!0,te=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,b,A);else{const G=oc(r,b,"vertex"),Y=oc(r,A,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+G+`
`+Y)}else R!==""?We("WebGLProgram: Program Info Log:",R):(O===""||H==="")&&(te=!1);te&&(C.diagnostics={runnable:z,programLog:R,vertexShader:{log:O,prefix:x},fragmentShader:{log:H,prefix:m}})}r.deleteShader(b),r.deleteShader(A),_=new hs(r,p),E=l0(r,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(p,Qg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}let S0=0;class M0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new y0(e),t.set(e,n)),n}}class y0{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}}function b0(i){return i===mi||i===gs||i===vs}function E0(i,e,t,n,r,s){const a=new Oo,o=new M0,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,B,C,N,V){const D=C.fog,R=N.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||O,H),te=f[_.type];let G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&We("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=Y!==void 0?Y.length:0;let _e=0;R.morphAttributes.position!==void 0&&(_e=1),R.morphAttributes.normal!==void 0&&(_e=2),R.morphAttributes.color!==void 0&&(_e=3);let Te,K,L,se;if(te){const be=Tn[te];Te=be.vertexShader,K=be.fragmentShader}else{Te=_.vertexShader,K=_.fragmentShader;const be=o.getVertexShaderStage(_),pt=o.getFragmentShaderStage(_);o.update(_,be,pt),L=be.id,se=pt.id}const oe=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),le=N.isInstancedMesh===!0,Ne=N.isBatchedMesh===!0,Ae=!!_.map,ke=!!_.matcap,qe=!!z,re=qe&&z.isPMREMTexture===!0,ue=!!_.aoMap,he=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Ve=!!_.displacementMap,Ie=!!_.emissiveMap,Ge=!!_.metalnessMap,Xe=!!_.roughnessMap,at=_.anisotropy>0,F=_.clearcoat>0,Mt=_.diffuseRoughness>0,$e=_.dispersion>0,ut=_.retroreflectivity>0,ve=_.iridescence>0,_t=_.sheen>0,Oe=_.transmission>0,He=at&&!!_.anisotropyMap,S=F&&!!_.clearcoatMap,v=F&&!!_.clearcoatNormalMap,I=F&&!!_.clearcoatRoughnessMap,j=Mt&&!!_.diffuseRoughnessMap,q=ve&&!!_.iridescenceMap,ne=ve&&!!_.iridescenceThicknessMap,fe=_t&&!!_.sheenColorMap,J=_t&&!!_.sheenRoughnessMap,ee=!!_.specularMap,pe=!!_.specularColorMap,P=!!_.specularIntensityMap,ie=Oe&&!!_.transmissionMap,Q=Oe&&!!_.thicknessMap,Se=!!_.gradientMap,ge=!!_.alphaMap,xe=_.alphaTest>0,Fe=!!_.alphaHash,Qe=!!_.extensions;let de=Cn;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(de=i.toneMapping);const Be=re?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Je={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:Te,fragmentShader:K,defines:_.defines,customVertexShaderID:L,customFragmentShaderID:se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Ne,batchingColor:Ne&&N._colorsTexture!==null,instancing:le,instancingColor:le&&N.instanceColor!==null,instancingMorph:le&&N.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:ke,envMap:qe,envMapMode:qe&&z.mapping,envMapPMREM:re,envMapMaxLod:re?Be.length-1:null,envMapSize:re?Be[0].width:null,aoMap:ue,lightMap:he,bumpMap:Re,normalMap:me,displacementMap:Ve,emissiveMap:Ie,normalMapObjectSpace:me&&_.normalMapType===vh,normalMapTangentSpace:me&&_.normalMapType===dl,packedNormalMap:me&&_.normalMapType===dl&&b0(_.normalMap.format),metalnessMap:Ge,roughnessMap:Xe,anisotropy:at,anisotropyMap:He,clearcoat:F,clearcoatMap:S,clearcoatNormalMap:v,clearcoatRoughnessMap:I,diffuseRoughness:Mt,diffuseRoughnessMap:j,dispersion:$e,retroreflection:ut,iridescence:ve,iridescenceMap:q,iridescenceThicknessMap:ne,sheen:_t,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:ee,specularColorMap:pe,specularIntensityMap:P,transmission:Oe,transmissionMap:ie,thicknessMap:Q,gradientMap:Se,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:xe,alphaHash:Fe,combine:_.combine,mapUv:Ae&&u(_.map.channel),aoMapUv:ue&&u(_.aoMap.channel),lightMapUv:he&&u(_.lightMap.channel),bumpMapUv:Re&&u(_.bumpMap.channel),normalMapUv:me&&u(_.normalMap.channel),displacementMapUv:Ve&&u(_.displacementMap.channel),emissiveMapUv:Ie&&u(_.emissiveMap.channel),metalnessMapUv:Ge&&u(_.metalnessMap.channel),roughnessMapUv:Xe&&u(_.roughnessMap.channel),anisotropyMapUv:He&&u(_.anisotropyMap.channel),clearcoatMapUv:S&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:q&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(_.sheenRoughnessMap.channel),specularMapUv:ee&&u(_.specularMap.channel),specularColorMapUv:pe&&u(_.specularColorMap.channel),specularIntensityMapUv:P&&u(_.specularIntensityMap.channel),transmissionMapUv:ie&&u(_.transmissionMap.channel),thicknessMapUv:Q&&u(_.thicknessMap.channel),alphaMapUv:ge&&u(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(me||at),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Ae||ge),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:_e,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:V.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&_.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function x(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const B in _.defines)E.push(B),E.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){const E=f[_.type];let B;if(E){const C=Tn[E];B=Yi.clone(C.uniforms)}else B=_.uniforms;return B}function T(_,E){let B=h.get(E);return B!==void 0?++B.usedTimes:(B=new x0(i,E,_,r),c.push(B),h.set(E,B)),B}function b(_){if(--_.usedTimes===0){const E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:w}}function T0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function w0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,x,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);const T=o(f,u,p,x,m,g);p.transmission>0?n.push(T):p.transparent===!0?r.push(T):t.push(T)}function c(f,u,p,x,m,g){const y=o(f,u,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?r.unshift(y):t.unshift(y)}function h(f,u){t.length>1&&t.sort(f||w0),n.length>1&&n.sort(u||fc),r.length>1&&r.sort(u||fc)}function d(){for(let f=e,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function A0(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new dc,i.set(n,[a])):r>=s.length?(a=new dc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ot};break;case"SpotLight":t={position:new k,direction:new k,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function C0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let P0=0;function L0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D0(i){const e=new R0,t=C0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const r=new k,s=new St,a=new St;function o(c){let h=0,d=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,T=0,b=0,A=0,w=0,_=0,E=0,B=0,C=0;c.sort(L0);for(let V=0,D=c.length;V<D;V++){const R=c[V],O=R.color,H=R.intensity,z=R.distance;let te=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===mi?te=R.shadow.map.texture:te=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=O.r*H,d+=O.g*H,f+=O.b*H;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],H);C++}else if(R.isSunLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,$=t.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=te;const _e=Y.getViewportCount();for(let Te=0;Te<_e;Te++)n.sunShadowMatrix[x+Te]=Y.getMatrix(Te),n.sunShadowCascade[x+Te]=Y._cascadeData[Te];x+=_e,p++}n.sun[u]=G,u++}else if(R.isDirectionalLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,$=t.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=R.shadow.matrix,A++}n.directional[m]=G,m++}else if(R.isSpotLight){const G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(O).multiplyScalar(H),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[y]=G;const Y=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,Y.updateMatrices(R),R.castShadow&&B++),n.spotLightMatrix[y]=Y.matrix,R.castShadow){const $=t.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=te,_++}y++}else if(R.isRectAreaLight){const G=e.get(R);G.color.copy(O).multiplyScalar(H),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=G,T++}else if(R.isPointLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const Y=R.shadow,$=t.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=G,g++}else if(R.isHemisphereLight){const G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(H),G.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[b]=G,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const N=n.hash;(N.sunLength!==u||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==T||N.hemiLength!==b||N.numSunShadows!==p||N.numDirectionalShadows!==A||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==E||N.numLightProbes!==C)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-B,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=C,N.sunLength=u,N.directionalLength=m,N.pointLength=g,N.spotLength=y,N.rectAreaLength=T,N.hemiLength=b,N.numSunShadows=p,N.numDirectionalShadows=A,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=E,N.numLightProbes=C,n.version=P0++)}function l(c,h){let d=0,f=0,u=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){const b=c[y];if(b.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),d++}else if(b.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),f++}else if(b.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const A=n.point[u];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function pc(i){const e=new D0(i),t=[],n=[],r=[];function s(d){h.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N0(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new pc(i),e.set(r,[o])):s>=a.length?(o=new pc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F0=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],O0=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],mc=new St,nr=new k,da=new k;function B0(i,e,t){let n=new Es;const r=new ce,s=new ce,a=new gt,o=new Qf,l=new jf,c={},h=t.maxTextureSize,d={[pi]:jt,[jt]:pi,[mn]:mn},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:I0,fragmentShader:U0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const p=new Vt;p.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Tt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ss;let g=this.type;this.render=function(w,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Zu&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ss);const B=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(fi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const D=g!==this.type;D&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=w.length;R<O;R++){const H=w[R],z=H.shadow;if(z===void 0){We("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const te=z.getFrameExtents();r.multiply(te),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/te.x),r.x=s.x*te.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/te.y),r.y=s.y*te.y,z.mapSize.y=s.y));const G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===sr){if(H.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Wt(r.x,r.y,{format:mi,type:Jt,minFilter:wt,magFilter:wt,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Wi(r.x,r.y,An),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ft,z.map.depthTexture.magFilter=Ft}else H.isPointLight?(z.map=new Wo(r.x),z.map.depthTexture=new ou(r.x,Pn)):(z.map=new Wt(r.x,r.y),z.map.depthTexture=new Wi(r.x,r.y,Pn)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=ii,this.type===ss?(z.map.depthTexture.compareFunction=G?Kc:Zc,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ft,z.map.depthTexture.magFilter=Ft);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,E);const $=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let _e=0;_e<Y;_e++){const Te=z.getCamera(_e);if(H.isPointLight){const K=z.camera,L=z.matrix,se=H.distance||K.far;se!==K.far&&(K.far=se,K.updateProjectionMatrix()),nr.setFromMatrixPosition(H.matrixWorld),K.position.copy(nr),da.copy(K.position),da.add(F0[_e]),K.up.copy(O0[_e]),K.lookAt(da),K.updateMatrixWorld(),L.makeTranslation(-nr.x,-nr.y,-nr.z),mc.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(mc,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(z.map),i.clear());const K=z.getViewport(_e);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),V.viewport(a)}n=z.getFrustum(_e),b(_,E,Te,H,$,this.type)}z.isPointLightShadow!==!0&&this.type===sr&&y(z,E),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(B,C,N)};function y(w,_){const E=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wt(r.x,r.y,{format:mi,type:Jt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,E,f,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,E,u,x,null)}function T(w,_,E,B){let C=null;const N=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const V=C.uuid,D=_.uuid;let R=c[V];R===void 0&&(R={},c[V]=R);let O=R[D];O===void 0&&(O=C.clone(),R[D]=O,_.addEventListener("dispose",A)),C=O}if(C.visible=_.visible,C.wireframe=_.wireframe,B===sr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const V=i.properties.get(C);V.light=E}return C}function b(w,_,E,B,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===sr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const R=e.update(w),O=w.material;if(Array.isArray(O)){const H=R.groups;for(let z=0,te=H.length;z<te;z++){const G=H[z],Y=O[G.materialIndex];if(Y&&Y.visible){const $=T(w,Y,B,N);w.onBeforeShadow(i,w,_,E,R,$,G),i.renderBufferDirect(E,null,R,$,w,G),w.onAfterShadow(i,w,_,E,R,$,G)}}}else if(O.visible){const H=T(w,O,B,N);w.onBeforeShadow(i,w,_,E,R,H,null),i.renderBufferDirect(E,null,R,H,w,null),w.onAfterShadow(i,w,_,E,R,H,null)}}const D=w.children;for(let R=0,O=D.length;R<O;R++)b(D[R],_,E,B,C,N)}function A(w){w.target.removeEventListener("dispose",A);for(const E in c){const B=c[E],C=w.target.uuid;C in B&&(B[C].dispose(),delete B[C])}}}function z0(i,e){function t(){let P=!1;const ie=new gt;let Q=null;const Se=new gt(0,0,0,0);return{setMask:function(ge){Q!==ge&&!P&&(i.colorMask(ge,ge,ge,ge),Q=ge)},setLocked:function(ge){P=ge},setClear:function(ge,xe,Fe,Qe,de){de===!0&&(ge*=Qe,xe*=Qe,Fe*=Qe),ie.set(ge,xe,Fe,Qe),Se.equals(ie)===!1&&(i.clearColor(ge,xe,Fe,Qe),Se.copy(ie))},reset:function(){P=!1,Q=null,Se.set(-1,0,0,0)}}}function n(){let P=!1,ie=!1,Q=null,Se=null,ge=null;return{setReversed:function(xe){if(ie!==xe){const Fe=e.get("EXT_clip_control");xe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ie=xe;const Qe=ge;ge=null,this.setClear(Qe)}},getReversed:function(){return ie},setTest:function(xe){xe?ae(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(xe){Q!==xe&&!P&&(i.depthMask(xe),Q=xe)},setFunc:function(xe){if(ie&&(xe=Ch[xe]),Se!==xe){switch(xe){case Ma:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=xe}},setLocked:function(xe){P=xe},setClear:function(xe){ge!==xe&&(ge=xe,ie&&(xe=1-xe),i.clearDepth(xe))},reset:function(){P=!1,Q=null,Se=null,ge=null,ie=!1}}}function r(){let P=!1,ie=null,Q=null,Se=null,ge=null,xe=null,Fe=null,Qe=null,de=null;return{setTest:function(Be){P||(Be?ae(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Be){ie!==Be&&!P&&(i.stencilMask(Be),ie=Be)},setFunc:function(Be,Je,be){(Q!==Be||Se!==Je||ge!==be)&&(i.stencilFunc(Be,Je,be),Q=Be,Se=Je,ge=be)},setOp:function(Be,Je,be){(xe!==Be||Fe!==Je||Qe!==be)&&(i.stencilOp(Be,Je,be),xe=Be,Fe=Je,Qe=be)},setLocked:function(Be){P=Be},setClear:function(Be){de!==Be&&(i.clearStencil(Be),de=Be)},reset:function(){P=!1,ie=null,Q=null,Se=null,ge=null,xe=null,Fe=null,Qe=null,de=null}}}const s=new t,a=new n,o=new r;let l={};const c=new WeakMap;let h={},d={},f={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,b=null,A=null,w=null,_=null,E=new ot(0,0,0),B=0,C=!1,N=null,V=null,D=null,R=null,O=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,te=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=te>=2);let Y=null,$={};const _e=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),K=new gt().fromArray(_e),L=new gt().fromArray(Te);function se(P,ie,Q,Se){const ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(P,xe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Q;Fe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ie+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}const oe={};oe[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(mr),Re(!1),me(ul),ae(i.CULL_FACE),ue(fi);function ae(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function le(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ne(P,ie){return f[P]!==ie?(i.bindFramebuffer(P,ie),f[P]=ie,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ie),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ae(P,ie){let Q=p,Se=!1;if(P){Q=u.get(ie),Q===void 0&&(Q=[],u.set(ie,Q));const ge=P.textures;if(Q.length!==ge.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Fe=ge.length;xe<Fe;xe++)Q[xe]=i.COLOR_ATTACHMENT0+xe;Q.length=ge.length,Se=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Se=!0);Se&&i.drawBuffers(Q)}function ke(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const qe={[Fi]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};qe[Qu]=i.MIN,qe[ju]=i.MAX;const re={[eh]:i.ZERO,[th]:i.ONE,[nh]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[ah]:i.DST_COLOR,[rh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[uh]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(P,ie,Q,Se,ge,xe,Fe,Qe,de,Be){if(P===fi){m===!0&&(le(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),P!==Ku){if(P!==g||Be!==C){if((y!==Fi||A!==Fi)&&(i.blendEquation(i.FUNC_ADD),y=Fi,A=Fi),Be)switch(P){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",P);break}else switch(P){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",P);break}T=null,b=null,w=null,_=null,E.set(0,0,0),B=0,g=P,C=Be}return}ge=ge||ie,xe=xe||Q,Fe=Fe||Se,(ie!==y||ge!==A)&&(i.blendEquationSeparate(qe[ie],qe[ge]),y=ie,A=ge),(Q!==T||Se!==b||xe!==w||Fe!==_)&&(i.blendFuncSeparate(re[Q],re[Se],re[xe],re[Fe]),T=Q,b=Se,w=xe,_=Fe),(Qe.equals(E)===!1||de!==B)&&(i.blendColor(Qe.r,Qe.g,Qe.b,de),E.copy(Qe),B=de),g=P,C=!1}function he(P,ie){P.side===mn?le(i.CULL_FACE):ae(i.CULL_FACE);let Q=P.side===jt;ie&&(Q=!Q),Re(Q),P.blending===cr&&P.transparent===!1?ue(fi):ue(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const Se=P.stencilWrite;o.setTest(Se),Se&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function me(P){P!==qu?(ae(i.CULL_FACE),P!==V&&(P===ul?i.cullFace(i.BACK):P===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),V=P}function Ve(P){P!==D&&(z&&i.lineWidth(P),D=P)}function Ie(P,ie,Q){P?(ae(i.POLYGON_OFFSET_FILL),(R!==ie||O!==Q)&&(R=ie,O=Q,a.getReversed()&&(ie=-ie,Q=-Q),i.polygonOffset(ie,Q))):le(i.POLYGON_OFFSET_FILL)}function Ge(P){P?ae(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function Xe(P){P===void 0&&(P=i.TEXTURE0+H-1),Y!==P&&(i.activeTexture(P),Y=P)}function at(P,ie,Q){Q===void 0&&(Y===null?Q=i.TEXTURE0+H-1:Q=Y);let Se=$[Q];Se===void 0&&(Se={type:void 0,texture:void 0},$[Q]=Se),(Se.type!==P||Se.texture!==ie)&&(Y!==Q&&(i.activeTexture(Q),Y=Q),i.bindTexture(P,ie||oe[P]),Se.type=P,Se.texture=ie)}function F(){const P=$[Y];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function ve(){try{i.texSubImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function He(){try{i.texStorage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function S(){try{i.texStorage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function v(){try{i.texImage2D(...arguments)}catch(P){ct("WebGLState:",P)}}function I(){try{i.texImage3D(...arguments)}catch(P){ct("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function q(P,ie){d[P]!==ie&&(i.pixelStorei(P,ie),d[P]=ie)}function ne(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function fe(P){L.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),L.copy(P))}function J(P,ie){let Q=c.get(ie);Q===void 0&&(Q=new WeakMap,c.set(ie,Q));let Se=Q.get(P);Se===void 0&&(Se=i.getUniformBlockIndex(ie,P.name),i.uniformBlockBinding(ie,Se,Se),Q.set(P,Se))}function ee(P,ie,Q){const ge=c.get(ie).get(P);l[ge]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,Q),l[ge]=Q)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,$={},f={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,T=null,b=null,A=null,w=null,_=null,E=new ot(0,0,0),B=0,C=!1,N=null,V=null,D=null,R=null,O=null,K.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:le,bindFramebuffer:Ne,drawBuffers:Ae,useProgram:ke,setBlending:ue,setMaterial:he,setFlipSided:Re,setCullFace:me,setLineWidth:Ve,setPolygonOffset:Ie,setScissorTest:Ge,activeTexture:Xe,bindTexture:at,unbindTexture:F,compressedTexImage2D:Mt,compressedTexImage3D:$e,texImage2D:v,texImage3D:I,pixelStorei:q,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:He,texStorage3D:S,texSubImage2D:ut,texSubImage3D:ve,compressedTexSubImage2D:_t,compressedTexSubImage3D:Oe,scissor:ne,viewport:fe,reset:pe}}function k0(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d=new Set;let f;const u=new WeakMap,p=new Set,x=new FinalizationRegistry(S=>p.delete(S));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return m?new OffscreenCanvas(S,v):Ms("canvas")}function y(S,v,I){let j=1;const q=He(S);if((q.width>I||q.height>I)&&(j=I/Math.max(q.width,q.height)),j<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const ne=Math.floor(j*q.width),fe=Math.floor(j*q.height);f===void 0&&(f=g(ne,fe));const J=v?g(ne,fe):f;return J.width=ne,J.height=fe,J.getContext("2d").drawImage(S,0,0,ne,fe),We("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ne+"x"+fe+")."),J}else return"data"in S&&We("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),S;return S}function T(S){return S.generateMipmaps}function b(S){i.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,v,I,j,q,ne=!1){if(S!==null){if(i[S]!==void 0)return i[S];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let fe;j&&(fe=e.get("EXT_texture_norm16"),fe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(I===i.FLOAT&&(J=i.R32F),I===i.HALF_FLOAT&&(J=i.R16F),I===i.UNSIGNED_BYTE&&(J=i.R8),I===i.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),I===i.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(J=i.R8UI),I===i.UNSIGNED_SHORT&&(J=i.R16UI),I===i.UNSIGNED_INT&&(J=i.R32UI),I===i.BYTE&&(J=i.R8I),I===i.SHORT&&(J=i.R16I),I===i.INT&&(J=i.R32I)),v===i.RG&&(I===i.FLOAT&&(J=i.RG32F),I===i.HALF_FLOAT&&(J=i.RG16F),I===i.UNSIGNED_BYTE&&(J=i.RG8),I===i.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),I===i.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(J=i.RG8UI),I===i.UNSIGNED_SHORT&&(J=i.RG16UI),I===i.UNSIGNED_INT&&(J=i.RG32UI),I===i.BYTE&&(J=i.RG8I),I===i.SHORT&&(J=i.RG16I),I===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(J=i.RGB8UI),I===i.UNSIGNED_SHORT&&(J=i.RGB16UI),I===i.UNSIGNED_INT&&(J=i.RGB32UI),I===i.BYTE&&(J=i.RGB8I),I===i.SHORT&&(J=i.RGB16I),I===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),I===i.UNSIGNED_INT&&(J=i.RGBA32UI),I===i.BYTE&&(J=i.RGBA8I),I===i.SHORT&&(J=i.RGBA16I),I===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(I===i.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),I===i.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){const ee=ne?xs:st.getTransfer(q);I===i.FLOAT&&(J=i.RGBA32F),I===i.HALF_FLOAT&&(J=i.RGBA16F),I===i.UNSIGNED_BYTE&&(J=ee===dt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),I===i.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(S,v){let I;return S?v===null||v===Pn||v===Vi?I=i.DEPTH24_STENCIL8:v===An?I=i.DEPTH32F_STENCIL8:v===vr&&(I=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Pn||v===Vi?I=i.DEPTH_COMPONENT24:v===An?I=i.DEPTH_COMPONENT32F:v===vr&&(I=i.DEPTH_COMPONENT16),I}function E(S,v){return T(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ft&&S.minFilter!==wt?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function B(S){const v=new WeakRef(S);n.get(S).__ref=v,p.add(v),x.register(S,v,v)}function C(S){const v=n.get(S).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function N(S){D(S.target)}function V(S){R(S.target)}function D(S){S.removeEventListener("dispose",N),C(S),H(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function R(S){S.removeEventListener("dispose",V),C(S),te(S)}function O(){for(const S of p){const v=S.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):D(v))}p.clear(),d.clear()}function H(S){const v=n.get(S);if(v.__webglInit===void 0)return;const I=S.source,j=u.get(I);if(j){const q=j[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&z(S),Object.keys(j).length===0&&u.delete(I)}n.remove(S)}function z(S){const v=n.get(S);i.deleteTexture(v.__webglTexture);const I=S.source,j=u.get(I);delete j[v.__cacheKey],a.memory.textures--}function te(S){const v=n.get(S);v.__depthDisposeCallback&&v.__depthDisposeCallback();const I=S.depthTexture;if(I&&I.renderTarget===S&&D(I),S.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let ne=0;ne<v.__webglFramebuffer[q].length;ne++)i.deleteFramebuffer(v.__webglFramebuffer[q][ne]);else i.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)i.deleteFramebuffer(v.__webglFramebuffer[q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const j=S.textures;for(let q=0,ne=j.length;q<ne;q++){const fe=n.get(j[q]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(j[q])}n.remove(S)}let G=0;function Y(){G=0}function $(){return G}function _e(S){G=S}function Te(){const S=G;return S>=r.maxTextures&&We("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,S}function K(S){const v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.mipmapsAutoUpdate),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function L(S,v){const I=n.get(S);if(S.isVideoTexture&&_t(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&I.__version!==S.version){const j=S.image;if(j===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{he(I,S,v);return}}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+v)}function se(S,v){const I=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){he(I,S,v);return}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+v)}function oe(S,v){const I=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){he(I,S,v);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+v)}function ae(S,v){const I=n.get(S);if(S.version>0&&I.__version!==S.version){Re(I,S,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+v)}const le={[Ra]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},Ne={[Ft]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Hs]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Sh]:i.NEVER,[$c]:i.ALWAYS,[Mh]:i.LESS,[Zc]:i.LEQUAL,[yh]:i.EQUAL,[Kc]:i.GEQUAL,[bh]:i.GREATER,[Eh]:i.NOTEQUAL};function ke(S,v){if(v.type===An&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===wt||v.magFilter===Hs||v.magFilter===Pr||v.magFilter===wn||v.minFilter===wt||v.minFilter===Hs||v.minFilter===Pr||v.minFilter===wn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,le[v.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,le[v.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,le[v.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Ne[v.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Ne[v.minFilter]),v.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Ae[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ft||v.minFilter!==Pr&&v.minFilter!==wn||v.type===An&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function qe(S,v){let I=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",N),B(v));const j=v.source;let q=u.get(j);q===void 0&&(q={},u.set(j,q));const ne=K(v);if(ne!==S.__cacheKey){q[ne]===void 0&&(q[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),q[ne].usedTimes++;const fe=q[S.__cacheKey];fe!==void 0&&(q[S.__cacheKey].usedTimes--,fe.usedTimes===0&&z(v)),S.__cacheKey=ne,S.__webglTexture=q[ne].texture}return I}function re(S,v,I){return Math.floor(Math.floor(S/I)/v)}function ue(S,v,I,j){const ne=S.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,I,j,v.data);else{ne.sort((P,ie)=>P.start-ie.start);let fe=0;for(let P=1;P<ne.length;P++){const ie=ne[fe],Q=ne[P],Se=ie.start+ie.count,ge=re(Q.start,v.width,4),xe=re(ie.start,v.width,4);Q.start<=Se+1&&ge===xe&&re(Q.start+Q.count-1,v.width,4)===ge?ie.count=Math.max(ie.count,Q.start+Q.count-ie.start):(++fe,ne[fe]=Q)}ne.length=fe+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let P=0,ie=ne.length;P<ie;P++){const Q=ne[P],Se=Math.floor(Q.start/4),ge=Math.ceil(Q.count/4),xe=Se%v.width,Fe=Math.floor(Se/v.width),Qe=ge,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,xe,Fe,Qe,de,I,j,v.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function he(S,v,I){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);const q=qe(S,v),ne=v.source;t.bindTexture(j,S.__webglTexture,i.TEXTURE0+I);const fe=n.get(ne);if(ne.version!==fe.__version||q===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const de=st.getPrimaries(st.workingColorSpace),Be=v.colorSpace===Jn?null:st.getPrimaries(v.colorSpace),Je=v.colorSpace===Jn||de===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=y(v.image,!1,r.maxTextureSize);ee=Oe(v,ee);const pe=s.convert(v.format,v.colorSpace),P=s.convert(v.type);let ie=w(v.internalFormat,pe,P,v.normalized,v.colorSpace,v.isVideoTexture);ke(j,v);let Q;const Se=v.mipmaps,ge=v.isVideoTexture!==!0,xe=fe.__version===void 0||q===!0,Fe=ne.dataReady,Qe=E(v,ee);if(v.isDepthTexture)ie=_(v.format===Qn,v.type),xe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ie,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,ie,ee.width,ee.height,0,pe,P,null));else if(v.isDataTexture)if(Se.length>0){ge&&xe&&t.texStorage2D(i.TEXTURE_2D,Qe,ie,Se[0].width,Se[0].height);for(let de=0,Be=Se.length;de<Be;de++)Q=Se[de],ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,pe,P,Q.data):t.texImage2D(i.TEXTURE_2D,de,ie,Q.width,Q.height,0,pe,P,Q.data);v.generateMipmaps=!1}else ge?(xe&&t.texStorage2D(i.TEXTURE_2D,Qe,ie,ee.width,ee.height),Fe&&ue(v,ee,pe,P)):t.texImage2D(i.TEXTURE_2D,0,ie,ee.width,ee.height,0,pe,P,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ge&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ie,Se[0].width,Se[0].height,ee.depth);for(let de=0,Be=Se.length;de<Be;de++)if(Q=Se[de],v.format!==cn)if(pe!==null)if(ge){if(Fe)if(v.layerUpdates.size>0){const Je=Zl(Q.width,Q.height,v.format,v.type);for(const be of v.layerUpdates){const pt=Q.data.subarray(be*Je/Q.data.BYTES_PER_ELEMENT,(be+1)*Je/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,be,Q.width,Q.height,1,pe,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Q.width,Q.height,ee.depth,pe,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ie,Q.width,Q.height,ee.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Q.width,Q.height,ee.depth,pe,P,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ie,Q.width,Q.height,ee.depth,0,pe,P,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ge&&xe&&t.texStorage2D(i.TEXTURE_2D,Qe,ie,Se[0].width,Se[0].height);for(let de=0,Be=Se.length;de<Be;de++)Q=Se[de],v.format!==cn?pe!==null?ge?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,pe,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ie,Q.width,Q.height,0,Q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,pe,P,Q.data):t.texImage2D(i.TEXTURE_2D,de,ie,Q.width,Q.height,0,pe,P,Q.data)}else if(v.isDataArrayTexture)if(ge){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ie,ee.width,ee.height,ee.depth),Fe)if(v.layerUpdates.size>0){const de=Zl(ee.width,ee.height,v.format,v.type);for(const Be of v.layerUpdates){const Je=ee.data.subarray(Be*de/ee.data.BYTES_PER_ELEMENT,(Be+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,pe,P,Je)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,P,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,ee.width,ee.height,ee.depth,0,pe,P,ee.data);else if(v.isData3DTexture)ge?(xe&&t.texStorage3D(i.TEXTURE_3D,Qe,ie,ee.width,ee.height,ee.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,P,ee.data)):t.texImage3D(i.TEXTURE_3D,0,ie,ee.width,ee.height,ee.depth,0,pe,P,ee.data);else if(v.isFramebufferTexture){if(xe)if(ge)t.texStorage2D(i.TEXTURE_2D,Qe,ie,ee.width,ee.height);else{let de=ee.width,Be=ee.height;for(let Je=0;Je<Qe;Je++)t.texImage2D(i.TEXTURE_2D,Je,ie,de,Be,0,pe,P,null),de>>=1,Be>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ee.parentNode!==de){de.appendChild(ee),d.add(v),de.onpaint=Be=>{const Je=Be.changedElements;for(const be of d)Je.includes(be.image)&&(be.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const Je=i.RGBA,be=i.RGBA,pt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,be,pt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ge&&xe){const de=He(Se[0]);t.texStorage2D(i.TEXTURE_2D,Qe,ie,de.width,de.height)}for(let de=0,Be=Se.length;de<Be;de++)Q=Se[de],ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,pe,P,Q):t.texImage2D(i.TEXTURE_2D,de,ie,pe,P,Q);v.generateMipmaps=!1}else if(ge){if(xe){const de=He(ee);t.texStorage2D(i.TEXTURE_2D,Qe,ie,de.width,de.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,P,ee)}else t.texImage2D(i.TEXTURE_2D,0,ie,pe,P,ee);T(v)&&v.mipmapsAutoUpdate===!0&&b(j),fe.__version=ne.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Re(S,v,I){if(v.image.length!==6)return;const j=qe(S,v),q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+I);const ne=n.get(q);if(q.version!==ne.__version||j===!0){t.activeTexture(i.TEXTURE0+I);const fe=st.getPrimaries(st.workingColorSpace),J=v.colorSpace===Jn?null:st.getPrimaries(v.colorSpace),ee=v.colorSpace===Jn||fe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const pe=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,ie=[];for(let be=0;be<6;be++)!pe&&!P?ie[be]=y(v.image[be],!0,r.maxCubemapSize):ie[be]=P?v.image[be].image:v.image[be],ie[be]=Oe(v,ie[be]);const Q=ie[0],Se=s.convert(v.format,v.colorSpace),ge=s.convert(v.type);let xe=w(v.internalFormat,Se,ge,v.normalized,v.colorSpace);const Fe=v.isVideoTexture!==!0,Qe=ne.__version===void 0||j===!0,de=q.dataReady;let Be=E(v,Q);ke(i.TEXTURE_CUBE_MAP,v);let Je;if(v.isDepthTexture){if(xe=_(v.format===Qn,v.type),Qe)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Q.width,Q.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,Q.width,Q.height,0,Se,ge,null)}else if(pe){Fe&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,xe,Q.width,Q.height);for(let be=0;be<6;be++){Je=ie[be].mipmaps;for(let pt=0;pt<Je.length;pt++){const Lt=Je[pt];v.format!==cn?Se!==null?Fe?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,0,0,Lt.width,Lt.height,Se,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,xe,Lt.width,Lt.height,0,Lt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,0,0,Lt.width,Lt.height,Se,ge,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt,xe,Lt.width,Lt.height,0,Se,ge,Lt.data)}}}else{if(Je=v.mipmaps,Fe&&Qe){Je.length>0&&Be++;const be=He(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,xe,be.width,be.height)}for(let be=0;be<6;be++)if(P){Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie[be].width,ie[be].height,Se,ge,ie[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,ie[be].width,ie[be].height,0,Se,ge,ie[be].data);for(let pt=0;pt<Je.length;pt++){const Gn=Je[pt].image[be].image;Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,0,0,Gn.width,Gn.height,Se,ge,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,xe,Gn.width,Gn.height,0,Se,ge,Gn.data)}}else{Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Se,ge,ie[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,xe,Se,ge,ie[be]);for(let pt=0;pt<Je.length;pt++){const Lt=Je[pt];Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,0,0,Se,ge,Lt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,pt+1,xe,Se,ge,Lt.image[be])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ne.__version=q.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function me(S,v,I,j,q,ne){const fe=s.convert(I.format,I.colorSpace),J=s.convert(I.type),ee=w(I.internalFormat,fe,J,I.normalized,I.colorSpace),pe=n.get(v),P=n.get(I);if(P.__renderTarget=v,!pe.__hasExternalTextures){const ie=Math.max(1,v.width>>ne),Q=Math.max(1,v.height>>ne);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,ne,ee,ie,Q,v.depth,0,fe,J,null):t.texImage2D(q,ne,ee,ie,Q,0,fe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ve(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,q,P.__webglTexture,0,ut(v)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,q,P.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(S,v,I){if(i.bindRenderbuffer(i.RENDERBUFFER,S),v.depthBuffer){const j=v.depthTexture,q=j&&j.isDepthTexture?j.type:null,ne=_(v.stencilBuffer,q),fe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),ne,v.width,v.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),ne,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ne,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,S)}else{const j=v.textures;for(let q=0;q<j.length;q++){const ne=j[q],fe=s.convert(ne.format,ne.colorSpace),J=s.convert(ne.type),ee=w(ne.internalFormat,fe,J,ne.normalized,ne.colorSpace);ve(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),ee,v.width,v.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ee,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(S,v,I){const j=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=n.get(v.depthTexture);q.__renderTarget=v;const ne=j?v.depthTexture.image[0]:v.depthTexture.image;(!q.__webglTexture||ne.width!==v.width||ne.height!==v.height)&&(ne.width=v.width,ne.height=v.height,v.depthTexture.needsUpdate=!0),j?ae(v.depthTexture,0):L(v.depthTexture,0);const fe=q.__webglTexture,J=ut(v),ee=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,pe=v.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ii)ve(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,fe,0);else if(v.depthTexture.format===Qn)ve(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(S){const v=n.get(S),I=S.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==S.depthTexture){const j=S.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",q)};j.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=j}if(S.depthTexture&&!v.__autoAllocateDepthBuffer)if(I)for(let j=0;j<6;j++)Ie(v.__webglFramebuffer[j],S,j);else S.texture.mipmaps.length>0?Ie(v.__webglFramebuffer[0],S,0):Ie(v.__webglFramebuffer,S,0);else if(I){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),Ve(v.__webglDepthbuffer[j],S,!1);else{const q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ne)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ve(v.__webglDepthbuffer,S,!1);else{const q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(S,v,I){const j=n.get(S);v!==void 0&&me(j.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Ge(S)}function at(S){const v=S.texture,I=n.get(S),j=n.get(v);S.addEventListener("dispose",V),B(S);const q=S.textures,ne=S.isWebGLCubeRenderTarget===!0,fe=q.length>1;if(fe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,a.memory.textures++),ne){I.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){I.__webglFramebuffer[J]=[];for(let ee=0;ee<v.mipmaps.length;ee++)I.__webglFramebuffer[J][ee]=i.createFramebuffer()}else I.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){I.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)I.__webglFramebuffer[J]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(fe)for(let J=0,ee=q.length;J<ee;J++){const pe=n.get(q[J]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&ve(S)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let J=0;J<q.length;J++){const ee=q[J];I.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[J]);const pe=s.convert(ee.format,ee.colorSpace),P=s.convert(ee.type),ie=w(ee.internalFormat,pe,P,ee.normalized,ee.colorSpace,S.isXRRenderTarget===!0),Q=ut(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ie,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,I.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(I.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ke(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)me(I.__webglFramebuffer[J][ee],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else me(I.__webglFramebuffer[J],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,ee=q.length;J<ee;J++){const pe=q[J],P=n.get(pe);let ie=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ie=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,P.__webglTexture),ke(ie,pe),me(I.__webglFramebuffer,S,pe,i.COLOR_ATTACHMENT0+J,ie,0),T(pe)&&b(ie)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(J=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,j.__webglTexture),ke(J,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)me(I.__webglFramebuffer[ee],S,v,i.COLOR_ATTACHMENT0,J,ee);else me(I.__webglFramebuffer,S,v,i.COLOR_ATTACHMENT0,J,0);T(v)?b(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&Ge(S)}function F(S){const v=S.textures;for(let I=0,j=v.length;I<j;I++){const q=v[I];if(T(q)&&q.mipmapsAutoUpdate===!0){const ne=A(S),fe=n.get(q).__webglTexture;t.bindTexture(ne,fe),b(ne),t.unbindTexture()}}}const Mt=[];function $e(S){if(S.samples>0){if(ve(S)===!1){const v=S.textures,I=S.width,j=S.height;let q=i.COLOR_BUFFER_BIT;const ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(S),J=v.length>1;if(J)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const P=n.get(v[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,I,j,0,0,I,j,q,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+pe),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Mt.push(ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const P=n.get(v[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){const v=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ut(S){return Math.min(r.maxSamples,S.samples)}function ve(S){const v=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(S){const v=a.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function Oe(S,v){const I=S.colorSpace,j=S.format,q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||I!==_s&&I!==Jn&&(st.getTransfer(I)===dt?(j!==cn||q!==ln)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",I)),v}function He(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=_e,this.setTexture2D=L,this.setTexture2DArray=se,this.setTexture3D=oe,this.setTextureCube=ae,this.rebindTextures=Xe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ve,this.dispose=O}function G0(i,e){function t(n,r=Jn){let s;const a=st.getTransfer(r);if(n===ln)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Jt)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===Xc)return i.RGB;if(n===cn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===mi)return i.RG;if(n===Do)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===as||n===os||n===ls||n===cs)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===as)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===as)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===os)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===La||n===Da||n===Na)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Ua||n===Fa||n===Oa||n===Ba||n===gs||n===za)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ia||n===Ua)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oa)return s.COMPRESSED_R11_EAC;if(n===Ba)return s.COMPRESSED_SIGNED_R11_EAC;if(n===gs)return s.COMPRESSED_RG11_EAC;if(n===za)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ka||n===$a||n===Ja||n===Qa||n===ja)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ka)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===to||n===no)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===eo)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===ro||n===vs||n===so)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===io)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class W0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new It({vertexShader:H0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X0 extends xi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null;const x=typeof XRWebGLBinding<"u",m=new W0,g={},y=t.getContextAttributes();let T=null,b=null;const A=[],w=[],_=new ce;let E=null,B=null;const C=new pn;C.viewport=new gt;const N=new pn;N.viewport=new gt;const V=[C,N],D=new ed;let R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let L=A[K];return L===void 0&&(L=new Zs,A[K]=L),L.getTargetRaySpace()},this.getControllerGrip=function(K){let L=A[K];return L===void 0&&(L=new Zs,A[K]=L),L.getGripSpace()},this.getHand=function(K){let L=A[K];return L===void 0&&(L=new Zs,A[K]=L),L.getHandSpace()};function H(K){const L=w.indexOf(K.inputSource);if(L===-1)return;const se=A[L];se!==void 0&&(se.update(K.inputSource,K.frame,c||a),se.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",te);for(let K=0;K<A.length;K++){const L=w[K];L!==null&&(w[K]=null,A[K].disconnect(L))}R=null,O=null,m.reset();for(const K in g)delete g[K];if(e.setRenderTarget(T),u=null,f=null,d=null,r=null,b=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),B!==null){const K=B.camera;K.fov=B.fov,K.zoom=B.zoom,K.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",z),r.addEventListener("inputsourceschange",te),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,oe=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?Qn:ii,oe=y.stencil?Vi:Pn);const le={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(le),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Wt(f.textureWidth,f.textureHeight,{format:cn,type:ln,depthTexture:new Wi(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Wt(u.framebufferWidth,u.framebufferHeight,{format:cn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(K){for(let L=0;L<K.removed.length;L++){const se=K.removed[L],oe=w.indexOf(se);oe>=0&&(w[oe]=null,A[oe].disconnect(se))}for(let L=0;L<K.added.length;L++){const se=K.added[L];let oe=w.indexOf(se);if(oe===-1){for(let le=0;le<A.length;le++)if(le>=w.length){w.push(se),oe=le;break}else if(w[le]===null){w[le]=se,oe=le;break}if(oe===-1)break}const ae=A[oe];ae&&ae.connect(se)}}function G(K,L){L===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(L.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let L=K.near,se=K.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(se=m.depthFar)),D.near=N.near=C.near=L,D.far=N.far=C.far=se,(R!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,O=D.far),D.layers.mask=K.layers.mask|6,C.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const oe=K.parent,ae=D.cameras;G(D,oe);for(let le=0;le<ae.length;le++)G(ae[le],oe);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),B===null&&K.isPerspectiveCamera&&(B={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,D,oe)};function Y(K,L,se){se===null?K.matrix.copy(L.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(L.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(L.projectionMatrix),K.projectionMatrixInverse.copy(L.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_r*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(K){return g[K]};let $=null;function _e(K,L){if(h=L.getViewerPose(c||a),p=L,h!==null){const se=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let oe=!1;se.length!==D.cameras.length&&(D.cameras.length=0,oe=!0);for(let Ae=0;Ae<se.length;Ae++){const ke=se[Ae];let qe=null;if(u!==null)qe=u.getViewport(ke);else{const ue=d.getViewSubImage(f,ke);qe=ue.viewport,Ae===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let re=V[Ae];re===void 0&&(re=new pn,re.layers.enable(Ae),re.viewport=new gt,V[Ae]=re),re.matrix.fromArray(ke.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ke.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(qe.x,qe.y,qe.width,qe.height),Ae===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),oe===!0&&D.cameras.push(re)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Ae=d.getDepthInformation(se[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,r.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<se.length;Ae++){const ke=se[Ae].camera;if(ke){let qe=g[ke];qe||(qe=new lu,g[ke]=qe);const re=d.getCameraImage(ke);qe.sourceTexture=re}}}}for(let se=0;se<A.length;se++){const oe=w[se],ae=A[se];oe!==null&&ae!==void 0&&ae.update(oe,L,c||a)}$&&$(K,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),p=null}const Te=new Su;Te.setAnimationLoop(_e),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}}const q0=new St,Pu=new Ye;Pu.set(-1,0,0,0,1,0,0,0,1);function Y0(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,y,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),T=y.envMap,b=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Z0(i,e,t,n){let r={},s={};function a(y,T){const b=T.program;n.uniformBlockBinding(y,b,r[y.id])}function o(y,T){let b=r[y.id];b===void 0&&(p(y),b=l(y),r[y.id]=b,y.addEventListener("dispose",m));const A=T.program;n.updateUBOMapping(y,A);const w=e.render.frame;s[y.id]!==w&&(c(y),s[y.id]=w)}function l(y){const T=i.createBuffer(),b=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){const T=r[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=b.length;w<_;w++){const E=b[w];if(Array.isArray(E))for(let B=0,C=E.length;B<C;B++)h(E[B],w,B,A);else h(E,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,b,A){if(f(y,T,b,A)===!0){const w=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let B=0;B<_.length;B++){const C=_[B],N=x(C,!0);d(C,y.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function f(y,T,b,A){const w=y.value,_=T+"_"+b;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);const E=A[_];let B=!1;for(let C=0;C<w.length;C++)u(w[C],E,C)===!0&&(B=!0);return B}return u(w,A,_)}function u(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{const A=T[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){const T=y.uniforms;let b=0;const A=16;for(let _=0,E=T.length;_<E;_++){const B=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,N=B.length;C<N;C++){const V=B[C],D=Array.isArray(V.value)?V.value:[V.value],R=Array.isArray(T[_])||Array.isArray(V.value);let O=b;for(let z=0,te=D.length;z<te;z++){const G=D[z],Y=x(G,R),$=b%A,_e=$%Y.boundary,Te=$+_e;b+=_e,Te!==0&&A-Te<Y.storage&&(b+=A-Te),z===0&&(O=b),b+=Y.storage}const H=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new H((b-O)/Float32Array.BYTES_PER_ELEMENT),V.__offset=O}}const w=b%A;return w>0&&(b+=A-w),y.__size=b,y.__cache={},this}function x(y,T){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){const T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function g(){for(const y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:g}}const K0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function $0(){return Mn===null&&(Mn=new bs(K0,16,16,mi,Jt),Mn.name="DFG_LUT",Mn.minFilter=wt,Mn.magFilter=wt,Mn.wrapS=vn,Mn.wrapT=vn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class J0{constructor(e={}){const{canvas:t=Ah(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=u,m=new Set([No,Do,Lo]),g=new Set([ln,Pn,vr,Vi,Co,Po]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let A=null,w=null;const _=[],E=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,V=null,D=null,R=null,O=null;this._outputColorSpace=Ht;let H=0,z=0,te=null,G=-1,Y=null;const $=new gt,_e=new gt;let Te=null;const K=new ot(0);let L=0,se=t.width,oe=t.height,ae=1,le=null,Ne=null;const Ae=new gt(0,0,se,oe),ke=new gt(0,0,se,oe);let qe=!1;const re=new Es,ue=new zo;let he=!1,Re=!1;const me=new St,Ve=new k,Ie=new gt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function at(){return te===null?ae:1}let F=n;function Mt(M,U){return t.getContext(M,U)}let $e,ut,ve,_t,Oe,He,S,v,I,j,q,ne,fe,J,ee,pe,P,ie,Q,Se,ge,xe,Fe;try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mo}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",be,!1),F===null){const U="webgl2";if(F=Mt(U,M),F===null)throw Mt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(M){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ct("WebGLRenderer: "+M.message),M}function Qe(){$e=new eg(F),$e.init(),ge=new G0(F,$e),ut=new Vm(F,$e,e,ge),ve=new z0(F,$e),ut.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),D=F.createFramebuffer(),R=F.createFramebuffer(),O=F.createFramebuffer(),_t=new ig(F),Oe=new T0,He=new k0(F,$e,ve,Oe,ut,ge,_t),S=new jm(C),v=new sd(F),xe=new Gm(F,v),I=new tg(F,v,_t,xe),j=new sg(F,I,v,xe,_t),ie=new rg(F,ut,He),ee=new Wm(Oe),q=new E0(C,S,$e,ut,xe,ee),ne=new Y0(C,Oe),fe=new A0,J=new N0($e),P=new km(C,S,ve,j,p,l),pe=new B0(C,j,ut),Fe=new Z0(F,_t,ut,ve),Q=new Hm(F,$e,_t),Se=new ng(F,$e,_t),_t.programs=q.programs,C.capabilities=ut,C.extensions=$e,C.properties=Oe,C.renderLists=fe,C.shadowMap=pe,C.state=ve,C.info=_t}x!==ln&&(B=new og(x,t.width,t.height,o,r,s));const de=new X0(C,F);this.xr=de,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const M=$e.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=$e.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(M){M!==void 0&&(ae=M,this.setSize(se,oe,!1))},this.getSize=function(M){return M.set(se,oe)},this.setSize=function(M,U,Z=!0){if(de.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}se=M,oe=U,t.width=Math.floor(M*ae),t.height=Math.floor(U*ae),Z===!0&&(t.style.width=M+"px",t.style.height=U+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(se*ae,oe*ae).floor()},this.setDrawingBufferSize=function(M,U,Z){se=M,oe=U,ae=Z,t.width=Math.floor(M*Z),t.height=Math.floor(U*Z),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(x===ln){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy($)},this.getViewport=function(M){return M.copy(Ae)},this.setViewport=function(M,U,Z,W){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,U,Z,W),ve.viewport($.copy(Ae).multiplyScalar(at()).round())},this.getScissor=function(M){return M.copy(ke)},this.setScissor=function(M,U,Z,W){M.isVector4?ke.set(M.x,M.y,M.z,M.w):ke.set(M,U,Z,W),ve.scissor(_e.copy(ke).multiplyScalar(at()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(M){ve.setScissorTest(qe=M)},this.setOpaqueSort=function(M){le=M},this.setTransparentSort=function(M){Ne=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,Z=!0){let W=0;if(M){let X=!1;if(te!==null){const ye=te.texture.format;X=m.has(ye)}if(X){const ye=te.texture.type,Pe=g.has(ye),Me=P.getClearColor(),we=P.getClearAlpha(),Ue=Me.r,Ze=Me.g,it=Me.b;Pe?(y[0]=Ue,y[1]=Ze,y[2]=it,y[3]=we,F.clearBufferuiv(F.COLOR,0,y)):(T[0]=Ue,T[1]=Ze,T[2]=it,T[3]=we,F.clearBufferiv(F.COLOR,0,T))}else W|=F.COLOR_BUFFER_BIT}U&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),fe.dispose(),J.dispose(),He.dispose(),Oe.dispose(),S.dispose(),j.dispose(),I.dispose(),xe.dispose(),Fe.dispose(),q.dispose(),de.dispose(),de.removeEventListener("sessionstart",el),de.removeEventListener("sessionend",tl),ri.stop()};function Be(M){M.preventDefault(),gl("WebGLRenderer: Context Lost."),N=!0}function Je(){gl("WebGLRenderer: Context Restored."),N=!1;const M=_t.autoReset,U=pe.enabled,Z=pe.autoUpdate,W=pe.needsUpdate,X=pe.type;Qe(),_t.autoReset=M,pe.enabled=U,pe.autoUpdate=Z,pe.needsUpdate=W,pe.type=X}function be(M){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function pt(M){const U=M.target;U.removeEventListener("dispose",pt),Lt(U)}function Lt(M){Gn(M),Oe.remove(M)}function Gn(M){const U=Oe.get(M).programs;U!==void 0&&(U.forEach(function(Z){q.releaseProgram(Z)}),M.isShaderMaterial&&q.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,Z,W,X,ye){U===null&&(U=Ge);const Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=Vu(M,U,Z,W,X);ve.setMaterial(W,Pe);let we=Z.index,Ue=1;if(W.wireframe===!0){if(we=I.getWireframeAttribute(Z),we===void 0)return;Ue=2}const Ze=Z.drawRange,it=Z.attributes.position;let Le=Ze.start*Ue,rt=(Ze.start+Ze.count)*Ue;ye!==null&&(Le=Math.max(Le,ye.start*Ue),rt=Math.min(rt,(ye.start+ye.count)*Ue)),we!==null?(Le=Math.max(Le,0),rt=Math.min(rt,we.count)):it!=null&&(Le=Math.max(Le,0),rt=Math.min(rt,it.count));const At=rt-Le;if(At<0||At===1/0)return;xe.setup(X,W,Me,Z,we);let xt,vt=Q;if(we!==null&&(xt=v.get(we),vt=Se,vt.setIndex(xt)),X.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*at()),vt.setMode(F.LINES)):vt.setMode(F.TRIANGLES);else if(X.isLine){let Bt=W.linewidth;Bt===void 0&&(Bt=1),ve.setLineWidth(Bt*at()),X.isLineSegments?vt.setMode(F.LINES):X.isLineLoop?vt.setMode(F.LINE_LOOP):vt.setMode(F.LINE_STRIP)}else X.isPoints?vt.setMode(F.POINTS):X.isSprite&&vt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if($e.get("WEBGL_multi_draw"))vt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Bt=X._multiDrawStarts,De=X._multiDrawCounts,Xt=X._multiDrawCount,ht=we?v.get(we).bytesPerElement:1,si=Oe.get(W).currentProgram.getUniforms();for(let zt=0;zt<Xt;zt++)si.setValue(F,"_gl_DrawID",zt),vt.render(Bt[zt]/ht,De[zt])}else if(X.isInstancedMesh)vt.renderInstances(Le,At,X.count);else if(Z.isInstancedBufferGeometry){const Bt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,De=Math.min(Z.instanceCount,Bt);vt.renderInstances(Le,At,De)}else vt.render(Le,At)};function jo(M,U,Z,W){V!==null&&M.isNodeMaterial&&V.setObject(W,M),he===!0&&ee.setState(M,Z,!1),M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,Ji(M,U,W),M.side=pi,M.needsUpdate=!0,Ji(M,U,W),M.side=mn):Ji(M,U,W)}this.compile=function(M,U,Z=null){Z===null&&(Z=M),V!==null&&V.renderStart(M,U,Z),w=J.get(Z),w.init(U),E.push(w),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),M!==Z&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Re=this.localClippingEnabled,he=ee.init(this.clippingPlanes,Re),he===!0&&ee.setGlobalState(this.clippingPlanes,U),V!==null&&pe.render(w.state.shadowsArray,Z,U);const W=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ye=X.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){const Me=ye[Pe];jo(Me,Z,U,X),W.add(Me)}else jo(ye,Z,U,X),W.add(ye)}),w=E.pop(),V!==null&&V.renderEnd(),W},this.compileAsync=function(M,U,Z=null){const W=this.compile(M,U,Z);return new Promise(X=>{function ye(){if(W.forEach(function(Pe){const we=Oe.get(Pe).currentProgram;(we===void 0||we.isReady())&&W.delete(Pe)}),W.size===0){X(M);return}setTimeout(ye,10)}$e.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Bs=null;function Gu(M){Bs&&Bs(M)}function el(){ri.stop()}function tl(){ri.start()}const ri=new Su;ri.setAnimationLoop(Gu),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(M){Bs=M,de.setAnimationLoop(M),M===null?ri.stop():ri.start()},de.addEventListener("sessionstart",el),de.addEventListener("sessionend",tl),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(M,U);const Z=de.enabled===!0&&de.isPresenting===!0,W=B!==null&&(te===null||Z)&&B.begin(C,te);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(U),U=de.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,U,te),w=J.get(M,E.length),w.init(U),w.state.textureUnits=He.getTextureUnits(),E.push(w),me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ue.setFromArrayCamera(U):re.setFromProjectionMatrix(me,_n,U.reversedDepth),Re=this.localClippingEnabled,he=ee.init(this.clippingPlanes,Re),A=fe.get(M,_.length),A.init(),_.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Pe=C.xr.getDepthSensingMesh();Pe!==null&&zs(Pe,U,-1/0,C.sortObjects)}zs(M,U,0,C.sortObjects),A.finish(),V!==null&&V.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(le,Ne),Xe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Xe&&P.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),he===!0&&ee.beginShadows();const X=w.state.shadowsArray;if(pe.render(X,M,U),he===!0&&ee.endShadows(),(W&&B.hasRenderPass())===!1){const Pe=A.opaque,Me=A.transmissive;if(w.setupLights(),U.isArrayCamera){const we=U.cameras;if(Me.length>0)for(let Ue=0,Ze=we.length;Ue<Ze;Ue++){const it=we[Ue];il(Pe,Me,M,it)}Xe&&P.render(M);for(let Ue=0,Ze=we.length;Ue<Ze;Ue++){const it=we[Ue];nl(A,M,it,it.viewport)}}else Me.length>0&&il(Pe,Me,M,U),Xe&&P.render(M),nl(A,M,U)}te!==null&&z===0&&(He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te)),W&&B.end(C),M.isScene===!0&&M.onAfterRender(C,M,U),xe.resetDefaultState(),G=-1,Y=null,E.pop(),E.length>0?(w=E[E.length-1],He.setTextureUnits(w.state.textureUnits),he===!0&&ee.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,V!==null&&V.renderEnd()};function zs(M,U,Z,W){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){const Pe=U.isArrayCamera?ue:re;if(!M.frustumCulled||M.intersectsFrustum(Pe)){W&&Ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);const Me=j.update(M),we=M.material;we.visible&&A.push(M,Me,we,Z,Ie.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){const Pe=U.isArrayCamera?ue:re;if(!M.frustumCulled||M.intersectsFrustum(Pe)){const Me=j.update(M),we=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ie.copy(M.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ie.copy(Me.boundingSphere.center)),Ie.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(we)){const Ue=Me.groups;for(let Ze=0,it=Ue.length;Ze<it;Ze++){const Le=Ue[Ze],rt=we[Le.materialIndex];rt&&rt.visible&&A.push(M,Me,rt,Z,Ie.z,Le,U)}}else we.visible&&A.push(M,Me,we,Z,Ie.z,null,U)}}}const ye=M.children;for(let Pe=0,Me=ye.length;Pe<Me;Pe++)zs(ye[Pe],U,Z,W)}function nl(M,U,Z,W){const{opaque:X,transmissive:ye,transparent:Pe}=M;w.setupLightsView(Z),he===!0&&ee.setGlobalState(C.clippingPlanes,Z),W&&ve.viewport($.copy(W)),X.length>0&&Rr(X,U,Z),ye.length>0&&Rr(ye,U,Z),Pe.length>0&&Rr(Pe,U,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function il(M,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){const Le=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new Wt(1,1,{generateMipmaps:!0,type:Le?Jt:ln,minFilter:wn,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const ye=w.state.transmissionRenderTarget[W.id],Pe=W.viewport||$;ye.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);const Me=C.getRenderTarget(),we=C.getActiveCubeFace(),Ue=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor(K),L=C.getClearAlpha(),L<1&&C.setClearColor(16777215,.5),C.clear(),Xe&&P.render(Z);const Ze=C.toneMapping;C.toneMapping=Cn;const it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),he===!0&&ee.setGlobalState(C.clippingPlanes,W),Rr(M,Z,W),He.updateMultisampleRenderTarget(ye),He.updateRenderTargetMipmap(ye),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let rt=0,At=U.length;rt<At;rt++){const xt=U[rt],{object:vt,geometry:Bt,material:De,group:Xt}=xt;if(De.side===mn&&vt.layers.test(W.layers)){const ht=De.side;De.side=jt,De.needsUpdate=!0,rl(vt,Z,W,Bt,De,Xt),De.side=ht,De.needsUpdate=!0,Le=!0}}Le===!0&&(He.updateMultisampleRenderTarget(ye),He.updateRenderTargetMipmap(ye))}C.setRenderTarget(Me,we,Ue),C.setClearColor(K,L),it!==void 0&&(W.viewport=it),C.toneMapping=Ze}function Rr(M,U,Z){const W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,ye=M.length;X<ye;X++){const Pe=M[X],{object:Me,geometry:we,group:Ue}=Pe;let Ze=Pe.material;Ze.allowOverride===!0&&W!==null&&(Ze=W),Me.layers.test(Z.layers)&&rl(Me,U,Z,we,Ze,Ue)}}function rl(M,U,Z,W,X,ye){V!==null&&X.isNodeMaterial&&V.setObject(M,X),M.onBeforeRender(C,U,Z,W,X,ye),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(C,U,Z,W,M,ye),X.transparent===!0&&X.side===mn&&X.forceSinglePass===!1?(X.side=jt,X.needsUpdate=!0,C.renderBufferDirect(Z,U,W,X,M,ye),X.side=pi,X.needsUpdate=!0,C.renderBufferDirect(Z,U,W,X,M,ye),X.side=mn):C.renderBufferDirect(Z,U,W,X,M,ye),M.onAfterRender(C,U,Z,W,X,ye)}function sl(M){let U=0;for(const Z of M)Z.texture!==null&&U++;return U}function Ji(M,U,Z){U.isScene!==!0&&(U=Ge);const W=Oe.get(M),X=w.state.lights,ye=w.state.shadowsArray,Pe=X.state.version,Me=q.getParameters(M,X.state,ye,U,Z,w.state.lightProbeGridArray),we=q.getProgramCacheKey(Me);let Ue=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;const Ze=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=S.get(M.envMap||W.environment,Ze),W.envMapRotation=W.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",pt),Ue=new Map,W.programs=Ue,W.programVariants=new Map);let it=Ue.get(we);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===Pe)return ol(M,Me),it}else Me.uniforms=q.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,Z,Me),M.onBeforeCompile(Me,C),it=q.acquireProgram(Me,we),Ue.set(we,it),W.uniforms=Me.uniforms;const Le=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Le.clippingPlanes=ee.uniform),ol(M,Me),W.needsLights=Xu(M),W.lightsStateVersion=Pe,W.needsLights&&(Le.ambientLightColor.value=X.state.ambient,Le.lightProbe.value=X.state.probe,Le.sunLights.value=X.state.sun,Le.sunLightShadows.value=X.state.sunShadow,Le.directionalLights.value=X.state.directional,Le.directionalLightShadows.value=X.state.directionalShadow,Le.spotLights.value=X.state.spot,Le.spotLightShadows.value=X.state.spotShadow,Le.rectAreaLights.value=X.state.rectArea,Le.ltc_1.value=X.state.rectAreaLTC1,Le.ltc_2.value=X.state.rectAreaLTC2,Le.pointLights.value=X.state.point,Le.pointLightShadows.value=X.state.pointShadow,Le.hemisphereLights.value=X.state.hemi,Le.sunShadowMatrix.value=X.state.sunShadowMatrix,Le.sunShadowCascade.value=X.state.sunShadowCascade,Le.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Le.spotLightMatrix.value=X.state.spotLightMatrix,Le.spotLightMap.value=X.state.spotLightMap,Le.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=sl(w.state.lightProbeGridArray),W.currentProgram=it,W.uniformsList=null,it}function Hu(M,U,Z,W,X){const ye=Oe.get(M),Pe=ye.currentProgram.id+","+W+","+X;let Me=ye.programVariants.get(Pe);return Me===void 0?(Me=Ji(M,U,Z),ye.programVariants.set(Pe,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=X),Me}function al(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=hs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function ol(M,U){const Z=Oe.get(M);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Vu(M,U,Z,W,X){U.isScene!==!0&&(U=Ge),He.resetTextureUnits();const ye=U.fog,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Me=te===null?C.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:st.workingColorSpace,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ue=S.get(W.envMap||Pe,we),Ze=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,At=!!Z.morphAttributes.color;let xt=Cn;W.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(xt=C.toneMapping);const vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Bt=vt!==void 0?vt.length:0,De=Oe.get(W),Xt=w.state.lights;if(he===!0&&(Re===!0||M!==Y)){const yt=M===Y&&W.id===G;ee.setState(W,M,yt)}let ht=!1,si=!1;W.version===De.__version?De.needsLights&&De.lightsStateVersion!==Xt.state.version||X.isBatchedMesh&&De.batching===!1||!X.isBatchedMesh&&De.batching===!0||X.isBatchedMesh&&De.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&De.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&De.instancing===!1||!X.isInstancedMesh&&De.instancing===!0||X.isSkinnedMesh&&De.skinning===!1||!X.isSkinnedMesh&&De.skinning===!0||X.isInstancedMesh&&De.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&De.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&De.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&De.instancingMorph===!1&&X.morphTexture!==null||De.envMap!==Ue||W.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==Ze||De.vertexTangents!==it||De.morphTargets!==Le||De.morphNormals!==rt||De.morphColors!==At||De.morphTargetsCount!==Bt||De.numLightProbeGrids!==sl(w.state.lightProbeGridArray)?ht=!0:(De.outputColorSpace!==Me||De.toneMapping!==xt)&&(si=!0):(ht=!0,De.__version=W.version);let zt=De.currentProgram;(ht===!0||si===!0)&&(zt=si===!0?Hu(W,U,X,Me,xt):Ji(W,U,X),V&&W.isNodeMaterial&&V.onUpdateProgram(W,zt,De));let Cr=!1,Hn=!1,ai=!1;const lt=zt.getUniforms(),Ut=De.uniforms;if(ve.useProgram(zt.program)&&(Cr=!0,Hn=!0,ai=!0),W.id!==G&&(G=W.id,Hn=!0),Cr||Y!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",M.projectionMatrix),lt.setValue(F,"viewMatrix",M.matrixWorldInverse);const Dt=lt.map.cameraPosition;Dt!==void 0&&Dt.setValue(F,Ve.setFromMatrixPosition(M.matrixWorld)),ut.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&lt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),Y!==M&&(Y=M,Hn=!0,ai=!0)}if(De.needsLights&&(Xt.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",Xt.state.sunShadowMap,He),Xt.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",Xt.state.directionalShadowMap,He),Xt.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",Xt.state.spotShadowMap,He),Xt.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",Xt.state.pointShadowMap,He)),X.isSkinnedMesh){lt.setOptional(F,X,"bindMatrix"),lt.setOptional(F,X,"bindMatrixInverse");const yt=X.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),lt.setValue(F,"boneTexture",yt.boneTexture,He))}X.isBatchedMesh&&(lt.setOptional(F,X,"batchingTexture"),lt.setValue(F,"batchingTexture",X._matricesTexture,He),lt.setOptional(F,X,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",X._indirectTexture,He),lt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",X._colorsTexture,He));const un=Z.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&ie.update(X,Z,zt),(Hn||De.receiveShadow!==X.receiveShadow)&&(De.receiveShadow=X.receiveShadow,lt.setValue(F,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Ut.envMapIntensity.value=U.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=$0()),Hn){if(lt.setValue(F,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&Wu(Ut,ai),ye&&W.fog===!0&&ne.refreshFogUniforms(Ut,ye),ne.refreshMaterialUniforms(Ut,W,ae,oe,w.state.transmissionRenderTarget[M.id]),De.needsLights&&De.numLightProbeGrids>0){const yt=b;let Dt=0;for(const Dn of w.state.lightProbeGridArray)Dn.texture!==null&&(yt.textures[Dt]=Dn.texture,yt.min[Dt]=Dn.boundingBox.min,yt.max[Dt]=Dn.boundingBox.max,yt.resolution[Dt]=Dn.resolution,Dt++);for(const Dn in yt)yt[Dn].length=Dt;Ut.probesSH.value=yt.textures,Ut.probesMin.value=yt.min,Ut.probesMax.value=yt.max,Ut.probesResolution.value=yt.resolution}hs.upload(F,al(De),Ut,He)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(hs.upload(F,al(De),Ut,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&lt.setValue(F,"center",X.center),lt.setValue(F,"modelViewMatrix",X.modelViewMatrix),lt.setValue(F,"normalMatrix",X.normalMatrix),lt.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const yt=W.uniformsGroups;for(let Dt=0,Dn=yt.length;Dt<Dn;Dt++){const cl=yt[Dt];Fe.update(cl,zt),Fe.bind(cl,zt)}}return zt}function Wu(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Xu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(M,U,Z){const W=Oe.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Oe.get(M.texture).__webglTexture=U,Oe.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const Z=Oe.get(M);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,Z=0){te=M,H=U,z=Z;let W=null,X=!1,ye=!1;if(M){const Me=Oe.get(M);if(Me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),$.copy(M.viewport),_e.copy(M.scissor),Te=M.scissorTest,ve.viewport($),ve.scissor(_e),ve.setScissorTest(Te),G=-1;return}else if(Me.__webglFramebuffer===void 0)He.setupRenderTarget(M);else if(Me.__hasExternalTextures)He.rebindTextures(M,Oe.get(M.texture).__webglTexture,Oe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ze=M.depthTexture;if(Me.__boundDepthTexture!==Ze){if(Ze!==null&&Oe.has(Ze)&&(M.width!==Ze.image.width||M.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(M)}}const we=M.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);const Ue=Oe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?W=Ue[U][Z]:W=Ue[U],X=!0):M.samples>0&&He.useMultisampledRTT(M)===!1?W=Oe.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?W=Ue[Z]:W=Ue,$.copy(M.viewport),_e.copy(M.scissor),Te=M.scissorTest}else $.copy(Ae).multiplyScalar(ae).floor(),_e.copy(ke).multiplyScalar(ae).floor(),Te=qe;if(Z!==0&&(W=D),ve.bindFramebuffer(F.FRAMEBUFFER,W)&&ve.drawBuffers(M,W),ve.viewport($),ve.scissor(_e),ve.setScissorTest(Te),X){const Me=Oe.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,Z)}else if(ye){const Me=U;for(let we=0;we<M.textures.length;we++){const Ue=Oe.get(M.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Ue.__webglTexture,Z,Me)}}else if(M!==null&&Z!==0){const Me=Oe.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,Z)}G=-1};function ll(M){const U=Oe.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=ut.textureFormatReadable(M.format),U.__typeReadable=ut.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,Z,W,X,ye,Pe,Me=0){if(!(M&&M.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we){ve.bindFramebuffer(F.FRAMEBUFFER,we);try{const Ue=M.textures[Me],Ze=Ue.format,it=Ue.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);const Le=ll(Ue);if(Le.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-W&&Z>=0&&Z<=M.height-X&&F.readPixels(U,Z,W,X,ge.convert(Ze),ge.convert(it),ye)}finally{const Ue=te!==null?Oe.get(te).__webglFramebuffer:null;ve.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(M,U,Z,W,X,ye,Pe,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=M.width-W&&Z>=0&&Z<=M.height-X){ve.bindFramebuffer(F.FRAMEBUFFER,we);const Ue=M.textures[Me],Ze=Ue.format,it=Ue.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);const Le=ll(Ue);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(U,Z,W,X,ge.convert(Ze),ge.convert(it),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const At=te!==null?Oe.get(te).__webglFramebuffer:null;ve.bindFramebuffer(F.FRAMEBUFFER,At);const xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rh(F,xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(rt),F.deleteSync(xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,Z=0){const W=Math.pow(2,-Z),X=Math.floor(M.image.width*W),ye=Math.floor(M.image.height*W),Pe=U!==null?U.x:0,Me=U!==null?U.y:0;He.setTexture2D(M,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Pe,Me,X,ye),ve.unbindTexture()},this.copyTextureToTexture=function(M,U,Z=null,W=null,X=0,ye=0){let Pe,Me,we,Ue,Ze,it,Le,rt,At;const xt=M.isCompressedTexture?M.mipmaps[ye]:M.image;if(Z!==null)Pe=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,Ue=Z.min.x,Ze=Z.min.y,it=Z.isBox3?Z.min.z:0;else{const lt=Math.pow(2,-X);Pe=Math.floor(xt.width*lt),Me=Math.floor(xt.height*lt),M.isDataArrayTexture?we=xt.depth:M.isData3DTexture?we=Math.floor(xt.depth*lt):we=1,Ue=0,Ze=0,it=0}W!==null?(Le=W.x,rt=W.y,At=W.z):(Le=0,rt=0,At=0);const vt=ge.convert(U.format),Bt=ge.convert(U.type);let De;U.isData3DTexture?(He.setTexture3D(U,0),De=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(He.setTexture2DArray(U,0),De=F.TEXTURE_2D_ARRAY):(He.setTexture2D(U,0),De=F.TEXTURE_2D),ve.activeTexture(F.TEXTURE0),ve.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Xt=ve.getParameter(F.UNPACK_ROW_LENGTH),ht=ve.getParameter(F.UNPACK_IMAGE_HEIGHT),si=ve.getParameter(F.UNPACK_SKIP_PIXELS),zt=ve.getParameter(F.UNPACK_SKIP_ROWS),Cr=ve.getParameter(F.UNPACK_SKIP_IMAGES);ve.pixelStorei(F.UNPACK_ROW_LENGTH,xt.width),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xt.height),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),ve.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,it);const Hn=M.isDataArrayTexture||M.isData3DTexture,ai=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const lt=Oe.get(M),Ut=Oe.get(U),un=Oe.get(lt.__renderTarget),yt=Oe.get(Ut.__renderTarget);ve.bindFramebuffer(F.READ_FRAMEBUFFER,un.__webglFramebuffer),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Dt=0;Dt<we;Dt++)Hn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(M).__webglTexture,X,it+Dt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,ye,At+Dt)),F.blitFramebuffer(Ue,Ze,Ue+Pe,Ze+Me,Le,rt,Le+Pe,rt+Me,F.DEPTH_BUFFER_BIT,F.NEAREST);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Oe.has(M)){const lt=Oe.get(M),Ut=Oe.get(U);ve.bindFramebuffer(F.READ_FRAMEBUFFER,R),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let un=0;un<we;un++)Hn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,X,it+un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,X),ai?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,ye,At+un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,ye),X!==0?F.blitFramebuffer(Ue,Ze,Ue+Pe,Ze+Me,Le,rt,Le+Pe,rt+Me,F.COLOR_BUFFER_BIT,F.NEAREST):ai?F.copyTexSubImage3D(De,ye,Le,rt,At+un,Ue,Ze,Pe,Me):F.copyTexSubImage2D(De,ye,Le,rt,Ue,Ze,Pe,Me);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ai?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(De,ye,Le,rt,At,Pe,Me,we,vt,Bt,xt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(De,ye,Le,rt,At,Pe,Me,we,vt,xt.data):F.texSubImage3D(De,ye,Le,rt,At,Pe,Me,we,vt,Bt,xt):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,Le,rt,Pe,Me,vt,Bt,xt.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,Le,rt,xt.width,xt.height,vt,xt.data):F.texSubImage2D(F.TEXTURE_2D,ye,Le,rt,Pe,Me,vt,Bt,xt);ve.pixelStorei(F.UNPACK_ROW_LENGTH,Xt),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,si),ve.pixelStorei(F.UNPACK_SKIP_ROWS,zt),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,Cr),ye===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(De),ve.unbindTexture()},this.initRenderTarget=function(M){Oe.get(M).__webglFramebuffer===void 0&&He.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?He.setTextureCube(M,0):M.isData3DTexture?He.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?He.setTexture2DArray(M,0):He.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){H=0,z=0,te=null,ve.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const di={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Mi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Q0=new xu(-1,1,1,-1,0,1);class j0 extends Vt{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}}const ev=new j0;class Us{constructor(e){this._mesh=new Tt(ev,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Q0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class tv extends Mi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof It?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yi.clone(e.uniforms),this.material=new It({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Us(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gc extends Mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class nv extends Mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class iv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tv(di),this.copyPass.material.blending=fi,this.timer=new td}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gc!==void 0&&(a instanceof gc?n=!0:a instanceof nv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rv extends Mi{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ot}render(e,t,n){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const sv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ot(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Zi extends Mi{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new ot(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(s,a,{type:Jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Wt(s,a,{type:Jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Wt(s,a,{type:Jt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=sv;this.highPassUniforms=Yi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new It({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Yi.clone(di.uniforms),this.blendMaterial=new It({uniforms:this.copyUniforms,vertexShader:di.vertexShader,fragmentShader:di.fragmentShader,premultipliedAlpha:!0,blending:Bi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ot,this._oldClearAlpha=1,this._basic=new ys,this._fsQuad=new Us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ce(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Zi.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Zi.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new It({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new It({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Zi.BlurDirectionX=new ce(1,0);Zi.BlurDirectionY=new ce(0,1);const ns={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class av extends Mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Yi.clone(ns.uniforms),this.material=new _u({name:ns.name,uniforms:this.uniforms,vertexShader:ns.vertexShader,fragmentShader:ns.fragmentShader}),this._fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===To?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Kt=.63,$t=.88,Lu=480,Du=670,vc=`
#define CW ${Kt.toFixed(4)}
#define CH ${$t.toFixed(4)}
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
`,ov=`
uniform float uBack;
varying vec2 vUv; varying vec3 vWPos; varying vec3 vWN; varying vec3 vWT; varying vec3 vWB;
void main(){
  vUv = position.xy / vec2(${Kt.toFixed(4)}, ${$t.toFixed(4)}) + .5;
  vec4 wp = modelMatrix * vec4(position, 1.);
  vWPos = wp.xyz;
  mat3 m = mat3(modelMatrix);
  vWN = normalize(m * vec3(0., 0., 1.));
  vWT = normalize(m * vec3(1., 0., 0.));
  vWB = normalize(m * vec3(0., 1., 0.));
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,lv=`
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
}`,cv=`
varying vec3 vWPos; varying vec3 vWN; varying vec2 vP;
void main(){ vec4 wp = modelMatrix*vec4(position,1.); vWPos = wp.xyz; vWN = normalize(mat3(modelMatrix)*normal); vP = position.xy;
  gl_Position = projectionMatrix*viewMatrix*wp; }`,uv=`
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
}`,hv=`
attribute float aBD;
uniform float uPad, uCamD, uZNear, uZFar;
varying vec2 vUv; varying vec2 vCuv; varying float vZ;
void main(){
  float d = aBD;
  float z = mix(uZFar, uZNear, d);
  vec2 cuv = uv*(1.+2.*uPad) - uPad;
  float s = (uCamD - z) / uCamD;
  vec3 p = vec3((cuv - .5) * vec2(CW, CH) * s, z);
  vUv = uv; vCuv = cuv; vZ = z;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`,fv=`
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
}`,dv=`
attribute vec3 aSD;
uniform float uCamD, uZNear, uZFar, uPush, uSway, uShell, uShellStep;
varying vec2 vUv; varying vec3 vWPos; varying float vZ; varying float vStr;
void main(){
  vStr = aSD.z;
  float z = mix(uZFar, uZNear, aSD.x) + uPush - uShell*uShellStep;
  float edgeW = 1. - smoothstep(.0, .55, aSD.y);
  vec2 sw = vec2(vnoise(uv*3.2 + vec2(uTime*.45, 0.)) - .5, vnoise(uv*3.2 + vec2(17., uTime*.38)) - .5);
    sw *= uSway * edgeW * .008 * smoothstep(.0, .25, uv.y);
  float s = (uCamD - z) / uCamD;
  vec3 p = vec3((uv - .5) * vec2(CW, CH) * s + sw, z);
  vUv = uv; vZ = z;
  vec4 wp = modelMatrix * vec4(p, 1.);
  vWPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,pv=`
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
  vec2 e = vec2(1./${Lu}., 1./${Du}.);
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
}`,mv=`
varying vec2 vUv; varying vec3 vWPos; varying vec3 vWN; varying vec3 vWT; varying vec3 vWB;
void main(){
  vUv = position.xy / vec2(CW, CH) + .5;
  vec4 wp = modelMatrix * vec4(position, 1.);
  vWPos = wp.xyz; mat3 m = mat3(modelMatrix);
  vWN = normalize(m*vec3(0,0,1)); vWT = normalize(m*vec3(1,0,0)); vWB = normalize(m*vec3(0,1,0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,gv=`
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
}`,vv=`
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
}`,_v=`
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
}`,_c=`
varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,xv=`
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
}`,Sv=`
uniform float uInt; varying vec2 vUv;
void main(){
  float a = smoothstep(1., 0., abs(vUv.x - .5)*2.);
  float core = smoothstep(.25, 0., abs(vUv.x - .5));
  vec3 c = vec3(1.6,1.8,3.2)*a*a + vec3(4.)*core;
  gl_FragColor = vec4(c * uInt, 1.);
}`,Mv=`
varying vec3 vN; varying float vD; varying vec3 vP;
void main(){ vN = normal; vD = uv.y; vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,yv=`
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
}`,et=1024,mt=1430,mo={u0:.072,u1:.928,v0:.262,v1:.888},xc={v0:.9,v1:.972},Sc={v0:.035,v1:.243};function Xo(i){const{u0:e,u1:t,v0:n,v1:r}=mo,s=[],a=(o,l,c,h,d,f,u)=>{for(let p=0;p<=u;p++){const x=d+(f-d)*p/u;s.push([o+Math.cos(x)*c,l+Math.sin(x)*h])}};if(i==="classic"){a(e+.018,n+.018,.018,.018*Kt/$t*1.4,Math.PI,Math.PI*1.5,6),a(t-.018,n+.018,.018,.018*Kt/$t*1.4,Math.PI*1.5,Math.PI*2,6);const c=.5,h=r-.085,d=(t-e)/2;a(c,h,d,.085,0,Math.PI,48)}else if(i==="scifi"){const c=Kt/$t;s.push([e+.022,n],[t-.06,n],[t,n+.06*c*1.4],[t,r-.022*c*1.4],[t-.022,r],[.62,r],[.59,r-.012],[.41,r-.012],[.38,r],[e+.06,r],[e,r-.06*c*1.4],[e,n+.022*c*1.4])}else{const l=.03*Kt/$t;a(t-.03,n+l,.03,l,-Math.PI/2,0,8),a(t-.03,r-l,.03,l,0,Math.PI/2,8),a(e+.03,r-l,.03,l,Math.PI/2,Math.PI,8),a(e+.03,n+l,.03,l,Math.PI,Math.PI*1.5,8)}return s}const bn=i=>i*et,$n=i=>(1-i)*mt;function pa(i,e){i.beginPath(),e.forEach(([t,n],r)=>r?i.lineTo(bn(t),$n(n)):i.moveTo(bn(t),$n(n))),i.closePath()}function fs(i,e,t,n,r,s){i.beginPath(),i.roundRect(e,t,n,r,s)}function Qt(i=et,e=mt){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function bv(i){const t=Math.round(512*mt/et),n=Qt(512,t),r=n.getContext("2d"),s=Xo(i);r.fillStyle="#000",r.fillRect(0,0,512,t),r.fillStyle="#fff",r.beginPath(),s.forEach(([d,f],u)=>u?r.lineTo(d*512,(1-f)*t):r.moveTo(d*512,(1-f)*t)),r.closePath(),r.fill();const a=r.getImageData(0,0,512,t).data,o=Qt(512,t),l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,512,t),l.filter="blur(14px)",l.drawImage(n,0,0),l.filter="none";const c=l.getImageData(0,0,512,t).data,h=new Uint8Array(512*t*4);for(let d=0;d<t;d++)for(let f=0;f<512;f++){const u=(d*512+f)*4,p=((t-1-d)*512+f)*4,x=a[u];h[p]=x,h[p+1]=x?Math.min(255,Math.max(0,(c[u]-128)*2)):0,h[p+2]=0,h[p+3]=255}return{data:h,w:512,h:t}}function Ev(i,e,t,n,r){if(i.save(),i.translate(t,n),i.scale(r,r),i.beginPath(),e==="fire")i.moveTo(0,-1),i.bezierCurveTo(.55,-.4,.75,.1,.5,.55),i.bezierCurveTo(.3,.95,-.3,.95,-.5,.55),i.bezierCurveTo(-.75,.1,-.4,-.2,-.15,-.35),i.bezierCurveTo(-.1,-.1,.05,0,.1,-.1),i.bezierCurveTo(.15,-.4,0,-.7,0,-1);else if(e==="water")i.moveTo(0,-1),i.bezierCurveTo(.4,-.4,.7,0,.7,.3),i.arc(0,.3,.7,0,Math.PI),i.bezierCurveTo(-.7,0,-.4,-.4,0,-1);else if(e==="thunder")i.moveTo(.25,-1),i.lineTo(-.45,.1),i.lineTo(-.02,.1),i.lineTo(-.25,1),i.lineTo(.5,-.2),i.lineTo(.05,-.2),i.closePath();else if(e==="ice"){for(let s=0;s<6;s++){const a=s*Math.PI/3;i.moveTo(0,0),i.lineTo(Math.cos(a),Math.sin(a));const o=Math.cos(a)*.55,l=Math.sin(a)*.55;i.moveTo(o,l),i.lineTo(o+Math.cos(a+.7)*.3,l+Math.sin(a+.7)*.3),i.moveTo(o,l),i.lineTo(o+Math.cos(a-.7)*.3,l+Math.sin(a-.7)*.3)}return i.restore(),"stroke"}else{for(let s=0;s<10;s++){const a=-Math.PI/2+s*Math.PI/5,o=s%2?.42:1;i[s?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}i.closePath()}return i.restore(),"fill"}function go(i,e,t,n,r){const s=vo(r*977+13);i.beginPath(),i.moveTo(e,t-n),i.lineTo(e,t+n);const a=1+Math.floor(s()*3);for(let o=0;o<a;o++){const l=t-n+s()*n*1.4,c=s()<.5?-1:1,h=s();h<.4?(i.moveTo(e,l),i.lineTo(e+c*n*.6,l+n*.45)):h<.7?(i.moveTo(e,l),i.lineTo(e+c*n*.55,l-n*.35),i.lineTo(e,l-n*.7)):(i.moveTo(e-n*.45,l),i.lineTo(e+n*.45,l+n*.4))}i.stroke()}function vo(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Tv(i,e,t){const n=[];let r="";for(const s of e)i.measureText(r+s).width>t&&r?(n.push(r),r=s):r+=s;return r&&n.push(r),n.slice(0,3)}function wv(i){const{style:e,name:t,desc:n,atk:r,def:s,serial:a,rarity:o,element:l}=i,c=Qt(),h=Qt(),d=Qt(),f=Qt(),u=c.getContext("2d"),p=h.getContext("2d"),x=d.getContext("2d"),m=f.getContext("2d");[p,x,m].forEach(L=>{L.fillStyle="#000",L.fillRect(0,0,et,mt),L.strokeStyle="#fff",L.fillStyle="#fff",L.lineCap="round",L.lineJoin="round"});const g=L=>Math.round(L*255),y=L=>`rgb(${g(L)},${g(L)},${g(L)})`;u.fillStyle=y(.5),u.fillRect(0,0,et,mt),u.lineJoin="round",u.lineCap="round";const T=Xo(e),b=34,A=L=>{L(u,y(.62)),L(x,"#fff")};for(let L=0;L<8;L++)u.strokeStyle=y(.5+L*.017),u.lineWidth=26-L*3,fs(u,12,12,et-24,mt-24,b),u.stroke();A((L,se)=>{L.strokeStyle=se,L.lineWidth=2.4,fs(L,40,40,et-80,mt-80,b-14),L.stroke()}),A((L,se)=>{L.strokeStyle=se,L.lineWidth=1.2,fs(L,54,54,et-108,mt-108,b-22),L.stroke()});{const L=`HOLO CARD · 立体卡牌 · ${String(a||"").replace(/\s/g,"")} · ${o} · `,se=(le,Ne,Ae,ke,qe,re)=>{le.save(),le.translate(Ae,ke),le.rotate(re),le.fillStyle=Ne,le.font='500 12px "Noto Serif SC", serif',le.textBaseline="middle",le.textAlign="left";const ue=le.measureText(L).width;let he=0;for(;he<qe;)le.fillText(L,he,0),he+=ue;le.restore()},oe=47,ae=70;A((le,Ne)=>{le.save(),le.beginPath(),le.rect(ae,oe-6,et-ae*2,12),le.rect(ae,mt-oe-6,et-ae*2,12),le.rect(oe-6,ae,12,mt-ae*2),le.rect(et-oe-6,ae,12,mt-ae*2),le.clip();const Ae=le===u?y(.56):"rgb(150,150,150)";se(le,Ae,ae,oe,et-ae*2,0),se(le,Ae,et-ae,mt-oe,et-ae*2,Math.PI),se(le,Ae,et-oe,ae,mt-ae*2,Math.PI/2),se(le,Ae,oe,mt-ae,mt-ae*2,-Math.PI/2),le.restore()})}const w=$n(xc.v1),_=$n(xc.v0),E=bn(.07),B=bn(.93),C=$n(Sc.v1),N=$n(Sc.v0),V=bn(.08),D=bn(.92);for(let L=0;L<4;L++)u.strokeStyle=y(.56+L*.03),u.lineWidth=20-L*4.5,pa(u,T),u.stroke();p.lineWidth=2,pa(p,T),p.stroke();const R=T.map(([L,se])=>[.5+(L-.5)*1.032,.575+(se-.575)*1.022]);A((L,se)=>{L.strokeStyle=se,L.lineWidth=1.6,pa(L,R),L.stroke()});const O=(L,se,oe,ae)=>{L.beginPath(),L.moveTo(se,oe-ae),L.lineTo(se+ae*.62,oe),L.lineTo(se,oe+ae),L.lineTo(se-ae*.62,oe),L.closePath(),L.fill()};if(e==="classic")[[76,76,1,1],[et-76,76,-1,1],[76,mt-76,1,-1],[et-76,mt-76,-1,-1]].forEach(([se,oe,ae,le])=>{A((Ne,Ae)=>{Ne.fillStyle=Ae,Ne.strokeStyle=Ae,O(Ne,se,oe,9),Ne.lineWidth=1.4,Ne.beginPath(),Ne.moveTo(se+ae*16,oe),Ne.lineTo(se+ae*70,oe),Ne.moveTo(se,oe+le*16),Ne.lineTo(se,oe+le*70),Ne.stroke(),Ne.beginPath(),Ne.arc(se+ae*78,oe,2.6,0,7),Ne.arc(se,oe+le*78,2.6,0,7),Ne.fill()})});else if(e==="scifi"){A((L,se)=>{L.strokeStyle=se,L.lineWidth=1.6,[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([oe,ae])=>{const le=oe>0?70:et-70,Ne=ae>0?70:mt-70;L.beginPath(),L.moveTo(le,Ne+ae*60),L.lineTo(le,Ne+ae*14),L.lineTo(le+oe*14,Ne),L.lineTo(le+oe*60,Ne),L.stroke()})}),p.lineWidth=1.2;for(let L=0;L<16;L++){const se=$n(.34+L*.03);[[bn(.024),bn(L%4?.03:.036)],[bn(.976),bn(L%4?.97:.964)]].forEach(([oe,ae])=>{p.beginPath(),p.moveTo(oe,se),p.lineTo(ae,se),p.stroke()})}}m.lineWidth=2.2;let H=(t||"").split("").reduce((L,se)=>L+se.charCodeAt(0),7);for(let L=0;L<7;L++){const se=et/2+(L-3)*34;go(m,se,$n(.021),8,H+L*5)}const z=(w+_)/2+4,te=(L,se,oe,ae,le)=>{const Ne=[...se],Ae=Ne.map(ue=>L.measureText(ue).width),ke=Ae.reduce((ue,he)=>ue+he,0)+le*(Ne.length-1);let qe=oe-(L.textAlign==="center"?ke/2:L.textAlign==="right"?ke:0);const re=L.textAlign;return L.textAlign="left",Ne.forEach((ue,he)=>{L.fillText(ue,qe,ae),qe+=Ae[he]+le}),L.textAlign=re,ke},G=L=>`500 ${L}px "Noto Serif SC", "Songti SC", "STSong", serif`;A((L,se)=>{L.fillStyle=se,L.textAlign="center",L.textBaseline="middle";let oe=46,ae=oe*.34;L.font=G(oe);const le=Ne=>[...Ne].reduce((Ae,ke)=>Ae+L.measureText(ke).width,0)+ae*([...Ne].length-1);for(;le(t)>B-E-300&&oe>30;)oe-=2,ae=oe*.24,L.font=G(oe);te(L,t,et/2,z,ae)}),A((L,se)=>{L.strokeStyle=se,L.fillStyle=se,L.lineWidth=1.2,L.font=G(52),[[E+18,E+118],[B-118,B-18]].forEach(([oe,ae])=>{L.beginPath(),L.moveTo(oe,z),L.lineTo(ae,z),L.stroke()})}),u.font='500 26px "Noto Serif SC", serif',u.textAlign="center",u.textBaseline="top";const Y=Tv(u,n||"",D-V-120).slice(0,2);x.font=u.font,x.textAlign="center",x.textBaseline="top",u.fillStyle=y(.55),x.fillStyle="rgb(180,180,180)";const $=N-96,_e=C+($-C)/2-Y.length*23+4;Y.forEach((L,se)=>{const oe=_e+se*44;te(u,L,et/2,oe,6),te(x,L,et/2,oe,6)});const Te=N-96;A((L,se)=>{if(L.strokeStyle=se,L.fillStyle=se,L.lineWidth=1.1,L.beginPath(),L.moveTo(V+70,Te),L.lineTo(et/2-20,Te),L.moveTo(et/2+20,Te),L.lineTo(D-70,Te),L.stroke(),l==="none")O(L,et/2,Te,6);else{L.lineWidth=.14;const oe=Ev(L,l,et/2,Te,10);L[oe](),L.lineWidth=1.1}});const K=N-52;return A((L,se)=>{L.fillStyle=se,L.textBaseline="middle",L.font='600 17px "Cinzel", serif',L.textAlign="left";let oe=V+70;oe+=te(L,"ATK",oe,K,4)+14,L.font='700 30px "Cinzel", serif',oe+=te(L,String(r),oe,K+1,3)+40,L.font='600 17px "Cinzel", serif',oe+=te(L,"DEF",oe,K,4)+14,L.font='700 30px "Cinzel", serif',te(L,String(s),oe,K+1,3),L.font='600 18px "Cinzel", serif',L.textAlign="right",te(L,a.replace(/\s/g,""),D-70,K+1,3)}),Nu(c,h,d,f,1.2)}function Av(i){const e=Qt(),t=Qt(),n=Qt(),r=Qt(),s=e.getContext("2d"),a=t.getContext("2d"),o=n.getContext("2d"),l=r.getContext("2d");[a,o,l].forEach(u=>{u.fillStyle="#000",u.fillRect(0,0,et,mt),u.strokeStyle="#fff",u.fillStyle="#fff",u.lineCap="round"});const c=u=>{const p=Math.round(u*255);return`rgb(${p},${p},${p})`};s.fillStyle=c(.45),s.fillRect(0,0,et,mt);for(let u=0;u<6;u++)s.strokeStyle=c(.6+u*.06),s.lineWidth=22-u*3.2,fs(s,12,12,et-24,mt-24,34),s.stroke();a.lineWidth=1.6;for(let u=0;u<26;u++){a.beginPath();for(let p=50;p<=et-50;p+=4){const x=70+u*50+Math.sin(p*.028+u*.9)*18+Math.sin(p*.011-u)*10;p===50?a.moveTo(p,x):a.lineTo(p,x)}a.stroke()}const h=et/2,d=mt/2;s.fillStyle=c(.3),s.beginPath(),s.arc(h,d,330,0,7),s.fill(),a.save(),a.globalCompositeOperation="destination-out",a.beginPath(),a.arc(h,d,335,0,7),a.fill(),a.restore(),[330,300,210,120].forEach((u,p)=>{s.strokeStyle=c(.85),s.lineWidth=p?8:16,s.beginPath(),s.arc(h,d,u,0,7),s.stroke()}),o.lineWidth=5,[300,120].forEach(u=>{o.beginPath(),o.arc(h,d,u,0,7),o.stroke()}),a.lineWidth=3;for(let u=0;u<48;u++){const p=u*Math.PI/24;a.beginPath(),a.moveTo(h+Math.cos(p)*125,d+Math.sin(p)*125),a.lineTo(h+Math.cos(p)*(u%2?190:205),d+Math.sin(p)*(u%2?190:205)),a.stroke()}l.lineWidth=4,s.strokeStyle=c(.35),s.lineWidth=5;for(let u=0;u<24;u++){const p=u*Math.PI/12,x=h+Math.cos(p)*255,m=d+Math.sin(p)*255;l.save(),l.translate(x,m),l.rotate(p+Math.PI/2),go(l,0,0,16,u*7+3),l.restore(),s.save(),s.translate(x,m),s.rotate(p+Math.PI/2),go(s,0,0,16,u*7+3),s.restore()}const f=(u,p,x)=>{u.fillStyle=p,u.beginPath();for(let m=0;m<16;m++){const g=-Math.PI/2+m*Math.PI/8,y=m%2?x*.38:x*(m%4?.7:1);u.lineTo(h+Math.cos(g)*y,d+Math.sin(g)*y)}u.closePath(),u.fill()};return f(s,c(.95),100),f(o,"#fff",100),[s,o].forEach((u,p)=>{u.fillStyle=p?"#fff":c(.95),u.font='900 52px "Noto Serif SC", serif',u.textAlign="center",u.textBaseline="middle",u.fillText("立 体 卡 牌",h,d+430),u.font='700 26px "Cinzel", serif',u.fillText("HOLO · CARD · "+i,h,d-420)}),Nu(e,t,n,r,1.2)}function Nu(i,e,t,n,r){const s=Qt(),a=s.getContext("2d");a.filter=`blur(${r}px)`,a.drawImage(i,0,0),a.filter="none";const o=[s,e,t,n].map(c=>c.getContext("2d").getImageData(0,0,et,mt).data),l=new Uint8Array(et*mt*4);for(let c=0;c<mt;c++){const h=c*et*4,d=(mt-1-c)*et*4;for(let f=0;f<et;f++){const u=h+f*4,p=d+f*4;l[p]=o[0][u],l[p+1]=o[1][u],l[p+2]=o[2][u],l[p+3]=o[3][u]}}return{data:l,w:et,h:mt}}function Rv(i=720,e=1006){const t=Qt(i,e),n=Qt(i,e),r=t.getContext("2d"),s=n.getContext("2d"),a=vo(42),o=(D,R,O)=>{r.fillStyle=D,s.fillStyle=R,O(r),O(s)},l=(D,R,O,H)=>{const z=D.createLinearGradient(0,R,0,O);return H.forEach(([te,G])=>z.addColorStop(te,G)),z},c=D=>`rgb(${Math.round(D*255)},${Math.round(D*255)},${Math.round(D*255)})`;r.fillStyle=l(r,0,e,[[0,"#2f5fc4"],[.42,"#7fb0ea"],[.7,"#f4d6b0"],[1,"#f7c99a"]]),r.fillRect(0,0,i,e),s.fillStyle="#000",s.fillRect(0,0,i,e);const h=r.createRadialGradient(i*.72,e*.3,10,i*.72,e*.3,360);h.addColorStop(0,"rgba(255,248,225,.95)"),h.addColorStop(.12,"rgba(255,236,190,.6)"),h.addColorStop(1,"rgba(255,220,170,0)"),r.fillStyle=h,r.fillRect(0,0,i,e),r.save(),r.filter="blur(10px)";for(let D=0;D<26;D++){const R=a()*i,O=e*(.12+a()*.4),H=40+a()*90;r.fillStyle=`rgba(255,255,255,${.25+a()*.35})`,r.beginPath(),r.ellipse(R,O,H*1.8,H*.55,0,0,7),r.fill()}r.restore();const d=(D,R,O,H,z)=>{const te=vo(O),G=[];let Y=D;for(let $=-20;$<=i+20;$+=18)Y+=(te()-.5)*R,Y=D+(Y-D)*.85,G.push([$,Y-Math.sin($*.01+O)*R*1.4]);o(H,z,$=>{$.beginPath(),$.moveTo(-20,e),G.forEach(_e=>$.lineTo(_e[0],_e[1])),$.lineTo(i+20,e),$.closePath(),$.fill()})};d(e*.6,46,3,l(r,e*.5,e,[[0,"#8fa9d6"],[1,"#c7cfe0"]]),c(.1)),d(e*.68,40,7,l(r,e*.6,e,[[0,"#5d7db8"],[1,"#9fb0cf"]]),c(.18)),d(e*.78,30,11,l(r,e*.7,e,[[0,"#3e6a7a"],[1,"#6e8c86"]]),c(.3)),d(e*.93,18,19,l(r,e*.85,e,[[0,"#3f7a4a"],[1,"#2a5233"]]),c(.55)),[[.16,.5,34],[.86,.44,26],[.8,.7,20],[.22,.3,16]].forEach(([D,R,O])=>{const H=D*i,z=R*e,te=r.createLinearGradient(H,z-O,H,z+O*1.6);te.addColorStop(0,"#7f9a5c"),te.addColorStop(.25,"#6d6150"),te.addColorStop(1,"#3a3330");const G=s.createRadialGradient(H,z,0,H,z,O*1.6);G.addColorStop(0,c(.66)),G.addColorStop(1,c(.55)),o(te,G,Y=>{Y.beginPath(),Y.moveTo(H-O,z),Y.quadraticCurveTo(H,z-O*.5,H+O,z),Y.lineTo(H+O*.3,z+O*1.5),Y.lineTo(H-O*.2,z+O*1.2),Y.closePath(),Y.fill()})});const f=i*.5,u=e*.6,p=i*.36,x=D=>{D.beginPath(),D.moveTo(f-p,u),D.bezierCurveTo(f-p*.6,u-34,f+p*.6,u-34,f+p,u),D.lineTo(f+p*.82,u+40),D.lineTo(f+p*.7,u+90),D.lineTo(f+p*.45,u+130),D.lineTo(f+p*.3,u+210),D.lineTo(f+p*.12,u+250),D.lineTo(f,u+330),D.lineTo(f-p*.14,u+240),D.lineTo(f-p*.32,u+190),D.lineTo(f-p*.5,u+120),D.lineTo(f-p*.72,u+80),D.lineTo(f-p*.86,u+36),D.closePath()},m=r.createLinearGradient(f-p,u,f+p,u+300);m.addColorStop(0,"#8a7560"),m.addColorStop(.5,"#5e4d42"),m.addColorStop(1,"#2f2730");const g=s.createRadialGradient(f,u+40,10,f,u+60,p*1.15);g.addColorStop(0,c(.95)),g.addColorStop(1,c(.72)),o(m,g,x),r.save(),x(r),r.clip();for(let D=0;D<70;D++){const R=f+(a()-.5)*p*2,O=u+a()*300;r.strokeStyle=`rgba(30,20,20,${.15+a()*.25})`,r.lineWidth=1+a()*3,r.beginPath(),r.moveTo(R,O),r.lineTo(R+(a()-.5)*30,O+10+a()*40),r.stroke()}const y=r.createLinearGradient(f-p,0,f+p,0);y.addColorStop(0,"rgba(255,220,180,.25)"),y.addColorStop(.5,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(0,0,0,.35)"),r.fillStyle=y,r.fillRect(0,0,i,e),r.restore();const T=r.createLinearGradient(0,u-40,0,u+20);T.addColorStop(0,"#9bd36a"),T.addColorStop(1,"#4f8f3a"),o(T,c(.97),D=>{D.beginPath(),D.moveTo(f-p*1.02,u+4),D.bezierCurveTo(f-p*.6,u-40,f+p*.6,u-40,f+p*1.02,u+4),D.bezierCurveTo(f+p*.5,u+22,f-p*.5,u+22,f-p*1.02,u+4),D.fill()}),r.strokeStyle="#3f7f39",s.strokeStyle=c(.9);for(let D=0;D<9;D++){const R=f-p*.8+D*p*.2+a()*10,O=40+a()*90;[r,s].forEach(H=>{H.lineWidth=3,H.beginPath(),H.moveTo(R,u+12),H.quadraticCurveTo(R+10,u+O*.5,R-4,u+O),H.stroke()})}const b=r.createLinearGradient(0,u,0,e);b.addColorStop(0,"rgba(235,248,255,.95)"),b.addColorStop(1,"rgba(235,248,255,0)"),r.fillStyle=b,r.fillRect(f+p*.58,u+8,14,e-u);const A=f-p*.55,w=u-18;r.strokeStyle="#4a3326",r.lineWidth=9,r.beginPath(),r.moveTo(A,w),r.lineTo(A+6,w-70),r.stroke(),s.strokeStyle=c(.98),s.lineWidth=9,s.beginPath(),s.moveTo(A,w),s.lineTo(A+6,w-70),s.stroke();for(let D=0;D<7;D++){const R=A+6+(a()-.5)*70,O=w-80+(a()-.5)*50,H=26+a()*18,z=r.createRadialGradient(R-8,O-8,2,R,O,H);z.addColorStop(0,"#b6e27f"),z.addColorStop(1,"#3d7b39"),o(z,c(.99),te=>{te.beginPath(),te.arc(R,O,H,0,7),te.fill()})}const _=(D,R,O,H,z,te)=>{const G=[[D-O,R],[D-O*.8+z*.6,R-H*.78],[D+z,R-H],[D+O*.8+z*.6,R-H*.78],[D+O,R]],Y=r.createLinearGradient(D-O,R-H,D+O,R);Y.addColorStop(0,`hsl(${te},95%,88%)`),Y.addColorStop(.45,`hsl(${te+15},85%,62%)`),Y.addColorStop(1,`hsl(${te+35},80%,32%)`);const $=s.createLinearGradient(D-O,0,D+O,0);$.addColorStop(0,c(.97)),$.addColorStop(.5,c(1)),$.addColorStop(1,c(.96)),o(Y,$,_e=>{_e.beginPath(),G.forEach((Te,K)=>K?_e.lineTo(Te[0],Te[1]):_e.moveTo(Te[0],Te[1])),_e.closePath(),_e.fill()}),r.fillStyle="rgba(255,255,255,.35)",r.beginPath(),r.moveTo(G[1][0],G[1][1]),r.lineTo(G[2][0],G[2][1]),r.lineTo(D+z*.3,R),r.lineTo(D-O*.5,R),r.closePath(),r.fill(),r.strokeStyle="rgba(255,255,255,.6)",r.lineWidth=2,r.beginPath(),r.moveTo(G[2][0],G[2][1]),r.lineTo(D+z*.3,R),r.stroke()},E=r.createRadialGradient(f+20,u-150,10,f+20,u-150,220);E.addColorStop(0,"rgba(190,150,255,.55)"),E.addColorStop(1,"rgba(190,150,255,0)"),r.fillStyle=E,r.fillRect(0,0,i,e),_(f+70,u-14,26,150,22,190),_(f-40,u-12,24,170,-26,265),_(f+12,u-16,44,330,6,250),_(f+110,u-8,16,90,30,210),_(f-90,u-6,16,80,-24,280);const B=Qt(i,e),C=B.getContext("2d");C.filter="blur(2px)",C.drawImage(n,0,0);const N=C.getImageData(0,0,i,e).data,V=new Float32Array(i*e);for(let D=0;D<i*e;D++)V[D]=N[D*4]/255;return{canvas:t,depth:V,w:i,h:e}}const Yt=720,Zt=1006,Ce=Lu,ze=Du,Bn=.24,Fs="https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";let ir=null,Mc=!1,is=null,yc=!1;function rn(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Cv(i,e,t,n=Yt,r=Zt,s=1){const a=rn(n,r),o=a.getContext("2d"),l=Math.max(n/e,r/t)*s,c=e*l,h=t*l;return o.imageSmoothingQuality="high",o.drawImage(i,(n-c)/2,(r-h)/2,c,h),{canvas:a,xf:[n/c,r/h,(c-n)/2/c,(h-r)/2/h]}}function ws(i,e,t,{fill:n="blur",w:r=Yt,h:s=Zt,shift:a=0}={}){const o=rn(r,s),l=o.getContext("2d");l.imageSmoothingQuality="high";const c=.072*r,h=.928*r,d=.112*s,f=.738*s,u=h-c,p=f-d,x=1.08,g=Math.max(u*1.015/e,p*x/t),y=e*g,T=t*g,b=(c+h)/2-y/2+a*u;let A=(d+f)/2-T/2;if(T>p*x){const w=d-p*(x-1)/2,_=T-p*x;A=w-_*.22}if(n==="blur"){const w=Math.max(r/e,s/t)*1.15;l.filter="blur(28px) brightness(.8)",l.drawImage(i,(r-e*w)/2,(s-t*w)/2,e*w,t*w),l.filter="none"}else l.fillStyle=n,l.fillRect(0,0,r,s);return l.drawImage(i,b,A,y,T),{canvas:o}}function bc(i,e,t){const n=rn(e,t),r=n.getContext("2d");r.drawImage(i,0,0,e,t);const s=r.getImageData(0,0,e,t).data,a=new Float32Array(e*t);for(let o=0;o<e*t;o++)a[o]=s[o*4]/255;return a}function Pv(i,e,t=0){const n=i.naturalWidth||i.width,r=i.naturalHeight||i.height,s=bc(ws(i,n,r,{fill:"#000",shift:t}).canvas,Ce,ze),a=e.naturalWidth||e.width,o=e.naturalHeight||e.height,l=bc(ws(e,a,o,{shift:t}).canvas,Ce,ze);return{matte:s,depth:{d:l,w:Ce,h:ze}}}async function Lv(i){if(ir)return ir;if(Mc)return null;try{const e=await import(Fs);e.env.allowLocalModels=!1;const t={},n=a=>{if(a.status==="progress"&&a.total){t[a.file]=[a.loaded,a.total];let o=0,l=0;for(const c in t)o+=t[c][0],l+=t[c][1];i?.(o/l,l)}};let r="wasm",s="q8";if(navigator.gpu)try{const a=await navigator.gpu.requestAdapter();a&&a.features.has("shader-f16")&&(r="webgpu",s="fp16")}catch{}try{ir=await e.pipeline("depth-estimation","onnx-community/depth-anything-v2-small",{device:r,dtype:s,progress_callback:n})}catch(a){if(r!=="wasm")ir=await e.pipeline("depth-estimation","onnx-community/depth-anything-v2-small",{device:"wasm",dtype:"q8",progress_callback:n});else throw a}return ir}catch(e){return console.warn("深度模型加载失败，改用快速估算",e),Mc=!0,null}}async function Dv(i,e){const t=await Lv(e);if(!t)return null;const n=await import(Fs),r=rn(518,Math.round(518*Zt/Yt));r.getContext("2d").drawImage(i,0,0,r.width,r.height);const s=await n.RawImage.fromCanvas(r),o=(await t(s)).predicted_depth,[l,c]=o.dims.slice(-2),h=o.data,d=new Float32Array(Ce*ze);for(let f=0;f<ze;f++)for(let u=0;u<Ce;u++){const p=(u+.5)/Ce*c-.5,x=(f+.5)/ze*l-.5,m=Math.max(0,Math.min(c-1,Math.floor(p))),g=Math.max(0,Math.min(l-1,Math.floor(x))),y=Math.min(c-1,m+1),T=Math.min(l-1,g+1),b=Math.min(1,Math.max(0,p-m)),A=Math.min(1,Math.max(0,x-g));d[f*Ce+u]=(h[g*c+m]*(1-b)+h[g*c+y]*b)*(1-A)+(h[T*c+m]*(1-b)+h[T*c+y]*b)*A}return _o(d)}const Nv="briaai/RMBG-1.4",yn=1024;async function Iv(i){if(is)return is;if(yc)return null;try{const e=await import(Fs);e.env.allowLocalModels=!1;const t={},n=r=>{if(r.status==="progress"&&r.total){t[r.file]=[r.loaded,r.total];let s=0,a=0;for(const o in t)s+=t[o][0],a+=t[o][1];i?.(s/a,a)}};return is=await e.AutoModel.from_pretrained(Nv,{config:{model_type:"custom"},dtype:"q8",device:"wasm",progress_callback:n}),is}catch(e){return console.warn("抠图模型加载失败，改用深度分层",e),yc=!0,null}}async function Uv(i,e){if(window.__matteOverride)return window.__matteOverride(i,Ce,ze);const t=await Iv(e);if(!t)return null;try{const n=await import(Fs),r=rn(yn,yn),s=r.getContext("2d");s.imageSmoothingQuality="high",s.drawImage(i,0,0,yn,yn);const a=s.getImageData(0,0,yn,yn).data,o=yn*yn,l=new Float32Array(3*o);for(let T=0;T<o;T++)l[T]=a[T*4]/255-.5,l[o+T]=a[T*4+1]/255-.5,l[2*o+T]=a[T*4+2]/255-.5;const c=new n.Tensor("float32",l,[1,3,yn,yn]),h=await t({input:c}),d=h.output||h[Object.keys(h)[0]],[f,u]=d.dims.slice(-2),p=d.data;let x=1e9,m=-1e9;for(let T=0;T<p.length;T++)x=Math.min(x,p[T]),m=Math.max(m,p[T]);const g=x<-.01||m>1.01,y=new Float32Array(Ce*ze);for(let T=0;T<ze;T++)for(let b=0;b<Ce;b++){const A=Math.min(u-1,Math.max(0,(b+.5)/Ce*u-.5)),w=Math.min(f-1,Math.max(0,(T+.5)/ze*f-.5)),_=Math.floor(A),E=Math.floor(w),B=Math.min(u-1,_+1),C=Math.min(f-1,E+1),N=A-_,V=w-E;let D=(p[E*u+_]*(1-N)+p[E*u+B]*N)*(1-V)+(p[C*u+_]*(1-N)+p[C*u+B]*N)*V;g&&(D=1/(1+Math.exp(-D))),y[T*Ce+b]=D}return y}catch(n){return console.warn("抠图失败，改用深度分层",n),null}}function Ec(i,e,t,n){const r=new Uint8Array(e*t);for(let l=0;l<e*t;l++)r[l]=i[l]?0:1;const s=new Int32Array(e*t).fill(-1),a=new Int32Array(e*t),o=new Uint8Array(i);for(let l=0;l<e*t;l++){if(!r[l]||s[l]>=0)continue;let c=0,h=0,d=!1;a[h++]=l,s[l]=l;const f=[];for(;c<h;){const u=a[c++];f.push(u);const p=u%e,x=u/e|0;(p===0||x===0||p===e-1||x===t-1)&&(d=!0);const m=[p>0?u-1:-1,p<e-1?u+1:-1,x>0?u-e:-1,x<t-1?u+e:-1];for(const g of m)g>=0&&r[g]&&s[g]<0&&(s[g]=l,a[h++]=g)}if(!d&&f.length<n)for(const u of f)o[u]=1}return o}function _o(i){const e=Array.from(i).sort((s,a)=>s-a),t=e[Math.floor(e.length*.02)],n=e[Math.floor(e.length*.995)],r=new Float32Array(i.length);for(let s=0;s<i.length;s++)r[s]=Math.min(1,Math.max(0,(i[s]-t)/(n-t+1e-6)));return r}function Fv(i){const e=rn(Ce,ze),t=e.getContext("2d");t.drawImage(i,0,0,Ce,ze);const n=t.getImageData(0,0,Ce,ze).data,r=Ce*ze,s=new Float32Array(r*3);for(let f=0;f<r;f++)s[f*3]=n[f*4],s[f*3+1]=n[f*4+1],s[f*3+2]=n[f*4+2];const a=[],o=Math.round(Ce*.05);for(let f=0;f<ze;f+=3)for(let u=0;u<Ce;u+=3)(u<o||u>=Ce-o||f<o)&&a.push(f*Ce+u);const l=[];for(let f=0;f<12;f++)l.push(a[Math.floor(f/12*a.length)]);const c=new Float32Array(r);for(let f=0;f<r;f++){let u=1e9;for(const p of l){const x=s[f*3]-s[p*3],m=s[f*3+1]-s[p*3+1],g=s[f*3+2]-s[p*3+2];u=Math.min(u,x*x+m*m+g*g)}c[f]=Math.sqrt(u)}const h=_o(c);En(h,Ce,ze,4);const d=new Float32Array(r);for(let f=0;f<ze;f++)for(let u=0;u<Ce;u++){const p=u/Ce-.5,x=f/ze,m=Math.exp(-(p*p)/.18),g=f*Ce+u;d[g]=.1+.3*x+.6*h[g]*m}return En(d,Ce,ze,3),_o(d)}function En(i,e,t,n){if(n<1)return i;const r=new Float32Array(i.length);for(let s=0;s<2;s++){for(let a=0;a<t;a++){let o=0;const l=a*e;for(let c=-n;c<=n;c++)o+=i[l+Math.min(e-1,Math.max(0,c))];for(let c=0;c<e;c++)r[l+c]=o/(2*n+1),o+=i[l+Math.min(e-1,c+n+1)]-i[l+Math.max(0,c-n)]}for(let a=0;a<e;a++){let o=0;for(let l=-n;l<=n;l++)o+=r[Math.min(t-1,Math.max(0,l))*e+a];for(let l=0;l<t;l++)i[l*e+a]=o/(2*n+1),o+=r[Math.min(t-1,l+n+1)*e+a]-r[Math.max(0,l-n)*e+a]}}return i}function rs(i,e,t,n,r){const s=[{v:i,k:e,w:t,h:n}];for(;s[s.length-1].w>2&&s[s.length-1].h>2;){const a=s[s.length-1],o=Math.ceil(a.w/2),l=Math.ceil(a.h/2),c=new Float32Array(o*l*r),h=new Float32Array(o*l);for(let d=0;d<l;d++)for(let f=0;f<o;f++){let u=0;const p=[0,0,0,0];for(let m=0;m<2;m++)for(let g=0;g<2;g++){const y=Math.min(a.w-1,f*2+g),T=Math.min(a.h-1,d*2+m),b=T*a.w+y,A=a.k[b];u+=A;for(let w=0;w<r;w++)p[w]+=a.v[b*r+w]*A}const x=d*o+f;h[x]=Math.min(1,u);for(let m=0;m<r;m++)c[x*r+m]=u>0?p[m]/u:0}s.push({v:c,k:h,w:o,h:l})}for(let a=s.length-2;a>=0;a--){const o=s[a],l=s[a+1];for(let c=0;c<o.h;c++)for(let h=0;h<o.w;h++){const d=c*o.w+h,f=o.k[d];if(f>=1)continue;const u=Math.min(l.w-1,Math.max(0,(h+.5)/2-.5)),p=Math.min(l.h-1,Math.max(0,(c+.5)/2-.5)),x=Math.floor(u),m=Math.floor(p),g=Math.min(l.w-1,x+1),y=Math.min(l.h-1,m+1),T=u-x,b=p-m;for(let A=0;A<r;A++){const w=(l.v[(m*l.w+x)*r+A]*(1-T)+l.v[(m*l.w+g)*r+A]*T)*(1-b)+(l.v[(y*l.w+x)*r+A]*(1-T)+l.v[(y*l.w+g)*r+A]*T)*b;o.v[d*r+A]=o.v[d*r+A]*f+w*(1-f)}o.k[d]=1}}return s[0].v}function Ov(i,e){const n=new Float32Array(64);let r=0;for(let h=0;h<i.length;h++)n[Math.min(63,Math.floor(i[h]*64))]++,r++;let s=0;for(let h=0;h<64;h++)s+=h*n[h];let a=0,o=0,l=0,c=64/2;for(let h=0;h<64;h++){if(o+=n[h],!o)continue;const d=r-o;if(!d)break;a+=h*n[h];const f=a/o,u=(s-a)/d,p=o*d*(f-u)*(f-u);p>l&&(l=p,c=h)}return(c+.5)/64}function Tc(i,e,t,n){const r=new Int32Array(e*t).fill(-1),s=new Uint8Array(e*t),a=new Int32Array(e*t);for(let o=0;o<e*t;o++){if(!i[o]||r[o]>=0)continue;let l=0,c=0;a[c++]=o,r[o]=o;const h=[];for(;l<c;){const d=a[l++];h.push(d);const f=d%e,u=d/e|0,p=[f>0?d-1:-1,f<e-1?d+1:-1,u>0?d-e:-1,u<t-1?d+e:-1];for(const x of p)x>=0&&i[x]&&r[x]<0&&(r[x]=o,a[c++]=x)}if(h.length>=n)for(const d of h)s[d]=1}return s}function Bv(i,e,t){const r=new Float32Array(e*t);for(let s=0;s<e*t;s++)r[s]=i[s]?1e9:0;for(let s=0;s<t;s++)for(let a=0;a<e;a++){const o=s*e+a;if(!r[o])continue;let l=r[o];a>0&&(l=Math.min(l,r[o-1]+1)),s>0&&(l=Math.min(l,r[o-e]+1)),a>0&&s>0&&(l=Math.min(l,r[o-e-1]+1.414)),a<e-1&&s>0&&(l=Math.min(l,r[o-e+1]+1.414)),r[o]=l}for(let s=t-1;s>=0;s--)for(let a=e-1;a>=0;a--){const o=s*e+a;if(!r[o])continue;let l=r[o];a<e-1&&(l=Math.min(l,r[o+1]+1)),s<t-1&&(l=Math.min(l,r[o+e]+1)),a<e-1&&s<t-1&&(l=Math.min(l,r[o+e+1]+1.414)),a>0&&s<t-1&&(l=Math.min(l,r[o+e-1]+1.414)),r[o]=l}return r}function ma(i,e,t,n,r){const s=new Float32Array(n*r);for(let a=0;a<r;a++)for(let o=0;o<n;o++){const l=Math.min(e-1,Math.max(0,(o+.5)/n*e-.5)),c=Math.min(t-1,Math.max(0,(a+.5)/r*t-.5)),h=Math.floor(l),d=Math.floor(c),f=Math.min(e-1,h+1),u=Math.min(t-1,d+1),p=l-h,x=c-d;s[a*n+o]=(i[d*e+h]*(1-p)+i[d*e+f]*p)*(1-x)+(i[u*e+h]*(1-p)+i[u*e+f]*p)*x}return s}const ga=()=>new Promise(i=>setTimeout(i,0));async function zv(i,{depth:e,matte:t,onStage:n}={}){let r,s="ai";e&&(r=e.w===Ce?e.d:ma(e.d,e.w,e.h,Ce,ze),s="given");const a=t?Promise.resolve(t):e?Promise.resolve(null):Uv(i,(S,v)=>n?.("download2",S,v));e||(n?.("depth",0),r=window.__depthOverride?window.__depthOverride(i,Ce,ze):await Dv(i,(S,v)=>n?.("download",S,v)),r||(r=Fv(i),s="quick")),n?.("mask",0),await ga();const o=Ce*ze,l=new Float32Array(r);En(l,Ce,ze,1);let c=null;if(c=await a,c){let S=0;for(let v=0;v<o;v++)S+=c[v]>.5?1:0;S/=o,(S<.02||S>.88)&&(c=null)}n?.("mask",0),await ga();let h,d,f;if(c){let S=new Uint8Array(o);for(let ne=0;ne<o;ne++)S[ne]=c[ne]>.5?1:0;S=Tc(S,Ce,ze,o*.003),d=Ec(S,Ce,ze,o*.006),f=new Float32Array(o);for(let ne=0;ne<o;ne++)f[ne]=d[ne]?Math.max(c[ne],S[ne]?0:1):Math.min(c[ne],.45);const v=[];for(let ne=0;ne<o;ne++)d[ne]&&v.push(l[ne]);v.sort((ne,fe)=>ne-fe);const I=v.length?v[Math.floor(v.length*.6)]:.6;for(let ne=0;ne<o;ne++)d[ne]&&(l[ne]=Math.max(l[ne],I-.03));h=I-.03;let j=0;const q=[];for(let ne=0;ne<o;ne++)d[ne]||q.push(l[ne]);q.sort((ne,fe)=>ne-fe),q.length&&(j=q[Math.floor(q.length*.9)]),h=Math.max(h,Math.min(.92,j+.06))}else if(s==="quick"){h=1,d=new Uint8Array(o),f=new Float32Array(o);let S=0;for(let v=0;v<o;v++)S+=l[v];S/=o;for(let v=0;v<o;v++)l[v]=S+(l[v]-S)*.25}else{h=Ov(l);const S=Array.from(l).sort((q,ne)=>q-ne),v=q=>S[Math.min(o-1,Math.floor(o*q))],I=l.filter(q=>q>h).length/o;I>.62&&(h=v(.45)),I<.06&&(h=v(.88));const j=new Uint8Array(o);for(let q=0;q<o;q++)j[q]=l[q]>h?1:0;d=Ec(Tc(j,Ce,ze,o*.012),Ce,ze,o*.01),f=new Float32Array(o);for(let q=0;q<o;q++)f[q]=d[q]?Math.min(1,Math.max(0,(l[q]-h+.035)/.07)):0;En(f,Ce,ze,1)}const u=new Float32Array(o);for(let S=0;S<o;S++)u[S]=Math.max(d[S],f[S]>(c?.03:.1)?1:0);En(u,Ce,ze,c?8:5);const p=new Float32Array(o);for(let S=0;S<o;S++)p[S]=u[S]>.08?0:1;const x=rs(new Float32Array(l),new Float32Array(p),Ce,ze,1);let m=0,g=0;for(let S=0;S<o;S++)d[S]&&(m+=l[S],g++);m=g?m/g:.7;for(let S=0;S<o;S++)x[S]=Math.min(x[S],h*.98);En(x,Ce,ze,5);const y=new Float32Array(o);for(let S=0;S<o;S++)y[S]=f[S]>.5?1:0;const T=new Float32Array(l);for(let S=0;S<o;S++)T[S]=Math.max(T[S],h);const b=rs(T,new Float32Array(y),Ce,ze,1),A=Bv(y,Ce,ze);let w=1;for(let S=0;S<o;S++)w=Math.max(w,A[S]);const _=Math.min(w,40),E=Math.min(w,70),B=new Float32Array(b);En(B,Ce,ze,14);const C=s==="quick"?0:1,N=new Float32Array(o);for(let S=0;S<o;S++)N[S]=Math.max(-.06,Math.min(.08,(b[S]-B[S])*C))*Math.min(1,Math.max(0,(A[S]-4)/16));En(N,Ce,ze,3);for(let S=0;S<o;S++){const v=Math.min(1,A[S]/E),I=Math.sqrt(v*(2-v)),j=0;b[S]=Math.max(h,m+(B[S]-m)*.6)+I*.1+j}En(b,Ce,ze,1);let V=Ce,D=ze,R=0,O=0,H=0;for(let S=0;S<ze;S++)for(let v=0;v<Ce;v++)y[S*Ce+v]&&(H++,V=Math.min(V,v),R=Math.max(R,v),D=Math.min(D,S),O=Math.max(O,S));const z=new Uint8Array(o*4);for(let S=0;S<ze;S++)for(let v=0;v<Ce;v++){const I=S*Ce+v,j=((ze-1-S)*Ce+v)*4,q=Math.round(Math.max(0,Math.min(1,.5+N[I]*5))*255);z[j]=q,z[j+1]=q,z[j+2]=q,z[j+3]=255}const te=new Uint8Array(o*4);for(let S=0;S<ze;S++)for(let v=0;v<Ce;v++){const I=S*Ce+v,j=((ze-1-S)*Ce+v)*4;te[j]=Math.round(b[I]*255),te[j+1]=Math.round(f[I]*255),te[j+2]=Math.round(Math.min(1,u[I]*1.5)*255),te[j+3]=Math.round(Math.min(1,A[I]/_)*255)}n?.("fill",0),await ga();const G=Math.round(Yt*.6*(1+2*Bn)),Y=Math.round(Zt*.6*(1+2*Bn)),$=Math.round(G*Bn/(1+2*Bn)),_e=Math.round(Y*Bn/(1+2*Bn)),Te=G-2*$,K=Y-2*_e,L=rn(G,Y),se=L.getContext("2d");se.drawImage(i,$,_e,Te,K);const oe=se.getImageData(0,0,G,Y).data,ae=ma(u,Ce,ze,Te,K),le=new Float32Array(G*Y*3),Ne=new Float32Array(G*Y);for(let S=0;S<Y;S++)for(let v=0;v<G;v++){const I=S*G+v;le[I*3]=oe[I*4],le[I*3+1]=oe[I*4+1],le[I*3+2]=oe[I*4+2];const j=v-$,q=S-_e;j>=0&&q>=0&&j<Te&&q<K&&(Ne[I]=ae[q*Te+j]>.08?0:1)}const Ae=rs(le,Ne,G,Y,3);{const S=rn(G,Y),v=S.getContext("2d");v.filter="blur(26px)",v.drawImage(i,$,_e,Te,K),v.filter="none";const I=v.getImageData(0,0,G,Y).data;for(let j=_e;j<_e+K;j++)for(let q=$;q<$+Te;q++){const ne=j*G+q;if(!Ne[ne])for(let fe=0;fe<3;fe++)Ae[ne*3+fe]=Ae[ne*3+fe]*.55+I[ne*4+fe]*.78*.45}}let ke=0,qe=0;for(let S=1;S<Y-1;S+=3)for(let v=1;v<G-1;v+=3){const I=S*G+v;if(!Ne[I]||!Ne[I+1])continue;const j=le[I*3]+le[I*3+1]+le[I*3+2],q=le[(I+1)*3]+le[(I+1)*3+1]+le[(I+1)*3+2];ke+=(j-q)*(j-q)/9,qe++}const re=Math.min(14,Math.sqrt(ke/Math.max(1,qe))*.5),ue=se.createImageData(G,Y);let he=7;for(let S=0;S<G*Y;S++){he=he*16807%2147483647;const v=Ne[S]?0:(he/2147483647-.5)*2*re;ue.data[S*4]=Ae[S*3]+v,ue.data[S*4+1]=Ae[S*3+1]+v,ue.data[S*4+2]=Ae[S*3+2]+v,ue.data[S*4+3]=255}se.putImageData(ue,0,0);const Re=rn(G,Y),me=Re.getContext("2d");me.filter="blur(14px)",me.drawImage(L,0,0),me.filter="none",me.save(),me.beginPath(),me.rect($+6,_e+6,Te-12,K-12),me.clip(),me.drawImage(L,0,0),me.restore();const Ve=rn(Math.round(G/2),Math.round(Y/2)),Ie=Ve.getContext("2d");Ie.filter="blur(6px)",Ie.drawImage(Re,0,0,Ve.width,Ve.height);const Ge=Math.round(Ce*(1+2*Bn)),Xe=Math.round(ze*(1+2*Bn)),at=Math.round((Ge-Ce)/2),F=Math.round((Xe-ze)/2),Mt=new Float32Array(Ge*Xe),$e=new Float32Array(Ge*Xe);for(let S=0;S<ze;S++)for(let v=0;v<Ce;v++){const I=(S+F)*Ge+v+at;Mt[I]=x[S*Ce+v],$e[I]=1}const ut=rs(Mt,$e,Ge,Xe,1);En(ut,Ge,Xe,3);for(let S=0;S<ze;S++)for(let v=0;v<Ce;v++){const I=(S+F)*Ge+v+at;ut[I]=ut[I]*.5+x[S*Ce+v]*.5}const ve=new Uint8Array(Ge*Xe*4);for(let S=0;S<Xe;S++)for(let v=0;v<Ge;v++){const I=((Xe-1-S)*Ge+v)*4,j=Math.round(ut[S*Ge+v]*255);ve[I]=j,ve[I+1]=j,ve[I+2]=j,ve[I+3]=255}let _t=i;if(c){_t=rn(Yt,Zt);const S=_t.getContext("2d");S.drawImage(i,0,0);const v=rn(Yt,Zt),I=v.getContext("2d");I.drawImage(L,$,_e,Te,K,0,0,Yt,Zt);const j=ma(f,Ce,ze,Yt,Zt),q=S.getImageData(0,0,Yt,Zt),ne=I.getImageData(0,0,Yt,Zt).data,fe=q.data;for(let J=0;J<Yt*Zt;J++){const ee=j[J];if(!(ee<=.06||ee>=.96))for(let pe=0;pe<3;pe++){const P=(fe[J*4+pe]-(1-ee)*ne[J*4+pe])/ee;fe[J*4+pe]=Math.max(0,Math.min(255,fe[J*4+pe]*.35+P*.65))}}S.putImageData(q,0,0)}const Oe=rn(Yt/2,Zt/2),He=Oe.getContext("2d");return He.filter="blur(5px)",He.drawImage(i,0,0,Yt/2,Zt/2),n?.("done",1),{art:_t,artBlur:Oe,bg:Re,bgBlur:Ve,subjData:te,detData:z,bgDepth:ve,bgW:Ge,bgH:Xe,threshold:h,avgSubj:m,depthSource:s,matte:!!c,box:H?{u0:V/Ce,u1:R/Ce,v0:1-O/ze,v1:1-D/ze}:null}}const va=.016,wc=-.03,_a=-.56,Ac=sn.degToRad(23),kv={high:{pr:2,msaa:4,bloom:!0,seg:[170,238],shells:6,dust:460,fx:520},mid:{pr:1.5,msaa:4,bloom:!0,seg:[120,168],shells:3,dust:280,fx:340},low:{pr:1.25,msaa:0,bloom:!1,seg:[84,118],shells:2,dust:150,fx:200}},xa=i=>i.map(e=>Math.pow(e,2.2)),Gv={N:[.8,.8,.79],R:[.7,.74,.79],SR:[.88,.66,.56],SSR:[.92,.74,.46]},Hv={N:[.84,.85,.86],R:[.82,.85,.9],SR:[.95,.8,.66],SSR:[.97,.8,.5]},Vv={none:[.55,.85,.72],fire:[.95,.55,.3],water:[.4,.7,.95],thunder:[.65,.62,.95],ice:[.65,.85,.95]},Wv={none:0,fire:1,water:2,thunder:3,ice:4},Xv={stars:0,ice:1,scales:2,waves:3,guilloche:4},qv={holo:0,metal:1,matte:2,crystal:3};function Yv(i){const e=new Ds;return i.forEach(([t,n],r)=>{const s=(t-.5)*Kt,a=(n-.5)*$t;r?e.lineTo(s,a):e.moveTo(s,a)}),e.closePath(),e}function Rc(i,e,t){const n=new Ds,r=-i/2,s=-e/2;return n.moveTo(r+t,s),n.lineTo(r+i-t,s),n.quadraticCurveTo(r+i,s,r+i,s+t),n.lineTo(r+i,s+e-t),n.quadraticCurveTo(r+i,s+e,r+i-t,s+e),n.lineTo(r+t,s+e),n.quadraticCurveTo(r,s+e,r,s+e-t),n.lineTo(r,s+t),n.quadraticCurveTo(r,s,r+t,s),n}function hi(i,e=!0){const t=new bs(i.data,i.w,i.h,cn);return t.generateMipmaps=e,t.minFilter=e?wn:wt,t.magFilter=wt,t.wrapS=t.wrapT=vn,t.needsUpdate=!0,t}function xo(i,e,t,n,r,s){const a=Math.min(e-1,Math.max(0,n*e-.5)),o=Math.min(t-1,Math.max(0,r*t-.5)),l=Math.floor(a),c=Math.floor(o),h=Math.min(e-1,l+1),d=Math.min(t-1,c+1),f=a-l,u=o-c,p=(x,m)=>i[(m*e+x)*4+s]/255;return(p(l,c)*(1-f)+p(h,c)*f)*(1-u)+(p(l,d)*(1-f)+p(h,d)*f)*u}function Zv(i,e,t,n){const r=i.attributes.uv,s=r.count,a=new Float32Array(s*3),o=3/t,l=3/n;for(let c=0;c<s;c++){const h=r.getX(c),d=r.getY(c),f=(u,p)=>xo(e,t,n,u,p,0);a[c*3]=f(h,d),a[c*3+1]=xo(e,t,n,h,d,3),a[c*3+2]=Math.max(Math.abs(f(h+o,d)-f(h-o,d)),Math.abs(f(h,d+l)-f(h,d-l)))}i.setAttribute("aSD",new xn(a,3))}function Kv(i,e,t,n){const r=i.attributes.uv,s=r.count,a=new Float32Array(s);for(let o=0;o<s;o++)a[o]=xo(e,t,n,r.getX(o),r.getY(o),0);i.setAttribute("aBD",new xn(a,1))}function rr(i,e=!0){const t=new pf(i);return e&&(t.colorSpace=Ht),t.minFilter=wn,t.wrapS=t.wrapT=vn,t}const Zn={stencilWrite:!0,stencilRef:1,stencilFunc:xh,stencilFail:zi,stencilZFail:zi,stencilZPass:zi};class $v extends Mi{constructor(e,t,n){super(),this.scene=e,this.camera=t,this.mat=n,this.copy=new Us(new It({uniforms:Yi.clone(di.uniforms),vertexShader:di.vertexShader,fragmentShader:di.fragmentShader}))}render(e,t,n){this.copy.material.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(this.renderToScreen?null:t),e.clear(),this.copy.render(e),this.mat.uniforms.uScene.value=n.texture;const r=e.autoClear;e.autoClear=!1,this.camera.layers.set(1),e.render(this.scene,this.camera),this.camera.layers.set(0),e.autoClear=r}}class Jv{constructor(e){this.canvas=e,this.renderer=new J0({canvas:e,antialias:!1,stencil:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.toneMapping=Ps,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Ht,this.renderer.setClearColor(328966,1),this.scene=new Rl,this.camera=new pn(26,1,.1,20),this.card=new jn,this.scene.add(this.card),this.time=0,this.flipT=0,this.flipTarget=0,this.bloomBase=.13,this.tilt=new ce,this.ripples=[],this.flash=0,this.nextBolt=2,this.camDark=0,this.cfg=null;const t=(n=0,r=0,s=0)=>({value:new k(n,r,s)});this.U={uTime:{value:0},uTilt:{value:this.tilt},uLightW:t(0,0,1),uLightL:t(0,0,1),uViewL:t(0,0,1),uLightCol:t(1,1,1),uAmbCol:t(.6,.6,.7),uNight:{value:0},uDusk:{value:0},uCamTex:{value:null},uCamOn:{value:0},uRip:{value:[0,1,2,3].map(()=>new gt(0,0,-99,0))},uCamD:{value:3},uZNear:{value:wc},uZFar:{value:_a},uPad:{value:Bn},uFlash:{value:0},uDof:{value:1},uFocus:{value:0},uShadowOn:{value:1},uElem:{value:0},uRain:{value:0},uDaynight:{value:1},uShine:{value:-9}},this.deal=null,this.introK=1,this.blank=new bs(new Uint8Array([0,0,0,255]),1,1),this.blank.needsUpdate=!0,this.U.uCamTex.value=this.blank,this.vtfOK=this.probeVTF(),this.mobile=matchMedia("(pointer: coarse)").matches,this.buildBackdrop(),this.setQuality(this.guessTier()),this.resize(),window.addEventListener("resize",()=>this.resize());try{new ResizeObserver(()=>this.resize()).observe(this.canvas.parentElement)}catch{}this.ft=[],this.autoQ=!0}probeVTF(){try{const e=new bs(new Uint8Array(64).fill(200),4,4,cn);e.minFilter=wt,e.magFilter=wt,e.needsUpdate=!0;const t=new It({uniforms:{uT:{value:e}},vertexShader:"uniform sampler2D uT; varying float vV; void main(){ vV = textureLod(uT, vec2(.5), 0.).r; gl_Position = vec4(0.,0.,0.,1.); gl_PointSize = 4.; }",fragmentShader:"varying float vV; void main(){ gl_FragColor = vec4(vV, 0., 0., 1.); }",depthTest:!1,depthWrite:!1}),n=new Vt;n.setAttribute("position",new Et([0,0,0],3));const r=new Rl,s=new Ul(n,t);s.frustumCulled=!1,r.add(s);const a=new Wt(4,4),o=this.renderer.toneMapping;this.renderer.toneMapping=Cn,this.renderer.setRenderTarget(a),this.renderer.setClearColor(0,1),this.renderer.clear(),this.renderer.render(r,new Vo);const l=new Uint8Array(64);this.renderer.readRenderTargetPixels(a,0,0,4,4,l),this.renderer.setRenderTarget(null),this.renderer.toneMapping=o,this.renderer.setClearColor(328966,1),a.dispose(),e.dispose(),t.dispose(),n.dispose();let c=0;for(let d=0;d<16;d++)c=Math.max(c,l[d*4]);const h=c>150&&c<250;return h||console.warn("顶点读贴图不可靠，人物改为平的一层",c),h}catch{return!0}}guessTier(){const e=matchMedia("(pointer: coarse)").matches,t=navigator.deviceMemory||4,n=navigator.hardwareConcurrency||4;return e?t>=6&&n>=6||n>=4?"mid":"low":"high"}mat(e,t,n,r={}){return new It({vertexShader:vc+e,fragmentShader:vc+t,uniforms:{...this.U,...n},...r})}setQuality(e){this.tierName=e,this.tier=kv[e],this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.tier.pr)),this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose());const t=this.renderer.getDrawingBufferSize(new ce),n=new Wt(t.x||1,t.y||1,{type:Jt,depthBuffer:!0,stencilBuffer:!0,samples:this.tier.msaa});this.composer=new iv(this.renderer,n),this.composer.addPass(new rv(this.scene,this.camera)),this.glassPass=null,this.glassMat&&(this.glassPass=new $v(this.scene,this.camera,this.glassMat),this.composer.addPass(this.glassPass)),this.bloom=null,this.tier.bloom&&(this.bloom=new Zi(new ce(256,256),.15,.35,1.05),this.composer.addPass(this.bloom)),this.composer.addPass(new av),this.art&&this.buildInterior(),this.resize()}resize(){const e=this.canvas.parentElement;if(!e)return;const t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight);this.renderer.setSize(t,n,!1),this.composer?.setPixelRatio(this.renderer.getPixelRatio()),this.composer?.setSize(t,n),this.vw=t,this.vh=n,this.glassMat&&this.glassMat.uniforms.uRes.value.set(t*this.renderer.getPixelRatio(),n*this.renderer.getPixelRatio()),this.insetT=this.insetFn?this.insetFn():[0,0],this.inset==null&&(this.inset=this.insetT.slice()),this.applyView()}applyView(){const e=this.vw,t=this.vh;if(!e)return;const[n,r]=this.inset||[0,0],s=Math.max(160,Math.min(t,t-n)),a=Math.max(160,Math.min(e,e-r)),o=a/s,l=sn.degToRad(this.camera.fov),c=o<.7,h=$t*(c?1.12:1.24),d=Kt*(c?1.14:1.4),f=Math.max(h/2/Math.tan(l/2),d/2/(Math.tan(l/2)*o));if(this.camera.aspect=o,this.camera.position.set(0,0,f),this.camera.lookAt(0,0,0),s<t-.5||a<e-.5?this.camera.setViewOffset(a,s,0,0,e,t):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.U.uCamD.value=f,this.backdrop){const u=2*Math.tan(l/2)*(f+1.4),p=Math.max(2*t/s-1,2*e/a-1);this.backdrop.scale.set(u*o*1.1*p,u*1.1*p,1),this.backdrop.material.uniforms.uZoom.value=p}}buildBackdrop(){const e=new It({uniforms:{uTilt:this.U.uTilt,uCol:{value:new k(.3,.25,.4)},uTime:this.U.uTime,uFlip:{value:0},uArtCol:{value:new k(.2,.18,.16)},uPulse:{value:0},uZoom:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec2 uTilt; uniform vec3 uCol; uniform float uTime; uniform vec3 uArtCol; uniform float uPulse; uniform float uZoom; varying vec2 vUv;
        float sdb(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
        void main(){ vec2 p = (vUv - .5) * uZoom; float r = length(p*vec2(1.,.8));
          // 暗色展厅：卡背后一池很暖很淡的光，四周沉到近黑
          vec2 q = p - vec2(0., .06); float rr = length(q*vec2(.92,.74));
          vec3 warm = uCol*.2 + vec3(.014,.011,.007);
          vec3 c = mix(warm, vec3(.004,.004,.005), smoothstep(.0, .58, rr));
          c += vec3(1.,.93,.82)*.012*exp(-rr*rr*14.);
          c *= .9 + .1*smoothstep(.5, -.5, p.y);
          // 卡背后一圈很淡的光晕，颜色取自画面本身，像展柜里的背光
          vec2 hp = p - vec2(uTilt.x*.02, -.02 - uTilt.y*.02);
          float hr = length(hp*vec2(1.,.72));
          c += uArtCol * (.1 + .4*uPulse) * exp(-hr*hr*24.);
          // 顶上一束很窄的柔光打下来
          float bw = .1 + (.5 - p.y)*.22;
          c += vec3(1.,.95,.86) * .012 * smoothstep(bw, 0., abs(p.x + (p.y-.5)*.04)) * smoothstep(-.35, .5, p.y);
          vec2 sp = p - vec2(-uTilt.x*.03 + .02, uTilt.y*.03 - .035);
          float sh = smoothstep(.16, -.06, sdb(sp*vec2(1.,1.), vec2(.17,.24), .03));
          c *= 1. - sh*.7;
          float g = fract(sin(dot(vUv*vec2(1271.1, 913.3), vec2(12.9898,78.233)))*43758.5453);
          c += (g-.5)*.006;
          gl_FragColor = vec4(c, 1.); }`,depthWrite:!1});this.backdrop=new Tt(new ei(1,1),e),this.backdrop.position.z=-1.4,this.backdrop.renderOrder=-10,this.scene.add(this.backdrop)}buildShell(e){const t=this.shell;t&&(this.card.remove(t),t.traverse(p=>{p.geometry?.dispose()}));const n=new jn;this.shell=n,this.card.add(n);const r=Rc(Kt,$t,.03),s=Xo(e),a=Yv(s),o=Rc(Kt,$t,.03);o.holes.push(new lo(a.getPoints().reverse()));const l=new Tt(new Oi(a),new ys({colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Yc,stencilZPass:_h}));l.renderOrder=0,n.add(l);{const p=s.map(([C,N])=>[(C-.5)*Kt,(N-.5)*$t]);p.length>2&&Math.hypot(p[0][0]-p[p.length-1][0],p[0][1]-p[p.length-1][1])<1e-5&&p.pop();const x=p.length;let m=0;for(let C=0;C<x;C++){const N=p[C],V=p[(C+1)%x];m+=N[0]*V[1]-V[0]*N[1]}const g=m>0?1:-1,y=p.map((C,N)=>{const V=p[(N+1)%x],D=V[0]-C[0],R=V[1]-C[1],O=Math.hypot(D,R)||1;return[-R/O*g,D/O*g]}),T=p.map((C,N)=>{const V=y[(N-1+x)%x],D=y[N],R=V[0]+D[0],O=V[1]+D[1],H=Math.hypot(R,O)||1;return[R/H,O/H]}),b=[],A=[],w=[],_=[];for(let C=0;C<x;C++){const[N,V]=p[C],[D,R]=T[C];b.push(N,V,0,N,V,-.05),A.push(D,R,0,D,R,0),w.push(C/x,0,C/x,1);const O=(C+1)%x,H=C*2,z=O*2;_.push(H,H+1,z,z,H+1,z+1)}const E=new Vt;E.setAttribute("position",new Et(b,3)),E.setAttribute("normal",new Et(A,3)),E.setAttribute("uv",new Et(w,2)),E.setIndex(_),this.wallMat||(this.wallMat=this.mat(Mv,yv,{uTint:{value:new k(.9,.72,.45)}},{...Zn,side:mn}));const B=new Tt(E,this.wallMat);B.renderOrder=3,B.frustumCulled=!1,n.add(B)}if(!this.frameMat){this.frameMat=this.mat(ov,lv,{uH:{value:null},uTexel:{value:new ce(1/et,1/mt)},uMat:{value:0},uTint:{value:new k},uFoilCol:{value:new k},uGold:{value:0},uGlow:{value:0},uBurn:{value:0},uFoil:{value:0},uSweep:{value:0},uDisp:{value:0},uLift:{value:0},uBack:{value:0},uRuneCol:{value:new k},uFoilType:{value:0},uFoilAngle:{value:new ce(.5,.3)},uArt:{value:this.blank},uSD:{value:this.blank},uWinB:{value:mo.v0+.03}}),this.backMat=this.frameMat.clone(),Object.assign(this.backMat.uniforms,this.U),this.backMat.uniforms.uBack.value=1,this.backMat.uniforms.uBurn=this.frameMat.uniforms.uBurn;for(const p of["uMat","uTint","uFoilCol","uGold","uGlow","uFoil","uSweep","uDisp","uRuneCol","uFoilType","uFoilAngle","uTexel","uArt"])this.backMat.uniforms[p]=this.frameMat.uniforms[p];this.edgeMat=this.mat(cv,uv,{uTint:{value:new k(.8,.8,.85)},uBurn:this.frameMat.uniforms.uBurn})}const c=new Tt(new Oi(o,24),this.frameMat);c.renderOrder=10,n.add(c);const h=new Tt(new Oi(r,24),this.backMat);h.rotation.y=Math.PI,h.position.z=-va,h.renderOrder=10,n.add(h);const d=new Ho(r,{depth:va,bevelEnabled:!1,curveSegments:24}),f=new Tt(d,[new ys({visible:!1}),this.edgeMat]);f.position.z=-va,f.renderOrder=10,n.add(f),this.glassMat||(this.glassMat=this.mat(mv,gv,{uScene:{value:null},uWin:{value:this.blank},uRes:{value:new ce(1,1)},uGlass:{value:1},uFoil:{value:0},uSweep:{value:0},uDisp:{value:0},uFrost:{value:0},uHolo:{value:0},uFoilType:this.frameMat.uniforms.uFoilType,uFoilAngle:this.frameMat.uniforms.uFoilAngle},{depthTest:!1,depthWrite:!1}),this.setQuality(this.tierName));const u=new Tt(new Oi(a),this.glassMat);u.position.z=.002,u.layers.set(1),n.add(u),this.winTex?.dispose(),this.winTex=hi(bv(e),!1),this.glassMat.uniforms.uWin.value=this.winTex,this.subjMats&&this.subjMats.forEach(p=>p.uniforms.uWin.value=this.winTex),this.bgMat&&(this.bgMat.uniforms.uWin.value=this.winTex),this.style=e,this.buildEmbers(r)}setArt(e,{video:t=null,xf:n=[1,1,0,0],eyes:r=null}={}){const s=this.texs;s&&Object.values(s).forEach(o=>o?.dispose?.());const a=t?new su(t):rr(e.art);t&&(a.colorSpace=Ht,a.minFilter=wt,a.generateMipmaps=!1),this.texs={art:a,artBlur:rr(e.artBlur),bg:rr(e.bg),bgBlur:rr(e.bgBlur),sd:hi({data:e.subjData,w:Ce,h:ze}),sdv:hi({data:e.subjData,w:Ce,h:ze},!1),det:hi({data:e.detData,w:Ce,h:ze}),bgd:hi({data:e.bgDepth,w:e.bgW,h:e.bgH},!1),still:t?rr(e.art):null},this.texs.art.anisotropy=8,this.art=e,this.video=t,this.artXf=n,this.eyes=r;try{const o=document.createElement("canvas");o.width=o.height=6;const l=o.getContext("2d");l.drawImage(e.art,0,0,6,6);const c=l.getImageData(0,0,6,6).data;let h=0,d=0,f=0,u=0;for(let g=0;g<144;g+=4){const y=c[g]+c[g+1]+c[g+2]+30;h+=c[g]*y,d+=c[g+1]*y,f+=c[g+2]*y,u+=y*255}const p=[h/u,d/u,f/u],x=(p[0]+p[1]+p[2])/3,m=.55/Math.max(.15,Math.max(...p));this.backdrop.material.uniforms.uArtCol.value.set(...p.map(g=>(x+(g-x)*.7)*m*.5))}catch{}this.subjZ=_a+(wc-_a)*(e.avgSubj??.75),this.frameMat&&(this.frameMat.uniforms.uArt.value=this.texs.still||a,this.frameMat.uniforms.uSD.value=this.texs.sd),this.buildInterior(),this.cfg&&this.applyConfig(this.cfg)}buildInterior(){const e=this.interior;e&&(this.card.remove(e),e.traverse(x=>x.geometry?.dispose()));const t=new jn;this.interior=t,this.card.add(t);const[n,r]=this.tier.seg,s=this.texs,a=new ei(1,1,Math.round(n*.7),Math.round(r*.7));Kv(a,this.art.bgDepth,this.art.bgW,this.art.bgH),this.bgMat=this.mat(hv,fv,{uBg:{value:s.bg},uBgBlur:{value:s.bgBlur},uBgD:{value:s.bgd},uSD:{value:s.sd},uVid:{value:this.video?s.art:this.blank},uVidXf:{value:new gt(...this.artXf)},uVidOn:{value:this.video?1:0},uSubjZ:{value:this.subjZ},uWin:{value:this.winTex||this.blank}},Zn);const o=new Tt(a,this.bgMat);o.renderOrder=1,o.frustumCulled=!1,t.add(o);const l=new ei(1,1,n,r);Zv(l,this.art.subjData,Ce,ze);const c=!!this.tier.msaa&&!this.mobile,h=(x,m)=>this.mat(dv,pv,{uSD:{value:s.sd},uSDv:{value:s.sdv},uDet:{value:s.det},uArt:{value:s.art},uArtBlur:{value:s.artBlur},uWin:{value:this.winTex||this.blank},uArtXf:{value:new gt(...this.artXf)},uPush:{value:.02},uSway:{value:1},uShell:{value:x},uShellStep:{value:.01},uShellN:{value:this.tier.shells},uRim:{value:1},uBreak:{value:m},uWinBottom:{value:mo.v0+.03},uA2C:{value:c?1:0},uEyes:{value:[new gt,new gt]},uEyeOn:{value:0}},m?{alphaToCoverage:c}:{...Zn,alphaToCoverage:c});this.subjMats=[],this.shellMeshes=[];for(let x=this.tier.shells;x>=1;x--){const m=h(x,0);this.subjMats.push(m);const g=new Tt(l,m);g.renderOrder=4,g.frustumCulled=!1,t.add(g),this.shellMeshes.push(g)}const d=h(0,0);this.subjMats.push(d);const f=new Tt(l,d);f.renderOrder=5,f.frustumCulled=!1,t.add(f);const u=h(0,1);this.subjMats.push(u),this.breakMesh=new Tt(l,u),this.breakMesh.renderOrder=11,this.breakMesh.frustumCulled=!1,t.add(this.breakMesh),this.beams=[];const p=new ei(.2,.95);for(let x=0;x<2;x++){const m=new jn;m.position.set(-.16+x*.09,.31,-.03-x*.04),m.rotation.set(-.62,0,-.55-x*.12);for(let g=0;g<2;g++){const y=this.mat(_c,xv,{uCol:{value:new k(1,.9,.7)},uInt:{value:.3},uSeed:{value:x*3.1+g}},{...Zn,transparent:!0,blending:Bi,depthWrite:!1,side:mn}),T=new Tt(p,y);T.position.y=-.47,T.rotation.y=g*Math.PI/2,T.renderOrder=2,T.frustumCulled=!1,m.add(T),this.beams.push(y)}m.scale.set(1+x*.4,1,1),t.add(m)}this.dust=this.points(this.tier.dust,[-.33,-.24,-.4],[.33,.36,.015],0,Zn),this.dust.material.uniforms.uSize.value=5,this.dust.material.uniforms.uCol.value.set(1.2,1.1,.95),t.add(this.dust),this.bokeh=this.points(9,[-.3,-.38,-.028],[.3,.42,-.006],6,Zn),this.bokeh.material.uniforms.uSize.value=80,this.bokeh.material.uniforms.uCol.value.set(.02,.018,.015),this.bokeh.renderOrder=7,t.add(this.bokeh),this.fxPts=this.points(this.tier.fx,[-.32,-.24,-.36],[.32,.36,0],1,Zn),t.add(this.fxPts),this.boltMat=new It({vertexShader:_c,fragmentShader:Sv,uniforms:{uInt:{value:0}},transparent:!0,blending:Bi,depthWrite:!1,...Zn}),this.bolt=new Tt(new Vt,this.boltMat),this.bolt.renderOrder=6,this.bolt.frustumCulled=!1,t.add(this.bolt),this.cfg&&this.applyConfig(this.cfg)}points(e,t,n,r,s){const a=new Float32Array(e*4);for(let h=0;h<e*4;h++)a[h]=Math.random();for(let h=0;h<e;h++)a[h*4+3]=Math.random();const o=new Vt;o.setAttribute("position",new xn(new Float32Array(e*3),3)),o.setAttribute("aSeed",new xn(a,4));const l=this.mat(vv,_v,{uBoxMin:{value:new k(...t)},uBoxMax:{value:new k(...n)},uMode:{value:r},uPR:{value:this.renderer.getPixelRatio()},uSize:{value:8},uSpeed:{value:1},uInt:{value:1},uCol:{value:new k(1,1,1)}},{transparent:!0,blending:Bi,depthWrite:!1,...s}),c=new Ul(o,l);return c.renderOrder=6,c.frustumCulled=!1,c}buildEmbers(e){this.embers&&(this.card.remove(this.embers),this.embers.geometry.dispose());const t=220,n=e.getSpacedPoints(t),r=this.points(t,[-Kt/2,-$t/2,0],[Kt/2,$t/2,.01],5,{}),s=r.geometry.attributes.aSeed.array;for(let a=0;a<t;a++){const o=n[a];s[a*4]=o.x/Kt+.5,s[a*4+1]=o.y/$t+.5,s[a*4+2]=Math.random()}r.material.uniforms.uSize.value=9,r.renderOrder=12,this.embers=r,this.card.add(r)}strike(){const e=[];let t=(Math.random()-.5)*.4,n=.37,r=-.3-Math.random()*.08;e.push([t,n]);const s=-.05+Math.random()*.15;for(;n>s;)n-=.02+Math.random()*.03,t+=(Math.random()-.5)*.05,e.push([t,n]);const a=[],o=[],l=[],c=.006;e.forEach(([x,m],g)=>{if(a.push(x-c,m,r,x+c,m,r),o.push(0,g/e.length,1,g/e.length),g){const y=(g-1)*2;l.push(y,y+1,y+2,y+1,y+3,y+2)}});const h=Math.floor(e.length*.4);let[d,f]=e[h];const u=e.length*2;for(let x=0;x<6;x++)if(d+=.02+Math.random()*.02,f-=.02+Math.random()*.02,a.push(d-c*.6,f,r,d+c*.6,f,r),o.push(0,0,1,0),x){const m=u+(x-1)*2;l.push(m,m+1,m+2,m+1,m+3,m+2)}const p=new Vt;p.setAttribute("position",new Et(a,3)),p.setAttribute("uv",new Et(o,2)),p.setIndex(l),this.bolt.geometry.dispose(),this.bolt.geometry=p,this.boltT=this.time}applyConfig(e){this.cfg,this.cfg=e;const t=e.fx,n=[e.style,e.name,e.desc,e.atk,e.def,e.serial,e.rarity,e.element].join("|");if((!this.shell||e.style!==this.style)&&this.buildShell(e.style),n!==this.textKey){this.textKey=n,this.frameTex?.dispose();const c=wv(e);this.frameTex=hi(c),this.frameTex.anisotropy=8,this.frameMat.uniforms.uH.value=this.frameTex}e.rarity!==this.backRarity&&(this.backRarity=e.rarity,this.backTex?.dispose(),this.backTex=hi(Av(e.rarity)),this.backTex.anisotropy=8,this.backMat.uniforms.uH.value=this.backTex);const r=this.frameMat.uniforms,s=xa(Gv[e.rarity]);r.uMat.value=qv[e.material],r.uTint.value.set(...s),r.uFoilCol.value.set(...xa(e.material==="matte"&&(e.rarity==="N"||e.rarity==="R")?[.9,.78,.55]:Hv[e.rarity])),r.uGold.value=t.gold?1:0,r.uBurn.value=t.burn?1:0,r.uFoil.value=t.foil?1:0,r.uSweep.value=t.sweep?1:0,r.uDisp.value=t.dispersion?1:0,r.uRuneCol.value.set(...Vv[e.element]),r.uFoilType.value=Xv[e.foilPattern];const a={stars:[.55,.35],ice:[-.5,.3],scales:[.5,-.35],waves:[-.45,-.3],guilloche:[.4,.4]}[e.foilPattern];r.uFoilAngle.value.set(...a),this.edgeMat.uniforms.uTint.value.set(...xa({SSR:[1,.8,.48],SR:[.96,.83,.7],R:[.84,.86,.9],N:[.6,.6,.62]}[e.rarity]||[.8,.8,.8])),this.wallMat?.uniforms.uTint.value.copy(this.edgeMat.uniforms.uTint.value);const o=t.breakout?.075:.02;r.uLift.value=t.breakout?o+.03:0;const l=this.glassMat.uniforms;if(l.uGlass.value=t.glass?1:0,l.uFoil.value=t.foil?e.material==="holo"?1:.6:0,l.uSweep.value=t.sweep?1:0,l.uDisp.value=t.dispersion?1:0,l.uFrost.value=e.element==="ice"?1:0,l.uHolo.value=e.material==="holo"?1:0,l.uRain=l.uRain||this.U.uRain,this.U.uRain.value=e.weather==="rain"?1:0,this.U.uElem.value=Wv[e.element],this.U.uDof.value=t.dof&&(!this.art||this.art.box)?1:0,this.U.uShadowOn.value=t.shadow?1:0,this.U.uDaynight.value=t.daynight?1:0,this.backdrop.material.uniforms.uCol.value.set(...{none:[.3,.29,.28],fire:[.36,.28,.23],water:[.25,.28,.31],thunder:[.28,.27,.31],ice:[.27,.29,.32]}[e.element]),this.subjMats){const c=this.tier.shells;this.subjMats.forEach(u=>{const p=u.uniforms;p.uPush.value=o,p.uSway.value=t.sway?1:0,p.uRim.value=t.rim?1:0,p.uShellStep.value=(c>=6?.036:c>=3?.03:.022)/c,p.uEyeOn.value=t.eyes&&this.eyes?1:0,this.eyes&&this.eyes.forEach((x,m)=>p.uEyes.value[m].set(...x))}),this.shellMeshes.forEach(u=>u.visible=!!t.thick),this.breakMesh.visible=!!t.breakout,this.bgMat.uniforms.uSubjZ.value=this.subjZ+o,this.beams.forEach(u=>u.visible=!0),this.beamOn=!!t.beam,this.dust.visible=!!t.dust;const h={none:-1,fire:1,water:2,ice:3,thunder:4}[e.element];this.fxPts.visible=h>0;const d=this.fxPts.material.uniforms;d.uMode.value=Math.max(h,0),d.uSize.value={1:5,2:13,3:9,4:7}[h]||6,d.uCol.value.set(...{2:[.7,.9,1.2],3:[1.3,1.4,1.6]}[h]||[1,1,1]),d.uInt.value=h===2?.45:h===1?.5:h===4?.55:.6;const f={1:.32,2:.1,3:.3,4:.18}[h]||0;this.fxPts.geometry.setDrawRange(0,Math.round(this.tier.fx*f))}this.embers.visible=!!t.burn,this.ripplesOn=!!t.ripple,this.bloomBase=e.rarity==="SSR"?.18:.13}addRipple(e,t){if(!this.ripplesOn||this.flipT>.5)return!1;const n=this.canvas.getBoundingClientRect(),r=new ce((e-n.left)/n.width*2-1,-((t-n.top)/n.height*2-1)),s=new id;s.setFromCamera(r,this.camera);const a=this.card.matrixWorld.clone().invert(),o=s.ray.origin.clone().applyMatrix4(a),l=s.ray.direction.clone().transformDirection(a);if(Math.abs(l.z)<1e-4)return!1;const c=-o.z/l.z,h=o.add(l.multiplyScalar(c)),d=h.x/Kt+.5,f=h.y/$t+.5;return d<0||d>1||f<0||f>1?!1:(this.ripples.push(new gt(d,f,this.time,1)),this.ripples.length>4&&this.ripples.shift(),this.ripples.forEach((u,p)=>this.U.uRip.value[p].copy(u)),!0)}flip(){this.flipTarget=this.flipTarget?0:1}play({intro:e=!1,fade:t=!1,onMid:n=null,onEnd:r=null}={}){this.deal={t:0,dur:e?t?2.3:1.5:1.35,intro:e,fade:t,onMid:n,onEnd:r,midDone:!n}}setCamEnv(e){this.U.uCamTex.value=e||this.blank,this.U.uCamOn.value=e?1:0}frame(e,t){if(this.insetT&&this.inset&&(Math.abs(this.inset[0]-this.insetT[0])>.3||Math.abs(this.inset[1]-this.insetT[1])>.3)){const _=Math.min(1,e*9);this.inset[0]+=(this.insetT[0]-this.inset[0])*_,this.inset[1]+=(this.insetT[1]-this.inset[1])*_,this.applyView()}this.time+=e;const n=this.time;this.U.uTime.value=n,this.tilt.copy(t);const r=this.cfg;if(!r)return;const s=this.flipTarget;this.flipT+=(s-this.flipT)*(1-Math.exp(-e*5));const a=this.flipT,o=Math.sin(Math.PI*a)*.12;let l=0,c=0,h=0,d=0,f=0;const u=this.deal;if(u){u.t+=Math.max(0,Math.min(e,this.dealClamp||1/30));const _=Math.min(1,u.t/u.dur);let E;if(u.intro){const B=1-Math.pow(1-_,4);l=-(1-B)*Math.PI,h=-(1-B)*.32,c=-(1-B)*1.1,this.introK=u.fade?sn.smoothstep(_,0,.6):1,E=(_-.5)/.5}else l=(_<.5?8*_**4:1-8*(1-_)**4)*Math.PI*2,c=Math.sin(Math.PI*_)*.3,!u.midDone&&_>=.5&&(u.midDone=!0,u.onMid?.()),E=(_-.62)/.38;if(E>0&&E<1?(this.U.uShine.value=-.95+E*1.9,d=Math.sin(Math.PI*E)):this.U.uShine.value=-9,f=Math.sin(Math.PI*Math.min(1,_*1.15))**2,_>=1){this.deal=null,this.U.uShine.value=-9,this.introK=1;const B=u.onEnd;B?.()}}this.renderer.toneMappingExposure=.03+.97*this.introK**1.4,this.backdrop.material.uniforms.uPulse.value=f*.6,this.bloom&&(this.bloom.strength=this.bloomBase+d*.22),this.card.rotation.set(-t.y*Ac,t.x*Ac+a*Math.PI+l,0),this.card.position.set(0,h,o+c),this.card.updateMatrixWorld();const p=new k(-.5-t.x*.55,.72+t.y*.45,.95).normalize();this.U.uLightW.value.copy(p);const x=this.card.quaternion.clone().invert();this.U.uLightL.value.copy(p).applyQuaternion(x),this.U.uViewL.value.copy(this.camera.position).sub(this.card.position).normalize().applyQuaternion(x);const m=r.fx.daynight?sn.smoothstep(t.x,.18,.95):0,g=Math.pow(Math.max(0,1-Math.abs(m-.5)*2.1),.8),y=sn.smoothstep(m,.55,1);this.U.uDusk.value=g,this.U.uNight.value=y;const T=(_,E,B)=>_.map((C,N)=>C+(E[N]-C)*B);let b=T([1.08,1.03,.95],[1.25,.78,.48],g);b=T(b,[.32,.42,.78],y);let A=T([.66,.7,.8],[.55,.42,.52],g);A=T(A,[.14,.18,.32],y),this.U.uLightCol.value.set(...b),this.U.uAmbCol.value.set(...A);const w=r.fx.runes?Math.max(y,this.camDark):0;if(this.frameMat.uniforms.uGlow.value=w,this.U.uFocus.value=sn.smoothstep(t.length(),.12,.65),this.beams){const _=T(T([1,.92,.75],[1.3,.62,.3],g),[.45,.6,1.1],y),E=this.beamOn?.11+g*.08-y*.04:0;this.beams.forEach(B=>{B.uniforms.uCol.value.set(..._),B.uniforms.uInt.value=E}),this.dust.material.uniforms.uCol.value.set(..._.map(B=>B*.42)),this.bokeh?.material.uniforms.uCol.value.set(..._.map(B=>B*.022))}if(r.element==="thunder"&&this.bolt){n>this.nextBolt&&(this.strike(),this.nextBolt=n+2.2+Math.random()*3);const _=n-(this.boltT??-9),E=_<.45?Math.exp(-_*9)+(_>.12?.7*Math.exp(-(_-.12)*14):0):0;this.boltMat.uniforms.uInt.value=E*1.4,this.U.uFlash.value=E*.5}else this.boltMat&&(this.boltMat.uniforms.uInt.value=0),this.U.uFlash.value=0;if(this.video&&this.texs?.art&&(this.texs.art.needsUpdate=!0),this.renderer.info.autoReset=!0,this.composer.render(e),this.autoQ&&e>0&&e<.5&&(this.ft.push(e),this.ft.length>=120)){const _=this.ft.slice(30).reduce((E,B)=>E+B,0)/(this.ft.length-30);this.ft=[],_>1/40&&this.tierName!=="low"&&(this.setQuality(this.tierName==="high"?"mid":"low"),this.applyConfig(this.cfg),this.onTier?.(this.tierName))}}}class Qv{constructor(e,{onTap:t}={}){this.el=e,this.target=new ce,this.value=new ce,this.gyro=!1,this.gyroBase=null,this.gyroRaw=new ce,this.lastInput=-10,this.drag=null,this.onTap=t,this.override=null,e.addEventListener("pointermove",n=>this.move(n)),e.addEventListener("pointerdown",n=>this.down(n)),window.addEventListener("pointerup",n=>this.up(n)),window.addEventListener("pointercancel",()=>{this.drag=null}),e.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&(this.lastInput=performance.now()/1e3-1.2)})}now(){return performance.now()/1e3}move(e){const t=this.el.getBoundingClientRect();if(e.pointerType==="mouse"){if(this.gyro)return;const n=(e.clientX-t.left)/t.width*2-1,r=(e.clientY-t.top)/t.height*2-1;this.target.set(sn.clamp(n*1.25,-1,1),sn.clamp(-r*1.25,-1,1)),this.lastInput=this.now()}else if(this.drag&&this.drag.id===e.pointerId){const n=(e.clientX-this.drag.x)/Math.min(t.width,420),r=(e.clientY-this.drag.y)/Math.min(t.height,520);Math.hypot(e.clientX-this.drag.x,e.clientY-this.drag.y)>8&&(this.drag.moved=!0),this.target.set(sn.clamp(this.drag.tx+n*2.6,-1,1),sn.clamp(this.drag.ty-r*2.2,-1,1)),this.lastInput=this.now()}}down(e){e.pointerType!=="mouse"?this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,tx:this.target.x,ty:this.target.y,moved:!1,t:this.now()}:this.onTap?.(e.clientX,e.clientY)}up(e){this.drag&&this.drag.id===e.pointerId&&(!this.drag.moved&&this.now()-this.drag.t<.4&&this.onTap?.(e.clientX,e.clientY),this.drag=null,this.lastInput=this.now())}async enableGyro(){try{const e=window.DeviceOrientationEvent;if(!e)return"none";if(typeof e.requestPermission=="function"&&await e.requestPermission()!=="granted")return"denied";let t=!1;return window.addEventListener("deviceorientation",n=>{n.beta!=null&&(t=!0,this.onOrient(n))}),await new Promise(n=>setTimeout(n,900)),t?(this.gyro=!0,"ok"):"none"}catch{return"denied"}}onOrient(e){let t=e.beta,n=e.gamma;const r=screen.orientation&&screen.orientation.angle||window.orientation||0;let s=n,a=t;r===90?(s=t,a=-n):r===-90||r===270?(s=-t,a=n):r===180&&(s=-n,a=-t),this.gyroRaw.set(s,a),this.gyroBase||(this.gyroBase=new ce(s,a)),this.gyro=!0}recenter(){this.gyroBase&&this.gyroBase.copy(this.gyroRaw)}update(e){const t=this.now();if(this.override)return this.value.copy(this.override),this.value;if(this.gyro&&this.gyroBase&&!this.drag){let a=this.gyroRaw.x-this.gyroBase.x,o=this.gyroRaw.y-this.gyroBase.y;a>180&&(a-=360),a<-180&&(a+=360),this.gyroBase.x+=a*Math.min(1,e*.18),this.gyroBase.y+=o*Math.min(1,e*.18),this.target.set(sn.clamp(a/24,-1,1),sn.clamp(-o/24,-1,1)),this.lastInput=t}const n=t-this.lastInput,r=this.target.clone();if(n>2.5){const a=Math.min(1,(n-2.5)/2),o=Math.sin(t*.45)*.55+Math.sin(t*.17)*.2,l=Math.sin(t*.31+1)*.4;r.lerp(new ce(o,l),a),!this.gyro&&!this.drag&&this.target.lerp(new ce,Math.min(1,e*.5))}const s=1-Math.exp(-e*(this.gyro?9:7));return this.value.lerp(r,s),this.value}}const jv="modulepreload",e_=function(i,e){return new URL(i,e).href},Cc={},t_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");r=a(t.map(h=>{if(h=e_(h,n),h in Cc)return;Cc[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(!!n)for(let x=o.length-1;x>=0;x--){const m=o[x];if(m.href===h&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":jv,d||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),d)return new Promise((x,m)=>{p.addEventListener("load",x),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};class n_{constructor(){this.stream=null,this.video=null,this.tex=null,this.dark=0,this.c=document.createElement("canvas"),this.c.width=16,this.c.height=12,this.t=0}async start(){this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:320},height:{ideal:240}},audio:!1});const e=document.createElement("video");return e.playsInline=!0,e.muted=!0,e.srcObject=this.stream,await e.play(),this.video=e,this.tex=new su(e),this.tex.colorSpace=Ht,this.tex}stop(){this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,this.tex?.dispose(),this.tex=null,this.video=null,this.dark=0}update(e){if(!this.video)return 0;if(this.t+=e,this.t<.5)return this.dark;this.t=0;const t=this.c.getContext("2d",{willReadFrequently:!0});t.drawImage(this.video,0,0,16,12);const n=t.getImageData(0,0,16,12).data;let r=0;for(let o=0;o<n.length;o+=4)r+=n[o]*.3+n[o+1]*.59+n[o+2]*.11;const s=r/(n.length/4)/255,a=sn.smoothstep(.28,.08,s);return this.dark+=(a-this.dark)*.4,this.dark}}let Sa=null;async function i_(i){try{if(!Sa){const{FaceLandmarker:o,FilesetResolver:l}=await t_(async()=>{const{FaceLandmarker:h,FilesetResolver:d}=await import("./vision_bundle-CKGAa5ud.js");return{FaceLandmarker:h,FilesetResolver:d}},[],import.meta.url),c=await l.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm");Sa=await o.createFromOptions(c,{baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",delegate:"CPU"},runningMode:"IMAGE",numFaces:1})}const t=Sa.detect(i).faceLandmarks?.[0];if(!t||t.length<478)return null;const n=(o,l,c,h,d)=>{const f=Math.hypot(t[l].x-t[c].x,t[l].y-t[c].y),u=Math.abs(t[h].y-t[d].y);return f<.012?null:[t[o].x,1-t[o].y,f*.42,Math.max(u*.9,f*.22*(i.width/i.height))]},r=n(468,33,133,159,145),s=n(473,362,263,386,374),a=[r,s].filter(Boolean);for(;a.length<2;)a.push([0,0,0,0]);return a[0][2]?a:null}catch(e){return console.warn("眼睛识别不可用",e),null}}const on={rarity:{label:"稀有度",items:[["N","N 普通"],["R","R 稀有"],["SR","SR 史诗"],["SSR","SSR 传说"]],w:[50,30,15,5]},material:{label:"材质",items:[["matte","黑金"],["holo","珠光"],["metal","古金拉丝"],["crystal","水晶"]]},style:{label:"卡框",items:[["classic","古典"],["scifi","科幻"],["minimal","极简"]]},element:{label:"元素",items:[["none","无"],["fire","火"],["water","水"],["thunder","雷"],["ice","冰"]]},foilPattern:{label:"暗纹",items:[["guilloche","扭索纹"],["waves","波纹"],["stars","星空"],["ice","碎冰"],["scales","鳞片"]]},weather:{label:"天气",items:[["clear","晴"],["rain","雨"]],w:[85,15]}},As=[["breakout","破框而出"],["thick","人物厚度"],["shadow","真实投影"],["rim","轮廓光"],["dof","背景虚化"],["daynight","倾斜换时间"],["beam","体积光"],["dust","浮尘"],["sway","微动"],["eyes","眼睛跟随"],["glass","玻璃覆膜"],["sweep","扫光"],["foil","隐纹"],["dispersion","虹彩色散"],["gold","金丝镶嵌"],["runes","夜光符文"],["burn","燃烧边缘"],["ripple","触摸涟漪"]],r_={fire:"炎焰赤烬煌",water:"澜潮汐渊漪",thunder:"雷霆震鸣电",ice:"霜雪凛晶寒",none:"星月光风灵"},s_=["守望者","旅人","歌者","行者","骑士","巫女","猎手","使徒","君王","信使","游侠","织梦者"],a_={fire:["以余烬为誓，于黎明前点燃最后一盏灯。","火光所至之处，阴影无处藏身。","心跳与烈焰同频，从不退后半步。"],water:["潮起时归来，潮落时远行。","深海的回声里，藏着失落之城的名字。","一滴雨，也能映出整片天空。"],thunder:["云层之上，雷霆为它让路。","一瞬的光，劈开千年的夜。","当天空低吼，便是它启程的号角。"],ice:["沉睡于永冬之境，呼吸皆成霜花。","冰封的不是时间，是不愿醒来的梦。","寒光一闪，万物静默。"],none:["在星与星之间，独自守望。","风经过的地方，都留下了它的名字。","看见它的人，会记住那一瞬的光。"]},Iu={N:999,R:500,SR:200,SSR:50},o_={N:[800,1500],R:[1400,2200],SR:[2100,2900],SSR:[2800,4e3]},l_=[["rarity","稀有度"],["material","材质"],["style","卡框"],["element","元素"],["foilPattern","暗纹"],["weather","天气"],["text","名字和描述"],["stats","攻守数值"],["fx","特效组合"]],Gi=i=>i[Math.floor(Math.random()*i.length)],Ii=(i,e)=>{if(!e)return Gi(i)[0];let t=e.reduce((r,s)=>r+s,0),n=Math.random()*t;for(let r=0;r<i.length;r++)if(n-=e[r],n<=0)return i[r][0];return i[0][0]},Pc=i=>{const[e,t]=o_[i];return e+Math.round(Math.random()*(t-e)/50)*50},Ui=(i,e)=>on[i].items.find(t=>t[0]===e)?.[1]||e;function c_(i){return Gi([...r_[i]])+Gi(["翼","影","羽","歌","刃","瞳","冠","魂"])+"·"+Gi(s_)}function u_(i){const e=s=>Math.random()<s,t={breakout:i==="SSR"||i==="SR"&&e(.4),burn:i==="SSR"&&e(.08),thick:!0,shadow:!0,rim:!0,dof:!0,sway:!0,eyes:!0,glass:!0,ripple:!0,sweep:e(.7),daynight:!1,beam:!1,dust:!1,foil:!1,dispersion:!1,gold:!1,runes:!1},n=["foil","foil","gold","gold","dust","beam","runes","dispersion"],r={N:e(.5)?1:0,R:1,SR:e(.5)?2:1,SSR:2}[i];for(let s=0;s<r;s++)t[Gi(n)]=!0;return t}const ft={mode:"random",locks:new Set,cfg:{rarity:"SSR",material:"matte",style:"classic",element:"none",foilPattern:"guilloche",weather:"clear",name:"永夜·不归",desc:"有些故事，只在夜里发生。",atk:3200,def:2650,serial:"No.007 / 050",fx:Object.fromEntries(As.map(([i])=>[i,!0]))}};Object.assign(ft.cfg.fx,{burn:!1,dust:!1,beam:!1,daynight:!1,runes:!1,dispersion:!1});function Uu(i=!1){const e=ft.cfg,t=i?new Set:ft.locks;t.has("rarity")||(e.rarity=Ii(on.rarity.items,on.rarity.w)),t.has("material")||(e.material=Ii(on.material.items,[32,28,25,15])),t.has("style")||(e.style=Ii(on.style.items)),t.has("element")||(e.element=Ii(on.element.items,[44,14,14,14,14])),t.has("foilPattern")||(e.foilPattern=Ii(on.foilPattern.items,[36,22,16,13,13])),t.has("weather")||(e.weather=Ii(on.weather.items,on.weather.w)),t.has("text")||(e.name=c_(e.element),e.desc=Gi(a_[e.element])),t.has("stats")||(e.atk=Pc(e.rarity),e.def=Pc(e.rarity));const n=Iu[e.rarity];e.serial=`No.${String(1+Math.floor(Math.random()*n)).padStart(3,"0")} / ${String(n).padStart(3,"0")}`,t.has("fx")||(e.fx=u_(e.rarity))}const nt=(i,e=document)=>e.querySelector(i),Lc={lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',unlock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 7.7-1.5"/></svg>'},h_=nt("#c");let Ke;try{Ke=new Jv(h_)}catch(i){throw console.error(i),nt("#busy").classList.add("on"),nt("#busy").classList.remove("spin"),nt("#busyTxt").textContent="这个浏览器没法开启 3D 显示（WebGL）。换 Chrome、Safari 或 Edge 的最新版再打开试试。",window.__nogl=1,i}{const i=nt("#ver"),e=()=>{i&&(i.textContent=`版本 12-12 20:11 · ${{high:"高画质",mid:"标准画质",low:"省电画质"}[Ke.tierName]||""}${Ke.vtfOK===!1?" · 兼容模式":""}`)};e(),setInterval(e,3e3)}Ke.insetFn=()=>{const i=window.innerHeight;let e=i;for(const r of[nt(".dock .actions"),nt(".dock .caption")]){if(!r||!r.offsetHeight)continue;const s=parseFloat((getComputedStyle(r).translate||"").split(" ")[1])||0;e=Math.min(e,r.getBoundingClientRect().top-s)}const t=document.body.classList.contains("open"),n=window.innerWidth>=900;if(t&&!n){const r=nt(".panel");e=Math.min(e,i-(parseFloat(getComputedStyle(r).bottom)||0)-r.offsetHeight)}return[Math.max(0,i-e+12),t&&n?420:0]};new MutationObserver(()=>{Ke.insetT=Ke.insetFn()}).observe(document.body,{attributes:!0,attributeFilter:["class"]});Ke.resize();const ti=new Qv(nt("#stage"),{onTap:(i,e)=>Ke.addRipple(i,e)}),ds=new n_;let lr=null,So=null,Rs=!1;function f_(){const i=nt("#locks");i.innerHTML=l_.map(([r,s])=>`<button class="lockrow" data-k="${r}"><span class="lk-n">${s}</span><span class="lk-v"></span><span class="lk-i"></span></button>`).join(""),i.querySelectorAll(".lockrow").forEach(r=>r.onclick=()=>{const s=r.dataset.k;ft.locks.has(s)?ft.locks.delete(s):ft.locks.add(s),Os()});const e=nt("#custom");let t="";for(const r in on)t+=`<div class="grp"><div class="gl">${on[r].label}</div><div class="seg" data-k="${r}">${on[r].items.map(([s,a])=>`<button data-v="${s}">${a}</button>`).join("")}</div></div>`;t+=`<div class="grp"><div class="gl">文字</div><div class="txt">
    <label><span>名字</span><input id="t-name" maxlength="9"></label>
    <label class="wide"><span>描述</span><input id="t-desc" maxlength="36"></label>
    <label><span>攻</span><input id="t-atk" type="number" inputmode="numeric" min="0" max="9999" step="50"></label>
    <label><span>守</span><input id="t-def" type="number" inputmode="numeric" min="0" max="9999" step="50"></label></div></div>`,t+=`<div class="grp"><div class="gl">特效</div><div class="fxg">${As.map(([r,s])=>`<button data-fx="${r}">${s}</button>`).join("")}</div></div>`,e.innerHTML=t,e.querySelectorAll(".seg").forEach(r=>r.querySelectorAll("button").forEach(s=>s.onclick=()=>{const a=r.dataset.k;if(ft.cfg[a]=s.dataset.v,a==="rarity"){const o=Iu[s.dataset.v];ft.cfg.serial=`No.${String(1+Math.floor(Math.random()*o)).padStart(3,"0")} / ${String(o).padStart(3,"0")}`}ft.locks.add(a==="name"?"text":a),_i()})),e.querySelectorAll("[data-fx]").forEach(r=>r.onclick=()=>{const s=r.dataset.fx;ft.cfg.fx[s]=!ft.cfg.fx[s],ft.locks.add("fx"),_i()});const n=(r,s,a)=>{const o=nt(r);o.oninput=()=>{ft.cfg[s]=a?Math.max(0,Math.min(9999,parseInt(o.value||"0",10))):o.value.trim()||" ",ft.locks.add(a?"stats":"text"),m_()}};n("#t-name","name"),n("#t-desc","desc"),n("#t-atk","atk",!0),n("#t-def","def",!0)}const Fu={SSR:"传说",SR:"史诗",R:"稀有",N:"普通"};function d_(i){let e=[...i].reduce((s,a)=>s*31+a.charCodeAt(0)|0,7),t=0,n="";const r=()=>(e=e*1103515245+12345|0,(e>>>16&32767)/32767);for(;t<118;){const s=r()<.6?1:r()<.7?2:3;n+=`<rect x="${t}" y="0" width="${s*.9}" height="22"/>`,t+=s+(r()<.6?1.2:2.4)}return n}function Os(){const i=ft.cfg;document.body.dataset.mode=ft.mode,document.querySelectorAll(".tab").forEach(n=>n.classList.toggle("on",n.dataset.m===ft.mode));const e={rarity:Ui("rarity",i.rarity),material:Ui("material",i.material),style:Ui("style",i.style),element:Ui("element",i.element),foilPattern:Ui("foilPattern",i.foilPattern),weather:Ui("weather",i.weather),text:i.name,stats:`攻 ${i.atk} · 守 ${i.def}`,fx:`${As.filter(([n])=>i.fx[n]).length} / ${As.length} 种`};document.querySelectorAll(".lockrow").forEach(n=>{const r=n.dataset.k,s=ft.locks.has(r);n.classList.toggle("locked",s),n.querySelector(".lk-v").textContent=e[r],n.querySelector(".lk-i").innerHTML=s?Lc.lock:Lc.unlock}),document.querySelectorAll("#custom .seg").forEach(n=>n.querySelectorAll("button").forEach(r=>r.classList.toggle("on",ft.cfg[n.dataset.k]===r.dataset.v))),document.querySelectorAll("#custom [data-fx]").forEach(n=>n.classList.toggle("on",!!i.fx[n.dataset.fx]));const t=(n,r)=>{const s=nt(n);document.activeElement!==s&&(s.value=r)};t("#t-name",i.name),t("#t-desc",i.desc),t("#t-atk",i.atk),t("#t-def",i.def),nt("#rollBtn .rb-sub").textContent=ft.locks.size?`已锁定 ${ft.locks.size} 项`:"全部随机",nt("#rarityBadge").textContent=i.rarity,document.body.dataset.r=i.rarity,nt("#serialTxt").textContent=i.serial,nt("#lhGrade").textContent=i.rarity,nt("#lhWord").textContent=Fu[i.rarity],nt("#lhName").textContent=i.name,nt("#lhSerial").textContent=i.serial,nt("#lhBar").innerHTML=d_(i.serial+i.name)}async function p_(i){if(!document.fonts)return;const e=i+"攻守No.0123456789/·",t=[document.fonts.load('900 64px "Noto Serif SC"',e),document.fonts.load('500 31px "Noto Serif SC"',e),document.fonts.load('700 44px "Cinzel"',"ATKDEF0123456789No./ ")];await Promise.race([Promise.allSettled(t),new Promise(n=>setTimeout(n,2500))])}let Dc=0,Nc=0;function m_(){clearTimeout(Dc),Dc=setTimeout(_i,220),Os()}async function _i(){const i=++Nc;Os();const e=ft.cfg;await p_(e.name+e.desc),i===Nc&&(Ke.applyConfig(structuredClone(e)),g_())}async function g_(){if(!ft.cfg.fx.eyes||!lr||So===lr)return;const i=lr;So=i;const e=await i_(i.res.art);i===lr&&(Ke.eyes=e,e&&Ke.applyConfig(Ke.cfg))}const yr=nt("#busy"),v_=nt("#busyTxt"),__=nt("#ringFg");function ni(i,e=null){yr.classList.add("on"),v_.textContent=i,__.style.strokeDashoffset=e==null?0:(1-e)*163,yr.classList.toggle("spin",e==null)}async function br(i,e={}){Rs=!0;const t={};try{const n=await zv(i,{depth:e.depth,matte:e.matte,onStage:(r,s,a)=>{if(r==="download"||r==="download2"){t[r]={p:s,t:a||t[r]?.t||0};const l=t.download||{p:0,t:0},c=t.download2||{p:0,t:0},h=l.t+c.t,d=h?(l.p*l.t+c.p*c.t)/h:(l.p+c.p)/2;if(d<.999){ni(`第一次使用，正在下载识别模型 ${Math.round(d*100)}%${h?`（约 ${Math.round(h/1048576)}MB，之后不用再下）`:""}`,d);return}}Object.values(t).some(l=>l.p<.999)||(r==="depth"?ni("正在分析远近关系"):r==="mask"?ni("正在把人物和背景分开"):r==="fill"&&ni("正在补全人物后面的背景"))}});lr={res:n},So=null,Ke.eyes=null,Ke.setArt(n,{video:e.video||null,xf:e.xf||[1,1,0,0]}),await _i(),e.silent||Ke.play({intro:!0,onEnd:()=>Zo(ft.cfg.rarity)}),n.depthSource==="quick"&&!e.depth&&Rn("立体分析模型没能加载，先用了简化的深度，网络好时再传一次会更立体")}catch(n){console.error(n),Rn("这张图没能处理好，换一张试试")}yr.classList.remove("on"),Rs=!1}async function qo(i){if(!i||Rs)return;if(Ke.flipTarget&&Ke.flip(),i.type.startsWith("video/")){const n=document.createElement("video");if(n.muted=!0,n.loop=!0,n.playsInline=!0,n.setAttribute("playsinline",""),n.crossOrigin="anonymous",n.src=URL.createObjectURL(i),ni("正在读取视频"),await new Promise((a,o)=>{n.onloadeddata=a,n.onerror=o}).catch(()=>null),!n.videoWidth){yr.classList.remove("on"),Rn("这个视频格式浏览器打不开，换成 MP4 试试");return}n.currentTime=Math.min(.1,(n.duration||1)/2),await new Promise(a=>{n.onseeked=a,setTimeout(a,800)});const{canvas:r,xf:s}=Cv(n,n.videoWidth,n.videoHeight,Yt,Zt);await br(r,{video:n,xf:s}),n.play().catch(()=>{});return}ni("正在读取图片");let e;try{e=await createImageBitmap(i,{imageOrientation:"from-image"})}catch{try{const n=new Image;n.src=URL.createObjectURL(i),await n.decode(),e=n}catch{yr.classList.remove("on"),Rn("这张图片打不开，换一张试试");return}}const{canvas:t}=ws(e,e.width||e.naturalWidth,e.height||e.naturalHeight);await br(t)}let Ic=0;function Rn(i){const e=nt("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(Ic),Ic=setTimeout(()=>e.classList.remove("on"),4200)}f_();nt("#file").onchange=i=>{qo(i.target.files[0]),i.target.value=""};nt("#upBtn").onclick=()=>nt("#file").click();nt("#rollBtn").onclick=()=>{Rs||Ke.deal&&!Ke.deal.intro&&!Ke.deal.midDone||(Ke.flipTarget&&(Ke.flip(),nt("#flipBtn").classList.remove("on")),Uu(),x_(),Ou(),Ke.play({onMid:()=>_i(),onEnd:()=>Zo(ft.cfg.rarity)}))};document.querySelectorAll(".tab").forEach(i=>i.onclick=()=>{ft.mode=i.dataset.m,Os()});nt("#flipBtn").onclick=()=>{Ke.flip(),nt("#flipBtn").classList.toggle("on",!!Ke.flipTarget)};nt("#sheetHandle").onclick=()=>document.body.classList.toggle("open");const ps=nt("#gyroBtn");matchMedia("(pointer: coarse)").matches&&"DeviceOrientationEvent"in window&&(ps.hidden=!1);ps.onclick=async()=>{if(ti.gyro){ti.recenter(),Rn("已把现在的角度设为正面");return}const i=await ti.enableGyro();i==="ok"?(ps.classList.add("on"),ps.querySelector("span").textContent="回正",Rn("转动手机看看，点“回正”可以重设正面角度")):Rn(i==="denied"?"没有拿到体感权限，可以用手指拖动卡片来倾斜":"这台设备没有体感数据，可以用手指拖动卡片来倾斜")};const ms=nt("#camBtn");navigator.mediaDevices?.getUserMedia||(ms.hidden=!0);ms.onclick=async()=>{if(ds.stream){ds.stop(),Ke.setCamEnv(null),ms.classList.remove("on");return}try{const i=await ds.start();Ke.setCamEnv(i),ms.classList.add("on"),Rn("金属边框会映出你身边的环境，画面只在本机使用，不上传不保存")}catch{Rn("没有拿到摄像头权限，镜面反射没打开")}};const Yo=nt("#stage");Yo.addEventListener("dragover",i=>{i.preventDefault(),document.body.classList.add("drag")});Yo.addEventListener("dragleave",()=>document.body.classList.remove("drag"));Yo.addEventListener("drop",i=>{i.preventDefault(),document.body.classList.remove("drag"),qo(i.dataTransfer.files[0])});let Uc=0;function Zo(i){if(i!=="SSR"&&i!=="SR")return;const e=nt("#reveal");e.dataset.r=i,e.querySelector(".rv-r").textContent=i,e.querySelector(".rv-s").textContent=Fu[i],e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),clearTimeout(Uc),Uc=setTimeout(()=>e.classList.remove("on"),2600)}function Ou(){document.body.classList.add("hinted")}["pointermove","touchstart","deviceorientation"].forEach(i=>window.addEventListener(i,()=>setTimeout(Ou,1800),{once:!0,passive:!0}));function x_(){const i=nt("#rollBtn");i.classList.remove("pulse"),i.offsetWidth,i.classList.add("pulse")}Ke.onTier=i=>console.info("画质自动调整为",i);let pr=performance.now(),Bu=!1,zu=!1;function ku(i){const e=Math.max(0,Math.min(.05,(i-pr)/1e3));pr=Math.max(pr,i),!Bu&&!zu&&(Ke.camDark=ds.update(e),Ke.frame(e,ti.update(e))),requestAnimationFrame(ku)}document.addEventListener("visibilitychange",()=>{Bu=document.hidden,pr=performance.now()});window.__debug={scene:Ke,state:ft,input:ti,ready:!1,setTilt(i,e){ti.override=new ce(i,e)},set(i){const e={...ft.cfg.fx,...i.fx||{}};return Object.assign(ft.cfg,i),ft.cfg.fx=e,_i()},roll(){return Uu(!0),_i()},manual(i=!0){zu=i,Ke.autoQ=!i,Ke.dealClamp=i?10:1/30},finish(){Ke.deal&&(Ke.deal.t=Ke.deal.dur,Ke.frame(1e-4,ti.update(1e-4)))},advance(i,e=1){for(let t=0;t<e;t++){const n=i/e;Ke.frame(n,ti.update(n))}},quality(i){Ke.setQuality(i),Ke.applyConfig(Ke.cfg)},useArt:br,onFile:qo};(async()=>{ni("正在准备");try{document.fonts&&await Promise.race([document.fonts.ready,new Promise(e=>setTimeout(e,2500))]);const i=e=>new Promise((t,n)=>{const r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e});try{const[e,t,n]=await Promise.all([i("./showcase.jpg"),i("./showcase_m.png"),i("./showcase_d.png")]),r=.035,s=Pv(t,n,r);await br(ws(e,e.naturalWidth,e.naturalHeight,{shift:r}).canvas,{...s,silent:!0})}catch{const t=Rv(Yt,Zt);await br(t.canvas,{depth:{d:t.depth,w:t.w,h:t.h},silent:!0})}}catch(i){console.error(i),ni("出了点问题："+(i&&i.message||i));return}window.__debug.ready=!0,Ke.introK=0,Ke.play({intro:!0,fade:!0,onEnd:()=>Zo(ft.cfg.rarity)}),document.body.classList.add("ready"),pr=performance.now(),requestAnimationFrame(ku)})();
