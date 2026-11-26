var fd=Object.defineProperty;var pd=s=>{throw TypeError(s)};var md=(s,e,t)=>e in s?fd(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var k=(s,e,t)=>md(s,typeof e!="symbol"?e+"":e,t);var is=(s,e,t)=>e.has(s)?pd("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(s):e.set(s,t);function gd(s,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const i in n)if(i!=="default"&&!(i in s)){const r=Object.getOwnPropertyDescriptor(n,i);r&&Object.defineProperty(s,i,r.get?r:{enumerable:!0,get:()=>n[i]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tc="170",_d=0,Bc=1,vd=2,bh=1,wh=2,Cn=3,$n=0,Vt=1,mn=2,Vn=0,Gi=1,Fc=2,zc=3,Gc=4,xd=5,ci=100,yd=101,Md=102,Sd=103,bd=104,wd=200,Ed=201,Td=202,Cd=203,Zo=204,Ko=205,Ad=206,Rd=207,Pd=208,Ld=209,Id=210,kd=211,Dd=212,Ud=213,Od=214,Jo=0,Qo=1,ea=2,Yi=3,ta=4,na=5,ia=6,sa=7,Eh=0,Nd=1,Bd=2,Wn=0,Fd=1,zd=2,Gd=3,Th=4,Hd=5,Vd=6,Wd=7,Ch=300,$i=301,qi=302,ra=303,oa=304,Wr=306,aa=1e3,ui=1001,ca=1002,Wt=1003,Xd=1004,zs=1005,_n=1006,oo=1007,Gn=1008,Ln=1009,Ah=1010,Rh=1011,Es=1012,nc=1013,di=1014,vn=1015,Is=1016,ic=1017,sc=1018,ji=1020,Ph=35902,Lh=1021,Ih=1022,hn=1023,kh=1024,Dh=1025,Hi=1026,Zi=1027,rc=1028,oc=1029,Uh=1030,ac=1031,cc=1033,xr=33776,yr=33777,Mr=33778,Sr=33779,la=35840,ha=35841,ua=35842,da=35843,fa=36196,pa=37492,ma=37496,ga=37808,_a=37809,va=37810,xa=37811,ya=37812,Ma=37813,Sa=37814,ba=37815,wa=37816,Ea=37817,Ta=37818,Ca=37819,Aa=37820,Ra=37821,br=36492,Pa=36494,La=36495,Oh=36283,Ia=36284,ka=36285,Da=36286,Yd=3200,$d=3201,Nh=0,qd=1,zn="",Zt="srgb",Ji="srgb-linear",Xr="linear",st="srgb",yi=7680,Hc=519,jd=512,Zd=513,Kd=514,Bh=515,Jd=516,Qd=517,ef=518,tf=519,Ua=35044,Vc="300 es",An=2e3,kr=2001;class Qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wc=1234567;const Vi=Math.PI/180,Ts=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function lc(s,e){return(s%e+e)%e}function nf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function sf(s,e,t){return s!==e?(t-s)/(e-s):0}function ys(s,e,t){return(1-t)*s+t*e}function rf(s,e,t,n){return ys(s,e,1-Math.exp(-t*n))}function of(s,e=1){return e-Math.abs(lc(s,e*2)-e)}function af(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function lf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function hf(s,e){return s+Math.random()*(e-s)}function uf(s){return s*(.5-Math.random())}function df(s){s!==void 0&&(Wc=s);let e=Wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ff(s){return s*Vi}function pf(s){return s*Ts}function mf(s){return(s&s-1)===0&&s!==0}function gf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _f(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function vf(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*_,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*_,a*l);break;case"ZYZ":s.set(c*_,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const it={DEG2RAD:Vi,RAD2DEG:Ts,generateUUID:Rn,clamp:At,euclideanModulo:lc,mapLinear:nf,inverseLerp:sf,lerp:ys,damp:rf,pingpong:of,smoothstep:af,smootherstep:cf,randInt:lf,randFloat:hf,randFloatSpread:uf,seededRandom:df,degToRad:ff,radToDeg:pf,isPowerOfTwo:mf,ceilPowerOfTwo:gf,floorPowerOfTwo:_f,setQuaternionFromProperEuler:vf,normalize:nt,denormalize:ln};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,n,i,r,o,a,c,l){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],v=i[0],p=i[3],m=i[6],M=i[1],S=i[4],g=i[7],T=i[2],w=i[5],C=i[8];return r[0]=o*v+a*M+c*T,r[3]=o*p+a*S+c*w,r[6]=o*m+a*g+c*C,r[1]=l*v+h*M+u*T,r[4]=l*p+h*S+u*w,r[7]=l*m+h*g+u*C,r[2]=d*v+f*M+_*T,r[5]=d*p+f*S+_*w,r[8]=d*m+f*g+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,_=t*u+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ao.makeScale(e,t)),this}rotate(e){return this.premultiply(ao.makeRotation(-e)),this}translate(e,t){return this.premultiply(ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new Be;function Fh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xf(){const s=Dr("canvas");return s.style.display="block",s}const Xc={};function _s(s){s in Xc||(Xc[s]=!0,console.warn(s))}function yf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Mf(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sf(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ze={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Xr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Yc=[.64,.33,.3,.6,.15,.06],$c=[.2126,.7152,.0722],qc=[.3127,.329],jc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze.define({[Ji]:{primaries:Yc,whitePoint:qc,transfer:Xr,toXYZ:jc,fromXYZ:Zc,luminanceCoefficients:$c,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:Yc,whitePoint:qc,transfer:st,toXYZ:jc,fromXYZ:Zc,luminanceCoefficients:$c,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});let Mi;class bf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mi===void 0&&(Mi=Dr("canvas")),Mi.width=e.width,Mi.height=e.height;const n=Mi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wf=0;class zh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(co(i[o].image)):r.push(co(i[o]))}else r=co(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function co(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ef=0;class Ut extends Qi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=ui,i=ui,r=_n,o=Gn,a=hn,c=Ln,l=Ut.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Rn(),this.name="",this.source=new zh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case aa:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case aa:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Ch;Ut.DEFAULT_ANISOTROPY=1;class rt{constructor(e=0,t=0,n=0,i=1){rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],_=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,g=(f+1)/2,T=(m+1)/2,w=(h+d)/4,C=(u+v)/4,R=(_+p)/4;return S>g&&S>T?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=C/n):g>T?g<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(g),n=w/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=R/r),this.set(n,i,r,t),this}let M=Math.sqrt((p-_)*(p-_)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tf extends Qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ut(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new zh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends Tf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gh extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cf extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ks{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],_=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==_){let p=1-a;const m=c*d+l*f+h*_+u*v,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const T=Math.sqrt(S),w=Math.atan2(T,m*M);p=Math.sin(p*w)/T,a=Math.sin(a*w)/T}const g=a*M;if(c=c*p+d*g,l=l*p+f*g,h=h*p+_*g,u=u*p+v*g,p===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+h*u+c*f-l*d,e[t+1]=c*_+h*d+l*u-a*f,e[t+2]=l*_+h*f+a*d-c*u,e[t+3]=h*_-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"YZX":this._x=d*h*u+l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u-d*f*_;break;case"XZY":this._x=d*h*u-l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new L,Kc=new ks;class pi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(r,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),Hs.subVectors(this.max,ss),Si.subVectors(e.a,ss),bi.subVectors(e.b,ss),wi.subVectors(e.c,ss),Dn.subVectors(bi,Si),Un.subVectors(wi,bi),ei.subVectors(Si,wi);let t=[0,-Dn.z,Dn.y,0,-Un.z,Un.y,0,-ei.z,ei.y,Dn.z,0,-Dn.x,Un.z,0,-Un.x,ei.z,0,-ei.x,-Dn.y,Dn.x,0,-Un.y,Un.x,0,-ei.y,ei.x,0];return!ho(t,Si,bi,wi,Hs)||(t=[1,0,0,0,1,0,0,0,1],!ho(t,Si,bi,wi,Hs))?!1:(Vs.crossVectors(Dn,Un),t=[Vs.x,Vs.y,Vs.z],ho(t,Si,bi,wi,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Sn=[new L,new L,new L,new L,new L,new L,new L,new L],on=new L,Gs=new pi,Si=new L,bi=new L,wi=new L,Dn=new L,Un=new L,ei=new L,ss=new L,Hs=new L,Vs=new L,ti=new L;function ho(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ti.fromArray(s,r);const a=i.x*Math.abs(ti.x)+i.y*Math.abs(ti.y)+i.z*Math.abs(ti.z),c=e.dot(ti),l=t.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Af=new pi,rs=new L,uo=new L;class mi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Af.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);const t=rs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(uo)),this.expandByPoint(rs.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new L,fo=new L,Ws=new L,On=new L,po=new L,Xs=new L,mo=new L;class Yr{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fo.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),On.copy(this.origin).sub(fo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ws),a=On.dot(this.direction),c=-On.dot(Ws),l=On.lengthSq(),h=Math.abs(1-o*o);let u,d,f,_;if(h>0)if(u=o*c-a,d=o*a-c,_=r*h,u>=0)if(d>=-_)if(d<=_){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fo).addScaledVector(Ws,d),f}intersectSphere(e,t){bn.subVectors(e.center,this.origin);const n=bn.dot(this.direction),i=bn.dot(bn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,i,r){po.subVectors(t,e),Xs.subVectors(n,e),mo.crossVectors(po,Xs);let o=this.direction.dot(mo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);const c=a*this.direction.dot(Xs.crossVectors(On,Xs));if(c<0)return null;const l=a*this.direction.dot(po.cross(On));if(l<0||c+l>o)return null;const h=-a*On.dot(mo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,_,v,p){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,_,v,p)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,_,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=_,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ei.setFromMatrixColumn(e,0).length(),r=1/Ei.setFromMatrixColumn(e,1).length(),o=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,_=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+_*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=_+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,_=l*h,v=l*u;t[0]=d+v*a,t[4]=_*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-_,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,_=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,_=a*h,v=a*u;t[0]=c*h,t[4]=_*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,_=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=_*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+_,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*c,f=o*l,_=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rf,e,Pf)}lookAt(e,t,n){const i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Nn.crossVectors(n,$t),Nn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Nn.crossVectors(n,$t)),Nn.normalize(),Ys.crossVectors($t,Nn),i[0]=Nn.x,i[4]=Ys.x,i[8]=$t.x,i[1]=Nn.y,i[5]=Ys.y,i[9]=$t.y,i[2]=Nn.z,i[6]=Ys.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],v=n[6],p=n[10],m=n[14],M=n[3],S=n[7],g=n[11],T=n[15],w=i[0],C=i[4],R=i[8],x=i[12],y=i[1],P=i[5],G=i[9],F=i[13],$=i[2],q=i[6],Y=i[10],ee=i[14],W=i[3],ce=i[7],pe=i[11],we=i[15];return r[0]=o*w+a*y+c*$+l*W,r[4]=o*C+a*P+c*q+l*ce,r[8]=o*R+a*G+c*Y+l*pe,r[12]=o*x+a*F+c*ee+l*we,r[1]=h*w+u*y+d*$+f*W,r[5]=h*C+u*P+d*q+f*ce,r[9]=h*R+u*G+d*Y+f*pe,r[13]=h*x+u*F+d*ee+f*we,r[2]=_*w+v*y+p*$+m*W,r[6]=_*C+v*P+p*q+m*ce,r[10]=_*R+v*G+p*Y+m*pe,r[14]=_*x+v*F+p*ee+m*we,r[3]=M*w+S*y+g*$+T*W,r[7]=M*C+S*P+g*q+T*ce,r[11]=M*R+S*G+g*Y+T*pe,r[15]=M*x+S*F+g*ee+T*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],v=e[7],p=e[11],m=e[15];return _*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+p*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],v=e[13],p=e[14],m=e[15],M=u*p*l-v*d*l+v*c*f-a*p*f-u*c*m+a*d*m,S=_*d*l-h*p*l-_*c*f+o*p*f+h*c*m-o*d*m,g=h*v*l-_*u*l+_*a*f-o*v*f-h*a*m+o*u*m,T=_*u*c-h*v*c-_*a*d+o*v*d+h*a*p-o*u*p,w=t*M+n*S+i*g+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=M*C,e[1]=(v*d*r-u*p*r-v*i*f+n*p*f+u*i*m-n*d*m)*C,e[2]=(a*p*r-v*c*r+v*i*l-n*p*l-a*i*m+n*c*m)*C,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*C,e[4]=S*C,e[5]=(h*p*r-_*d*r+_*i*f-t*p*f-h*i*m+t*d*m)*C,e[6]=(_*c*r-o*p*r-_*i*l+t*p*l+o*i*m-t*c*m)*C,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*C,e[8]=g*C,e[9]=(_*u*r-h*v*r-_*n*f+t*v*f+h*n*m-t*u*m)*C,e[10]=(o*v*r-_*a*r+_*n*l-t*v*l-o*n*m+t*a*m)*C,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*C,e[12]=T*C,e[13]=(h*v*i-_*u*i+_*n*d-t*v*d-h*n*p+t*u*p)*C,e[14]=(_*a*i-o*v*i-_*n*c+t*v*c+o*n*p-t*a*p)*C,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,_=r*u,v=o*h,p=o*u,m=a*u,M=c*l,S=c*h,g=c*u,T=n.x,w=n.y,C=n.z;return i[0]=(1-(v+m))*T,i[1]=(f+g)*T,i[2]=(_-S)*T,i[3]=0,i[4]=(f-g)*w,i[5]=(1-(d+m))*w,i[6]=(p+M)*w,i[7]=0,i[8]=(_+S)*C,i[9]=(p-M)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ei.set(i[0],i[1],i[2]).length();const o=Ei.set(i[4],i[5],i[6]).length(),a=Ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],an.copy(this);const l=1/r,h=1/o,u=1/a;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=An){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,_;if(a===An)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===kr)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=An){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h;let _,v;if(a===An)_=(o+r)*u,v=-2*u;else if(a===kr)_=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ei=new L,an=new Je,Rf=new L(0,0,0),Pf=new L(1,1,1),Nn=new L,Ys=new L,$t=new L,Jc=new Je,Qc=new ks;class Dt{constructor(e=0,t=0,n=0,i=Dt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dt.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lf=0;const el=new L,Ti=new ks,wn=new Je,$s=new L,os=new L,If=new L,kf=new ks,tl=new L(1,0,0),nl=new L(0,1,0),il=new L(0,0,1),sl={type:"added"},Df={type:"removed"},Ci={type:"childadded",child:null},go={type:"childremoved",child:null};class _t extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new L,t=new Dt,n=new ks,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new Be}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(tl,e)}rotateY(e){return this.rotateOnAxis(nl,e)}rotateZ(e){return this.rotateOnAxis(il,e)}translateOnAxis(e,t){return el.copy(e).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tl,e)}translateY(e){return this.translateOnAxis(nl,e)}translateZ(e){return this.translateOnAxis(il,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$s.copy(e):$s.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(os,$s,this.up):wn.lookAt($s,os,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),Ti.setFromRotationMatrix(wn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,If),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}_t.DEFAULT_UP=new L(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new L,En=new L,_o=new L,Tn=new L,Ai=new L,Ri=new L,rl=new L,vo=new L,xo=new L,yo=new L,Mo=new rt,So=new rt,bo=new rt;class Jt{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),cn.subVectors(e,t),i.cross(cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){cn.subVectors(i,t),En.subVectors(n,t),_o.subVectors(e,t);const o=cn.dot(cn),a=cn.dot(En),c=cn.dot(_o),l=En.dot(En),h=En.dot(_o),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Mo.setScalar(0),So.setScalar(0),bo.setScalar(0),Mo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Mo,r.x),o.addScaledVector(So,r.y),o.addScaledVector(bo,r.z),o}static isFrontFacing(e,t,n,i){return cn.subVectors(n,t),En.subVectors(e,t),cn.cross(En).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),cn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Jt.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ai.subVectors(i,n),Ri.subVectors(r,n),vo.subVectors(e,n);const c=Ai.dot(vo),l=Ri.dot(vo);if(c<=0&&l<=0)return t.copy(n);xo.subVectors(e,i);const h=Ai.dot(xo),u=Ri.dot(xo);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ai,o);yo.subVectors(e,r);const f=Ai.dot(yo),_=Ri.dot(yo);if(_>=0&&f<=_)return t.copy(r);const v=f*l-c*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Ri,a);const p=h*_-f*u;if(p<=0&&u-h>=0&&f-_>=0)return rl.subVectors(r,i),a=(u-h)/(u-h+(f-_)),t.copy(i).addScaledVector(rl,a);const m=1/(p+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(Ai,o).addScaledVector(Ri,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function wo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=lc(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wo(o,r,e+1/3),this.g=wo(o,r,e),this.b=wo(o,r,e-1/3)}return Ze.toWorkingColorSpace(this,i),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Ze.fromWorkingColorSpace(It.copy(this),e),Math.round(At(It.r*255,0,255))*65536+Math.round(At(It.g*255,0,255))*256+Math.round(At(It.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(It.copy(this),t);const n=It.r,i=It.g,r=It.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Zt){Ze.fromWorkingColorSpace(It.copy(this),e);const t=It.r,n=It.g,i=It.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(qs);const n=ys(Bn.h,qs.h,t),i=ys(Bn.s,qs.s,t),r=ys(Bn.l,qs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Ie;Ie.NAMES=Hh;let Uf=0;class Zn extends Qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Rn(),this.name="",this.blending=Gi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=Ko,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class at extends Zn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dt,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new L,js=new ae;class Qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXY(t,js.x,js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ua&&(e.usage=this.usage),e}}class Vh extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wh extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Of=0;const nn=new Je,Eo=new _t,Pi=new L,qt=new pi,as=new pi,Tt=new L;class Rt extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Wh:Vh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];as.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(qt.min,as.min),qt.expandByPoint(Tt),Tt.addVectors(qt.max,as.max),qt.expandByPoint(Tt)):(qt.expandByPoint(as.min),qt.expandByPoint(as.max))}qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tt.fromBufferAttribute(a,l),c&&(Pi.fromBufferAttribute(e,l),Tt.add(Pi)),i=Math.max(i,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const l=new L,h=new L,u=new L,d=new ae,f=new ae,_=new ae,v=new L,p=new L;function m(R,x,y){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,x),_.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),_.sub(d);const P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),a[R].add(v),a[x].add(v),a[y].add(v),c[R].add(p),c[x].add(p),c[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,x=M.length;R<x;++R){const y=M[R],P=y.start,G=y.count;for(let F=P,$=P+G;F<$;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new L,g=new L,T=new L,w=new L;function C(R){T.fromBufferAttribute(i,R),w.copy(T);const x=a[R];S.copy(x),S.sub(T.multiplyScalar(T.dot(x))).normalize(),g.crossVectors(w,x);const P=g.dot(c[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,P)}for(let R=0,x=M.length;R<x;++R){const y=M[R],P=y.start,G=y.count;for(let F=P,$=P+G;F<$;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,_=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let m=0;m<h;m++)d[_++]=l[f++]}return new Qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ol=new Je,ni=new Yr,Zs=new mi,al=new L,Ks=new L,Js=new L,Qs=new L,To=new L,er=new L,cl=new L,tr=new L;class I extends _t{constructor(e=new Rt,t=new at){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(To.fromBufferAttribute(u,e),o?er.addScaledVector(To,h):er.addScaledVector(To.sub(t),h))}t.add(er)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),ni.copy(e.ray).recast(e.near),!(Zs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Zs,al)===null||ni.origin.distanceToSquared(al)>(e.far-e.near)**2))&&(ol.copy(r).invert(),ni.copy(e.ray).applyMatrix4(ol),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const p=d[_],m=o[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let g=M,T=S;g<T;g+=3){const w=a.getX(g),C=a.getX(g+1),R=a.getX(g+2);i=nr(this,m,e,n,l,h,u,w,C,R),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=_,m=v;p<m;p+=3){const M=a.getX(p),S=a.getX(p+1),g=a.getX(p+2);i=nr(this,o,e,n,l,h,u,M,S,g),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const p=d[_],m=o[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let g=M,T=S;g<T;g+=3){const w=g,C=g+1,R=g+2;i=nr(this,m,e,n,l,h,u,w,C,R),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=_,m=v;p<m;p+=3){const M=p,S=p+1,g=p+2;i=nr(this,o,e,n,l,h,u,M,S,g),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Nf(s,e,t,n,i,r,o,a){let c;if(e.side===Vt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===$n,a),c===null)return null;tr.copy(a),tr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(tr);return l<t.near||l>t.far?null:{distance:l,point:tr.clone(),object:s}}function nr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ks),s.getVertexPosition(c,Js),s.getVertexPosition(l,Qs);const h=Nf(s,e,t,n,Ks,Js,Qs,cl);if(h){const u=new L;Jt.getBarycoord(cl,Ks,Js,Qs,u),i&&(h.uv=Jt.getInterpolatedAttribute(i,a,c,l,u,new ae)),r&&(h.uv1=Jt.getInterpolatedAttribute(r,a,c,l,u,new ae)),o&&(h.normal=Jt.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};Jt.getNormal(Ks,Js,Qs,d.normal),h.face=d,h.barycoord=u}return h}class B extends Rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function _(v,p,m,M,S,g,T,w,C,R,x){const y=g/C,P=T/R,G=g/2,F=T/2,$=w/2,q=C+1,Y=R+1;let ee=0,W=0;const ce=new L;for(let pe=0;pe<Y;pe++){const we=pe*P-F;for(let Ge=0;Ge<q;Ge++){const ot=Ge*y-G;ce[v]=ot*M,ce[p]=we*S,ce[m]=$,l.push(ce.x,ce.y,ce.z),ce[v]=0,ce[p]=0,ce[m]=w>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Ge/C),u.push(1-pe/R),ee+=1}}for(let pe=0;pe<R;pe++)for(let we=0;we<C;we++){const Ge=d+we+q*pe,ot=d+we+q*(pe+1),K=d+(we+1)+q*(pe+1),re=d+(we+1)+q*pe;c.push(Ge,ot,re),c.push(ot,K,re),W+=6}a.addGroup(f,W,x),f+=W,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new B(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ft(s){const e={};for(let t=0;t<s.length;t++){const n=Ki(s[t]);for(const i in n)e[i]=n[i]}return e}function Bf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Ff={clone:Ki,merge:Ft};var zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Zn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yh extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new L,ll=new ae,hl=new ae;class Kt extends Yh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Vi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,ll,hl),t.subVectors(hl,ll)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Ii=1;class Hf extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Kt(Li,Ii,e,t);i.layers=this.layers,this.add(i);const r=new Kt(Li,Ii,e,t);r.layers=this.layers,this.add(r);const o=new Kt(Li,Ii,e,t);o.layers=this.layers,this.add(o);const a=new Kt(Li,Ii,e,t);a.layers=this.layers,this.add(a);const c=new Kt(Li,Ii,e,t);c.layers=this.layers,this.add(c);const l=new Kt(Li,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class $h extends Ut{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vf extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $h(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new B(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Vn});r.uniforms.tEquirect.value=t;const o=new I(i,r),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=_n),new Hf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Co=new L,Wf=new L,Xf=new Be;class oi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Co.subVectors(n,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Co),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xf.getNormalMatrix(e),i=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new mi,ir=new L;class uc{constructor(e=new oi,t=new oi,n=new oi,i=new oi,r=new oi,o=new oi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],_=i[9],v=i[10],p=i[11],m=i[12],M=i[13],S=i[14],g=i[15];if(n[0].setComponents(c-r,d-l,p-f,g-m).normalize(),n[1].setComponents(c+r,d+l,p+f,g+m).normalize(),n[2].setComponents(c+o,d+h,p+_,g+M).normalize(),n[3].setComponents(c-o,d-h,p-_,g-M).normalize(),n[4].setComponents(c-a,d-u,p-v,g-S).normalize(),t===An)n[5].setComponents(c+a,d+u,p+v,g+S).normalize();else if(t===kr)n[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ir.x=i.normal.x>0?e.max.x:e.min.x,ir.y=i.normal.y>0?e.max.y:e.min.y,ir.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yf(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){const _=u[d],v=u[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){const v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class Ds extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],_=[],v=[],p=[];for(let m=0;m<h;m++){const M=m*d-o;for(let S=0;S<l;S++){const g=S*u-r;_.push(g,-M,0),v.push(0,0,1),p.push(S/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const S=M+l*m,g=M+l*(m+1),T=M+1+l*(m+1),w=M+1+l*m;f.push(S,g,w),f.push(g,T,w)}this.setIndex(f),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.widthSegments,e.heightSegments)}}var $f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Fp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Xp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e0=`#define DISTANCE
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
}`,t0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,f0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p0=`#define PHONG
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
}`,m0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,v0=`#define TOON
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
}`,x0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,y0=`uniform float size;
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,b0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,w0=`uniform float rotation;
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
}`,E0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:$f,alphahash_pars_fragment:qf,alphamap_fragment:jf,alphamap_pars_fragment:Zf,alphatest_fragment:Kf,alphatest_pars_fragment:Jf,aomap_fragment:Qf,aomap_pars_fragment:ep,batching_pars_vertex:tp,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:cp,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:dp,color_pars_fragment:fp,color_pars_vertex:pp,color_vertex:mp,common:gp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:vp,displacementmap_pars_vertex:xp,displacementmap_vertex:yp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:wp,envmap_fragment:Ep,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Cp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:Fp,envmap_vertex:Rp,fog_vertex:Pp,fog_pars_vertex:Lp,fog_fragment:Ip,fog_pars_fragment:kp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Up,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Np,lights_pars_begin:Bp,lights_toon_fragment:zp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:Yp,lights_fragment_maps:$p,lights_fragment_end:qp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Jp,map_fragment:Qp,map_pars_fragment:em,map_particle_fragment:tm,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:cm,morphtarget_vertex:lm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:fm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:vm,iridescence_pars_fragment:xm,opaque_fragment:ym,packing:Mm,premultiplied_alpha_fragment:Sm,project_vertex:bm,dithering_fragment:wm,dithering_pars_fragment:Em,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Rm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Im,skinning_pars_vertex:km,skinning_vertex:Dm,skinnormal_vertex:Um,specularmap_fragment:Om,specularmap_pars_fragment:Nm,tonemapping_fragment:Bm,tonemapping_pars_fragment:Fm,transmission_fragment:zm,transmission_pars_fragment:Gm,uv_pars_fragment:Hm,uv_pars_vertex:Vm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:Ym,background_frag:$m,backgroundCube_vert:qm,backgroundCube_frag:jm,cube_vert:Zm,cube_frag:Km,depth_vert:Jm,depth_frag:Qm,distanceRGBA_vert:e0,distanceRGBA_frag:t0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:_0,meshtoon_vert:v0,meshtoon_frag:x0,points_vert:y0,points_frag:M0,shadow_vert:S0,shadow_frag:b0,sprite_vert:w0,sprite_frag:E0},oe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},pn={basic:{uniforms:Ft([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ft([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ft([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ft([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ft([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ft([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ft([oe.points,oe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ft([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ft([oe.common,oe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ft([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ft([oe.sprite,oe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ft([oe.common,oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ft([oe.lights,oe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};pn.physical={uniforms:Ft([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const sr={r:0,b:0,g:0},si=new Dt,T0=new Je;function C0(s,e,t,n,i,r,o){const a=new Ie(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function _(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function v(M){let S=!1;const g=_(M);g===null?m(a,c):g&&g.isColor&&(m(g,1),S=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(M,S){const g=_(S);g&&(g.isCubeTexture||g.mapping===Wr)?(h===void 0&&(h=new I(new B(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Ki(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),si.copy(S.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(si)),h.material.toneMapped=Ze.getTransfer(g.colorSpace)!==st,(u!==g||d!==g.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=g,d=g.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new I(new Ds(2,2),new qn({name:"BackgroundMaterial",uniforms:Ki(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(g.colorSpace)!==st,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,S){M.getRGB(sr,Xh(s)),n.buffers.color.setClear(sr.r,sr.g,sr.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:v,addToRenderList:p}}function A0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,P,G,F,$){let q=!1;const Y=u(F,G,P);r!==Y&&(r=Y,l(r.object)),q=f(y,F,G,$),q&&_(y,F,G,$),$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,g(y,P,G,F),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,G){const F=G.wireframe===!0;let $=n[y.id];$===void 0&&($={},n[y.id]=$);let q=$[P.id];q===void 0&&(q={},$[P.id]=q);let Y=q[F];return Y===void 0&&(Y=d(c()),q[F]=Y),Y}function d(y){const P=[],G=[],F=[];for(let $=0;$<t;$++)P[$]=0,G[$]=0,F[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,P,G,F){const $=r.attributes,q=P.attributes;let Y=0;const ee=G.getAttributes();for(const W in ee)if(ee[W].location>=0){const pe=$[W];let we=q[W];if(we===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(we=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(we=y.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;Y++}return r.attributesNum!==Y||r.index!==F}function _(y,P,G,F){const $={},q=P.attributes;let Y=0;const ee=G.getAttributes();for(const W in ee)if(ee[W].location>=0){let pe=q[W];pe===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor));const we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),$[W]=we,Y++}r.attributes=$,r.attributesNum=Y,r.index=F}function v(){const y=r.newAttributes;for(let P=0,G=y.length;P<G;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){const G=r.newAttributes,F=r.enabledAttributes,$=r.attributeDivisors;G[y]=1,F[y]===0&&(s.enableVertexAttribArray(y),F[y]=1),$[y]!==P&&(s.vertexAttribDivisor(y,P),$[y]=P)}function M(){const y=r.newAttributes,P=r.enabledAttributes;for(let G=0,F=P.length;G<F;G++)P[G]!==y[G]&&(s.disableVertexAttribArray(G),P[G]=0)}function S(y,P,G,F,$,q,Y){Y===!0?s.vertexAttribIPointer(y,P,G,$,q):s.vertexAttribPointer(y,P,G,F,$,q)}function g(y,P,G,F){v();const $=F.attributes,q=G.getAttributes(),Y=P.defaultAttributeValues;for(const ee in q){const W=q[ee];if(W.location>=0){let ce=$[ee];if(ce===void 0&&(ee==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),ee==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ce!==void 0){const pe=ce.normalized,we=ce.itemSize,Ge=e.get(ce);if(Ge===void 0)continue;const ot=Ge.buffer,K=Ge.type,re=Ge.bytesPerElement,be=K===s.INT||K===s.UNSIGNED_INT||ce.gpuType===nc;if(ce.isInterleavedBufferAttribute){const he=ce.data,Pe=he.stride,Ue=ce.offset;if(he.isInstancedInterleavedBuffer){for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve,he.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)p(W.location+Ve);s.bindBuffer(s.ARRAY_BUFFER,ot);for(let Ve=0;Ve<W.locationSize;Ve++)S(W.location+Ve,we/W.locationSize,K,pe,Pe*re,(Ue+we/W.locationSize*Ve)*re,be)}else{if(ce.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)m(W.location+he,ce.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let he=0;he<W.locationSize;he++)p(W.location+he);s.bindBuffer(s.ARRAY_BUFFER,ot);for(let he=0;he<W.locationSize;he++)S(W.location+he,we/W.locationSize,K,pe,we*re,we/W.locationSize*he*re,be)}}else if(Y!==void 0){const pe=Y[ee];if(pe!==void 0)switch(pe.length){case 2:s.vertexAttrib2fv(W.location,pe);break;case 3:s.vertexAttrib3fv(W.location,pe);break;case 4:s.vertexAttrib4fv(W.location,pe);break;default:s.vertexAttrib1fv(W.location,pe)}}}}M()}function T(){R();for(const y in n){const P=n[y];for(const G in P){const F=P[G];for(const $ in F)h(F[$].object),delete F[$];delete P[G]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const G in P){const F=P[G];for(const $ in F)h(F[$].object),delete F[$];delete P[G]}delete n[y.id]}function C(y){for(const P in n){const G=n[P];if(G[y.id]===void 0)continue;const F=G[y.id];for(const $ in F)h(F[$].object),delete F[$];delete G[y.id]}}function R(){x(),o=!0,r!==i&&(r=i,l(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function R0(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let _=0;_<u;_++)f+=h[_];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)o(l[_],h[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*d[v];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function P0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==hn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===Is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ln&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==vn&&!R)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),g=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:T,maxSamples:w}}function L0(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new oi,a=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const _=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||_===null||_.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,S=M*4;let g=m.clippingState||null;c.value=g,g=h(_,d,S,f);for(let T=0;T!==S;++T)g[T]=t[T];m.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,_){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,_!==!0||p===null){const m=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,g=f;S!==v;++S,g+=4)o.copy(u[S]).applyMatrix4(M,a),o.normal.toArray(p,g),p[g+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function I0(s){let e=new WeakMap;function t(o,a){return a===ra?o.mapping=$i:a===oa&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ra||a===oa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Vf(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class jh extends Yh{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Fi=4,ul=[.125,.215,.35,.446,.526,.582],li=20,Ao=new jh,dl=new Ie;let Ro=null,Po=0,Lo=0,Io=!1;const ai=(1+Math.sqrt(5))/2,ki=1/ai,fl=[new L(-ai,ki,0),new L(ai,ki,0),new L(-ki,0,ai),new L(ki,0,ai),new L(0,ai,-ki),new L(0,ai,ki),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class pl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ro,Po,Lo),this._renderer.xr.enabled=Io,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Is,format:hn,colorSpace:Ji,depthBuffer:!1},i=ml(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ml(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(r)),this._blurMaterial=D0(r,e,t)}return i}_compileMaterial(e){const t=new I(this._lodPlanes[0],e);this._renderer.compile(t,Ao)}_sceneToCubeUV(e,t,n,i){const a=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(dl),h.toneMapping=Wn,h.autoClear=!1;const f=new at({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),_=new I(new B,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(dl),v=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const S=this._cubeSize;rr(i,M*S,m>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===$i||e.mapping===qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new I(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;rr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ao)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fl[(i-r-1)%fl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new I(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*li-1),v=r/_,p=isFinite(r)?1+Math.floor(h*v):li;p>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${li}`);const m=[];let M=0;for(let C=0;C<li;++C){const R=C/v,x=Math.exp(-R*R/2);m.push(x),C===0?M+=x:C<p&&(M+=2*x)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=_,d.mipInt.value=S-n;const g=this._sizeLods[i],T=3*g*(i>S-Fi?i-S+Fi:0),w=4*(this._cubeSize-g);rr(t,T,w,3*g,2*g),c.setRenderTarget(t),c.render(u,Ao)}}function k0(s){const e=[],t=[],n=[];let i=s;const r=s-Fi+1+ul.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Fi?c=ul[o-s+Fi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,v=3,p=2,m=1,M=new Float32Array(v*_*f),S=new Float32Array(p*_*f),g=new Float32Array(m*_*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,R=w>2?0:-1,x=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];M.set(x,v*_*w),S.set(d,p*_*w);const y=[w,w,w,w,w,w];g.set(y,m*_*w)}const T=new Rt;T.setAttribute("position",new Qt(M,v)),T.setAttribute("uv",new Qt(S,p)),T.setAttribute("faceIndex",new Qt(g,m)),e.push(T),i>Fi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ml(s,e,t){const n=new fi(s,e,t);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function D0(s,e,t){const n=new Float32Array(li),i=new L(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function gl(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function _l(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function dc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ra||c===oa,h=c===$i||c===qi;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new pl(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new pl(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function O0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function N0(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const v=d.morphAttributes[_];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const _ in d)e.update(d[_],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const _ in f){const v=f[_];for(let p=0,m=v.length;p<m;p++)e.update(v[p],s.ARRAY_BUFFER)}}function l(u){const d=[],f=u.index,_=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let S=0,g=M.length;S<g;S+=3){const T=M[S+0],w=M[S+1],C=M[S+2];d.push(T,w,w,C,C,T)}}else if(_!==void 0){const M=_.array;v=_.version;for(let S=0,g=M.length/3-1;S<g;S+=3){const T=S+0,w=S+1,C=S+2;d.push(T,w,w,C,C,T)}}else return;const p=new(Fh(d)?Wh:Vh)(d,1);p.version=v;const m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function B0(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,_){_!==0&&(s.drawElementsInstanced(n,f,r,d*o,_),t.update(f,n,_))}function h(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let p=0;for(let m=0;m<_;m++)p+=f[m];t.update(p,n,1)}function u(d,f,_,v){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,_);let m=0;for(let M=0;M<_;M++)m+=f[M]*v[M];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function z0(s,e,t){const n=new WeakMap,i=new rt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let g=0;_===!0&&(g=1),v===!0&&(g=2),p===!0&&(g=3);let T=a.attributes.position.count*g,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const C=new Float32Array(T*w*4*u),R=new Gh(C,T,w,u);R.type=vn,R.needsUpdate=!0;const x=g*4;for(let P=0;P<u;P++){const G=m[P],F=M[P],$=S[P],q=T*w*4*P;for(let Y=0;Y<G.count;Y++){const ee=Y*x;_===!0&&(i.fromBufferAttribute(G,Y),C[q+ee+0]=i.x,C[q+ee+1]=i.y,C[q+ee+2]=i.z,C[q+ee+3]=0),v===!0&&(i.fromBufferAttribute(F,Y),C[q+ee+4]=i.x,C[q+ee+5]=i.y,C[q+ee+6]=i.z,C[q+ee+7]=0),p===!0&&(i.fromBufferAttribute($,Y),C[q+ee+8]=i.x,C[q+ee+9]=i.y,C[q+ee+10]=i.z,C[q+ee+11]=$.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new ae(T,w)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let _=0;for(let p=0;p<l.length;p++)_+=l[p];const v=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function G0(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Zh extends Ut{constructor(e,t,n,i,r,o,a,c,l,h=Hi){if(h!==Hi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=di),n===void 0&&h===Zi&&(n=ji),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=c!==void 0?c:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Kh=new Ut,vl=new Zh(1,1),Jh=new Gh,Qh=new Cf,eu=new $h,xl=[],yl=[],Ml=new Float32Array(16),Sl=new Float32Array(9),bl=new Float32Array(4);function es(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=xl[i];if(r===void 0&&(r=new Float32Array(i),xl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $r(s,e){let t=yl[e];t===void 0&&(t=new Int32Array(e),yl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function H0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function V0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function W0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function X0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function Y0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;bl.set(n),s.uniformMatrix2fv(this.addr,!1,bl),Et(t,n)}}function $0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Sl.set(n),s.uniformMatrix3fv(this.addr,!1,Sl),Et(t,n)}}function q0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Ml.set(n),s.uniformMatrix4fv(this.addr,!1,Ml),Et(t,n)}}function j0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Z0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function K0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function J0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function Q0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function eg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function ng(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function ig(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(vl.compareFunction=Bh,r=vl):r=Kh,t.setTexture2D(e||r,i)}function sg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qh,i)}function rg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||eu,i)}function og(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jh,i)}function ag(s){switch(s){case 5126:return H0;case 35664:return V0;case 35665:return W0;case 35666:return X0;case 35674:return Y0;case 35675:return $0;case 35676:return q0;case 5124:case 35670:return j0;case 35667:case 35671:return Z0;case 35668:case 35672:return K0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function cg(s,e){s.uniform1fv(this.addr,e)}function lg(s,e){const t=es(e,this.size,2);s.uniform2fv(this.addr,t)}function hg(s,e){const t=es(e,this.size,3);s.uniform3fv(this.addr,t)}function ug(s,e){const t=es(e,this.size,4);s.uniform4fv(this.addr,t)}function dg(s,e){const t=es(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function fg(s,e){const t=es(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function pg(s,e){const t=es(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function mg(s,e){s.uniform1iv(this.addr,e)}function gg(s,e){s.uniform2iv(this.addr,e)}function _g(s,e){s.uniform3iv(this.addr,e)}function vg(s,e){s.uniform4iv(this.addr,e)}function xg(s,e){s.uniform1uiv(this.addr,e)}function yg(s,e){s.uniform2uiv(this.addr,e)}function Mg(s,e){s.uniform3uiv(this.addr,e)}function Sg(s,e){s.uniform4uiv(this.addr,e)}function bg(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Kh,r[o])}function wg(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Qh,r[o])}function Eg(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||eu,r[o])}function Tg(s,e,t){const n=this.cache,i=e.length,r=$r(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Jh,r[o])}function Cg(s){switch(s){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}}class Rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cg(t.type)}}class Pg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function wl(s,e){s.seq.push(e),s.map[e.id]=e}function Lg(s,e,t){const n=s.name,i=n.length;for(ko.lastIndex=0;;){const r=ko.exec(n),o=ko.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){wl(t,l===void 0?new Ag(a,s,e):new Rg(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Pg(a),wl(t,u)),t=u}}}class wr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Lg(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function El(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Ig=37297;let kg=0;function Dg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Tl=new Be;function Ug(s){Ze._getMatrix(Tl,Ze.workingColorSpace,s);const e=`mat3( ${Tl.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(s)){case Xr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Dg(s.getShaderSource(e),o)}else return i}function Og(s,e){const t=Ug(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ng(s,e){let t;switch(e){case Fd:t="Linear";break;case zd:t="Reinhard";break;case Gd:t="Cineon";break;case Th:t="ACESFilmic";break;case Vd:t="AgX";break;case Wd:t="Neutral";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const or=new L;function Bg(){Ze.getLuminanceCoefficients(or);const s=or.x.toFixed(4),e=or.y.toFixed(4),t=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function zg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function vs(s){return s!==""}function Al(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oa(s){return s.replace(Hg,Wg)}const Vg=new Map;function Wg(s,e){let t=ze[e];if(t===void 0){const n=Vg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oa(t)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pl(s){return s.replace(Xg,Yg)}function Yg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ll(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $g(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===wh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function qg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $i:case qi:e="ENVMAP_TYPE_CUBE";break;case Wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function Zg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case Nd:e="ENVMAP_BLENDING_MIX";break;case Bd:e="ENVMAP_BLENDING_ADD";break}return e}function Kg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Jg(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=$g(t),l=qg(t),h=jg(t),u=Zg(t),d=Kg(t),f=Fg(t),_=zg(r),v=i.createProgram();let p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),m.length>0&&(m+=`
`)):(p=[Ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),m=[Ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Og("linearToOutputTexel",t.outputColorSpace),Bg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=Oa(o),o=Al(o,t),o=Rl(o,t),a=Oa(a),a=Al(a,t),a=Rl(a,t),o=Pl(o),a=Pl(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=M+p+o,g=M+m+a,T=El(i,i.VERTEX_SHADER,S),w=El(i,i.FRAGMENT_SHADER,g);i.attachShader(v,T),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(P){if(s.debug.checkShaderErrors){const G=i.getProgramInfoLog(v).trim(),F=i.getShaderInfoLog(T).trim(),$=i.getShaderInfoLog(w).trim();let q=!0,Y=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,T,w);else{const ee=Cl(i,T,"vertex"),W=Cl(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+ee+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(F===""||$==="")&&(Y=!1);Y&&(P.diagnostics={runnable:q,programLog:G,vertexShader:{log:F,prefix:p},fragmentShader:{log:$,prefix:m}})}i.deleteShader(T),i.deleteShader(w),R=new wr(i,v),x=Gg(i,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Ig)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let Qg=0;class e_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new t_(e),t.set(e,n)),n}}class t_{constructor(e){this.id=Qg++,this.code=e,this.usedTimes=0}}function n_(s,e,t,n,i,r,o){const a=new hc,c=new e_,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,P,G,F){const $=G.fog,q=F.geometry,Y=x.isMeshStandardMaterial?G.environment:null,ee=(x.isMeshStandardMaterial?t:e).get(x.envMap||Y),W=ee&&ee.mapping===Wr?ee.image.height:null,ce=_[x.type];x.precision!==null&&(f=i.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,we=pe!==void 0?pe.length:0;let Ge=0;q.morphAttributes.position!==void 0&&(Ge=1),q.morphAttributes.normal!==void 0&&(Ge=2),q.morphAttributes.color!==void 0&&(Ge=3);let ot,K,re,be;if(ce){const tt=pn[ce];ot=tt.vertexShader,K=tt.fragmentShader}else ot=x.vertexShader,K=x.fragmentShader,c.update(x),re=c.getVertexShaderID(x),be=c.getFragmentShaderID(x);const he=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,Ve=F.isBatchedMesh===!0,mt=!!x.map,qe=!!x.matcap,vt=!!ee,N=!!x.aoMap,en=!!x.lightMap,Xe=!!x.bumpMap,Ye=!!x.normalMap,Ae=!!x.displacementMap,ht=!!x.emissiveMap,Ce=!!x.metalnessMap,A=!!x.roughnessMap,b=x.anisotropy>0,z=x.clearcoat>0,J=x.dispersion>0,te=x.iridescence>0,Z=x.sheen>0,Ee=x.transmission>0,ue=b&&!!x.anisotropyMap,ge=z&&!!x.clearcoatMap,je=z&&!!x.clearcoatNormalMap,ie=z&&!!x.clearcoatRoughnessMap,_e=te&&!!x.iridescenceMap,Re=te&&!!x.iridescenceThicknessMap,Le=Z&&!!x.sheenColorMap,ve=Z&&!!x.sheenRoughnessMap,$e=!!x.specularMap,Fe=!!x.specularColorMap,ct=!!x.specularIntensityMap,D=Ee&&!!x.transmissionMap,le=Ee&&!!x.thicknessMap,X=!!x.gradientMap,Q=!!x.alphaMap,me=x.alphaTest>0,de=!!x.alphaHash,Oe=!!x.extensions;let gt=Wn;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(gt=s.toneMapping);const Pt={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:ot,fragmentShader:K,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Ve,batchingColor:Ve&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ji,alphaToCoverage:!!x.alphaToCoverage,map:mt,matcap:qe,envMap:vt,envMapMode:vt&&ee.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:en,bumpMap:Xe,normalMap:Ye,displacementMap:d&&Ae,emissiveMap:ht,normalMapObjectSpace:Ye&&x.normalMapType===qd,normalMapTangentSpace:Ye&&x.normalMapType===Nh,metalnessMap:Ce,roughnessMap:A,anisotropy:b,anisotropyMap:ue,clearcoat:z,clearcoatMap:ge,clearcoatNormalMap:je,clearcoatRoughnessMap:ie,dispersion:J,iridescence:te,iridescenceMap:_e,iridescenceThicknessMap:Re,sheen:Z,sheenColorMap:Le,sheenRoughnessMap:ve,specularMap:$e,specularColorMap:Fe,specularIntensityMap:ct,transmission:Ee,transmissionMap:D,thicknessMap:le,gradientMap:X,opaque:x.transparent===!1&&x.blending===Gi&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:me,alphaHash:de,combine:x.combine,mapUv:mt&&v(x.map.channel),aoMapUv:N&&v(x.aoMap.channel),lightMapUv:en&&v(x.lightMap.channel),bumpMapUv:Xe&&v(x.bumpMap.channel),normalMapUv:Ye&&v(x.normalMap.channel),displacementMapUv:Ae&&v(x.displacementMap.channel),emissiveMapUv:ht&&v(x.emissiveMap.channel),metalnessMapUv:Ce&&v(x.metalnessMap.channel),roughnessMapUv:A&&v(x.roughnessMap.channel),anisotropyMapUv:ue&&v(x.anisotropyMap.channel),clearcoatMapUv:ge&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:je&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ve&&v(x.sheenRoughnessMap.channel),specularMapUv:$e&&v(x.specularMap.channel),specularColorMapUv:Fe&&v(x.specularColorMap.channel),specularIntensityMapUv:ct&&v(x.specularIntensityMap.channel),transmissionMapUv:D&&v(x.transmissionMap.channel),thicknessMapUv:le&&v(x.thicknessMap.channel),alphaMapUv:Q&&v(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ye||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(mt||Q),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:mt&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===st,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===st,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===Vt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Oe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&x.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function m(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)y.push(P),y.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(M(y,x),S(y,x),y.push(s.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function M(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function S(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function g(x){const y=_[x.type];let P;if(y){const G=pn[y];P=Ff.clone(G.uniforms)}else P=x.uniforms;return P}function T(x,y){let P;for(let G=0,F=h.length;G<F;G++){const $=h[G];if($.cacheKey===y){P=$,++P.usedTimes;break}}return P===void 0&&(P=new Jg(s,y,x,r),h.push(P)),P}function w(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function C(x){c.remove(x)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:R}}function i_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function s_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Il(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,_,v,p){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:v,group:p},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function a(u,d,f,_,v,p){const m=o(u,d,f,_,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function c(u,d,f,_,v,p){const m=o(u,d,f,_,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||s_),n.length>1&&n.sort(d||Il),i.length>1&&i.sort(d||Il)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function r_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new kl,s.set(n,[o])):i>=r.length?(o=new kl,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function o_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function a_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let c_=0;function l_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function h_(s){const e=new o_,t=a_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new Je,o=new Je;function a(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,_=0,v=0,p=0,m=0,M=0,S=0,g=0,T=0,w=0,C=0;l.sort(l_);for(let x=0,y=l.length;x<y;x++){const P=l[x],G=P.color,F=P.intensity,$=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=G.r*F,u+=G.g*F,d+=G.b*F;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],F);C++}else if(P.isDirectionalLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=Y,f++}else if(P.isSpotLight){const Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(G).multiplyScalar(F),Y.distance=$,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;const ee=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,ee.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=ee.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=q,g++}v++}else if(P.isRectAreaLight){const Y=e.get(P);Y.color.copy(G).multiplyScalar(F),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=Y,p++}else if(P.isPointLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=P.shadow.matrix,S++}n.point[_]=Y,_++}else if(P.isHemisphereLight){const Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(F),Y.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[m]=Y,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==_||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==g||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=g+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,R.directionalLength=f,R.pointLength=_,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=g,R.numSpotMaps=T,R.numLightProbes=C,n.version=c_++)}function c(l,h){let u=0,d=0,f=0,_=0,v=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const S=l[m];if(S.isDirectionalLight){const g=n.directional[u];g.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(p),u++}else if(S.isSpotLight){const g=n.spot[f];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(p),f++}else if(S.isRectAreaLight){const g=n.rectArea[_];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const g=n.point[d];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const g=n.hemi[v];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Dl(s){const e=new h_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function u_(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Dl(s),e.set(i,[a])):r>=o.length?(a=new Dl(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class d_ extends Zn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class f_ extends Zn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function g_(s,e,t){let n=new uc;const i=new ae,r=new ae,o=new rt,a=new d_({depthPacking:$d}),c=new f_,l={},h=t.maxTextureSize,u={[$n]:Vt,[Vt]:$n,[mn]:mn},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new Rt;_.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new I(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let m=this.type;this.render=function(w,C,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const x=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),G=s.state;G.setBlending(Vn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const F=m!==Cn&&this.type===Cn,$=m===Cn&&this.type!==Cn;for(let q=0,Y=w.length;q<Y;q++){const ee=w[q],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ce=W.getFrameExtents();if(i.multiply(ce),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,W.mapSize.y=r.y)),W.map===null||F===!0||$===!0){const we=this.type!==Cn?{minFilter:Wt,magFilter:Wt}:{};W.map!==null&&W.map.dispose(),W.map=new fi(i.x,i.y,we),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const pe=W.getViewportCount();for(let we=0;we<pe;we++){const Ge=W.getViewport(we);o.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),G.viewport(o),W.updateMatrices(ee,we),n=W.getFrustum(),g(C,R,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Cn&&M(W,R),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(x,y,P)};function M(w,C){const R=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new fi(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(C,null,R,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(C,null,R,f,v,null)}function S(w,C,R,x){let y=null;const P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=R.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=y.uuid,F=C.uuid;let $=l[G];$===void 0&&($={},l[G]=$);let q=$[F];q===void 0&&(q=y.clone(),$[F]=q,C.addEventListener("dispose",T)),y=q}if(y.visible=C.visible,y.wireframe=C.wireframe,x===Cn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const G=s.properties.get(y);G.light=R}return y}function g(w,C,R,x,y){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Cn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const F=e.update(w),$=w.material;if(Array.isArray($)){const q=F.groups;for(let Y=0,ee=q.length;Y<ee;Y++){const W=q[Y],ce=$[W.materialIndex];if(ce&&ce.visible){const pe=S(w,ce,x,y);w.onBeforeShadow(s,w,C,R,F,pe,W),s.renderBufferDirect(R,null,F,pe,w,W),w.onAfterShadow(s,w,C,R,F,pe,W)}}}else if($.visible){const q=S(w,$,x,y);w.onBeforeShadow(s,w,C,R,F,q,null),s.renderBufferDirect(R,null,F,q,w,null),w.onAfterShadow(s,w,C,R,F,q,null)}}const G=w.children;for(let F=0,$=G.length;F<$;F++)g(G[F],C,R,x,y)}function T(w){w.target.removeEventListener("dispose",T);for(const R in l){const x=l[R],y=w.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const __={[Jo]:Qo,[ea]:ia,[ta]:sa,[Yi]:na,[Qo]:Jo,[ia]:ea,[sa]:ta,[na]:Yi};function v_(s,e){function t(){let D=!1;const le=new rt;let X=null;const Q=new rt(0,0,0,0);return{setMask:function(me){X!==me&&!D&&(s.colorMask(me,me,me,me),X=me)},setLocked:function(me){D=me},setClear:function(me,de,Oe,gt,Pt){Pt===!0&&(me*=gt,de*=gt,Oe*=gt),le.set(me,de,Oe,gt),Q.equals(le)===!1&&(s.clearColor(me,de,Oe,gt),Q.copy(le))},reset:function(){D=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let D=!1,le=!1,X=null,Q=null,me=null;return{setReversed:function(de){if(le!==de){const Oe=e.get("EXT_clip_control");le?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const gt=me;me=null,this.setClear(gt)}le=de},getReversed:function(){return le},setTest:function(de){de?he(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(de){X!==de&&!D&&(s.depthMask(de),X=de)},setFunc:function(de){if(le&&(de=__[de]),Q!==de){switch(de){case Jo:s.depthFunc(s.NEVER);break;case Qo:s.depthFunc(s.ALWAYS);break;case ea:s.depthFunc(s.LESS);break;case Yi:s.depthFunc(s.LEQUAL);break;case ta:s.depthFunc(s.EQUAL);break;case na:s.depthFunc(s.GEQUAL);break;case ia:s.depthFunc(s.GREATER);break;case sa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=de}},setLocked:function(de){D=de},setClear:function(de){me!==de&&(le&&(de=1-de),s.clearDepth(de),me=de)},reset:function(){D=!1,X=null,Q=null,me=null,le=!1}}}function i(){let D=!1,le=null,X=null,Q=null,me=null,de=null,Oe=null,gt=null,Pt=null;return{setTest:function(tt){D||(tt?he(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(tt){le!==tt&&!D&&(s.stencilMask(tt),le=tt)},setFunc:function(tt,sn,yn){(X!==tt||Q!==sn||me!==yn)&&(s.stencilFunc(tt,sn,yn),X=tt,Q=sn,me=yn)},setOp:function(tt,sn,yn){(de!==tt||Oe!==sn||gt!==yn)&&(s.stencilOp(tt,sn,yn),de=tt,Oe=sn,gt=yn)},setLocked:function(tt){D=tt},setClear:function(tt){Pt!==tt&&(s.clearStencil(tt),Pt=tt)},reset:function(){D=!1,le=null,X=null,Q=null,me=null,de=null,Oe=null,gt=null,Pt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],_=null,v=!1,p=null,m=null,M=null,S=null,g=null,T=null,w=null,C=new Ie(0,0,0),R=0,x=!1,y=null,P=null,G=null,F=null,$=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ee=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=ee>=2);let ce=null,pe={};const we=s.getParameter(s.SCISSOR_BOX),Ge=s.getParameter(s.VIEWPORT),ot=new rt().fromArray(we),K=new rt().fromArray(Ge);function re(D,le,X,Q){const me=new Uint8Array(4),de=s.createTexture();s.bindTexture(D,de),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<X;Oe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(le+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return de}const be={};be[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(Yi),Xe(!1),Ye(Bc),he(s.CULL_FACE),N(Vn);function he(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Pe(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ue(D,le){return u[D]!==le?(s.bindFramebuffer(D,le),u[D]=le,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=le),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=le),!0):!1}function Ve(D,le){let X=f,Q=!1;if(D){X=d.get(le),X===void 0&&(X=[],d.set(le,X));const me=D.textures;if(X.length!==me.length||X[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Oe=me.length;de<Oe;de++)X[de]=s.COLOR_ATTACHMENT0+de;X.length=me.length,Q=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Q=!0);Q&&s.drawBuffers(X)}function mt(D){return _!==D?(s.useProgram(D),_=D,!0):!1}const qe={[ci]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[Md]:s.FUNC_REVERSE_SUBTRACT};qe[Sd]=s.MIN,qe[bd]=s.MAX;const vt={[wd]:s.ZERO,[Ed]:s.ONE,[Td]:s.SRC_COLOR,[Zo]:s.SRC_ALPHA,[Id]:s.SRC_ALPHA_SATURATE,[Pd]:s.DST_COLOR,[Ad]:s.DST_ALPHA,[Cd]:s.ONE_MINUS_SRC_COLOR,[Ko]:s.ONE_MINUS_SRC_ALPHA,[Ld]:s.ONE_MINUS_DST_COLOR,[Rd]:s.ONE_MINUS_DST_ALPHA,[kd]:s.CONSTANT_COLOR,[Dd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[Od]:s.ONE_MINUS_CONSTANT_ALPHA};function N(D,le,X,Q,me,de,Oe,gt,Pt,tt){if(D===Vn){v===!0&&(Pe(s.BLEND),v=!1);return}if(v===!1&&(he(s.BLEND),v=!0),D!==xd){if(D!==p||tt!==x){if((m!==ci||g!==ci)&&(s.blendEquation(s.FUNC_ADD),m=ci,g=ci),tt)switch(D){case Gi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fc:s.blendFunc(s.ONE,s.ONE);break;case zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,S=null,T=null,w=null,C.set(0,0,0),R=0,p=D,x=tt}return}me=me||le,de=de||X,Oe=Oe||Q,(le!==m||me!==g)&&(s.blendEquationSeparate(qe[le],qe[me]),m=le,g=me),(X!==M||Q!==S||de!==T||Oe!==w)&&(s.blendFuncSeparate(vt[X],vt[Q],vt[de],vt[Oe]),M=X,S=Q,T=de,w=Oe),(gt.equals(C)===!1||Pt!==R)&&(s.blendColor(gt.r,gt.g,gt.b,Pt),C.copy(gt),R=Pt),p=D,x=!1}function en(D,le){D.side===mn?Pe(s.CULL_FACE):he(s.CULL_FACE);let X=D.side===Vt;le&&(X=!X),Xe(X),D.blending===Gi&&D.transparent===!1?N(Vn):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function Ye(D){D!==_d?(he(s.CULL_FACE),D!==P&&(D===Bc?s.cullFace(s.BACK):D===vd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),P=D}function Ae(D){D!==G&&(Y&&s.lineWidth(D),G=D)}function ht(D,le,X){D?(he(s.POLYGON_OFFSET_FILL),(F!==le||$!==X)&&(s.polygonOffset(le,X),F=le,$=X)):Pe(s.POLYGON_OFFSET_FILL)}function Ce(D){D?he(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+q-1),ce!==D&&(s.activeTexture(D),ce=D)}function b(D,le,X){X===void 0&&(ce===null?X=s.TEXTURE0+q-1:X=ce);let Q=pe[X];Q===void 0&&(Q={type:void 0,texture:void 0},pe[X]=Q),(Q.type!==D||Q.texture!==le)&&(ce!==X&&(s.activeTexture(X),ce=X),s.bindTexture(D,le||be[D]),Q.type=D,Q.texture=le)}function z(){const D=pe[ce];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(D){ot.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ot.copy(D))}function ve(D){K.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function $e(D,le){let X=l.get(le);X===void 0&&(X=new WeakMap,l.set(le,X));let Q=X.get(D);Q===void 0&&(Q=s.getUniformBlockIndex(le,D.name),X.set(D,Q))}function Fe(D,le){const Q=l.get(le).get(D);c.get(le)!==Q&&(s.uniformBlockBinding(le,Q,D.__bindingPointIndex),c.set(le,Q))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,pe={},u={},d=new WeakMap,f=[],_=null,v=!1,p=null,m=null,M=null,S=null,g=null,T=null,w=null,C=new Ie(0,0,0),R=0,x=!1,y=null,P=null,G=null,F=null,$=null,ot.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Pe,bindFramebuffer:Ue,drawBuffers:Ve,useProgram:mt,setBlending:N,setMaterial:en,setFlipSided:Xe,setCullFace:Ye,setLineWidth:Ae,setPolygonOffset:ht,setScissorTest:Ce,activeTexture:A,bindTexture:b,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:te,texImage2D:_e,texImage3D:Re,updateUBOMapping:$e,uniformBlockBinding:Fe,texStorage2D:je,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Ee,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:Le,viewport:ve,reset:ct}}function Ul(s,e,t,n){const i=x_(n);switch(t){case Lh:return s*e;case kh:return s*e;case Dh:return s*e*2;case rc:return s*e/i.components*i.byteLength;case oc:return s*e/i.components*i.byteLength;case Uh:return s*e*2/i.components*i.byteLength;case ac:return s*e*2/i.components*i.byteLength;case Ih:return s*e*3/i.components*i.byteLength;case hn:return s*e*4/i.components*i.byteLength;case cc:return s*e*4/i.components*i.byteLength;case xr:case yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Mr:case Sr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ha:case da:return Math.max(s,16)*Math.max(e,8)/4;case la:case ua:return Math.max(s,8)*Math.max(e,8)/2;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case va:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case br:case Pa:case La:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oh:case Ia:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ka:case Da:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x_(s){switch(s){case Ln:case Ah:return{byteLength:1,components:1};case Es:case Rh:case Is:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case di:case nc:case vn:return{byteLength:4,components:1};case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function y_(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,b){return f?new OffscreenCanvas(A,b):Dr("canvas")}function v(A,b,z){let J=1;const te=Ce(A);if((te.width>z||te.height>z)&&(J=z/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(J*te.width),Ee=Math.floor(J*te.height);u===void 0&&(u=_(Z,Ee));const ue=b?_(Z,Ee):u;return ue.width=Z,ue.height=Ee,ue.getContext("2d").drawImage(A,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+Ee+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function p(A){return A.generateMipmaps}function m(A){s.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(A,b,z,J,te=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=b;if(b===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8)),b===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),b===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8)),b===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),b===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),b===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),b===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),b===s.RGBA){const Ee=te?Xr:Ze.getTransfer(J);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=Ee===st?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(A,b){let z;return A?b===null||b===di||b===ji?z=s.DEPTH24_STENCIL8:b===vn?z=s.DEPTH32F_STENCIL8:b===Es&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===di||b===ji?z=s.DEPTH_COMPONENT24:b===vn?z=s.DEPTH_COMPONENT32F:b===Es&&(z=s.DEPTH_COMPONENT16),z}function T(A,b){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Wt&&A.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){const b=A.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&h.delete(b)}function C(A){const b=A.target;b.removeEventListener("dispose",C),y(b)}function R(A){const b=n.get(A);if(b.__webglInit===void 0)return;const z=A.source,J=d.get(z);if(J){const te=J[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&x(A),Object.keys(J).length===0&&d.delete(z)}n.remove(A)}function x(A){const b=n.get(A);s.deleteTexture(b.__webglTexture);const z=A.source,J=d.get(z);delete J[b.__cacheKey],o.memory.textures--}function y(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let te=0;te<b.__webglFramebuffer[J].length;te++)s.deleteFramebuffer(b.__webglFramebuffer[J][te]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=A.textures;for(let J=0,te=z.length;J<te;J++){const Z=n.get(z[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(A)}let P=0;function G(){P=0}function F(){const A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function $(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function q(A,b){const z=n.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,A,b);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+b)}function Y(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){K(z,A,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+b)}function ee(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){K(z,A,b);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+b)}function W(A,b){const z=n.get(A);if(A.version>0&&z.__version!==A.version){re(z,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+b)}const ce={[aa]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[ca]:s.MIRRORED_REPEAT},pe={[Wt]:s.NEAREST,[Xd]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[oo]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},we={[jd]:s.NEVER,[tf]:s.ALWAYS,[Zd]:s.LESS,[Bh]:s.LEQUAL,[Kd]:s.EQUAL,[ef]:s.GEQUAL,[Jd]:s.GREATER,[Qd]:s.NOTEQUAL};function Ge(A,b){if(b.type===vn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===oo||b.magFilter===zs||b.magFilter===Gn||b.minFilter===_n||b.minFilter===oo||b.minFilter===zs||b.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ce[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ce[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ce[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,pe[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,we[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wt||b.minFilter!==zs&&b.minFilter!==Gn||b.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));const J=b.source;let te=d.get(J);te===void 0&&(te={},d.set(J,te));const Z=$(b);if(Z!==A.__cacheKey){te[Z]===void 0&&(te[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[Z].usedTimes++;const Ee=te[A.__cacheKey];Ee!==void 0&&(te[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&x(b)),A.__cacheKey=Z,A.__webglTexture=te[Z].texture}return z}function K(A,b,z){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);const te=ot(A,b),Z=b.source;t.bindTexture(J,A.__webglTexture,s.TEXTURE0+z);const Ee=n.get(Z);if(Z.version!==Ee.__version||te===!0){t.activeTexture(s.TEXTURE0+z);const ue=Ze.getPrimaries(Ze.workingColorSpace),ge=b.colorSpace===zn?null:Ze.getPrimaries(b.colorSpace),je=b.colorSpace===zn||ue===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ie=v(b.image,!1,i.maxTextureSize);ie=ht(b,ie);const _e=r.convert(b.format,b.colorSpace),Re=r.convert(b.type);let Le=S(b.internalFormat,_e,Re,b.colorSpace,b.isVideoTexture);Ge(J,b);let ve;const $e=b.mipmaps,Fe=b.isVideoTexture!==!0,ct=Ee.__version===void 0||te===!0,D=Z.dataReady,le=T(b,ie);if(b.isDepthTexture)Le=g(b.format===Zi,b.type),ct&&(Fe?t.texStorage2D(s.TEXTURE_2D,1,Le,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Le,ie.width,ie.height,0,_e,Re,null));else if(b.isDataTexture)if($e.length>0){Fe&&ct&&t.texStorage2D(s.TEXTURE_2D,le,Le,$e[0].width,$e[0].height);for(let X=0,Q=$e.length;X<Q;X++)ve=$e[X],Fe?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ve.width,ve.height,_e,Re,ve.data):t.texImage2D(s.TEXTURE_2D,X,Le,ve.width,ve.height,0,_e,Re,ve.data);b.generateMipmaps=!1}else Fe?(ct&&t.texStorage2D(s.TEXTURE_2D,le,Le,ie.width,ie.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,_e,Re,ie.data)):t.texImage2D(s.TEXTURE_2D,0,Le,ie.width,ie.height,0,_e,Re,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Fe&&ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,le,Le,$e[0].width,$e[0].height,ie.depth);for(let X=0,Q=$e.length;X<Q;X++)if(ve=$e[X],b.format!==hn)if(_e!==null)if(Fe){if(D)if(b.layerUpdates.size>0){const me=Ul(ve.width,ve.height,b.format,b.type);for(const de of b.layerUpdates){const Oe=ve.data.subarray(de*me/ve.data.BYTES_PER_ELEMENT,(de+1)*me/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,de,ve.width,ve.height,1,_e,Oe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ie.depth,_e,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Le,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ie.depth,_e,Re,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Le,ve.width,ve.height,ie.depth,0,_e,Re,ve.data)}else{Fe&&ct&&t.texStorage2D(s.TEXTURE_2D,le,Le,$e[0].width,$e[0].height);for(let X=0,Q=$e.length;X<Q;X++)ve=$e[X],b.format!==hn?_e!==null?Fe?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Le,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,ve.width,ve.height,_e,Re,ve.data):t.texImage2D(s.TEXTURE_2D,X,Le,ve.width,ve.height,0,_e,Re,ve.data)}else if(b.isDataArrayTexture)if(Fe){if(ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,le,Le,ie.width,ie.height,ie.depth),D)if(b.layerUpdates.size>0){const X=Ul(ie.width,ie.height,b.format,b.type);for(const Q of b.layerUpdates){const me=ie.data.subarray(Q*X/ie.data.BYTES_PER_ELEMENT,(Q+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ie.width,ie.height,1,_e,Re,me)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,Re,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,ie.width,ie.height,ie.depth,0,_e,Re,ie.data);else if(b.isData3DTexture)Fe?(ct&&t.texStorage3D(s.TEXTURE_3D,le,Le,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,Re,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Le,ie.width,ie.height,ie.depth,0,_e,Re,ie.data);else if(b.isFramebufferTexture){if(ct)if(Fe)t.texStorage2D(s.TEXTURE_2D,le,Le,ie.width,ie.height);else{let X=ie.width,Q=ie.height;for(let me=0;me<le;me++)t.texImage2D(s.TEXTURE_2D,me,Le,X,Q,0,_e,Re,null),X>>=1,Q>>=1}}else if($e.length>0){if(Fe&&ct){const X=Ce($e[0]);t.texStorage2D(s.TEXTURE_2D,le,Le,X.width,X.height)}for(let X=0,Q=$e.length;X<Q;X++)ve=$e[X],Fe?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,_e,Re,ve):t.texImage2D(s.TEXTURE_2D,X,Le,_e,Re,ve);b.generateMipmaps=!1}else if(Fe){if(ct){const X=Ce(ie);t.texStorage2D(s.TEXTURE_2D,le,Le,X.width,X.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,Re,ie)}else t.texImage2D(s.TEXTURE_2D,0,Le,_e,Re,ie);p(b)&&m(J),Ee.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function re(A,b,z){if(b.image.length!==6)return;const J=ot(A,b),te=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+z);const Z=n.get(te);if(te.version!==Z.__version||J===!0){t.activeTexture(s.TEXTURE0+z);const Ee=Ze.getPrimaries(Ze.workingColorSpace),ue=b.colorSpace===zn?null:Ze.getPrimaries(b.colorSpace),ge=b.colorSpace===zn||Ee===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const je=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!je&&!ie?_e[Q]=v(b.image[Q],!0,i.maxCubemapSize):_e[Q]=ie?b.image[Q].image:b.image[Q],_e[Q]=ht(b,_e[Q]);const Re=_e[0],Le=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),$e=S(b.internalFormat,Le,ve,b.colorSpace),Fe=b.isVideoTexture!==!0,ct=Z.__version===void 0||J===!0,D=te.dataReady;let le=T(b,Re);Ge(s.TEXTURE_CUBE_MAP,b);let X;if(je){Fe&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,le,$e,Re.width,Re.height);for(let Q=0;Q<6;Q++){X=_e[Q].mipmaps;for(let me=0;me<X.length;me++){const de=X[me];b.format!==hn?Le!==null?Fe?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,de.width,de.height,Le,de.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,$e,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,de.width,de.height,Le,ve,de.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,$e,de.width,de.height,0,Le,ve,de.data)}}}else{if(X=b.mipmaps,Fe&&ct){X.length>0&&le++;const Q=Ce(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,le,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ie){Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,Le,ve,_e[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,_e[Q].width,_e[Q].height,0,Le,ve,_e[Q].data);for(let me=0;me<X.length;me++){const Oe=X[me].image[Q].image;Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Oe.width,Oe.height,Le,ve,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,$e,Oe.width,Oe.height,0,Le,ve,Oe.data)}}else{Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Le,ve,_e[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Le,ve,_e[Q]);for(let me=0;me<X.length;me++){const de=X[me];Fe?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Le,ve,de.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,$e,Le,ve,de.image[Q])}}}p(b)&&m(s.TEXTURE_CUBE_MAP),Z.__version=te.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function be(A,b,z,J,te,Z){const Ee=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),ge=S(z.internalFormat,Ee,ue,z.colorSpace),je=n.get(b),ie=n.get(z);if(ie.__renderTarget=b,!je.__hasExternalTextures){const _e=Math.max(1,b.width>>Z),Re=Math.max(1,b.height>>Z);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,ge,_e,Re,b.depth,0,Ee,ue,null):t.texImage2D(te,Z,ge,_e,Re,0,Ee,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Ye(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,te,ie.__webglTexture,0,Xe(b)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,te,ie.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(A,b,z){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const J=b.depthTexture,te=J&&J.isDepthTexture?J.type:null,Z=g(b.stencilBuffer,te),Ee=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=Xe(b);Ye(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,Z,b.width,b.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,Z,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Z,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,A)}else{const J=b.textures;for(let te=0;te<J.length;te++){const Z=J[te],Ee=r.convert(Z.format,Z.colorSpace),ue=r.convert(Z.type),ge=S(Z.internalFormat,Ee,ue,Z.colorSpace),je=Xe(b);z&&Ye(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,je,ge,b.width,b.height):Ye(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je,ge,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ge,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const te=J.__webglTexture,Z=Xe(b);if(b.depthTexture.format===Hi)Ye(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,te,0);else if(b.depthTexture.format===Zi)Ye(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ue(A){const b=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Pe(b.__webglFramebuffer,A)}else if(z){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),he(b.__webglDepthbuffer[J],A,!1);else{const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),he(b.__webglDepthbuffer,A,!1);else{const J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,te)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(A,b,z){const J=n.get(A);b!==void 0&&be(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ue(A)}function mt(A){const b=A.texture,z=n.get(A),J=n.get(b);A.addEventListener("dispose",C);const te=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let ge=0;ge<b.mipmaps.length;ge++)z.__webglFramebuffer[ue][ge]=s.createFramebuffer()}else z.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)z.__webglFramebuffer[ue]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let ue=0,ge=te.length;ue<ge;ue++){const je=n.get(te[ue]);je.__webglTexture===void 0&&(je.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Ye(A)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<te.length;ue++){const ge=te[ue];z.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);const je=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),_e=S(ge.internalFormat,je,ie,ge.colorSpace,A.isXRRenderTarget===!0),Re=Xe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,_e,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),he(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Ge(s.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)be(z.__webglFramebuffer[ue][ge],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else be(z.__webglFramebuffer[ue],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(b)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ue=0,ge=te.length;ue<ge;ue++){const je=te[ue],ie=n.get(je);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),Ge(s.TEXTURE_2D,je),be(z.__webglFramebuffer,A,je,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,0),p(je)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),Ge(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)be(z.__webglFramebuffer[ge],A,b,s.COLOR_ATTACHMENT0,ue,ge);else be(z.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,ue,0);p(b)&&m(ue),t.unbindTexture()}A.depthBuffer&&Ue(A)}function qe(A){const b=A.textures;for(let z=0,J=b.length;z<J;z++){const te=b[z];if(p(te)){const Z=M(A),Ee=n.get(te).__webglTexture;t.bindTexture(Z,Ee),m(Z),t.unbindTexture()}}}const vt=[],N=[];function en(A){if(A.samples>0){if(Ye(A)===!1){const b=A.textures,z=A.width,J=A.height;let te=s.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(A),ue=b.length>1;if(ue)for(let ge=0;ge<b.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ge=0;ge<b.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const je=n.get(b[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,je,0)}s.blitFramebuffer(0,0,z,J,0,0,z,J,te,s.NEAREST),c===!0&&(vt.length=0,N.length=0,vt.push(s.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.resolveDepthBuffer===!1&&(vt.push(Z),N.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<b.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const je=n.get(b[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Xe(A){return Math.min(i.maxSamples,A.samples)}function Ye(A){const b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(A){const b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function ht(A,b){const z=A.colorSpace,J=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Ji&&z!==zn&&(Ze.getTransfer(z)===st?(J!==hn||te!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=Ve,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ye}function M_(s,e){function t(n,i=zn){let r;const o=Ze.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===ic)return s.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return s.BYTE;if(n===Rh)return s.SHORT;if(n===Es)return s.UNSIGNED_SHORT;if(n===nc)return s.INT;if(n===di)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Is)return s.HALF_FLOAT;if(n===Lh)return s.ALPHA;if(n===Ih)return s.RGB;if(n===hn)return s.RGBA;if(n===kh)return s.LUMINANCE;if(n===Dh)return s.LUMINANCE_ALPHA;if(n===Hi)return s.DEPTH_COMPONENT;if(n===Zi)return s.DEPTH_STENCIL;if(n===rc)return s.RED;if(n===oc)return s.RED_INTEGER;if(n===Uh)return s.RG;if(n===ac)return s.RG_INTEGER;if(n===cc)return s.RGBA_INTEGER;if(n===xr||n===yr||n===Mr||n===Sr)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ha||n===ua||n===da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===pa||n===ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===pa)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===_a||n===va||n===xa||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ea||n===Ta||n===Ca||n===Aa||n===Ra)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===va)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===Pa||n===La)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===br)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oh||n===Ia||n===ka||n===Da)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class S_ extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class We extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b_={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;l.inputState.pinching&&d>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`;class T_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ut,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qn({vertexShader:w_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C_ extends Qi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,_=null;const v=new T_,p=t.getContextAttributes();let m=null,M=null;const S=[],g=[],T=new ae;let w=null;const C=new Kt;C.viewport=new rt;const R=new Kt;R.viewport=new rt;const x=[C,R],y=new S_;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=S[K];return re===void 0&&(re=new Do,S[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=S[K];return re===void 0&&(re=new Do,S[K]=re),re.getGripSpace()},this.getHand=function(K){let re=S[K];return re===void 0&&(re=new Do,S[K]=re),re.getHandSpace()};function F(K){const re=g.indexOf(K.inputSource);if(re===-1)return;const be=S[re];be!==void 0&&(be.update(K.inputSource,K.frame,l||o),be.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",q);for(let K=0;K<S.length;K++){const re=g[K];re!==null&&(g[K]=null,S[K].disconnect(re))}P=null,G=null,v.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,M=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",$),i.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){const re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new fi(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,be=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?Zi:Hi,be=p.stencil?ji:di);const Pe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new fi(d.textureWidth,d.textureHeight,{format:hn,type:Ln,depthTexture:new Zh(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ot.setContext(i),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(K){for(let re=0;re<K.removed.length;re++){const be=K.removed[re],he=g.indexOf(be);he>=0&&(g[he]=null,S[he].disconnect(be))}for(let re=0;re<K.added.length;re++){const be=K.added[re];let he=g.indexOf(be);if(he===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=g.length){g.push(be),he=Ue;break}else if(g[Ue]===null){g[Ue]=be,he=Ue;break}if(he===-1)break}const Pe=S[he];Pe&&Pe.connect(be)}}const Y=new L,ee=new L;function W(K,re,be){Y.setFromMatrixPosition(re.matrixWorld),ee.setFromMatrixPosition(be.matrixWorld);const he=Y.distanceTo(ee),Pe=re.projectionMatrix.elements,Ue=be.projectionMatrix.elements,Ve=Pe[14]/(Pe[10]-1),mt=Pe[14]/(Pe[10]+1),qe=(Pe[9]+1)/Pe[5],vt=(Pe[9]-1)/Pe[5],N=(Pe[8]-1)/Pe[0],en=(Ue[8]+1)/Ue[0],Xe=Ve*N,Ye=Ve*en,Ae=he/(-N+en),ht=Ae*-N;if(re.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ht),K.translateZ(Ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Ce=Ve+Ae,A=mt+Ae,b=Xe-ht,z=Ye+(he-ht),J=qe*mt/A*Ce,te=vt*mt/A*Ce;K.projectionMatrix.makePerspective(b,z,J,te,Ce,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ce(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let re=K.near,be=K.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(be=v.depthFar)),y.near=R.near=C.near=re,y.far=R.far=C.far=be,(P!==y.near||G!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,G=y.far),C.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,y.layers.mask=C.layers.mask|R.layers.mask;const he=K.parent,Pe=y.cameras;ce(y,he);for(let Ue=0;Ue<Pe.length;Ue++)ce(Pe[Ue],he);Pe.length===2?W(y,C,R):y.projectionMatrix.copy(C.projectionMatrix),pe(K,y,he)};function pe(K,re,be){be===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ts*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let we=null;function Ge(K,re){if(h=re.getViewerPose(l||o),_=re,h!==null){const be=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let he=!1;be.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let Ue=0;Ue<be.length;Ue++){const Ve=be[Ue];let mt=null;if(f!==null)mt=f.getViewport(Ve);else{const vt=u.getViewSubImage(d,Ve);mt=vt.viewport,Ue===0&&(e.setRenderTargetTextures(M,vt.colorTexture,d.ignoreDepthValues?void 0:vt.depthStencilTexture),e.setRenderTarget(M))}let qe=x[Ue];qe===void 0&&(qe=new Kt,qe.layers.enable(Ue),qe.viewport=new rt,x[Ue]=qe),qe.matrix.fromArray(Ve.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Ve.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(mt.x,mt.y,mt.width,mt.height),Ue===0&&(y.matrix.copy(qe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(qe)}const Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ue=u.getDepthInformation(be[0]);Ue&&Ue.isValid&&Ue.texture&&v.init(e,Ue,i.renderState)}}for(let be=0;be<S.length;be++){const he=g[be],Pe=S[be];he!==null&&Pe!==void 0&&Pe.update(he,re,l||o)}we&&we(K,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),_=null}const ot=new qh;ot.setAnimationLoop(Ge),this.setAnimationLoop=function(K){we=K},this.dispose=function(){}}}const ri=new Dt,A_=new Je;function R_(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Xh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,M,S,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,g)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Vt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Vt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=e.get(m),S=M.envMap,g=M.envMapRotation;S&&(p.envMap.value=S,ri.copy(g),ri.x*=-1,ri.y*=-1,ri.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),p.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(ri)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function P_(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const g=S.program;n.uniformBlockBinding(M,g)}function l(M,S){let g=i[M.id];g===void 0&&(_(M),g=h(M),i[M.id]=g,M.addEventListener("dispose",p));const T=S.program;n.updateUBOMapping(M,T);const w=e.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function h(M){const S=u();M.__bindingPointIndex=S;const g=s.createBuffer(),T=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,g),g}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const S=i[M.id],g=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,C=g.length;w<C;w++){const R=Array.isArray(g[w])?g[w]:[g[w]];for(let x=0,y=R.length;x<y;x++){const P=R[x];if(f(P,w,x,T)===!0){const G=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let $=0;for(let q=0;q<F.length;q++){const Y=F[q],ee=v(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,G+$,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,$),$+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,S,g,T){const w=M.value,C=S+"_"+g;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const R=T[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function _(M){const S=M.uniforms;let g=0;const T=16;for(let C=0,R=S.length;C<R;C++){const x=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,P=x.length;y<P;y++){const G=x[y],F=Array.isArray(G.value)?G.value:[G.value];for(let $=0,q=F.length;$<q;$++){const Y=F[$],ee=v(Y),W=g%T,ce=W%ee.boundary,pe=W+ce;g+=ce,pe!==0&&T-pe<ee.storage&&(g+=T-pe),G.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=g,g+=ee.storage}}}const w=g%T;return w>0&&(g+=T-w),M.__size=g,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function p(M){const S=M.target;S.removeEventListener("dispose",p);const g=o.indexOf(S.__bindingPointIndex);o.splice(g,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class L_{constructor(e={}){const{canvas:t=xf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=Wn,this.toneMappingExposure=1;const g=this;let T=!1,w=0,C=0,R=null,x=-1,y=null;const P=new rt,G=new rt;let F=null;const $=new Ie(0);let q=0,Y=t.width,ee=t.height,W=1,ce=null,pe=null;const we=new rt(0,0,Y,ee),Ge=new rt(0,0,Y,ee);let ot=!1;const K=new uc;let re=!1,be=!1;const he=new Je,Pe=new Je,Ue=new L,Ve=new rt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function vt(){return R===null?W:1}let N=n;function en(E,U){return t.getContext(E,U)}try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tc}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",de,!1),N===null){const U="webgl2";if(N=en(U,E),N===null)throw en(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xe,Ye,Ae,ht,Ce,A,b,z,J,te,Z,Ee,ue,ge,je,ie,_e,Re,Le,ve,$e,Fe,ct,D;function le(){Xe=new O0(N),Xe.init(),Fe=new M_(N,Xe),Ye=new P0(N,Xe,e,Fe),Ae=new v_(N,Xe),Ye.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),ht=new F0(N),Ce=new i_,A=new y_(N,Xe,Ae,Ce,Ye,Fe,ht),b=new I0(g),z=new U0(g),J=new Yf(N),ct=new A0(N,J),te=new N0(N,J,ht,ct),Z=new G0(N,te,J,ht),Le=new z0(N,Ye,A),ie=new L0(Ce),Ee=new n_(g,b,z,Xe,Ye,ct,ie),ue=new R_(g,Ce),ge=new r_,je=new u_(Xe),Re=new C0(g,b,z,Ae,Z,f,c),_e=new g_(g,Z,Ye),D=new P_(N,ht,Ye,Ae),ve=new R0(N,Xe,ht),$e=new B0(N,Xe,ht),ht.programs=Ee.programs,g.capabilities=Ye,g.extensions=Xe,g.properties=Ce,g.renderLists=ge,g.shadowMap=_e,g.state=Ae,g.info=ht}le();const X=new C_(g,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(Y,ee,!1))},this.getSize=function(E){return E.set(Y,ee)},this.setSize=function(E,U,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,ee=U,t.width=Math.floor(E*W),t.height=Math.floor(U*W),H===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Y*W,ee*W).floor()},this.setDrawingBufferSize=function(E,U,H){Y=E,ee=U,W=H,t.width=Math.floor(E*H),t.height=Math.floor(U*H),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,U,H,V){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,U,H,V),Ae.viewport(P.copy(we).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Ge)},this.setScissor=function(E,U,H,V){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,U,H,V),Ae.scissor(G.copy(Ge).multiplyScalar(W).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){Ae.setScissorTest(ot=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(E=!0,U=!0,H=!0){let V=0;if(E){let O=!1;if(R!==null){const se=R.texture.format;O=se===cc||se===ac||se===oc}if(O){const se=R.texture.type,fe=se===Ln||se===di||se===Es||se===ji||se===ic||se===sc,ye=Re.getClearColor(),Me=Re.getClearAlpha(),ke=ye.r,Ne=ye.g,Se=ye.b;fe?(_[0]=ke,_[1]=Ne,_[2]=Se,_[3]=Me,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=ke,v[1]=Ne,v[2]=Se,v[3]=Me,N.clearBufferiv(N.COLOR,0,v))}else V|=N.COLOR_BUFFER_BIT}U&&(V|=N.DEPTH_BUFFER_BIT),H&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ge.dispose(),je.dispose(),Ce.dispose(),b.dispose(),z.dispose(),Z.dispose(),ct.dispose(),D.dispose(),Ee.dispose(),X.dispose(),X.removeEventListener("sessionstart",Pc),X.removeEventListener("sessionend",Lc),Qn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=ht.autoReset,U=_e.enabled,H=_e.autoUpdate,V=_e.needsUpdate,O=_e.type;le(),ht.autoReset=E,_e.enabled=U,_e.autoUpdate=H,_e.needsUpdate=V,_e.type=O}function de(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oe(E){const U=E.target;U.removeEventListener("dispose",Oe),gt(U)}function gt(E){Pt(E),Ce.remove(E)}function Pt(E){const U=Ce.get(E).programs;U!==void 0&&(U.forEach(function(H){Ee.releaseProgram(H)}),E.isShaderMaterial&&Ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,H,V,O,se){U===null&&(U=mt);const fe=O.isMesh&&O.matrixWorld.determinant()<0,ye=hd(E,U,H,V,O);Ae.setMaterial(V,fe);let Me=H.index,ke=1;if(V.wireframe===!0){if(Me=te.getWireframeAttribute(H),Me===void 0)return;ke=2}const Ne=H.drawRange,Se=H.attributes.position;let Ke=Ne.start*ke,lt=(Ne.start+Ne.count)*ke;se!==null&&(Ke=Math.max(Ke,se.start*ke),lt=Math.min(lt,(se.start+se.count)*ke)),Me!==null?(Ke=Math.max(Ke,0),lt=Math.min(lt,Me.count)):Se!=null&&(Ke=Math.max(Ke,0),lt=Math.min(lt,Se.count));const ut=lt-Ke;if(ut<0||ut===1/0)return;ct.setup(O,V,ye,H,Me);let Gt,Qe=ve;if(Me!==null&&(Gt=J.get(Me),Qe=$e,Qe.setIndex(Gt)),O.isMesh)V.wireframe===!0?(Ae.setLineWidth(V.wireframeLinewidth*vt()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(O.isLine){let Te=V.linewidth;Te===void 0&&(Te=1),Ae.setLineWidth(Te*vt()),O.isLineSegments?Qe.setMode(N.LINES):O.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else O.isPoints?Qe.setMode(N.POINTS):O.isSprite&&Qe.setMode(N.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Qe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Te=O._multiDrawStarts,Mn=O._multiDrawCounts,et=O._multiDrawCount,rn=Me?J.get(Me).bytesPerElement:1,xi=Ce.get(V).currentProgram.getUniforms();for(let Yt=0;Yt<et;Yt++)xi.setValue(N,"_gl_DrawID",Yt),Qe.render(Te[Yt]/rn,Mn[Yt])}else if(O.isInstancedMesh)Qe.renderInstances(Ke,ut,O.count);else if(H.isInstancedBufferGeometry){const Te=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Mn=Math.min(H.instanceCount,Te);Qe.renderInstances(Ke,ut,Mn)}else Qe.render(Ke,ut)};function tt(E,U,H){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,Fs(E,U,H),E.side=$n,E.needsUpdate=!0,Fs(E,U,H),E.side=mn):Fs(E,U,H)}this.compile=function(E,U,H=null){H===null&&(H=E),m=je.get(H),m.init(U),S.push(m),H.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),E!==H&&E.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const V=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const se=O.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){const ye=se[fe];tt(ye,H,O),V.add(ye)}else tt(se,H,O),V.add(se)}),S.pop(),m=null,V},this.compileAsync=function(E,U,H=null){const V=this.compile(E,U,H);return new Promise(O=>{function se(){if(V.forEach(function(fe){Ce.get(fe).currentProgram.isReady()&&V.delete(fe)}),V.size===0){O(E);return}setTimeout(se,10)}Xe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let sn=null;function yn(E){sn&&sn(E)}function Pc(){Qn.stop()}function Lc(){Qn.start()}const Qn=new qh;Qn.setAnimationLoop(yn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){sn=E,X.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},X.addEventListener("sessionstart",Pc),X.addEventListener("sessionend",Lc),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),E.isScene===!0&&E.onBeforeRender(g,E,U,R),m=je.get(E,S.length),m.init(U),S.push(m),Pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(Pe),be=this.localClippingEnabled,re=ie.init(this.clippingPlanes,be),p=ge.get(E,M.length),p.init(),M.push(p),X.enabled===!0&&X.isPresenting===!0){const se=g.xr.getDepthSensingMesh();se!==null&&ro(se,U,-1/0,g.sortObjects)}ro(E,U,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(ce,pe),qe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,qe&&Re.addToRenderList(p,E),this.info.render.frame++,re===!0&&ie.beginShadows();const H=m.state.shadowsArray;_e.render(H,E,U),re===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,O=p.transmissive;if(m.setupLights(),U.isArrayCamera){const se=U.cameras;if(O.length>0)for(let fe=0,ye=se.length;fe<ye;fe++){const Me=se[fe];kc(V,O,E,Me)}qe&&Re.render(E);for(let fe=0,ye=se.length;fe<ye;fe++){const Me=se[fe];Ic(p,E,Me,Me.viewport)}}else O.length>0&&kc(V,O,E,U),qe&&Re.render(E),Ic(p,E,U);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(g,E,U),ct.resetDefaultState(),x=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],re===!0&&ie.setGlobalState(g.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function ro(E,U,H,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){V&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);const fe=Z.update(E),ye=E.material;ye.visible&&p.push(E,fe,ye,H,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const fe=Z.update(E),ye=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ve.copy(fe.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(ye)){const Me=fe.groups;for(let ke=0,Ne=Me.length;ke<Ne;ke++){const Se=Me[ke],Ke=ye[Se.materialIndex];Ke&&Ke.visible&&p.push(E,fe,Ke,H,Ve.z,Se)}}else ye.visible&&p.push(E,fe,ye,H,Ve.z,null)}}const se=E.children;for(let fe=0,ye=se.length;fe<ye;fe++)ro(se[fe],U,H,V)}function Ic(E,U,H,V){const O=E.opaque,se=E.transmissive,fe=E.transparent;m.setupLightsView(H),re===!0&&ie.setGlobalState(g.clippingPlanes,H),V&&Ae.viewport(P.copy(V)),O.length>0&&Bs(O,U,H),se.length>0&&Bs(se,U,H),fe.length>0&&Bs(fe,U,H),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function kc(E,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new fi(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Is:Ln,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const se=m.state.transmissionRenderTarget[V.id],fe=V.viewport||P;se.setSize(fe.z,fe.w);const ye=g.getRenderTarget();g.setRenderTarget(se),g.getClearColor($),q=g.getClearAlpha(),q<1&&g.setClearColor(16777215,.5),g.clear(),qe&&Re.render(H);const Me=g.toneMapping;g.toneMapping=Wn;const ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),re===!0&&ie.setGlobalState(g.clippingPlanes,V),Bs(E,H,V),A.updateMultisampleRenderTarget(se),A.updateRenderTargetMipmap(se),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Se=0,Ke=U.length;Se<Ke;Se++){const lt=U[Se],ut=lt.object,Gt=lt.geometry,Qe=lt.material,Te=lt.group;if(Qe.side===mn&&ut.layers.test(V.layers)){const Mn=Qe.side;Qe.side=Vt,Qe.needsUpdate=!0,Dc(ut,H,V,Gt,Qe,Te),Qe.side=Mn,Qe.needsUpdate=!0,Ne=!0}}Ne===!0&&(A.updateMultisampleRenderTarget(se),A.updateRenderTargetMipmap(se))}g.setRenderTarget(ye),g.setClearColor($,q),ke!==void 0&&(V.viewport=ke),g.toneMapping=Me}function Bs(E,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let O=0,se=E.length;O<se;O++){const fe=E[O],ye=fe.object,Me=fe.geometry,ke=V===null?fe.material:V,Ne=fe.group;ye.layers.test(H.layers)&&Dc(ye,U,H,Me,ke,Ne)}}function Dc(E,U,H,V,O,se){E.onBeforeRender(g,U,H,V,O,se),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(g,U,H,V,E,se),O.transparent===!0&&O.side===mn&&O.forceSinglePass===!1?(O.side=Vt,O.needsUpdate=!0,g.renderBufferDirect(H,U,V,O,E,se),O.side=$n,O.needsUpdate=!0,g.renderBufferDirect(H,U,V,O,E,se),O.side=mn):g.renderBufferDirect(H,U,V,O,E,se),E.onAfterRender(g,U,H,V,O,se)}function Fs(E,U,H){U.isScene!==!0&&(U=mt);const V=Ce.get(E),O=m.state.lights,se=m.state.shadowsArray,fe=O.state.version,ye=Ee.getParameters(E,O.state,se,U,H),Me=Ee.getProgramCacheKey(ye);let ke=V.programs;V.environment=E.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(E.isMeshStandardMaterial?z:b).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",Oe),ke=new Map,V.programs=ke);let Ne=ke.get(Me);if(Ne!==void 0){if(V.currentProgram===Ne&&V.lightsStateVersion===fe)return Oc(E,ye),Ne}else ye.uniforms=Ee.getUniforms(E),E.onBeforeCompile(ye,g),Ne=Ee.acquireProgram(ye,Me),ke.set(Me,Ne),V.uniforms=ye.uniforms;const Se=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=ie.uniform),Oc(E,ye),V.needsLights=dd(E),V.lightsStateVersion=fe,V.needsLights&&(Se.ambientLightColor.value=O.state.ambient,Se.lightProbe.value=O.state.probe,Se.directionalLights.value=O.state.directional,Se.directionalLightShadows.value=O.state.directionalShadow,Se.spotLights.value=O.state.spot,Se.spotLightShadows.value=O.state.spotShadow,Se.rectAreaLights.value=O.state.rectArea,Se.ltc_1.value=O.state.rectAreaLTC1,Se.ltc_2.value=O.state.rectAreaLTC2,Se.pointLights.value=O.state.point,Se.pointLightShadows.value=O.state.pointShadow,Se.hemisphereLights.value=O.state.hemi,Se.directionalShadowMap.value=O.state.directionalShadowMap,Se.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Se.spotShadowMap.value=O.state.spotShadowMap,Se.spotLightMatrix.value=O.state.spotLightMatrix,Se.spotLightMap.value=O.state.spotLightMap,Se.pointShadowMap.value=O.state.pointShadowMap,Se.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Ne,V.uniformsList=null,Ne}function Uc(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=wr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Oc(E,U){const H=Ce.get(E);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function hd(E,U,H,V,O){U.isScene!==!0&&(U=mt),A.resetTextureUnits();const se=U.fog,fe=V.isMeshStandardMaterial?U.environment:null,ye=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ji,Me=(V.isMeshStandardMaterial?z:b).get(V.envMap||fe),ke=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ne=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!H.morphAttributes.position,Ke=!!H.morphAttributes.normal,lt=!!H.morphAttributes.color;let ut=Wn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ut=g.toneMapping);const Gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qe=Gt!==void 0?Gt.length:0,Te=Ce.get(V),Mn=m.state.lights;if(re===!0&&(be===!0||E!==y)){const tn=E===y&&V.id===x;ie.setState(V,E,tn)}let et=!1;V.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Mn.state.version||Te.outputColorSpace!==ye||O.isBatchedMesh&&Te.batching===!1||!O.isBatchedMesh&&Te.batching===!0||O.isBatchedMesh&&Te.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Te.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Te.instancing===!1||!O.isInstancedMesh&&Te.instancing===!0||O.isSkinnedMesh&&Te.skinning===!1||!O.isSkinnedMesh&&Te.skinning===!0||O.isInstancedMesh&&Te.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Te.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Te.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Te.instancingMorph===!1&&O.morphTexture!==null||Te.envMap!==Me||V.fog===!0&&Te.fog!==se||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ie.numPlanes||Te.numIntersection!==ie.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==Ne||Te.morphTargets!==Se||Te.morphNormals!==Ke||Te.morphColors!==lt||Te.toneMapping!==ut||Te.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Te.__version=V.version);let rn=Te.currentProgram;et===!0&&(rn=Fs(V,U,O));let xi=!1,Yt=!1,ts=!1;const dt=rn.getUniforms(),dn=Te.uniforms;if(Ae.useProgram(rn.program)&&(xi=!0,Yt=!0,ts=!0),V.id!==x&&(x=V.id,Yt=!0),xi||y!==E){Ae.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),Mf(he),Sf(he),dt.setValue(N,"projectionMatrix",he)):dt.setValue(N,"projectionMatrix",E.projectionMatrix),dt.setValue(N,"viewMatrix",E.matrixWorldInverse);const In=dt.map.cameraPosition;In!==void 0&&In.setValue(N,Ue.setFromMatrixPosition(E.matrixWorld)),Ye.logarithmicDepthBuffer&&dt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Yt=!0,ts=!0)}if(O.isSkinnedMesh){dt.setOptional(N,O,"bindMatrix"),dt.setOptional(N,O,"bindMatrixInverse");const tn=O.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),dt.setValue(N,"boneTexture",tn.boneTexture,A))}O.isBatchedMesh&&(dt.setOptional(N,O,"batchingTexture"),dt.setValue(N,"batchingTexture",O._matricesTexture,A),dt.setOptional(N,O,"batchingIdTexture"),dt.setValue(N,"batchingIdTexture",O._indirectTexture,A),dt.setOptional(N,O,"batchingColorTexture"),O._colorsTexture!==null&&dt.setValue(N,"batchingColorTexture",O._colorsTexture,A));const ns=H.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&Le.update(O,H,rn),(Yt||Te.receiveShadow!==O.receiveShadow)&&(Te.receiveShadow=O.receiveShadow,dt.setValue(N,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(dn.envMap.value=Me,dn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(dn.envMapIntensity.value=U.environmentIntensity),Yt&&(dt.setValue(N,"toneMappingExposure",g.toneMappingExposure),Te.needsLights&&ud(dn,ts),se&&V.fog===!0&&ue.refreshFogUniforms(dn,se),ue.refreshMaterialUniforms(dn,V,W,ee,m.state.transmissionRenderTarget[E.id]),wr.upload(N,Uc(Te),dn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wr.upload(N,Uc(Te),dn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(N,"center",O.center),dt.setValue(N,"modelViewMatrix",O.modelViewMatrix),dt.setValue(N,"normalMatrix",O.normalMatrix),dt.setValue(N,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const tn=V.uniformsGroups;for(let In=0,kn=tn.length;In<kn;In++){const Nc=tn[In];D.update(Nc,rn),D.bind(Nc,rn)}}return rn}function ud(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function dd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,U,H){Ce.get(E.texture).__webglTexture=U,Ce.get(E.depthTexture).__webglTexture=H;const V=Ce.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const H=Ce.get(E);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,H=0){R=E,w=U,C=H;let V=!0,O=null,se=!1,fe=!1;if(E){const Me=Ce.get(E);if(Me.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Me.__hasExternalTextures)A.rebindTextures(E,Ce.get(E.texture).__webglTexture,Ce.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Se=E.depthTexture;if(Me.__boundDepthTexture!==Se){if(Se!==null&&Ce.has(Se)&&(E.width!==Se.image.width||E.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(fe=!0);const Ne=Ce.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?O=Ne[U][H]:O=Ne[U],se=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?O=Ce.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[H]:O=Ne,P.copy(E.viewport),G.copy(E.scissor),F=E.scissorTest}else P.copy(we).multiplyScalar(W).floor(),G.copy(Ge).multiplyScalar(W).floor(),F=ot;if(Ae.bindFramebuffer(N.FRAMEBUFFER,O)&&V&&Ae.drawBuffers(E,O),Ae.viewport(P),Ae.scissor(G),Ae.setScissorTest(F),se){const Me=Ce.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,H)}else if(fe){const Me=Ce.get(E.texture),ke=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.__webglTexture,H||0,ke)}x=-1},this.readRenderTargetPixels=function(E,U,H,V,O,se,fe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye){Ae.bindFramebuffer(N.FRAMEBUFFER,ye);try{const Me=E.texture,ke=Me.format,Ne=Me.type;if(!Ye.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&H>=0&&H<=E.height-O&&N.readPixels(U,H,V,O,Fe.convert(ke),Fe.convert(Ne),se)}finally{const Me=R!==null?Ce.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(E,U,H,V,O,se,fe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye){const Me=E.texture,ke=Me.format,Ne=Me.type;if(!Ye.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-V&&H>=0&&H<=E.height-O){Ae.bindFramebuffer(N.FRAMEBUFFER,ye);const Se=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.bufferData(N.PIXEL_PACK_BUFFER,se.byteLength,N.STREAM_READ),N.readPixels(U,H,V,O,Fe.convert(ke),Fe.convert(Ne),0);const Ke=R!==null?Ce.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,Ke);const lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yf(N,lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Se),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,se),N.deleteBuffer(Se),N.deleteSync(lt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,H=0){E.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-H),O=Math.floor(E.image.width*V),se=Math.floor(E.image.height*V),fe=U!==null?U.x:0,ye=U!==null?U.y:0;A.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,fe,ye,O,se),Ae.unbindTexture()},this.copyTextureToTexture=function(E,U,H=null,V=null,O=0){E.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],U=arguments[2],O=arguments[3]||0,H=null);let se,fe,ye,Me,ke,Ne,Se,Ke,lt;const ut=E.isCompressedTexture?E.mipmaps[O]:E.image;H!==null?(se=H.max.x-H.min.x,fe=H.max.y-H.min.y,ye=H.isBox3?H.max.z-H.min.z:1,Me=H.min.x,ke=H.min.y,Ne=H.isBox3?H.min.z:0):(se=ut.width,fe=ut.height,ye=ut.depth||1,Me=0,ke=0,Ne=0),V!==null?(Se=V.x,Ke=V.y,lt=V.z):(Se=0,Ke=0,lt=0);const Gt=Fe.convert(U.format),Qe=Fe.convert(U.type);let Te;U.isData3DTexture?(A.setTexture3D(U,0),Te=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Te=N.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Te=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const Mn=N.getParameter(N.UNPACK_ROW_LENGTH),et=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=N.getParameter(N.UNPACK_SKIP_PIXELS),xi=N.getParameter(N.UNPACK_SKIP_ROWS),Yt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ut.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Me),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ne);const ts=E.isDataArrayTexture||E.isData3DTexture,dt=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const dn=Ce.get(E),ns=Ce.get(U),tn=Ce.get(dn.__renderTarget),In=Ce.get(ns.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,tn.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let kn=0;kn<ye;kn++)ts&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(E).__webglTexture,O,Ne+kn),E.isDepthTexture?(dt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(U).__webglTexture,O,lt+kn),N.blitFramebuffer(Me,ke,se,fe,Se,Ke,se,fe,N.DEPTH_BUFFER_BIT,N.NEAREST)):dt?N.copyTexSubImage3D(Te,O,Se,Ke,lt+kn,Me,ke,se,fe):N.copyTexSubImage2D(Te,O,Se,Ke,lt+kn,Me,ke,se,fe);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else dt?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Te,O,Se,Ke,lt,se,fe,ye,Gt,Qe,ut.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Te,O,Se,Ke,lt,se,fe,ye,Gt,ut.data):N.texSubImage3D(Te,O,Se,Ke,lt,se,fe,ye,Gt,Qe,ut):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,O,Se,Ke,se,fe,Gt,Qe,ut.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,O,Se,Ke,ut.width,ut.height,Gt,ut.data):N.texSubImage2D(N.TEXTURE_2D,O,Se,Ke,se,fe,Gt,Qe,ut);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,et),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,xi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt),O===0&&U.generateMipmaps&&N.generateMipmap(Te),Ae.unbindTexture()},this.copyTextureToTexture3D=function(E,U,H=null,V=null,O=0){return E.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],U=arguments[3],O=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,H,V,O)},this.initRenderTarget=function(E){Ce.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,Ae.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}class Ur{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new Ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class I_ extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dt,this.environmentIntensity=1,this.environmentRotation=new Dt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class k_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new L;class Or{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Or(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qr extends Zn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Di;const cs=new L,Ui=new L,Oi=new L,Ni=new ae,ls=new ae,tu=new Je,ar=new L,hs=new L,cr=new L,Ol=new ae,Uo=new ae,Nl=new ae;class fc extends _t{constructor(e=new qr){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new k_(t,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new Or(n,3,0,!1)),Di.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Di,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ui.setFromMatrixScale(this.matrixWorld),tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Oi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ui.multiplyScalar(-Oi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;lr(ar.set(-.5,-.5,0),Oi,o,Ui,i,r),lr(hs.set(.5,-.5,0),Oi,o,Ui,i,r),lr(cr.set(.5,.5,0),Oi,o,Ui,i,r),Ol.set(0,0),Uo.set(1,0),Nl.set(1,1);let a=e.ray.intersectTriangle(ar,hs,cr,!1,cs);if(a===null&&(lr(hs.set(-.5,.5,0),Oi,o,Ui,i,r),Uo.set(0,1),a=e.ray.intersectTriangle(ar,cr,hs,!1,cs),a===null))return;const c=e.ray.origin.distanceTo(cs);c<e.near||c>e.far||t.push({distance:c,point:cs.clone(),uv:Jt.getInterpolation(cs,ar,hs,cr,Ol,Uo,Nl,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function lr(s,e,t,n,i,r){Ni.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ls.x=r*Ni.x-i*Ni.y,ls.y=i*Ni.x+r*Ni.y):ls.copy(Ni),s.copy(e),s.x+=ls.x,s.y+=ls.y,s.applyMatrix4(tu)}class D_ extends Ut{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Wt,h=Wt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bl extends Qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bi=new Je,Fl=new Je,hr=[],zl=new pi,U_=new Je,us=new I,ds=new mi;class Oo extends I{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,U_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),zl.copy(e.boundingBox).applyMatrix4(Bi),this.boundingBox.union(zl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bi),ds.copy(e.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(us.geometry=this.geometry,us.material=this.material,us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),e.ray.intersectsSphere(ds)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bi),Fl.multiplyMatrices(n,Bi),us.matrixWorld=Fl,us.raycast(e,hr);for(let o=0,a=hr.length;o<a;o++){const c=hr[o];c.instanceId=r,c.object=this,t.push(c)}hr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new D_(new Float32Array(i*this.count),i,this.count,rc,vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Na extends Zn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nr=new L,Br=new L,Gl=new Je,fs=new Yr,ur=new mi,No=new L,Hl=new L;class nu extends _t{constructor(e=new Rt,t=new Na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Nr.fromBufferAttribute(t,i-1),Br.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Nr.distanceTo(Br);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(i),ur.radius+=r,e.ray.intersectsSphere(ur)===!1)return;Gl.copy(i).invert(),fs.copy(e.ray).applyMatrix4(Gl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=f,p=_-1;v<p;v+=l){const m=h.getX(v),M=h.getX(v+1),S=dr(this,e,fs,c,m,M);S&&t.push(S)}if(this.isLineLoop){const v=h.getX(_-1),p=h.getX(f),m=dr(this,e,fs,c,v,p);m&&t.push(m)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let v=f,p=_-1;v<p;v+=l){const m=dr(this,e,fs,c,v,v+1);m&&t.push(m)}if(this.isLineLoop){const v=dr(this,e,fs,c,_-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dr(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Nr.fromBufferAttribute(o,i),Br.fromBufferAttribute(o,r),t.distanceSqToSegment(Nr,Br,No,Hl)>n)return;No.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(No);if(!(c<e.near||c>e.far))return{distance:c,point:Hl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Vl=new L,Wl=new L;class O_ extends nu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Vl.fromBufferAttribute(t,i),Wl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vl.distanceTo(Wl);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class iu extends Zn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xl=new Je,Ba=new Yr,fr=new mi,pr=new L;class N_ extends _t{constructor(e=new Rt,t=new iu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(i),fr.radius+=r,e.ray.intersectsSphere(fr)===!1)return;Xl.copy(i).invert(),Ba.copy(e.ray).applyMatrix4(Xl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let _=d,v=f;_<v;_++){const p=l.getX(_);pr.fromBufferAttribute(u,p),Yl(pr,p,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let _=d,v=f;_<v;_++)pr.fromBufferAttribute(u,_),Yl(pr,_,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yl(s,e,t,n,i,r,o){const a=Ba.distanceSqToPoint(s);if(a<t){const c=new L;Ba.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Us extends Ut{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ae:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,i=[],r=[],o=[],a=new L,c=new Je;for(let f=0;f<=e;f++){const _=f/e;i[f]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(At(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,_))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(At(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class pc extends xn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class B_ extends pc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function mc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const mr=new L,Bo=new mc,Fo=new mc,zo=new mc;class F_ extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(mr.subVectors(i[0],i[1]).add(i[0]),l=mr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(mr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=mr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),p<1e-4&&(p=v),Bo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,_,v,p),Fo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,_,v,p),zo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,_,v,p)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Fo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),zo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Bo.calc(c),Fo.calc(c),zo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $l(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function z_(s,e){const t=1-s;return t*t*e}function G_(s,e){return 2*(1-s)*s*e}function H_(s,e){return s*s*e}function Ms(s,e,t,n){return z_(s,e)+G_(s,t)+H_(s,n)}function V_(s,e){const t=1-s;return t*t*t*e}function W_(s,e){const t=1-s;return 3*t*t*s*e}function X_(s,e){return 3*(1-s)*s*s*e}function Y_(s,e){return s*s*s*e}function Ss(s,e,t,n,i){return V_(s,e)+W_(s,t)+X_(s,n)+Y_(s,i)}class su extends xn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(e,i.x,r.x,o.x,a.x),Ss(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $_ extends xn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(e,i.x,r.x,o.x,a.x),Ss(e,i.y,r.y,o.y,a.y),Ss(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ru extends xn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class q_ extends xn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends xn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ms(e,i.x,r.x,o.x),Ms(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class j_ extends xn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ms(e,i.x,r.x,o.x),Ms(e,i.y,r.y,o.y),Ms(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set($l(a,c.x,l.x,h.x,u.x),$l(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var ql=Object.freeze({__proto__:null,ArcCurve:B_,CatmullRomCurve3:F_,CubicBezierCurve:su,CubicBezierCurve3:$_,EllipseCurve:pc,LineCurve:ru,LineCurve3:q_,QuadraticBezierCurve:ou,QuadraticBezierCurve3:j_,SplineCurve:au});class Z_ extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new ql[i.type]().fromJSON(i))}return this}}class K_ extends Z_{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ru(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new ou(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new su(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new au(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new pc(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gc extends Rt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=At(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,d=new ae,f=new L,_=new L,v=new L;let p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(_)}for(let M=0;M<=t;M++){const S=n+M*h*i,g=Math.sin(S),T=Math.cos(S);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*g,u.y=e[w].y,u.z=e[w].x*T,o.push(u.x,u.y,u.z),d.x=M/t,d.y=w/(e.length-1),a.push(d.x,d.y);const C=c[3*w+0]*g,R=c[3*w+1],x=c[3*w+0]*T;l.push(C,R,x)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){const g=S+M*e.length,T=g,w=g+e.length,C=g+e.length+1,R=g+1;r.push(T,w,R),r.push(C,R,w)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.points,e.segments,e.phiStart,e.phiLength)}}class jr extends gc{constructor(e=1,t=1,n=4,i=8){const r=new K_;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new jr(e.radius,e.length,e.capSegments,e.radialSegments)}}class St extends Rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let _=0;const v=[],p=n/2;let m=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function M(){const g=new L,T=new L;let w=0;const C=(t-e)/n;for(let R=0;R<=r;R++){const x=[],y=R/r,P=y*(t-e)+e;for(let G=0;G<=i;G++){const F=G/i,$=F*c+a,q=Math.sin($),Y=Math.cos($);T.x=P*q,T.y=-y*n+p,T.z=P*Y,u.push(T.x,T.y,T.z),g.set(q,C,Y).normalize(),d.push(g.x,g.y,g.z),f.push(F,1-y),x.push(_++)}v.push(x)}for(let R=0;R<i;R++)for(let x=0;x<r;x++){const y=v[x][R],P=v[x+1][R],G=v[x+1][R+1],F=v[x][R+1];(e>0||x!==0)&&(h.push(y,P,F),w+=3),(t>0||x!==r-1)&&(h.push(P,G,F),w+=3)}l.addGroup(m,w,0),m+=w}function S(g){const T=_,w=new ae,C=new L;let R=0;const x=g===!0?e:t,y=g===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,p*y,0),d.push(0,y,0),f.push(.5,.5),_++;const P=_;for(let G=0;G<=i;G++){const $=G/i*c+a,q=Math.cos($),Y=Math.sin($);C.x=x*Y,C.y=p*y,C.z=x*q,u.push(C.x,C.y,C.z),d.push(0,y,0),w.x=q*.5+.5,w.y=Y*.5*y+.5,f.push(w.x,w.y),_++}for(let G=0;G<i;G++){const F=T+G,$=P+G;g===!0?h.push($,$+1,F):h.push($+1,$,F),R+=3}l.addGroup(m,R,g===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _c extends Rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const S=new L,g=new L,T=new L;for(let w=0;w<t.length;w+=3)f(t[w+0],S),f(t[w+1],g),f(t[w+2],T),c(S,g,T,M)}function c(M,S,g,T){const w=T+1,C=[];for(let R=0;R<=w;R++){C[R]=[];const x=M.clone().lerp(g,R/w),y=S.clone().lerp(g,R/w),P=w-R;for(let G=0;G<=P;G++)G===0&&R===w?C[R][G]=x:C[R][G]=x.clone().lerp(y,G/P)}for(let R=0;R<w;R++)for(let x=0;x<2*(w-R)-1;x++){const y=Math.floor(x/2);x%2===0?(d(C[R][y+1]),d(C[R+1][y]),d(C[R][y])):(d(C[R][y+1]),d(C[R+1][y+1]),d(C[R+1][y]))}}function l(M){const S=new L;for(let g=0;g<r.length;g+=3)S.x=r[g+0],S.y=r[g+1],S.z=r[g+2],S.normalize().multiplyScalar(M),r[g+0]=S.x,r[g+1]=S.y,r[g+2]=S.z}function h(){const M=new L;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const g=p(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;o.push(g,1-T)}_(),u()}function u(){for(let M=0;M<o.length;M+=6){const S=o[M+0],g=o[M+2],T=o[M+4],w=Math.max(S,g,T),C=Math.min(S,g,T);w>.9&&C<.1&&(S<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,S){const g=M*3;S.x=e[g+0],S.y=e[g+1],S.z=e[g+2]}function _(){const M=new L,S=new L,g=new L,T=new L,w=new ae,C=new ae,R=new ae;for(let x=0,y=0;x<r.length;x+=9,y+=6){M.set(r[x+0],r[x+1],r[x+2]),S.set(r[x+3],r[x+4],r[x+5]),g.set(r[x+6],r[x+7],r[x+8]),w.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),T.copy(M).add(S).add(g).divideScalar(3);const P=p(T);v(w,y+0,M,P),v(C,y+2,S,P),v(R,y+4,g,P)}}function v(M,S,g,T){T<0&&M.x===1&&(o[S]=M.x-1),g.x===0&&g.z===0&&(o[S]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.vertices,e.indices,e.radius,e.details)}}const gr=new L,_r=new L,Go=new L,vr=new Jt;class J_ extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(Vi*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let _=0;_<c;_+=3){o?(l[0]=o.getX(_),l[1]=o.getX(_+1),l[2]=o.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);const{a:v,b:p,c:m}=vr;if(v.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),vr.getNormal(Go),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const S=(M+1)%3,g=u[M],T=u[S],w=vr[h[M]],C=vr[h[S]],R=`${g}_${T}`,x=`${T}_${g}`;x in d&&d[x]?(Go.dot(d[x].normal)<=r&&(f.push(w.x,w.y,w.z),f.push(C.x,C.y,C.z)),d[x]=null):R in d||(d[R]={index0:l[M],index1:l[S],normal:Go.clone()})}}for(const _ in d)if(d[_]){const{index0:v,index1:p}=d[_];gr.fromBufferAttribute(a,v),_r.fromBufferAttribute(a,p),f.push(gr.x,gr.y,gr.z),f.push(_r.x,_r.y,_r.z)}this.setAttribute("position",new ft(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class vc extends _c{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vc(e.radius,e.detail)}}class Xn extends Rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,d=new L,f=[],_=[],v=[],p=[];for(let m=0;m<=n;m++){const M=[],S=m/n;let g=0;m===0&&o===0?g=.5/t:m===n&&c===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+S*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(w+g,1-S),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){const S=h[m][M+1],g=h[m][M],T=h[m+1][M],w=h[m+1][M+1];(m!==0||o>0)&&f.push(S,g,w),(m!==n-1||c<Math.PI)&&f.push(g,T,w)}this.setIndex(f),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zr extends Rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){const v=_/i*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){const v=(i+1)*f+_-1,p=(i+1)*(f-1)+_-1,m=(i+1)*(f-1)+_,M=(i+1)*f+_;o.push(v,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class j extends Zn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kr extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Q_ extends Kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ho=new Je,jl=new L,Zl=new L;class cu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uc,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),Zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zl),t.updateMatrixWorld(),Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kl=new Je,ps=new L,Vo=new L;class ev extends cu{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(ps),Vo.copy(n.position),Vo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vo),n.updateMatrixWorld(),i.makeTranslation(-ps.x,-ps.y,-ps.z),Kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl)}}class tv extends Kr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ev}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class nv extends cu{constructor(){super(new jh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class iv extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new nv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sv extends Kr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class rv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jl(){return performance.now()}const Ql=new Je;class ov{constructor(e,t,n=0,i=1/0){this.ray=new Yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new hc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ql.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ql),this}intersectObject(e,t=!0,n=[]){return Fa(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Fa(e[i],this,n,t);return n.sort(eh),n}}function eh(s,e){return s.distance-e.distance}function Fa(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Fa(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tc);class av{constructor(){k(this,"ctx",null)}getCtx(){if(!this.ctx&&typeof window<"u"){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(e,t,n,i,r=.14){const o=this.getCtx();if(!o)return;const a=o.createOscillator(),c=o.createGain();a.type=i,a.frequency.setValueAtTime(e,o.currentTime),a.frequency.exponentialRampToValueAtTime(Math.max(20,t),o.currentTime+n),c.gain.setValueAtTime(r,o.currentTime),c.gain.exponentialRampToValueAtTime(.001,o.currentTime+n),a.connect(c),c.connect(o.destination),a.start(),a.stop(o.currentTime+n)}playChop(){this.tone(160,65,.09,"triangle",.18)}playMine(){this.tone(620,280,.08,"square",.09)}playHit(){this.tone(210,75,.11,"sawtooth",.14)}playPickup(){this.tone(520,880,.09,"sine",.1)}playBuild(){this.tone(140,90,.12,"triangle",.16)}playEat(){this.tone(280,180,.08,"sine",.1)}playHurt(){this.tone(120,45,.2,"sawtooth",.2)}playGunshot(){this.tone(420,55,.085,"sawtooth",.16)}}const pt=new av;function yt(s,e){const t=document.createElement("canvas");t.width=s,t.height=s;const n=t.getContext("2d");e(n,s);const i=new Us(t);return i.magFilter=Wt,i.minFilter=Gn,i.generateMipmaps=!0,i.colorSpace=Zt,i}function bt(s,e,t,n=13){let i=n;const r=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let o=0;o<e;o++)for(let a=0;a<e;a++)s.fillStyle=t[Math.floor(r()*t.length)],s.fillRect(a,o,1,1)}function cv(){const s=yt(32,(g,T)=>{bt(g,T,["#65b546","#72c451","#58a33b","#7fd15e","#4f9634"],101),g.fillStyle="rgba(187, 247, 208, 0.16)";for(let w=0;w<45;w++)g.fillRect(w*7%T,w*11%T,1,2)}),e=yt(32,(g,T)=>{bt(g,T,["#966b4b","#875e40","#a37755","#785237","#b08360"],102),g.fillStyle="rgba(40, 20, 8, 0.14)";for(let w=0;w<24;w++)g.fillRect(w*9%T,w*13%T,2,1)}),t=yt(32,(g,T)=>{bt(g,T,["#efe4b4","#e6d8a1","#f5ecc2","#dccb8f","#faf2cf"],103),g.fillStyle="rgba(255, 255, 255, 0.16)";for(let w=0;w<T;w+=6)g.fillRect(0,w,T,1)}),n=yt(32,(g,T)=>{bt(g,T,["#9ea3a8","#91969c","#abafb5","#858a90","#b8bcc2"],104),g.fillStyle="rgba(45, 50, 58, 0.18)",g.fillRect(4,7,9,1),g.fillRect(16,19,11,1),g.fillRect(9,25,8,1)}),i=yt(32,(g,T)=>{bt(g,T,["#9ea3a8","#91969c","#abafb5"],105),g.fillStyle="#18181b",g.fillRect(5,5,5,4),g.fillRect(18,7,5,5),g.fillRect(9,19,6,5),g.fillRect(21,21,5,4),g.fillStyle="#3f3f46",g.fillRect(6,6,2,1),g.fillRect(19,8,2,1)}),r=yt(32,(g,T)=>{bt(g,T,["#9ea3a8","#91969c","#abafb5"],106),g.fillStyle="#d99664",g.fillRect(5,7,5,4),g.fillRect(19,5,4,4),g.fillRect(11,19,5,4),g.fillRect(21,21,5,4),g.fillStyle="#fef08a",g.fillRect(6,8,2,1),g.fillRect(20,6,2,1),g.fillRect(12,20,2,1)}),o=yt(32,(g,T)=>{bt(g,T,["#9ea3a8","#91969c","#abafb5"],115),g.fillStyle="#06b6d4",g.fillRect(6,6,5,4),g.fillRect(20,7,4,4),g.fillRect(10,19,5,5),g.fillRect(21,22,4,4),g.fillStyle="#a5f3fc",g.fillRect(7,7,2,2),g.fillRect(21,8,2,2),g.fillRect(11,20,2,2),g.fillRect(22,23,2,1)}),a=yt(32,(g,T)=>bt(g,T,["#334155","#1e293b","#475569","#0f172a"],107)),c=yt(32,(g,T)=>{bt(g,T,["#7c5434","#6b472b","#8c603d","#5c3b22"],108),g.fillStyle="#3d2513";for(let w=3;w<T;w+=5)g.fillRect(w,0,1,T);g.fillStyle="rgba(180, 130, 85, 0.25)";for(let w=5;w<T;w+=7)g.fillRect(w,0,1,T)}),l=yt(32,(g,T)=>bt(g,T,["#388e44","#2e7a38","#44a352","#26692f","#52b360"],109)),h=yt(32,(g,T)=>{bt(g,T,["#c8935a","#b8834c","#d4a068","#a87540"],110),g.fillStyle="#6b441f";for(let w=7;w<T;w+=8)g.fillRect(0,w,T,1);g.fillRect(12,0,1,8),g.fillRect(24,8,1,8),g.fillRect(6,16,1,8),g.fillRect(18,24,1,8)}),u=yt(32,(g,T)=>{bt(g,T,["#989ca1","#878b90","#a6aaaf","#787c82"],111),g.fillStyle="#4b5056",g.fillRect(0,10,T,1),g.fillRect(0,21,T,1),g.fillRect(10,0,1,10),g.fillRect(22,11,1,10),g.fillRect(8,22,1,10)}),d=yt(32,(g,T)=>{bt(g,T,["#a1a6ab","#94999e","#afb4b9","#878c91"],116),g.fillStyle="#475569",g.fillRect(0,0,T,1),g.fillRect(0,15,T,2),g.fillRect(0,31,T,1),g.fillRect(15,0,2,16),g.fillRect(0,16,1,16),g.fillRect(31,16,1,16)}),f=yt(32,(g,T)=>{bt(g,T,["#eab308","#ca8a04","#facc15","#a16207"],117),g.fillStyle="rgba(254, 240, 138, 0.3)";for(let w=1;w<T;w+=3)g.fillRect(0,w,T,1);g.fillStyle="#991b1b",g.fillRect(0,7,T,3),g.fillRect(0,22,T,3)}),_=yt(32,(g,T)=>{bt(g,T,["#1d4ed8","#2563eb","#1e40af","#3b82f6"],112),g.fillStyle="rgba(191, 219, 254, 0.25)",g.fillRect(4,6,10,1),g.fillRect(16,18,12,1),g.fillRect(7,26,8,1)}),v=yt(32,(g,T)=>{bt(g,T,["#b45309","#92400e","#d97706"],113),g.fillStyle="#451a03",g.fillRect(0,0,T,2),g.fillRect(0,T-2,T,2),g.fillRect(10,0,2,T),g.fillRect(20,0,2,T),g.fillRect(0,10,T,2),g.fillRect(0,20,T,2)}),p=yt(32,(g,T)=>{bt(g,T,["#92400e","#78350f","#a16207"],114),g.fillStyle="#451a03",g.fillRect(0,0,T,2),g.fillRect(0,T-2,T,2),g.fillRect(0,0,2,T),g.fillRect(T-2,0,2,T),g.fillRect(0,12,T,3),g.fillStyle="#fde047",g.fillRect(13,10,6,7)}),m=yt(32,(g,T)=>{bt(g,T,["#334155","#1e293b","#475569"],118),g.fillStyle="#fde047",g.fillRect(7,7,18,18),g.fillStyle="#f97316",g.fillRect(11,11,10,10)}),M=yt(32,(g,T)=>{bt(g,T,["#27272a","#1f2024","#2e3035","#232428"],119),g.fillStyle="rgba(255, 255, 255, 0.14)",g.fillRect(14,2,4,8),g.fillRect(14,18,4,8)}),S=yt(32,(g,T)=>{g.fillStyle="#dc2626",g.fillRect(0,0,T,T/2),g.fillStyle="#f8fafc",g.fillRect(0,T/2,T,T/2)});return{grass:s,dirt:e,sand:t,stone:n,coal_ore:i,iron_ore:r,diamond_ore:o,bedrock:a,wood:c,leaves:l,plank:h,cobble:u,stone_brick:d,hay_bale:f,water:_,workbench:v,chest:p,lantern:m,asphalt:M,kerb:S}}const th=["bedrock","grass","dirt","sand","stone","coal_ore","iron_ore","diamond_ore","wood","leaves","plank","cobble","stone_brick","hay_bale","water","workbench","chest","torch","lantern","campfire","asphalt","kerb"],jt={bedrock:1,grass:2,dirt:3,sand:4,stone:5,coal_ore:6,iron_ore:7,wood:8,leaves:9,plank:10,cobble:11,water:12,workbench:13,chest:14,torch:15,campfire:16,diamond_ore:17,hay_bale:18,stone_brick:19,lantern:20,asphalt:21,kerb:22},lv=[void 0,"bedrock","grass","dirt","sand","stone","coal_ore","iron_ore","wood","leaves","plank","cobble","water","workbench","chest","torch","campfire","diamond_ore","hay_bale","stone_brick","lantern","asphalt","kerb"],hv={bedrock:"Katman Kayası",leaves:"Yaprak",torch:"Meşale",lantern:"Fener",campfire:"Kamp Ateşi",grass:"Çimen",dirt:"Toprak",sand:"Kum",wood:"Meşe Odunu",plank:"Tahta",workbench:"Çalışma Masası",chest:"Sandık",stone:"Taş",cobble:"Kırıktaş",stone_brick:"Taş Tuğla",hay_bale:"Saman Balyası",coal_ore:"Kömür Cevheri",iron_ore:"Demir Cevheri",diamond_ore:"Elmas Cevheri",water:"Su",asphalt:"Yarış Asfaltı",kerb:"Pist Bordürü"},nh={bedrock:999999,leaves:20,torch:20,lantern:40,campfire:25,grass:30,dirt:30,sand:30,wood:125,plank:100,workbench:100,chest:100,stone:250,cobble:250,stone_brick:250,hay_bale:35,coal_ore:300,iron_ore:500,diamond_ore:650,water:999999,asphalt:180,kerb:180},jn=[{cx:280,cz:-250},{cx:280,cz:250}];function uv(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}class dv{constructor(e){k(this,"scene");k(this,"minXZ",-500);k(this,"maxXZ",499);k(this,"sizeXZ",1e3);k(this,"heightY",44);k(this,"waterLevel",23);k(this,"beachLevel",24);k(this,"grid");k(this,"modifiedBlocks",new Map);k(this,"chestInventories",new Map);k(this,"blockHp",new Map);k(this,"worldGroup",new We);k(this,"dropsGroup",new We);k(this,"worldTime",.25);k(this,"weather","sunny");k(this,"campfirePositions",[]);k(this,"textures");k(this,"instancedMeshes",new Map);k(this,"instanceCoords",new Map);k(this,"materials");k(this,"boxGeo",new B(1,1,1));k(this,"sunLight");k(this,"ambientLight");k(this,"hemiLight");k(this,"sunDisc");k(this,"moonDisc");k(this,"rainPoints");k(this,"drops",[]);k(this,"lightGroup",new We);k(this,"trackGroup",new We);k(this,"spectatorBodyMesh");k(this,"spectatorHeadMesh");k(this,"spectatorBaseCoords",[]);k(this,"spectatorDummy",new _t);k(this,"trafficRedMat");k(this,"trafficYellowMat");k(this,"trafficGreenMat");k(this,"trafficLight","green");k(this,"trafficTimer",0);k(this,"worldSeed",77777);k(this,"weatherDarkness",0);k(this,"rainIntensity",0);k(this,"fogDensityCurrent",.008);k(this,"lastCenterX",0);k(this,"lastCenterZ",0);k(this,"moveRebuildCooldown",0);this.scene=e,this.grid=new Uint8Array(this.sizeXZ*this.heightY*this.sizeXZ),this.textures=cv(),this.scene.fog=new Ur(8900331,.008),this.ambientLight=new sv(16777215,.35),this.scene.add(this.ambientLight),this.hemiLight=new Q_(9684477,3887656,.55),this.scene.add(this.hemiLight),this.sunLight=new iv(16774358,1.45),this.sunLight.position.set(40,90,30),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(1024,1024),this.sunLight.shadow.bias=-5e-4;const t=55;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.camera.far=220,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.sunDisc=new I(new B(8,8,2),new at({color:16707722})),this.moonDisc=new I(new B(6,6,2),new at({color:14870768})),this.scene.add(this.sunDisc,this.moonDisc),this.materials={bedrock:new j({map:this.textures.bedrock,bumpMap:this.textures.bedrock,bumpScale:.04,roughness:.98}),grass:new j({map:this.textures.grass,bumpMap:this.textures.grass,bumpScale:.03,roughness:.92}),dirt:new j({map:this.textures.dirt,bumpMap:this.textures.dirt,bumpScale:.035,roughness:.95}),sand:new j({map:this.textures.sand,bumpMap:this.textures.sand,bumpScale:.025,roughness:.94}),stone:new j({map:this.textures.stone,bumpMap:this.textures.stone,bumpScale:.04,roughness:.88}),coal_ore:new j({map:this.textures.coal_ore,bumpMap:this.textures.coal_ore,bumpScale:.045,roughness:.84}),iron_ore:new j({map:this.textures.iron_ore,bumpMap:this.textures.iron_ore,bumpScale:.045,roughness:.72,metalness:.25}),diamond_ore:new j({map:this.textures.diamond_ore,bumpMap:this.textures.diamond_ore,bumpScale:.045,roughness:.45,metalness:.3,emissive:561586,emissiveIntensity:.16}),wood:new j({map:this.textures.wood,bumpMap:this.textures.wood,bumpScale:.04,roughness:.9}),leaves:new j({map:this.textures.leaves,bumpMap:this.textures.leaves,bumpScale:.03,roughness:.88}),plank:new j({map:this.textures.plank,bumpMap:this.textures.plank,bumpScale:.03,roughness:.85}),cobble:new j({map:this.textures.cobble,bumpMap:this.textures.cobble,bumpScale:.045,roughness:.9}),stone_brick:new j({map:this.textures.stone_brick,bumpMap:this.textures.stone_brick,bumpScale:.04,roughness:.85}),hay_bale:new j({map:this.textures.hay_bale,bumpMap:this.textures.hay_bale,bumpScale:.035,roughness:.92}),water:new j({map:this.textures.water,transparent:!0,opacity:.72,roughness:.12,metalness:.15}),workbench:new j({map:this.textures.workbench,bumpMap:this.textures.workbench,bumpScale:.025,roughness:.8}),chest:new j({map:this.textures.chest,bumpMap:this.textures.chest,bumpScale:.03,roughness:.78}),torch:new j({color:16347926,emissive:16347926,emissiveIntensity:.9}),lantern:new j({map:this.textures.lantern,emissive:16638023,emissiveIntensity:.85,roughness:.4,metalness:.4}),campfire:new j({color:15357964,emissive:16347926,emissiveIntensity:.9}),asphalt:new j({map:this.textures.asphalt,bumpMap:this.textures.asphalt,bumpScale:.02,roughness:.88}),kerb:new j({map:this.textures.kerb,roughness:.82})},this.scene.add(this.worldGroup),this.scene.add(this.dropsGroup),this.scene.add(this.lightGroup),this.scene.add(this.trackGroup),this.buildRaceTrackProps(),this.rainPoints=this.createRain(),this.generateIsland(),this.rebuildMeshes(280,-230)}makeSignBoard(e,t,n,i,r){const o=document.createElement("canvas");o.width=512,o.height=128;const a=o.getContext("2d");a.fillStyle=t,a.fillRect(0,0,512,128),a.strokeStyle="#ffffff",a.lineWidth=8,a.strokeRect(4,4,504,120),a.fillStyle=n,a.font="bold 54px Segoe UI, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,256,66);const c=new Us(o),l=new at({map:c,side:mn});return new I(new Ds(i,r),l)}buildRaceTrackProps(){this.trafficRedMat=new at({color:15680580}),this.trafficYellowMat=new at({color:4333574}),this.trafficGreenMat=new at({color:339478});const e=new j({color:1976635,metalness:.7,roughness:.3}),t=new j({color:988970,roughness:.5});for(const v of[-350,150]){const p=new I(new B(1,9,1),e);p.position.set(v,31,-15);const m=new I(new B(1,9,1),e);m.position.set(v,31,15);const M=new I(new B(1.5,1.8,31),t);M.position.set(v,35.5,0),this.trackGroup.add(p,m,M);for(let g=0;g<4;g++)for(let T=-14;T<=14;T+=2){const w=(Math.abs(T)/2+g)%2===0,C=new I(new B(1.6,1.1,1.95),new at({color:w?16317180:592139}));C.position.set(v,34.5+g*1.1,T),this.trackGroup.add(C)}const S=this.makeSignBoard(v===-350?"BAŞLANGIÇ":"BİTİŞ","#0f172a","#fbbf24",12,3);if(S.position.set(v-.9,40.2,0),S.rotation.y=-Math.PI/2,this.trackGroup.add(S),v===-350){const g=new I(new B(2,4.5,2.2),e);g.position.set(v,32,0),this.trackGroup.add(g);for(const T of[-1.05,1.05]){const w=new I(new Xn(.55,10,10),this.trafficRedMat);w.position.set(v+T,33.3,0);const C=new I(new Xn(.55,10,10),this.trafficYellowMat);C.position.set(v+T,32,0);const R=new I(new Xn(.55,10,10),this.trafficGreenMat);R.position.set(v+T,30.7,0),this.trackGroup.add(w,C,R)}}}const n=new j({color:988970,roughness:.78,metalness:.2}),i=new j({color:3359061,metalness:.6}),r=new at({color:16710083});this.spectatorBaseCoords=[];for(const v of[-1,1]){for(let p=0;p<3;p++){const m=v*(22+p*3.5),M=27.2+p*1.6,S=new I(new B(500,1.6+p*1.6,3.6),n);S.position.set(-100,26.8+(1.6+p*1.6)*.5,m),this.trackGroup.add(S);for(let g=-345;g<=145;g+=4)this.spectatorBaseCoords.push({x:g+p%2*1.2,y:M+.9,z:m,phase:g*.35+p*1.7+v})}for(let p=-320;p<=120;p+=88){const m=new I(new B(1.2,16,1.2),i);m.position.set(p,35,v*32);const M=new I(new B(6,1.8,1.2),r);M.position.set(p,43,v*31),this.trackGroup.add(m,M)}}const o=this.spectatorBaseCoords.length,a=new B(.65,1.15,.45),c=new j({color:16777215,roughness:.8});this.spectatorBodyMesh=new Oo(a,c,o);const l=new B(.45,.45,.45),h=new j({color:14262391,roughness:.8});this.spectatorHeadMesh=new Oo(l,h,o);const u=[new Ie(16436245),new Ie(3718648),new Ie(15680580),new Ie(2278750),new Ie(16347926),new Ie(14870768)];for(let v=0;v<o;v++)this.spectatorBodyMesh.setColorAt(v,u[v%u.length]);this.spectatorBodyMesh.instanceColor&&(this.spectatorBodyMesh.instanceColor.needsUpdate=!0),this.trackGroup.add(this.spectatorBodyMesh,this.spectatorHeadMesh);const d=this.makeSignBoard("AVM — ALIŞVERİŞ MERKEZİ","#166534","#fde047",16,4);d.position.set(274,36.5,-71),d.rotation.y=Math.PI/2;const f=this.makeSignBoard("MARKET","#ca8a04","#0f172a",12,3.5);f.position.set(272,34.5,0),f.rotation.y=Math.PI/2;const _=this.makeSignBoard("HALK PAZARI","#1d4ed8","#ffffff",14,3.5);_.position.set(270,32.5,86),_.rotation.y=Math.PI/2,this.trackGroup.add(d,f,_)}idx(e,t,n){return e<this.minXZ||e>this.maxXZ||n<this.minXZ||n>this.maxXZ||t<0||t>=this.heightY?-1:((e-this.minXZ)*this.sizeXZ+(n-this.minXZ))*this.heightY+t}setRaw(e,t,n,i){const r=this.idx(e,t,n);r>=0&&(this.grid[r]=i?jt[i]:0)}getBlock(e,t,n){const i=this.idx(e,t,n);if(!(i<0))return lv[this.grid[i]]}isSolid(e,t,n){const i=this.getBlock(e,t,n);return i!==void 0&&i!=="water"&&i!=="torch"}getActualGroundY(e,t){const n=Math.floor(e),i=Math.floor(t);for(let r=this.heightY-1;r>=1;r--){const o=this.getBlock(n,r,i);if(o!==void 0&&o!=="water"&&o!=="torch"&&o!=="leaves")return r+1}return this.waterLevel+1}getGroundYNear(e,t,n){const i=Math.floor(e),r=Math.floor(n),o=Math.min(this.heightY-1,Math.floor(t+1.1));for(let a=o;a>=1;a--){const c=this.getBlock(i,a,r);if(c!==void 0&&c!=="water"&&c!=="torch"&&c!=="leaves")return a+1}return this.waterLevel+1}hasLineOfSight(e,t){const n=t.x-e.x,i=t.y-e.y,r=t.z-e.z,o=Math.sqrt(n*n+i*i+r*r);if(o<.1)return!0;const a=Math.ceil(o/.35);for(let c=1;c<a;c++){const l=c/a,h=Math.floor(e.x+n*l),u=Math.floor(e.y+i*l),d=Math.floor(e.z+r*l);if(this.isSolid(h,u,d))return!1}return!0}isTransparent(e){return e===void 0||e==="water"||e==="torch"||e==="campfire"||e==="lantern"}createRain(){const t=new Float32Array(2700);for(let o=0;o<900;o++)t[o*3]=(Math.random()-.5)*40,t[o*3+1]=Math.random()*24,t[o*3+2]=(Math.random()-.5)*40;const n=new Rt;n.setAttribute("position",new Qt(t,3));const i=new iu({color:12248829,size:.14,transparent:!0,opacity:.65}),r=new N_(n,i);return r.visible=!1,this.scene.add(r),r}getSurfaceY(e,t){const n=Math.sqrt(e*e+t*t);if(n<=470)return 26;const i=Math.max(0,1-Math.pow((n-470)/40,2));return Math.max(21,Math.round(i*5+21))}resetWorld(e){this.worldSeed=e,this.grid.fill(0),this.modifiedBlocks.clear(),this.chestInventories.clear(),this.blockHp.clear(),this.generateIsland(),this.rebuildMeshes(0,12)}getUndergroundBlock(e,t){return e===12?t()<.89?"diamond_ore":"stone":e===8?t()<.92?"iron_ore":"stone":e===4&&t()<.97?"coal_ore":"stone"}generateIsland(){const e=uv(this.worldSeed),t=this.heightY,n=this.sizeXZ,i=this.minXZ,r=this.grid,o=jt.bedrock,a=jt.grass,c=jt.sand,l=jt.stone,h=jt.coal_ore,u=jt.iron_ore,d=jt.diamond_ore,f=jt.water,_=jt.asphalt,v=jt.kerb;for(let p=i;p<=this.maxXZ;p++){const m=(p-i)*n;for(let M=i;M<=this.maxXZ;M++){const S=(m+(M-i))*t;r[S]=o;const g=this.getSurfaceY(p,M),T=g<=this.beachLevel;for(let w=1;w<g;w++){const C=g-w;C===12?r[S+w]=e()<.89?d:l:C===8?r[S+w]=e()<.92?u:l:C===4?r[S+w]=e()<.97?h:l:r[S+w]=l}if(T)r[S+g]=c;else if(p<200){const w=Math.abs(p)%28,C=Math.abs(M)%28,R=w===0||w===13||C===0||C===13;r[S+g]=R?v:_}else r[S+g]=a;if(g<this.waterLevel)for(let w=g+1;w<=this.waterLevel;w++)r[S+w]=f}}for(let p=i+6;p<=this.maxXZ-6;p+=4)for(let m=i+6;m<=this.maxXZ-6;m+=4){const M=Math.sqrt(p*p+m*m);if(M<455||M>475)continue;const S=this.getSurfaceY(p,m);S>=this.beachLevel+1&&e()<.08&&this.placeOakTree(p,S+1,m,e)}for(const p of jn)this.generateVillageAt(p.cx,p.cz,e);this.generateBoundaryAndGate(),this.generateShoppingDistrict(),this.generateStartFinishLines()}generateBoundaryAndGate(){for(let e=-450;e<=450;e++)if(!(Math.abs(e)<=17))for(let t=27;t<=32;t++)this.setRaw(200,t,e,"bedrock"),this.setRaw(201,t,e,"bedrock");for(let e=27;e<=37;e++)for(const t of[-18,-17,17,18])this.setRaw(200,e,t,"stone_brick"),this.setRaw(201,e,t,"stone_brick");for(let e=-18;e<=18;e++)this.setRaw(200,36,e,"stone_brick"),this.setRaw(200,37,e,"kerb"),this.setRaw(201,36,e,"stone_brick"),this.setRaw(201,37,e,"kerb"),e%6===0&&this.setRaw(199,35,e,"lantern")}generateShoppingDistrict(){for(let e=-235;e<=235;e++)for(let t=275;t<=285;t++)this.setRaw(t,26,e,"cobble");this.buildShopBuilding(255,27,-85,18,28,7,"stone_brick","lantern"),this.buildShopBuilding(255,27,-10,16,20,5,"plank","torch");for(let e=70;e<=102;e+=8){for(let t=256;t<=268;t++)for(let n=e;n<=e+4;n++)this.setRaw(t,26,n,"grass"),(t===256||t===268)&&(this.setRaw(t,27,n,"wood"),this.setRaw(t,28,n,"wood")),this.setRaw(t,29,n,e%16===6?"kerb":"hay_bale");this.setRaw(260,27,e+2,"chest")}}buildShopBuilding(e,t,n,i,r,o,a,c){for(let l=0;l<i;l++)for(let h=0;h<r;h++){this.setRaw(e+l,t-1,n+h,"stone_brick");const u=l===0||l===i-1||h===0||h===r-1,d=l===i-1&&Math.abs(h-Math.floor(r/2))<=2;if(u&&!d)for(let f=0;f<o;f++)this.setRaw(e+l,t+f,n+h,a);else for(let f=0;f<o;f++)this.setRaw(e+l,t+f,n+h,void 0);this.setRaw(e+l,t+o,n+h,"stone_brick")}this.setRaw(e+2,t,n+2,"chest"),this.setRaw(e+2,t,n+r-3,"chest"),this.setRaw(e+Math.floor(i/2),t+1,n+Math.floor(r/2),c)}generateStartFinishLines(){for(const e of[-350,150])for(let t=-14;t<=14;t++)this.setRaw(e,26,t,Math.abs(t)%2===0?"kerb":"stone_brick"),this.setRaw(e+1,26,t,Math.abs(t)%2===1?"kerb":"stone_brick")}placeOakTree(e,t,n,i){const r=4+Math.floor(i()*2);for(let a=0;a<r;a++)this.setRaw(e,t+a,n,"wood");const o=t+r-2;for(let a=0;a<3;a++){const c=a===2?1:2;for(let l=-c;l<=c;l++)for(let h=-c;h<=c;h++)l===0&&h===0&&a<2||this.getBlock(e+l,o+a,n+h)||this.setRaw(e+l,o+a,n+h,"leaves")}}generateVillageAt(e,t,n){for(let r=e-14;r<=e+14;r++)for(let o=t-14;o<=t+14;o++){for(let a=1;a<=26;a++)a===26?this.setRaw(r,a,o,"grass"):this.setRaw(r,a,o,this.getUndergroundBlock(26-a,n));for(let a=27;a<=32;a++)this.setRaw(r,a,o,void 0)}for(let r=-14;r<=14;r++)this.setRaw(e+r,26,t,"cobble"),this.setRaw(e+r,26,t+1,"cobble"),this.setRaw(e,26,t+r,"cobble"),this.setRaw(e+1,26,t+r,"cobble");this.buildVillageHouse(e-12,27,t-12,5,5,n),this.buildVillageHouse(e-3,27,t-12,5,5,n),this.buildVillageHouse(e+6,27,t-12,5,5,n),this.buildVillageHouse(e-12,27,t+6,5,5,n),this.buildVillageHouse(e-3,27,t+6,5,5,n),this.buildVillageHouse(e+6,27,t+6,5,5,n);for(let r=e-1;r<=e+2;r++)for(let o=t-1;o<=t+2;o++)r===e-1||r===e+2||o===t-1||o===t+2?this.setRaw(r,27,o,"cobble"):this.setRaw(r,26,o,"water")}buildVillageHouse(e,t,n,i,r,o){for(let l=0;l<i;l++)for(let h=0;h<r;h++){this.setRaw(e+l,t-1,n+h,"cobble");const u=l===0||l===i-1||h===0||h===r-1,d=l===Math.floor(i/2)&&h===r-1;if(u&&!d)for(let f=0;f<3;f++){const _=(l===0||l===i-1)&&(h===0||h===r-1);this.setRaw(e+l,t+f,n+h,_?"wood":"plank")}this.setRaw(e+l,t+3,n+h,"plank")}this.setRaw(e+1,t,n+1,"workbench");const a=e+i-2,c=n+1;this.setRaw(a,t,c,"chest"),this.populateVillageChest(a,t,c,o),this.setRaw(e+1,t+1,n+r-2,"torch"),this.setRaw(e+i+1,t,n+1,"hay_bale"),this.setRaw(e+i+2,t,n+1,"hay_bale"),this.setRaw(e+i+1,t,n+2,"hay_bale"),this.setRaw(e+i+1,t+1,n+1,"hay_bale")}populateVillageChest(e,t,n,i){const r=this.idx(e,t,n);if(r<0)return;const o=Array.from({length:20},()=>null),a=[{id:"bread",min:1,max:3},{id:"emerald",min:1,max:3},{id:"wheat",min:2,max:6},{id:"apple",min:1,max:3},{id:"coal",min:1,max:4},{id:"iron_ore",min:1,max:2}];for(const c of a)if(!(c.id!=="bread"&&c.id!=="emerald"&&c.id!=="wheat"&&i()>.6))for(let l=0;l<8;l++){const h=Math.floor(i()*20);if(!o[h]){o[h]={id:c.id,count:c.min+Math.floor(i()*(c.max-c.min+1))};break}}this.chestInventories.set(r,o)}getChestSlots(e,t,n){const i=this.idx(e,t,n);let r=this.chestInventories.get(i);return r||(r=Array.from({length:20},()=>null),i>=0&&this.chestInventories.set(i,r)),r}rebuildMeshes(e=this.lastCenterX,t=this.lastCenterZ){this.lastCenterX=Math.round(e),this.lastCenterZ=Math.round(t);for(const h of this.instancedMeshes.values())this.worldGroup.remove(h),h.dispose();this.instancedMeshes.clear(),this.instanceCoords.clear(),this.lightGroup.clear(),this.campfirePositions=[];const n=new Map;for(const h of th)n.set(h,[]);const i=48,r=Math.max(this.minXZ,this.lastCenterX-i),o=Math.min(this.maxXZ,this.lastCenterX+i),a=Math.max(this.minXZ,this.lastCenterZ-i),c=Math.min(this.maxXZ,this.lastCenterZ+i);for(let h=r;h<=o;h++)for(let u=a;u<=c;u++)for(let d=0;d<this.heightY;d++){const f=this.getBlock(h,d,u);if(!f)continue;if((f==="torch"||f==="campfire"||f==="lantern")&&(this.campfirePositions.push({x:h+.5,y:d+.5,z:u+.5}),this.lightGroup.children.length<16)){const v=f==="campfire"?3.5:f==="lantern"?3.8:2.2,p=f==="lantern"?15:12,m=new tv(16751931,v,p);m.position.set(h+.5,d+.8,u+.5),this.lightGroup.add(m)}(this.isTransparent(this.getBlock(h+1,d,u))||this.isTransparent(this.getBlock(h-1,d,u))||this.isTransparent(this.getBlock(h,d+1,u))||this.isTransparent(this.getBlock(h,d-1,u))||this.isTransparent(this.getBlock(h,d,u+1))||this.isTransparent(this.getBlock(h,d,u-1)))&&n.get(f).push({x:h,y:d,z:u})}const l=new _t;for(const h of th){const u=n.get(h);if(u.length===0)continue;const d=new Oo(this.boxGeo,this.materials[h],u.length);d.castShadow=h!=="water",d.receiveShadow=!0,d.userData.blockType=h;for(let f=0;f<u.length;f++){const _=u[f];l.position.set(_.x+.5,_.y+.5,_.z+.5),h==="torch"?l.scale.set(.22,.75,.22):h==="campfire"?l.scale.set(.75,.35,.75):l.scale.set(1,1,1),l.updateMatrix(),d.setMatrixAt(f,l.matrix)}d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere(),this.worldGroup.add(d),this.instancedMeshes.set(h,d),this.instanceCoords.set(h,u)}}getBlockAtHit(e){const t=e.object.userData.blockType;if(!t||e.instanceId===void 0)return null;const n=this.instanceCoords.get(t);if(!n||!n[e.instanceId])return null;const i=n[e.instanceId];return{x:i.x,y:i.y,z:i.z,type:t}}getBlockHpInfo(e,t,n){const i=this.getBlock(e,t,n);if(!i)return null;const r=nh[i],o=this.idx(e,t,n);return{hp:this.blockHp.get(o)??r,maxHp:r}}resetBlockHp(e,t,n){const i=this.idx(e,t,n);i>=0&&this.blockHp.delete(i)}hitBlock(e,t,n,i,r=!1){const o=this.getBlock(e,t,n);if(!o||o==="water"||o==="bedrock"&&!r)return!1;const a=this.idx(e,t,n),l=(this.blockHp.get(a)??nh[o])-Math.max(1,i);if(l>0)return this.blockHp.set(a,l),!1;if(this.blockHp.delete(a),this.setRaw(e,t,n,void 0),this.modifiedBlocks.set(a,0),this.applyBlockGravityAbove(e,t+1,n),this.rebuildMeshes(),o==="chest"){const d=this.chestInventories.get(a);if(d){for(const f of d)f&&this.spawnDrop(f.id,f.count,{x:e+.5,y:t+.5,z:n+.5});this.chestInventories.delete(a)}}const u={grass:"dirt",dirt:"dirt",sand:"dirt",stone:"stone",cobble:"stone",stone_brick:"stone_brick",hay_bale:"hay_bale",coal_ore:"coal",iron_ore:"iron_ore",diamond_ore:"diamond",wood:"wood",plank:"plank",workbench:"workbench",chest:"chest",torch:"torch",lantern:"lantern",campfire:"campfire",leaves:Math.random()<.2?"berry":Math.random()<.08?"apple":void 0}[o];return u&&this.spawnDrop(u,1,{x:e+.5,y:t+.4,z:n+.5}),!0}applyBlockGravityAbove(e,t,n){for(let i=t;i<this.heightY;i++){const r=this.getBlock(e,i,n);if(!r||r==="bedrock"||r==="water"||r==="wood"||r==="leaves"||r==="plank"||r==="cobble")break;const o=this.isSolid(e,i-1,n)||this.isSolid(e+1,i,n)||this.isSolid(e-1,i,n)||this.isSolid(e,i,n+1)||this.isSolid(e,i,n-1);if(!(r==="sand"||r==="dirt"||r==="grass")&&o)break;let c=i;for(;c>1&&!this.isSolid(e,c-1,n);)c--;if(c<i){const l=this.idx(e,i,n),h=this.idx(e,c,n);this.setRaw(e,i,n,void 0),this.setRaw(e,c,n,r),l>=0&&this.modifiedBlocks.set(l,0),h>=0&&this.modifiedBlocks.set(h,jt[r])}}}placeBlock(e,t,n,i){if(t<=0||t>=this.heightY)return!1;const r=this.getBlock(e,t,n);if(r!==void 0&&r!=="water")return!1;this.setRaw(e,t,n,i);const o=this.idx(e,t,n);return o>=0&&this.modifiedBlocks.set(o,jt[i]),this.rebuildMeshes(),!0}spawnDrop(e,t,n,i=.25){const r={wood:7877903,plank:11817737,dirt:7951674,stone:10265519,coal:1976635,iron_ore:16486972,berry:15680580,raw_beef:12131356,raw_mutton:14427686,raw_rabbit:16281969,raw_pork:16478597,cooked_meat:9584654,leather:10105874,wool:16317180},o=new I(new B(.28,.28,.28),new j({color:r[e]??16096779,roughness:.7}));o.position.set(n.x,n.y,n.z),o.castShadow=!0,this.dropsGroup.add(o),this.drops.push({itemId:e,count:t,mesh:o,baseY:n.y,spawnedAt:performance.now()/1e3,pickupDelay:i})}updateDrops(e,t,n){const i=performance.now()/1e3;for(let r=this.drops.length-1;r>=0;r--){const o=this.drops[r],a=Math.floor(o.mesh.position.x),c=Math.floor(o.mesh.position.z),l=Math.floor(o.baseY-.25);if(o.baseY>1.25&&!this.isSolid(a,l,c)&&(o.baseY=Math.max(1.25,o.baseY-.14)),o.mesh.position.y=o.baseY+Math.sin(e*3.5+r)*.08,o.mesh.rotation.y=e*2+r,i-o.spawnedAt<o.pickupDelay)continue;const h=t.x-o.mesh.position.x,u=t.y+.8-o.mesh.position.y,d=t.z-o.mesh.position.z;h*h+u*u+d*d<=3.2&&n(o.itemId,o.count)&&(pt.playPickup(),this.dropsGroup.remove(o.mesh),o.mesh instanceof I&&(o.mesh.geometry.dispose(),Array.isArray(o.mesh.material)?o.mesh.material.forEach(f=>f.dispose()):o.mesh.material.dispose()),this.drops.splice(r,1))}}isNearCampfire(e,t=6){for(const n of this.campfirePositions){const i=e.x-n.x,r=e.z-n.z;if(i*i+r*r<=t*t)return!0}return!1}serializeModifiedBlocks(){return Array.from(this.modifiedBlocks.entries())}loadSavedBlocks(e,t,n,i){this.worldSeed=e,this.grid.fill(0),this.modifiedBlocks.clear(),this.blockHp.clear(),this.generateIsland();for(const[r,o]of t)r>=0&&r<this.grid.length&&(this.grid[r]=o,this.modifiedBlocks.set(r,o));this.rebuildMeshes(n,i)}update(e,t=.016,n){if(this.trafficTimer=(this.trafficTimer+t)%60,this.trafficTimer<5?(this.trafficLight="red",this.trafficRedMat.color.setHex(15680580),this.trafficYellowMat.color.setHex(4333574),this.trafficGreenMat.color.setHex(339478)):this.trafficTimer<8?(this.trafficLight="yellow",this.trafficRedMat.color.setHex(4524554),this.trafficYellowMat.color.setHex(16436245),this.trafficGreenMat.color.setHex(339478)):(this.trafficLight="green",this.trafficRedMat.color.setHex(4524554),this.trafficYellowMat.color.setHex(4333574),this.trafficGreenMat.color.setHex(2278750)),this.spectatorBodyMesh&&this.spectatorHeadMesh){const g=this.spectatorDummy;for(let T=0;T<this.spectatorBaseCoords.length;T++){const w=this.spectatorBaseCoords[T],C=Math.abs(Math.sin(e*5.5+w.phase))*.4;g.position.set(w.x,w.y+C,w.z),g.scale.set(1,1,1),g.updateMatrix(),this.spectatorBodyMesh.setMatrixAt(T,g.matrix),g.position.set(w.x,w.y+.8+C,w.z),g.updateMatrix(),this.spectatorHeadMesh.setMatrixAt(T,g.matrix)}this.spectatorBodyMesh.instanceMatrix.needsUpdate=!0,this.spectatorHeadMesh.instanceMatrix.needsUpdate=!0}if(this.moveRebuildCooldown=Math.max(0,this.moveRebuildCooldown-t),n&&this.moveRebuildCooldown<=0){const g=n.x-this.lastCenterX,T=n.z-this.lastCenterZ;g*g+T*T>484&&(this.moveRebuildCooldown=.35,this.rebuildMeshes(n.x,n.z))}const i=this.weather==="rainy"?1:this.weather==="foggy"?.5:0;this.weatherDarkness=it.lerp(this.weatherDarkness,i,Math.min(1,t*.45));const r=this.weather==="rainy"&&this.weatherDarkness>.45?1:0;this.rainIntensity=it.lerp(this.rainIntensity,r,Math.min(1,t*.35));const o=this.weather==="foggy"?.032:this.weather==="rainy"?.018:.008;this.fogDensityCurrent=it.lerp(this.fogDensityCurrent,o,Math.min(1,t*.4));const a=Math.floor(this.rainIntensity*900);if(this.rainPoints.visible=a>5,this.rainPoints.visible&&n){this.rainPoints.geometry.setDrawRange(0,a),this.rainPoints.position.set(n.x,0,n.z);const g=this.rainPoints.geometry.attributes.position;for(let T=0;T<a;T++){let w=g.getY(T)-22*t;w<0&&(w=24),g.setY(T,w)}g.needsUpdate=!0}const c=this.worldTime*Math.PI*2-Math.PI/2,l=Math.sin(c),h=Math.cos(c),u=(n==null?void 0:n.x)??0,d=(n==null?void 0:n.z)??0;this.sunLight.position.set(u+h*60,Math.max(-10,l*60+24),d+25),this.sunLight.target.position.set(u,24,d),this.sunLight.target.updateMatrixWorld(),this.sunDisc.position.set(u+h*140,l*140+24,d+20),this.sunDisc.lookAt(u,24,d),this.moonDisc.position.set(u-h*140,-l*140+24,d+20),this.moonDisc.lookAt(u,24,d);const f=it.clamp((l+.25)/.7,0,1),_=1-this.weatherDarkness*.28;this.sunLight.intensity=(.35+f*1.45)*_,this.ambientLight.intensity=(.55+f*.55)*_,this.hemiLight.intensity=(.45+f*.55)*_;const v=new Ie(725803),p=new Ie(8246268),m=new Ie(4674921),M=p.lerp(m,this.weatherDarkness),S=v.lerp(M,f);this.scene.background=S,this.scene.fog instanceof Ur&&(this.scene.fog.color.copy(S),this.scene.fog.density=this.fogDensityCurrent)}}class fv{constructor(e,t){k(this,"group",new We);k(this,"animals",[]);k(this,"nextId",1);k(this,"world");this.world=t,e.add(this.group)}spawnInitialAnimals(){this.animals.length>0||((Math.random()<.02||this.animals.length===0)&&this.spawnOne("cow"),Math.random()<.02&&this.spawnOne("sheep"),Math.random()<.02&&this.spawnOne("rabbit"))}spawnOne(e){for(let t=0;t<30;t++){const n=Math.random()*Math.PI*2,i=jn[Math.floor(Math.random()*jn.length)],r=i.cx+(Math.random()*24-12),o=i.cz+(Math.random()*24-12),a=this.world.getActualGroundY(r,o);if(a<=this.world.waterLevel+1||a>27.5)continue;const c=`animal_${this.nextId++}`,{mesh:l,legs:h}=this.createMesh(e,c);l.position.set(r,a,o),this.group.add(l);const u={cow:80,sheep:60,rabbit:30,boar:85,deer:70,wolf:100};this.animals.push({id:c,kind:e,homeCx:i.cx,homeCz:i.cz,mesh:l,legs:h,hp:u[e],dirX:Math.cos(n),dirZ:Math.sin(n),wanderTimer:2+Math.random()*4,fleeTimer:0,walkPhase:Math.random()*Math.PI*2});return}}createMesh(e,t){const n=new We,i=[],r={cow:4139549,sheep:16317180,rabbit:14078929,boar:8142636,deer:10115877,wolf:6583435},o=new j({color:r[e],roughness:.88}),a=new at({color:e==="wolf"?16436245:988970}),c=e==="rabbit",l=c?.22:e==="deer"?.62:.42,h=l+(c?.14:.3),u=c?.28:e==="cow"||e==="sheep"?.72:.56,d=c?.26:e==="cow"||e==="sheep"?.6:.52,f=c?.45:1.15,_=new I(new B(u,d,f),o);if(_.position.y=h,_.castShadow=!0,_.userData.animalId=t,n.add(_),e==="cow"){const w=new j({color:15857145}),C=new I(new B(u+.02,.28,.45),w);C.position.set(0,h+.06,.1),C.userData.animalId=t,n.add(C)}const v=new B(c?.08:.16,l,c?.08:.16),p=[[-u*.34,l*.5,f*.34],[u*.34,l*.5,f*.34],[-u*.34,l*.5,-f*.34],[u*.34,l*.5,-f*.34]];for(const[w,C,R]of p){const x=new I(v,o);x.position.set(w,C,R),x.castShadow=!0,x.userData.animalId=t,i.push(x),n.add(x)}const m=c?.22:.4,M=e==="sheep"?new j({color:15193016}):o,S=new I(new B(m,m,m*1.1),M);S.position.set(0,h+(e==="deer"?.42:.16),f*.55),S.userData.animalId=t,n.add(S);const g=new I(new B(.05,.05,.04),a);g.position.set(-m*.35,S.position.y+.04,S.position.z+m*.56);const T=new I(new B(.05,.05,.04),a);if(T.position.set(m*.35,S.position.y+.04,S.position.z+m*.56),n.add(g,T),e==="cow"){const w=new j({color:14870768}),C=new I(new B(.06,.16,.06),w);C.position.set(-.18,S.position.y+.24,S.position.z);const R=new I(new B(.06,.16,.06),w);R.position.set(.18,S.position.y+.24,S.position.z),n.add(C,R)}else if(e==="rabbit"){const w=new I(new B(.05,.2,.05),o);w.position.set(-.06,S.position.y+.18,S.position.z);const C=new I(new B(.05,.2,.05),o);C.position.set(.06,S.position.y+.18,S.position.z),n.add(w,C)}return{mesh:n,legs:i}}update(e,t){for(const n of this.animals){if(n.wanderTimer-=e,n.fleeTimer=Math.max(0,n.fleeTimer-e),n.fleeTimer>0){const c=n.mesh.position.x-t.x,l=n.mesh.position.z-t.z,h=Math.max(.1,Math.sqrt(c*c+l*l));n.dirX=c/h,n.dirZ=l/h}else if(n.wanderTimer<=0){n.wanderTimer=2.5+Math.random()*4;const c=Math.random()*Math.PI*2;n.dirX=Math.cos(c),n.dirZ=Math.sin(c)}const i=n.fleeTimer>0?6.5:n.kind==="rabbit"?2.4:1.7,r=it.clamp(n.mesh.position.x+n.dirX*i*e,n.homeCx-13.5,n.homeCx+13.5),o=it.clamp(n.mesh.position.z+n.dirZ*i*e,n.homeCz-13.5,n.homeCz+13.5),a=this.world.getGroundYNear(r,n.mesh.position.y,o);if(a>this.world.waterLevel&&a<=27.5&&Math.abs(a-n.mesh.position.y)<=.6){n.mesh.position.set(r,a,o),n.mesh.lookAt(r+n.dirX,a,o+n.dirZ),n.walkPhase+=e*i*3.5;const c=Math.sin(n.walkPhase)*.45;n.legs.length===4&&(n.legs[0].rotation.x=c,n.legs[3].rotation.x=c,n.legs[1].rotation.x=-c,n.legs[2].rotation.x=-c)}else n.dirX=-n.dirX,n.dirZ=-n.dirZ}}damageAnimal(e,t,n){const i=this.animals.findIndex(o=>o.id===e);if(i===-1)return!1;const r=this.animals[i];if(r.hp-=t,r.fleeTimer=4.5,r.hp<=0){const o={x:r.mesh.position.x,y:r.mesh.position.y,z:r.mesh.position.z},a=r.kind,c={cow:"İnek",sheep:"Koyun",rabbit:"Tavşan",boar:"Domuz",deer:"Geyik",wolf:"Kurt"},l=[];return a==="cow"?(l.push({item:"raw_beef",count:2}),Math.random()<.62&&l.push({item:"leather",count:1})):a==="rabbit"?(l.push({item:"raw_rabbit",count:1}),Math.random()<.62&&l.push({item:"leather",count:1})):a==="sheep"?(l.push({item:"raw_mutton",count:2}),Math.random()<.8&&l.push({item:"wool",count:1})):a==="boar"?l.push({item:"raw_pork",count:2}):(l.push({item:"raw_beef",count:2}),a==="deer"&&Math.random()<.62&&l.push({item:"leather",count:1})),this.group.remove(r.mesh),this.animals.splice(i,1),n(l,o,c[a]),setTimeout(()=>this.spawnOne(a),35e3),!0}return!1}}class pv{constructor(e,t){k(this,"group",new We);k(this,"enemies",[]);k(this,"popups",[]);k(this,"nextId",1);k(this,"spawnTimer",14);k(this,"world");this.world=t,e.add(this.group)}makeTextSprite(e,t,n,i,r){const o=document.createElement("canvas");o.width=160,o.height=48;const a=o.getContext("2d");a.fillStyle=t,a.beginPath(),a.roundRect(4,4,152,40,10),a.fill(),a.strokeStyle="rgba(255,255,255,0.28)",a.lineWidth=2,a.stroke(),a.fillStyle=n,a.font="bold 24px Segoe UI, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,80,25);const c=new Us(o),l=new qr({map:c,transparent:!0,depthTest:!1}),h=new fc(l);return h.scale.set(i,r,1),h}updateHpLabel(e){var i;const t=e.hpLabelSprite.material;(i=t.map)==null||i.dispose(),t.dispose();const n=this.makeTextSprite(`${Math.max(0,Math.ceil(e.hp))}/${e.maxHp}`,"rgba(15, 23, 42, 0.82)","#fde68a",1.15,.34);n.position.copy(e.hpLabelSprite.position),e.mesh.remove(e.hpLabelSprite),e.mesh.add(n),e.hpLabelSprite=n}spawnDamagePopup(e,t){const n=this.makeTextSprite(`-${Math.round(t)}`,"rgba(127, 29, 29, 0.92)","#fef2f2",.95,.34);n.position.set(e.x,e.y+2.55,e.z),this.group.add(n),this.popups.push({sprite:n,life:1})}clearAll(){var e,t;for(const n of this.enemies){const i=n.hpLabelSprite.material;(e=i.map)==null||e.dispose(),i.dispose(),this.group.remove(n.mesh)}this.enemies=[];for(const n of this.popups){const i=n.sprite.material;(t=i.map)==null||t.dispose(),i.dispose(),this.group.remove(n.sprite)}this.popups=[]}update(e,t,n,i,r,o,a=!1,c=!1){var u;if(a){this.enemies.length>0&&this.clearAll();return}for(let d=this.popups.length-1;d>=0;d--){const f=this.popups[d];if(f.life-=e,f.sprite.position.y+=e*.7,f.life<=0){const _=f.sprite.material;(u=_.map)==null||u.dispose(),_.dispose(),this.group.remove(f.sprite),this.popups.splice(d,1)}}const l=c?4:2;this.spawnTimer-=e,this.enemies.length<l&&this.spawnTimer<=0&&(this.spawnTimer=c?14:28,this.spawnNear(i,c));const h=!t&&n!=="rainy";for(let d=this.enemies.length-1;d>=0;d--){const f=this.enemies[d];if(f.attackCooldown=Math.max(0,f.attackCooldown-e),f.hitFlash>0&&(f.hitFlash=Math.max(0,f.hitFlash-e),f.bodyMat.emissive.setHex(f.hitFlash>0?15680580:0),f.bodyMat.emissiveIntensity=f.hitFlash>0?.65:0),f.flameMesh.visible=h,h){f.flameMesh.scale.y=.85+Math.sin(performance.now()*.02+d)*.25,f.hp-=35*e;const S=Math.max(0,f.hp/f.maxHp);if(f.hpBarFill.scale.x=Math.max(.001,S),f.hpBarFill.position.x=-(1-S)*.45,f.hp<=0){this.group.remove(f.mesh),this.enemies.splice(d,1);continue}}const _=f.mesh.position,v=i.x-_.x,p=i.z-_.z,m=Math.sqrt(v*v+p*p);let M=!1;for(const S of r){const g=_.x-S.x,T=_.z-S.z;if(g*g+T*T<4.2*4.2){M=!0;const w=Math.max(.1,Math.sqrt(g*g+T*T)),C=_.x+g/w*4.2*e,R=_.z+T/w*4.2*e;this.world.isSolid(Math.floor(C),Math.floor(_.y+.5),Math.floor(R))||(_.x=C,_.z=R);break}}if(!M&&m>1.8){const S=c?4.4:3.6,g=it.clamp(_.x+v/m*S*e,f.homeCx-13.5,f.homeCx+13.5),T=it.clamp(_.z+p/m*S*e,f.homeCz-13.5,f.homeCz+13.5),w=this.world.getActualGroundY(g,T);this.world.isSolid(Math.floor(g),Math.floor(_.y+.5),Math.floor(T))||this.world.isSolid(Math.floor(g),Math.floor(_.y+1.4),Math.floor(T))||w-_.y>1.25||(_.x=g,_.z=T),f.mesh.lookAt(i.x,_.y,i.z)}else!M&&m<=2.1&&f.attackCooldown<=0&&this.world.hasLineOfSight({x:_.x,y:_.y+1.2,z:_.z},{x:i.x,y:i.y+1.2,z:i.z})&&(f.attackCooldown=c?1:1.3,o(c?22:12));_.y=this.world.getGroundYNear(_.x,_.y,_.z)}}spawnNear(e,t=!1){const n=jn[Math.floor(Math.random()*jn.length)],i=n.cx+(Math.random()*20-10),r=n.cz+(Math.random()*20-10),o=this.world.getActualGroundY(i,r);if(o<=this.world.waterLevel+1)return;const a=`enemy_${this.nextId++}`,c=new We,l=new j({color:1467700,roughness:.85}),h=new I(new B(.7,1.3,.42),l);h.position.y=.85,h.castShadow=!0,h.userData.enemyId=a;const u=new I(new B(.5,.5,.5),new j({color:2278750,roughness:.8}));u.position.y=1.75,u.userData.enemyId=a;const d=new at({color:15680580}),f=new I(new B(.08,.08,.06),d);f.position.set(-.12,1.78,.26),f.userData.enemyId=a;const _=new I(new B(.08,.08,.06),d);_.position.set(.12,1.78,.26),_.userData.enemyId=a;const v=new I(new B(.85,1.4,.65),new at({color:16347926,transparent:!0,opacity:.65}));v.position.y=1.1,v.visible=!1;const p=new I(new B(.92,.1,.06),new at({color:1976635}));p.position.y=2.22;const m=new I(new B(.9,.08,.07),new at({color:15680580}));m.position.y=2.22;const M=t?180:120,S=this.makeTextSprite(`${M}/${M}`,"rgba(15, 23, 42, 0.82)","#fde68a",1.15,.34);S.position.y=2.52,c.add(h,u,f,_,v,p,m,S),c.position.set(i,o,r),this.group.add(c),this.enemies.push({id:a,homeCx:n.cx,homeCz:n.cz,mesh:c,bodyMat:l,flameMesh:v,hpBarFill:m,hpLabelSprite:S,hp:M,maxHp:M,attackCooldown:.5,hitFlash:0})}damageEnemy(e,t,n){var a;const i=this.enemies.findIndex(c=>c.id===e);if(i===-1)return!1;const r=this.enemies[i];r.hp-=t,r.hitFlash=.16;const o=Math.max(0,r.hp/r.maxHp);if(r.hpBarFill.scale.x=Math.max(.001,o),r.hpBarFill.position.x=-(1-o)*.45,this.updateHpLabel(r),this.spawnDamagePopup(r.mesh.position,t),r.hp<=0){const c={x:r.mesh.position.x,y:r.mesh.position.y,z:r.mesh.position.z},l=r.hpLabelSprite.material;(a=l.map)==null||a.dispose(),l.dispose(),this.group.remove(r.mesh),this.enemies.splice(i,1);const h=Math.random()<.5?"wood":"stone";return n(h,c),!0}return!1}}const fn={wood:{id:"wood",name:"Odun",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="8" width="16" height="8" rx="2" fill="#78350f" stroke="#d97706" stroke-width="1.3"/><ellipse cx="18" cy="12" rx="2" ry="4" fill="#d97706"/></svg>'},stone:{id:"stone",name:"Kırıktaş",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><polygon points="6,18 4,11 10,5 18,6 20,14 15,19" fill="#9ca3af" stroke="#e5e7eb" stroke-width="1.4"/></svg>'},dirt:{id:"dirt",name:"Toprak",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="2" fill="#78350f" stroke="#a16207" stroke-width="1.4"/></svg>'},coal:{id:"coal",name:"Kömür",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><polygon points="7,19 4,12 9,5 17,6 20,14 14,19" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/></svg>'},iron_ore:{id:"iron_ore",name:"Demir",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="2" fill="#64748b" stroke="#fdba74" stroke-width="1.4"/><circle cx="10" cy="10" r="2" fill="#fb923c"/><circle cx="15" cy="14" r="2" fill="#fb923c"/></svg>'},diamond:{id:"diamond",name:"Elmas",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><polygon points="12,3 20,10 12,21 4,10" fill="#22d3ee" stroke="#cffafe" stroke-width="1.4"/><polygon points="12,3 16,10 12,21 8,10" fill="#06b6d4"/></svg>'},emerald:{id:"emerald",name:"Zümrüt",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><polygon points="12,3 19,8 17,19 7,19 5,8" fill="#10b981" stroke="#a7f3d0" stroke-width="1.4"/><polygon points="12,6 15,10 14,16 10,16 9,10" fill="#34d399"/></svg>'},wheat:{id:"wheat",name:"Buğday",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="18" y2="5" stroke="#ca8a04" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="14" cy="9" rx="2" ry="3" fill="#facc15"/><ellipse cx="11" cy="12" rx="2" ry="3" fill="#eab308"/><ellipse cx="17" cy="6" rx="1.8" ry="2.5" fill="#fde047"/></svg>'},bread:{id:"bread",name:"Ekmek",maxStack:16,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 14 C4 8 8 6 12 6 C16 6 20 8 20 14 C20 17 17 18 12 18 C7 18 4 17 4 14 Z" fill="#d97706" stroke="#fde68a" stroke-width="1.3"/><line x1="8" y1="10" x2="10" y2="13" stroke="#92400e" stroke-width="1.5"/><line x1="13" y1="9" x2="15" y2="12" stroke="#92400e" stroke-width="1.5"/></svg>'},hay_bale:{id:"hay_bale",name:"Saman Balyası",maxStack:64,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="1.5" fill="#eab308" stroke="#fef08a" stroke-width="1.2"/><line x1="4" y1="10" x2="20" y2="10" stroke="#991b1b" stroke-width="1.8"/><line x1="4" y1="15" x2="20" y2="15" stroke="#991b1b" stroke-width="1.8"/></svg>'},apple:{id:"apple",name:"Elma",maxStack:16,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="13" r="6" fill="#ef4444" stroke="#fecaca" stroke-width="1.2"/><path d="M12 7 Q13 4 16 4" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/></svg>'},berry:{id:"berry",name:"Meyve",maxStack:20,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><circle cx="10" cy="14" r="4.5" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/><circle cx="15" cy="12" r="4" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.2"/><path d="M12 8 Q14 4 17 5" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/></svg>'},raw_beef:{id:"raw_beef",name:"Çiğ İnek Eti",maxStack:16,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 12 C5 7 11 5 16 7 C20 9 20 15 16 17 C11 19 5 17 5 12 Z" fill="#b91c1c" stroke="#fecaca" stroke-width="1.3"/><path d="M9 11 Q12 9 15 13" stroke="#fef2f2" stroke-width="1.8" stroke-linecap="round"/></svg>'},raw_mutton:{id:"raw_mutton",name:"Çiğ Koyun Eti",maxStack:16,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><ellipse cx="13" cy="12" rx="6" ry="5" fill="#dc2626" stroke="#fee2e2" stroke-width="1.3"/><line x1="4" y1="16" x2="9" y2="13" stroke="#f5f5f4" stroke-width="3" stroke-linecap="round"/></svg>'},raw_rabbit:{id:"raw_rabbit",name:"Çiğ Tavşan Eti",maxStack:16,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><ellipse cx="11" cy="13" rx="4.5" ry="3.5" fill="#f87171" stroke="#fecaca" stroke-width="1.2"/><line x1="14" y1="12" x2="19" y2="9" stroke="#fef2f2" stroke-width="2.5" stroke-linecap="round"/></svg>'},raw_pork:{id:"raw_pork",name:"Çiğ Domuz Eti",maxStack:16,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="8" width="14" height="9" rx="4" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.3"/><circle cx="10" cy="12.5" r="1.4" fill="#fff1f2"/></svg>'},cooked_meat:{id:"cooked_meat",name:"Pişmiş Et",maxStack:16,kind:"food",svg:'<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="13" rx="7" ry="5" fill="#92400e" stroke="#fde68a" stroke-width="1.3"/><circle cx="10" cy="12" r="1.5" fill="#fef3c7"/></svg>'},leather:{id:"leather",name:"Deri (Post)",maxStack:32,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><path d="M7 5 L17 5 L19 10 L16 14 L18 19 L6 19 L8 14 L5 10 Z" fill="#9a3412" stroke="#fdba74" stroke-width="1.3"/></svg>'},wool:{id:"wool",name:"Yün",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="12" r="4.5" fill="#f8fafc" stroke="#cbd5e1"/><circle cx="15" cy="12" r="4.5" fill="#f8fafc" stroke="#cbd5e1"/><circle cx="12" cy="9" r="4.5" fill="#ffffff" stroke="#cbd5e1"/></svg>'},plank:{id:"plank",name:"Tahta",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="1.5" fill="#b45309" stroke="#fde68a" stroke-width="1.2"/><line x1="4" y1="10" x2="20" y2="10" stroke="#78350f"/><line x1="4" y1="14" x2="20" y2="14" stroke="#78350f"/></svg>'},stick:{id:"stick",name:"Çubuk",maxStack:64,kind:"resource",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="5" y1="19" x2="19" y2="5" stroke="#a16207" stroke-width="3.5" stroke-linecap="round"/></svg>'},wood_shovel:{id:"wood_shovel",name:"Tahta Kürek",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="18" x2="15" y2="9" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M14 5 L19 5 L19 10 L14 10 Z" fill="#d97706" stroke="#fde68a" stroke-width="1.1"/></svg>'},stone_shovel:{id:"stone_shovel",name:"Taş Kürek",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="18" x2="15" y2="9" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M14 5 L19 5 L19 10 L14 10 Z" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.1"/></svg>'},iron_shovel:{id:"iron_shovel",name:"Demir Kürek",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="18" x2="15" y2="9" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M14 5 L19 5 L19 10 L14 10 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.1"/></svg>'},diamond_shovel:{id:"diamond_shovel",name:"Elmas Kürek",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="18" x2="15" y2="9" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M14 5 L19 5 L19 10 L14 10 Z" fill="#22d3ee" stroke="#cffafe" stroke-width="1.2"/></svg>'},wood_pickaxe:{id:"wood_pickaxe",name:"Tahta Kazma",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M9 5 Q16 5 19 14" stroke="#d97706" stroke-width="3" stroke-linecap="round" fill="none"/></svg>'},stone_pickaxe:{id:"stone_pickaxe",name:"Taş Kazma",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M9 5 Q16 5 19 14" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round" fill="none"/></svg>'},iron_pickaxe:{id:"iron_pickaxe",name:"Demir Kazma",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M9 5 Q16 5 19 14" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round" fill="none"/></svg>'},diamond_pickaxe:{id:"diamond_pickaxe",name:"Elmas Kazma",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/><path d="M9 5 Q16 5 19 14" stroke="#22d3ee" stroke-width="3.4" stroke-linecap="round" fill="none"/></svg>'},wood_axe:{id:"wood_axe",name:"Tahta Balta",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#a16207" stroke-width="3" stroke-linecap="round"/><path d="M13 5 L20 6 L18 12 L13 9 Z" fill="#d97706" stroke="#fde68a" stroke-width="1.2"/></svg>'},stone_axe:{id:"stone_axe",name:"Taş Balta",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#a16207" stroke-width="3" stroke-linecap="round"/><path d="M13 5 L20 6 L18 12 L13 9 Z" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.2"/></svg>'},iron_axe:{id:"iron_axe",name:"Demir Balta",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#a16207" stroke-width="3" stroke-linecap="round"/><path d="M13 5 L20 6 L18 12 L13 9 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.2"/></svg>'},diamond_axe:{id:"diamond_axe",name:"Elmas Balta",maxStack:1,kind:"tool",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="6" y1="19" x2="17" y2="8" stroke="#a16207" stroke-width="3" stroke-linecap="round"/><path d="M13 5 L20 6 L18 12 L13 9 Z" fill="#22d3ee" stroke="#cffafe" stroke-width="1.2"/></svg>'},wood_sword:{id:"wood_sword",name:"Tahta Kılıç",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="5" y1="19" x2="18" y2="6" stroke="#d97706" stroke-width="3.2" stroke-linecap="round"/><line x1="7" y1="13" x2="11" y2="17" stroke="#78350f" stroke-width="2.5"/></svg>'},stone_sword:{id:"stone_sword",name:"Taş Kılıç",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="5" y1="19" x2="18" y2="6" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round"/><line x1="7" y1="13" x2="11" y2="17" stroke="#78350f" stroke-width="2.5"/></svg>'},iron_sword:{id:"iron_sword",name:"Demir Kılıç",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="5" y1="19" x2="18" y2="6" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/><line x1="7" y1="13" x2="11" y2="17" stroke="#78350f" stroke-width="2.5"/></svg>'},diamond_sword:{id:"diamond_sword",name:"Elmas Kılıç",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="5" y1="19" x2="18" y2="6" stroke="#22d3ee" stroke-width="3.4" stroke-linecap="round"/><line x1="7" y1="13" x2="11" y2="17" stroke="#78350f" stroke-width="2.5"/></svg>'},m4a1:{id:"m4a1",name:"M4A1",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="10" width="15" height="3" fill="#334155"/><rect x="16" y="10.8" width="6" height="1.5" fill="#64748b"/><rect x="9" y="13" width="2.5" height="5" fill="#1e293b"/><rect x="3" y="9" width="4" height="4.5" fill="#1e293b"/></svg>'},ak47:{id:"ak47",name:"AK-47",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="13" height="3" fill="#334155"/><rect x="17" y="10.8" width="5" height="1.4" fill="#64748b"/><path d="M11 13 L13 18 L10.5 18.5 L9 13 Z" fill="#1e293b"/><rect x="2" y="10.5" width="4" height="3.5" fill="#92400e"/></svg>'},akr:{id:"akr",name:"AKR",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="13" height="3" fill="#1e293b"/><rect x="17" y="10.8" width="5" height="1.4" fill="#94a3b8"/><path d="M11 13 L13 18 L10.5 18.5 L9 13 Z" fill="#b45309"/><rect x="2" y="10.5" width="4" height="3.5" fill="#78350f"/></svg>'},akm:{id:"akm",name:"AKM",maxStack:1,kind:"weapon",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="13" height="3" fill="#475569"/><rect x="17" y="10.8" width="5" height="1.4" fill="#cbd5e1"/><path d="M11 13 L13 18 L10.5 18.5 L9 13 Z" fill="#0f172a"/><rect x="2" y="10.5" width="4" height="3.5" fill="#b45309"/></svg>'},torch:{id:"torch",name:"Meşale",maxStack:16,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><line x1="12" y1="20" x2="12" y2="10" stroke="#78350f" stroke-width="3"/><circle cx="12" cy="7" r="3.5" fill="#f97316" stroke="#fde047" stroke-width="1.2"/></svg>'},lantern:{id:"lantern",name:"Fener",maxStack:16,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="7" y="7" width="10" height="12" rx="1.5" fill="#334155" stroke="#94a3b8" stroke-width="1.3"/><rect x="9" y="10" width="6" height="6" fill="#fde047"/><path d="M9 7 L12 4 L15 7" stroke="#94a3b8" stroke-width="1.5"/></svg>'},campfire:{id:"campfire",name:"Kamp Ateşi",maxStack:5,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 4 C15 8 17 11 15 15 C14 17 10 17 9 15 C7 11 9 8 12 4 Z" fill="#f97316" stroke="#fde047" stroke-width="1.2"/><line x1="5" y1="19" x2="19" y2="17" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/><line x1="5" y1="17" x2="19" y2="19" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/></svg>'},workbench:{id:"workbench",name:"Çalışma Masası",maxStack:4,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="1.5" fill="#b45309" stroke="#fde68a" stroke-width="1.3"/><line x1="9" y1="5" x2="9" y2="19" stroke="#451a03"/><line x1="15" y1="5" x2="15" y2="19" stroke="#451a03"/><line x1="5" y1="10" x2="19" y2="10" stroke="#451a03"/></svg>'},chest:{id:"chest",name:"Sandık",maxStack:4,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="2" fill="#92400e" stroke="#fde68a" stroke-width="1.3"/><line x1="4" y1="11" x2="20" y2="11" stroke="#451a03" stroke-width="1.5"/><rect x="11" y="10" width="2" height="3" fill="#fde047"/></svg>'},stone_brick:{id:"stone_brick",name:"Taş Tuğla",maxStack:64,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="16" height="14" rx="1.5" fill="#64748b" stroke="#cbd5e1" stroke-width="1.3"/><line x1="4" y1="12" x2="20" y2="12" stroke="#334155" stroke-width="1.5"/><line x1="12" y1="5" x2="12" y2="12" stroke="#334155" stroke-width="1.5"/></svg>'},wood_floor:{id:"wood_floor",name:"Ahşap Zemin",maxStack:16,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><polygon points="3,13 12,8 21,13 12,18" fill="#a16207" stroke="#fde68a" stroke-width="1.3"/></svg>'},wood_wall:{id:"wood_wall",name:"Ahşap Duvar",maxStack:16,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="1.5" fill="#92400e" stroke="#fde68a" stroke-width="1.3"/><line x1="5" y1="10" x2="19" y2="10" stroke="#78350f"/><line x1="5" y1="14" x2="19" y2="14" stroke="#78350f"/></svg>'},stone_wall:{id:"stone_wall",name:"Taş Duvar",maxStack:16,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="1.5" fill="#64748b" stroke="#cbd5e1" stroke-width="1.3"/><line x1="5" y1="10" x2="19" y2="10" stroke="#334155"/><line x1="5" y1="14" x2="19" y2="14" stroke="#334155"/></svg>'},wood_door:{id:"wood_door",name:"Ahşap Kapı",maxStack:8,kind:"structure",svg:'<svg viewBox="0 0 24 24" fill="none"><rect x="7" y="4" width="10" height="16" rx="1" fill="#92400e" stroke="#fde68a" stroke-width="1.3"/><circle cx="15" cy="12" r="1.2" fill="#fde047"/></svg>'}},mv=[{id:"r_cooked_meat",output:"cooked_meat",outputCount:1,category:"Temel",ingredients:[{id:"raw_beef",count:1},{id:"wood",count:1}]},{id:"r_bread",output:"bread",outputCount:1,category:"Temel",ingredients:[{id:"wheat",count:3}]},{id:"r_wheat_from_hay",output:"wheat",outputCount:4,category:"Temel",ingredients:[{id:"hay_bale",count:1}]},{id:"r_hay_bale",output:"hay_bale",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"wheat",count:4}]},{id:"r_plank",output:"plank",outputCount:4,category:"Temel",ingredients:[{id:"wood",count:1}]},{id:"r_stick",output:"stick",outputCount:4,category:"Temel",ingredients:[{id:"plank",count:2}]},{id:"r_torch",output:"torch",outputCount:2,category:"Yapı & Işık",ingredients:[{id:"stick",count:1},{id:"wood",count:1}]},{id:"r_lantern",output:"lantern",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"iron_ore",count:1},{id:"torch",count:1}]},{id:"r_wood_shovel",output:"wood_shovel",outputCount:1,category:"Alet & Silah",ingredients:[{id:"plank",count:1},{id:"stick",count:2}]},{id:"r_stone_shovel",output:"stone_shovel",outputCount:1,category:"Alet & Silah",ingredients:[{id:"stone",count:1},{id:"stick",count:2}]},{id:"r_iron_shovel",output:"iron_shovel",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:1},{id:"stick",count:2}]},{id:"r_diamond_shovel",output:"diamond_shovel",outputCount:1,category:"Alet & Silah",ingredients:[{id:"diamond",count:1},{id:"stick",count:2}]},{id:"r_wood_pick",output:"wood_pickaxe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"plank",count:3},{id:"stick",count:2}]},{id:"r_stone_pick",output:"stone_pickaxe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"stone",count:3},{id:"stick",count:2}]},{id:"r_iron_pick",output:"iron_pickaxe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:3},{id:"coal",count:1},{id:"stick",count:2}]},{id:"r_diamond_pick",output:"diamond_pickaxe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"diamond",count:3},{id:"stick",count:2}]},{id:"r_wood_axe",output:"wood_axe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"plank",count:3},{id:"stick",count:2}]},{id:"r_stone_axe",output:"stone_axe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"stone",count:3},{id:"stick",count:2}]},{id:"r_iron_axe",output:"iron_axe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:3},{id:"stick",count:2}]},{id:"r_diamond_axe",output:"diamond_axe",outputCount:1,category:"Alet & Silah",ingredients:[{id:"diamond",count:3},{id:"stick",count:2}]},{id:"r_wood_sword",output:"wood_sword",outputCount:1,category:"Alet & Silah",ingredients:[{id:"plank",count:2},{id:"stick",count:1}]},{id:"r_stone_sword",output:"stone_sword",outputCount:1,category:"Alet & Silah",ingredients:[{id:"stone",count:2},{id:"stick",count:1}]},{id:"r_iron_sword",output:"iron_sword",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:2},{id:"coal",count:1},{id:"stick",count:1}]},{id:"r_diamond_sword",output:"diamond_sword",outputCount:1,category:"Alet & Silah",ingredients:[{id:"diamond",count:2},{id:"stick",count:1}]},{id:"r_m4a1",output:"m4a1",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:6},{id:"coal",count:2}]},{id:"r_ak47",output:"ak47",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:5},{id:"plank",count:2},{id:"coal",count:2}]},{id:"r_akr",output:"akr",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:6},{id:"diamond",count:1}]},{id:"r_akm",output:"akm",outputCount:1,category:"Alet & Silah",ingredients:[{id:"iron_ore",count:6},{id:"wood",count:2}]},{id:"r_campfire",output:"campfire",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"wood",count:4},{id:"stone",count:4}]},{id:"r_workbench",output:"workbench",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"plank",count:4}]},{id:"r_chest",output:"chest",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"plank",count:8}]},{id:"r_stone_brick",output:"stone_brick",outputCount:4,category:"Yapı & Işık",ingredients:[{id:"stone",count:4}]},{id:"r_wood_floor",output:"wood_floor",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"plank",count:4}]},{id:"r_wood_wall",output:"wood_wall",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"plank",count:4}]},{id:"r_stone_wall",output:"stone_wall",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"stone",count:6}]},{id:"r_wood_door",output:"wood_door",outputCount:1,category:"Yapı & Işık",ingredients:[{id:"plank",count:6}]}];function zi(s,e,t){let n=0;for(const i of s)i&&i.id===t&&(n+=i.count);for(const i of e)i&&i.id===t&&(n+=i.count);return n}function ms(s,e,t,n){let i=n;const r=fn[t].maxStack,o=a=>{for(let c=0;c<a.length&&i>0;c++){const l=a[c];if(l&&l.id===t&&l.count<r){const h=Math.min(i,r-l.count);l.count+=h,i-=h}}for(let c=0;c<a.length&&i>0;c++)if(!a[c]){const l=Math.min(i,r);a[c]={id:t,count:l},i-=l}};return o(s),o(e),n-i}function ih(s,e,t,n){if(zi(s,e,t)<n)return!1;let i=n;const r=o=>{for(let a=0;a<o.length&&i>0;a++){const c=o[a];if(c&&c.id===t){const l=Math.min(i,c.count);c.count-=l,i-=l,c.count<=0&&(o[a]=null)}}};return r(e),r(s),!0}const gv=[{w:1,h:1,cells:["wood"],output:"plank",count:4},{w:1,h:1,cells:["hay_bale"],output:"wheat",count:4},{w:1,h:2,cells:["plank","plank"],output:"stick",count:4},{w:2,h:1,cells:["plank","plank"],output:"stick",count:4},{w:2,h:2,cells:["plank","plank","plank","plank"],output:"workbench",count:1},{w:2,h:2,cells:["stone","stone","stone","stone"],output:"stone_brick",count:4},{w:2,h:2,cells:["wheat","wheat","wheat","wheat"],output:"hay_bale",count:1},{w:1,h:2,cells:["wood","stick"],output:"torch",count:2},{w:1,h:2,cells:["coal","stick"],output:"torch",count:4},{w:1,h:2,cells:["iron_ore","torch"],output:"lantern",count:1},{w:3,h:1,cells:["wheat","wheat","wheat"],output:"bread",count:1},{w:1,h:3,cells:["plank","stick","stick"],output:"wood_shovel",count:1},{w:1,h:3,cells:["stone","stick","stick"],output:"stone_shovel",count:1},{w:1,h:3,cells:["iron_ore","stick","stick"],output:"iron_shovel",count:1},{w:1,h:3,cells:["diamond","stick","stick"],output:"diamond_shovel",count:1},{w:1,h:3,cells:["plank","plank","stick"],output:"wood_sword",count:1},{w:1,h:3,cells:["stone","stone","stick"],output:"stone_sword",count:1},{w:1,h:3,cells:["iron_ore","iron_ore","stick"],output:"iron_sword",count:1},{w:1,h:3,cells:["diamond","diamond","stick"],output:"diamond_sword",count:1},{w:3,h:3,cells:["plank","plank","plank",null,"stick",null,null,"stick",null],output:"wood_pickaxe",count:1},{w:3,h:3,cells:["stone","stone","stone",null,"stick",null,null,"stick",null],output:"stone_pickaxe",count:1},{w:3,h:3,cells:["iron_ore","iron_ore","iron_ore",null,"stick",null,null,"stick",null],output:"iron_pickaxe",count:1},{w:3,h:3,cells:["diamond","diamond","diamond",null,"stick",null,null,"stick",null],output:"diamond_pickaxe",count:1},{w:2,h:3,cells:["plank","plank","plank","stick",null,"stick"],output:"wood_axe",count:1},{w:2,h:3,cells:["plank","plank",null,"stick","plank","stick"],output:"wood_axe",count:1},{w:2,h:3,cells:["stone","stone","stone","stick",null,"stick"],output:"stone_axe",count:1},{w:2,h:3,cells:["stone","stone",null,"stick","stone","stick"],output:"stone_axe",count:1},{w:2,h:3,cells:["iron_ore","iron_ore","iron_ore","stick",null,"stick"],output:"iron_axe",count:1},{w:2,h:3,cells:["iron_ore","iron_ore",null,"stick","iron_ore","stick"],output:"iron_axe",count:1},{w:2,h:3,cells:["diamond","diamond","diamond","stick",null,"stick"],output:"diamond_axe",count:1},{w:2,h:3,cells:["diamond","diamond",null,"stick","diamond","stick"],output:"diamond_axe",count:1},{w:3,h:3,cells:["plank","plank","plank","plank",null,"plank","plank","plank","plank"],output:"chest",count:1},{w:2,h:2,cells:["wood","wood","stone","stone"],output:"campfire",count:1},{w:3,h:1,cells:["plank","plank","plank"],output:"wood_floor",count:1},{w:3,h:1,cells:["stone","stone","stone"],output:"stone_wall",count:1},{w:2,h:3,cells:["plank","plank","plank","plank","plank","plank"],output:"wood_door",count:1}];function sh(s,e){var h;let t=e,n=-1,i=e,r=-1;const o=[];for(let u=0;u<e;u++)for(let d=0;d<e;d++){const f=s[u*e+d];f&&f.count>0&&(d<t&&(t=d),d>n&&(n=d),u<i&&(i=u),u>r&&(r=u),o.push(f.id))}if(o.length===0)return null;const a=o.includes("raw_beef")||o.includes("raw_mutton")||o.includes("raw_rabbit")||o.includes("raw_pork");if(o.length===2&&a&&o.includes("wood"))return{output:"cooked_meat",count:1};const c=n-t+1,l=r-i+1;for(const u of gv){if(u.w!==c||u.h!==l)continue;let d=!0;for(let f=0;f<l&&d;f++)for(let _=0;_<c&&d;_++)(((h=s[(i+f)*e+(t+_)])==null?void 0:h.id)??null)!==u.cells[f*c+_]&&(d=!1);if(d)return{output:u.output,count:u.count}}return null}class _v{constructor(e,t="minimap"){k(this,"canvas");k(this,"ctx");k(this,"bgCanvas");this.canvas=document.getElementById(t),this.ctx=this.canvas.getContext("2d"),this.bgCanvas=document.createElement("canvas"),this.bgCanvas.width=this.canvas.width,this.bgCanvas.height=this.canvas.height,this.preRenderTerrain(e)}preRenderTerrain(e){const t=this.bgCanvas.getContext("2d"),n=this.bgCanvas.width,i=this.bgCanvas.height,r=1e3;for(let o=0;o<i;o++)for(let a=0;a<n;a++){const c=Math.floor(a/n*r)-500,l=Math.floor(o/i*r)-500,h=e.getSurfaceY(c,l);h<e.waterLevel?t.fillStyle="#1d4ed8":h<=e.beachLevel?t.fillStyle="#dfd29f":t.fillStyle="#334155",t.fillRect(a,o,1,1)}for(const o of jn){const a=(o.cx+500)/r*n,c=(o.cz+500)/r*i;t.fillStyle="#fbbf24",t.fillRect(a-3,c-3,6,6)}}update(e,t,n){const i=this.canvas.width,r=this.canvas.height,o=1e3;this.ctx.drawImage(this.bgCanvas,0,0);for(const l of n){const h=(l.x+500)/o*i,u=(l.z+500)/o*r;this.ctx.fillStyle="#f97316",this.ctx.fillRect(h-2,u-2,4,4)}const a=(e.x+500)/o*i,c=(e.z+500)/o*r;this.ctx.save(),this.ctx.translate(a,c),this.ctx.rotate(-t),this.ctx.fillStyle="#ffffff",this.ctx.beginPath(),this.ctx.moveTo(0,-6),this.ctx.lineTo(4.5,5),this.ctx.lineTo(0,2.5),this.ctx.lineTo(-4.5,5),this.ctx.closePath(),this.ctx.fill(),this.ctx.restore()}}class vv{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return xv(e).buffer}}function xv(s){let e=0;for(const i of s)e+=i.byteLength;const t=new Uint8Array(e);let n=0;for(const i of s){const r=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);t.set(r,n),n+=i.byteLength}return t}function lu(s){return new yv(s).unpack()}function hu(s){const e=new Mv,t=e.pack(s);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class yv{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,i="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),i+=String.fromCodePoint(o);return this.index+=e,i}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const i=this.unpack();t[i]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,i=e&8388607|8388608;return(t===0?1:-1)*i*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,i=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(i-20)+t*2**(i-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class Mv{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=i=>{if(i<t){const r=this.pack(e[i]);return r instanceof Promise?r.then(()=>n(i+1)):n(i+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),i=e/2**n-1,r=Math.floor(i*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const i=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>i(r+1))}return i(r+1)}};return i(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new vv,this._textEncoder=new TextEncoder}}let uu=!0,du=!0;function xs(s,e,t){const n=s.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function gi(s,e,t){if(!s.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){xc("Unable to polyfill events");return}const i=s.RTCPeerConnection.prototype,r=i.addEventListener;i.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const l=h=>{const u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};const o=i.removeEventListener;i.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(i,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Sv(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(uu=s,s?"adapter.js logging disabled":"adapter.js logging enabled")}function bv(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(du=!s,"adapter.js deprecation warnings "+(s?"disabled":"enabled"))}function xc(){if(typeof window=="object"){if(uu)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function yc(s,e){du&&console.warn(s+" is deprecated, please use "+e+" instead.")}function wv(s){const e={browser:null,version:null};if(typeof s>"u"||!s.navigator||!s.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=s;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(i=>i.brand==="Chromium");if(n){const i=parseInt(n.version,10);if(i>=90)return{browser:"chrome",version:i}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(xs(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||s.isSecureContext===!1&&s.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(xs(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(s.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(xs(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=s.RTCRtpTransceiver&&"currentDirection"in s.RTCRtpTransceiver.prototype,e._safariVersion=xs(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function rh(s){return Object.prototype.toString.call(s)==="[object Object]"}function fu(s){return rh(s)?Object.keys(s).reduce(function(e,t){const n=rh(s[t]),i=n?fu(s[t]):s[t],r=n&&!Object.keys(i).length;return i===void 0||r?e:Object.assign(e,{[t]:i})},{}):s}function za(s,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?za(s,s.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(i=>{za(s,s.get(i),t)})}))}function oh(s,e,t){const n=t?"outbound-rtp":"inbound-rtp",i=new Map;if(e===null)return i;const r=[];return s.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{s.forEach(a=>{a.type===n&&a.trackId===o.id&&za(s,a,i)})}),i}const ah=xc;function pu(s,e){if(e.version>=64)return;const t=s&&s.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},i=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(_=>_.kind==="videoinput");let f=d.find(_=>u.some(v=>_.label.toLowerCase().includes(v)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),ah("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return ah("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){i(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return i(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function mu(s){s.MediaStream=s.MediaStream||s.webkitMediaStream}function gu(s,e){if(!(e.version>102))if(typeof s=="object"&&s.RTCPeerConnection&&!("ontrack"in s.RTCPeerConnection.prototype)){Object.defineProperty(s.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=i=>{i.stream.addEventListener("addtrack",r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)}),i.stream.getTracks().forEach(r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else gi(s,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function _u(s){if(typeof s=="object"&&s.RTCPeerConnection&&!("getSenders"in s.RTCPeerConnection.prototype)&&"createDTMFSender"in s.RTCPeerConnection.prototype){const e=function(i,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=i.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:i}};if(!s.RTCPeerConnection.prototype.getSenders){s.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const i=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(a,c){let l=i.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const r=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof s=="object"&&s.RTCPeerConnection&&"getSenders"in s.RTCPeerConnection.prototype&&"createDTMFSender"in s.RTCPeerConnection.prototype&&s.RTCRtpSender&&!("dtmf"in s.RTCRtpSender.prototype)){const e=s.RTCPeerConnection.prototype.getSenders;s.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(i=>i._pc=this),n},Object.defineProperty(s.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function vu(s,e){if(e.version>=67||!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender&&s.RTCRtpReceiver))return;if(!("getStats"in s.RTCRtpSender.prototype)){const n=s.RTCPeerConnection.prototype.getSenders;n&&(s.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const i=s.RTCPeerConnection.prototype.addTrack;i&&(s.RTCPeerConnection.prototype.addTrack=function(){const o=i.apply(this,arguments);return o._pc=this,o}),s.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>oh(a,o.track,!0))}}if(!("getStats"in s.RTCRtpReceiver.prototype)){const n=s.RTCPeerConnection.prototype.getReceivers;n&&(s.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),gi(s,"track",i=>(i.receiver._pc=i.srcElement,i)),s.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>oh(o,r.track,!1))}}if(!("getStats"in s.RTCRtpSender.prototype&&"getStats"in s.RTCRtpReceiver.prototype))return;const t=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof s.MediaStreamTrack){const i=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===i&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===i&&(o?a=!0:o=c),c.track===i)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function xu(s){s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const i=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),i.apply(this,arguments)}}function yu(s,e){if(!s.RTCPeerConnection)return;if(s.RTCPeerConnection.prototype.addTrack&&e.version>=65)return xu(s);const t=s.RTCPeerConnection.prototype.getLocalStreams;s.RTCPeerConnection.prototype.getLocalStreams=function(){const h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};const n=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const u=new s.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};const i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},s.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const _=this._streams[u.id];if(_)_.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const v=new s.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],_=l._streams[f.id];u=u.replace(new RegExp(_.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],_=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),_.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){const h=s.RTCPeerConnection.prototype[l],u={[l](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[_=>{const v=r(this,_);d[0].apply(null,[v])},_=>{d[1]&&d[1].apply(null,_)},arguments[2]]):h.apply(this,arguments).then(_=>r(this,_))}};s.RTCPeerConnection.prototype[l]=u[l]});const a=s.RTCPeerConnection.prototype.setLocalDescription;s.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(s.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(s.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),s.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(v=>h.track===v)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Ga(s,e){!s.RTCPeerConnection&&s.webkitRTCPeerConnection&&(s.RTCPeerConnection=s.webkitRTCPeerConnection),s.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=s.RTCPeerConnection.prototype[t],i={[t](){return arguments[0]=new(t==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[t]=i[t]})}function Mu(s,e){e.version>102||gi(s,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const ch=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Mu,shimAddTrackRemoveTrack:yu,shimAddTrackRemoveTrackWithNative:xu,shimGetSendersWithDtmf:_u,shimGetUserMedia:pu,shimMediaStream:mu,shimOnTrack:gu,shimPeerConnection:Ga,shimSenderReceiverGetStats:vu},Symbol.toStringTag,{value:"Module"}));function Su(s,e){const t=s&&s.navigator;if(!t.mediaDevices)return;const n=s&&s.MediaStreamTrack;if(t.getUserMedia=function(i,r,o){yc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(i).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const i=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),i(o.audio,"autoGainControl","mozAutoGainControl"),i(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return i(a,"mozAutoGainControl","autoGainControl"),i(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),i(a,"autoGainControl","mozAutoGainControl"),i(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Ev(s,e){s.navigator.mediaDevices&&(s.navigator.mediaDevices&&"getDisplayMedia"in s.navigator.mediaDevices||(s.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const i=new DOMException("getDisplayMedia without video constraints is undefined");return i.name="NotFoundError",i.code=8,Promise.reject(i)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,s.navigator.mediaDevices.getUserMedia(n)}))}function bu(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ha(s,e){typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||(!s.RTCPeerConnection&&s.mozRTCPeerConnection&&(s.RTCPeerConnection=s.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=s.RTCPeerConnection.prototype[t],i={[t](){return arguments[0]=new(t==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[t]=i[t]}))}function wu(s,e){if(typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Eu(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpSender.prototype)return;const e=s.RTCPeerConnection.prototype.getSenders;e&&(s.RTCPeerConnection.prototype.getSenders=function(){const i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i});const t=s.RTCPeerConnection.prototype.addTrack;t&&(s.RTCPeerConnection.prototype.addTrack=function(){const i=t.apply(this,arguments);return i._pc=this,i}),s.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Tu(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpReceiver.prototype)return;const e=s.RTCPeerConnection.prototype.getReceivers;e&&(s.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(i=>i._pc=this),n}),gi(s,"track",t=>(t.receiver._pc=t.srcElement,t)),s.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Cu(s){!s.RTCPeerConnection||"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(t){yc("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function Au(s){s.DataChannel&&!s.RTCDataChannel&&(s.RTCDataChannel=s.DataChannel)}function Ru(s,e){if(!(typeof s=="object"&&s.RTCPeerConnection)||e.version>=110)return;const t=s.RTCPeerConnection.prototype.addTransceiver;t&&(s.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let i=arguments[1]&&arguments[1].sendEncodings;i===void 0&&(i=[]),i=[...i];const r=i.length>0;r&&i.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=i,a.sendEncodings=i,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Pu(s,e){if(!(typeof s=="object"&&s.RTCRtpSender)||e.version>=110)return;const t=s.RTCRtpSender.prototype.getParameters;t&&(s.RTCRtpSender.prototype.getParameters=function(){const i=t.apply(this,arguments);return"encodings"in i||(i.encodings=[].concat(this.sendEncodings||[{}])),i})}function Lu(s,e){if(!(typeof s=="object"&&s.RTCPeerConnection)||e.version>=110)return;const t=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Iu(s,e){if(!(typeof s=="object"&&s.RTCPeerConnection)||e.version>=110)return;const t=s.RTCPeerConnection.prototype.createAnswer;s.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const lh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Ru,shimCreateAnswer:Iu,shimCreateOffer:Lu,shimGetDisplayMedia:Ev,shimGetParameters:Pu,shimGetStats:wu,shimGetUserMedia:Su,shimOnTrack:bu,shimPeerConnection:Ha,shimRTCDataChannel:Au,shimReceiverGetStats:Tu,shimRemoveStream:Cu,shimSenderGetStats:Eu},Symbol.toStringTag,{value:"Module"}));function ku(s){if(!(typeof s!="object"||!s.RTCPeerConnection)){if("getLocalStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in s.RTCPeerConnection.prototype)){const e=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(i=>e.call(this,i,n)),n.getVideoTracks().forEach(i=>e.call(this,i,n))},s.RTCPeerConnection.prototype.addTrack=function(n,...i){return i&&i.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const i=t.getTracks();this.getSenders().forEach(r=>{i.includes(r.track)&&this.removeTrack(r)})})}}function Du(s){if(!(typeof s!="object"||!s.RTCPeerConnection)&&("getRemoteStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in s.RTCPeerConnection.prototype))){Object.defineProperty(s.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(i=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(i))return;this._remoteStreams.push(i);const r=new Event("addstream");r.stream=i,this.dispatchEvent(r)})})}});const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(i){i.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function Uu(s){if(typeof s!="object"||!s.RTCPeerConnection)return;const e=s.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,i=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},e.createAnswer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){const u=i.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){const u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){const u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function Ou(s){const e=s&&s.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=i=>n(Nu(i))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,i,r){e.mediaDevices.getUserMedia(n).then(i,r)}).bind(e))}function Nu(s){return s&&s.video!==void 0?Object.assign({},s,{video:fu(s.video)}):s}function Bu(s){if(!s.RTCPeerConnection)return;const e=s.RTCPeerConnection;s.RTCPeerConnection=function(n,i){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(yc("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,i)},s.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(s.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Fu(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function zu(s){const e=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const i=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&i?i.direction==="sendrecv"?i.setDirection?i.setDirection("sendonly"):i.direction="sendonly":i.direction==="recvonly"&&(i.setDirection?i.setDirection("inactive"):i.direction="inactive"):n.offerToReceiveAudio===!0&&!i&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Gu(s){typeof s!="object"||s.AudioContext||(s.AudioContext=s.webkitAudioContext)}const hh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:Gu,shimCallbacksAPI:Uu,shimConstraints:Nu,shimCreateOfferLegacy:zu,shimGetUserMedia:Ou,shimLocalStreamsAPI:ku,shimRTCIceServerUrls:Bu,shimRemoteStreamsAPI:Du,shimTrackEventTransceiver:Fu},Symbol.toStringTag,{value:"Module"}));function Tv(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Wo={exports:{}},uh;function Cv(){return uh||(uh=1,(function(s){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((i,r)=>(r>0?"m="+i:i).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(i=>i.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const i={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":i.relatedAddress=n[r+1];break;case"rport":i.relatedPort=parseInt(n[r+1],10);break;case"tcptype":i.tcpType=n[r+1];break;case"ufrag":i.ufrag=n[r+1],i.usernameFragment=n[r+1];break;default:i[n[r]]===void 0&&(i[n[r]]=n[r+1]);break}return i},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const i=t.component;i==="rtp"?n.push(1):i==="rtcp"?n.push(2):n.push(i),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const i={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),i.name=n[0],i.clockRate=parseInt(n[1],10),i.channels=n.length===3?parseInt(n[2],10):1,i.numChannels=i.channels,i},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const i=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(i!==1?"/"+i:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},i=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<i.length;r++){const[o,...a]=i[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},e.writeFmtp=function(t){let n="",i=t.payloadType;if(t.preferredPayloadType!==void 0&&(i=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),n+="a=fmtp:"+i+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",i=t.payloadType;return t.preferredPayloadType!==void 0&&(i=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+i+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),i={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(i.attribute=t.substring(n+1,r),i.value=t.substring(r+1)):i.attribute=t.substring(n+1),i},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(i=>parseInt(i,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let i="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{i+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),i},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const i=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return i&&r?{usernameFragment:i.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const h=e.parseRtpMap(l),u=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(h.parameters=u.length?e.parseFmtp(u[0]):{},h.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let i="";i+="m="+t+" ",i+=n.codecs.length>0?"9":"0",i+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",i+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,i+=`c=IN IP4 0.0.0.0\r
`,i+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{i+=e.writeRtpMap(o),i+=e.writeFmtp(o),i+=e.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(i+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{i+=e.writeExtmap(o)}),i},e.parseRtpEncodingParameters=function(t){const n=[],i=e.parseRtpParameters(t),r=i.fecMechanisms.indexOf("RED")!==-1,o=i.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(d=>e.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=e.matchPrefix(t,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(_=>parseInt(_,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),i.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(d.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let u=e.matchPrefix(t,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-2e3*8:u=void 0,n.forEach(d=>{d.maxBitrate=u})),n},e.parseRtcpParameters=function(t){const n={},i=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];i&&(n.cname=i.value,n.ssrc=i.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const i=e.matchPrefix(t,"a=msid:");if(i.length===1)return n=i[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),i=e.matchPrefix(t,"a=max-message-size:");let r;i.length>0&&(r=parseInt(i[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let i=[];return t.protocol!=="DTLS/SCTP"?i=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:i=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&i.push("a=max-message-size:"+n.maxMessageSize+`\r
`),i.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,i){let r;const o=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(i||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const i=e.splitLines(t);for(let r=0;r<i.length;r++)switch(i[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return i[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const i=e.splitLines(t)[0].substring(2).split(" ");return{kind:i[0],port:parseInt(i[1],10),protocol:i[2],fmt:i.slice(3).join(" ")}},e.parseOLine=function(t){const i=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:i[0],sessionId:i[1],sessionVersion:parseInt(i[2],10),netType:i[3],addressType:i[4],address:i[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let i=0;i<n.length;i++)if(n[i].length<2||n[i].charAt(1)!=="=")return!1;return!0},s.exports=e})(Wo)),Wo.exports}var Hu=Cv();const Xi=Tv(Hu),Av=gd({__proto__:null,default:Xi},[Hu]);function Er(s){if(!s.RTCIceCandidate||s.RTCIceCandidate&&"foundation"in s.RTCIceCandidate.prototype)return;const e=s.RTCIceCandidate;s.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const i=new e(n),r=Xi.parseCandidate(n.candidate);for(const o in r)o in i||Object.defineProperty(i,o,{value:r[o]});return i.toJSON=function(){return{candidate:i.candidate,sdpMid:i.sdpMid,sdpMLineIndex:i.sdpMLineIndex,usernameFragment:i.usernameFragment}},i}return new e(n)},s.RTCIceCandidate.prototype=e.prototype,gi(s,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new s.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Va(s){!s.RTCIceCandidate||s.RTCIceCandidate&&"relayProtocol"in s.RTCIceCandidate.prototype||gi(s,"icecandidate",e=>{if(e.candidate){const t=Xi.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Tr(s,e){if(!s.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in s.RTCPeerConnection.prototype||Object.defineProperty(s.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=Xi.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=Xi.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},i=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const h=Xi.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),l=i(c),h=r(arguments[0],c);let u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function Cr(s,e){if(!(s.RTCPeerConnection&&"createDataChannel"in s.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(i,r){const o=i.send;i.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(i.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(i,arguments)}}const n=s.RTCPeerConnection.prototype.createDataChannel;s.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},gi(s,"datachannel",i=>(t(i.channel,i.target),i))}function Wa(s){if(!s.RTCPeerConnection||"connectionState"in s.RTCPeerConnection.prototype)return;const e=s.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=i=>{const r=i.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",i);r.dispatchEvent(o)}return i},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Xa(s,e){if(!s.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(i){if(i&&i.sdp&&i.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=i.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);s.RTCSessionDescription&&i instanceof s.RTCSessionDescription?arguments[0]=new s.RTCSessionDescription({type:i.type,sdp:r}):i.sdp=r}return t.apply(this,arguments)}}function Ar(s,e){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const t=s.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(s.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Rr(s,e){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const t=s.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(s.RTCPeerConnection.prototype.setLocalDescription=function(){let i=arguments[0]||{};if(typeof i!="object"||i.type&&i.sdp)return t.apply(this,arguments);if(i={type:i.type,sdp:i.sdp},!i.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":i.type="offer";break;default:i.type="answer";break}return i.sdp||i.type!=="offer"&&i.type!=="answer"?t.apply(this,[i]):(i.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const Rv=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Xa,shimAddIceCandidateNullOrEmpty:Ar,shimConnectionState:Wa,shimMaxMessageSize:Tr,shimParameterlessSetLocalDescription:Rr,shimRTCIceCandidate:Er,shimRTCIceCandidateRelayProtocol:Va,shimSendThrowTypeError:Cr},Symbol.toStringTag,{value:"Module"}));function Pv({window:s}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=xc,n=wv(s),i={browserDetails:n,commonShim:Rv,extractVersion:xs,disableLog:Sv,disableWarnings:bv,sdp:Av};switch(n.browser){case"chrome":if(!ch||!Ga||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),i;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),i;t("adapter.js shimming chrome."),i.browserShim=ch,Ar(s,n),Rr(s),pu(s,n),mu(s),Ga(s,n),gu(s,n),yu(s,n),_u(s),vu(s,n),Mu(s,n),Er(s),Va(s),Wa(s),Tr(s,n),Cr(s,n),Xa(s,n);break;case"firefox":if(!lh||!Ha||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),i;t("adapter.js shimming firefox."),i.browserShim=lh,Ar(s,n),Rr(s),Su(s,n),Ha(s,n),wu(s,n),bu(s),Cu(s),Eu(s),Tu(s),Au(s),Ru(s,n),Pu(s,n),Lu(s,n),Iu(s,n),Er(s),Wa(s),Tr(s,n),Cr(s,n);break;case"safari":if(!hh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),i;t("adapter.js shimming safari."),i.browserShim=hh,Ar(s,n),Rr(s),Bu(s),zu(s),Uu(s),ku(s),Du(s),Fu(s),Ou(s),Gu(s),Er(s),Va(s),Tr(s,n),Cr(s,n),Xa(s,n);break;default:t("Unsupported browser!");break}return i}const dh=Pv({window:typeof window>"u"?void 0:window});function _i(s,e,t,n){Object.defineProperty(s,e,{get:t,set:n,enumerable:!0,configurable:!0})}class Vu{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,i=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:i};t.push(l),o=a,r++}return this._dataCount++,t}}}function Lv(s){let e=0;for(const i of s)e+=i.byteLength;const t=new Uint8Array(e);let n=0;for(const i of s)t.set(i,n),n+=i.byteLength;return t}const Xo=dh.default||dh,gs=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const s=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(s)?s==="chrome"?e>=this.minChromeVersion:s==="firefox"?e>=this.minFirefoxVersion:s==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Xo.browserDetails.browser}getVersion(){return Xo.browserDetails.version||0}isUnifiedPlanSupported(){const s=this.getBrowser(),e=Xo.browserDetails.version||0;if(s==="chrome"&&e<this.minChromeVersion)return!1;if(s==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Iv=s=>!s||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(s),Wu=()=>Math.random().toString(36).slice(2),fh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class kv extends Vu{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(i){i.target&&t(i.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=fh,this.browser=gs.getBrowser(),this.browserVersion=gs.getVersion(),this.pack=hu,this.unpack=lu,this.supports=(function(){const t={browser:gs.isBrowserSupported(),webRTC:gs.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(fh),t.audioVideo=!0;let i;try{i=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!i.ordered;try{i.binaryType="blob",t.binaryBlob=!gs.isIOS}catch{}}catch{}finally{i&&i.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=Iv,this.randomToken=Wu}}const Ht=new kv,Dv="PeerJS: ";class Uv{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[Dv,...t];for(const i in n)n[i]instanceof Error&&(n[i]="("+n[i].name+") "+n[i].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var xe=new Uv,Mc={},Ov=Object.prototype.hasOwnProperty,zt="~";function Cs(){}Object.create&&(Cs.prototype=Object.create(null),new Cs().__proto__||(zt=!1));function Nv(s,e,t){this.fn=s,this.context=e,this.once=t||!1}function Xu(s,e,t,n,i){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Nv(t,n||s,i),o=zt?zt+e:e;return s._events[o]?s._events[o].fn?s._events[o]=[s._events[o],r]:s._events[o].push(r):(s._events[o]=r,s._eventsCount++),s}function Pr(s,e){--s._eventsCount===0?s._events=new Cs:delete s._events[e]}function Nt(){this._events=new Cs,this._eventsCount=0}Nt.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Ov.call(t,n)&&e.push(zt?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Nt.prototype.listeners=function(e){var t=zt?zt+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var i=0,r=n.length,o=new Array(r);i<r;i++)o[i]=n[i].fn;return o};Nt.prototype.listenerCount=function(e){var t=zt?zt+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Nt.prototype.emit=function(e,t,n,i,r,o){var a=zt?zt+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,i),!0;case 5:return c.fn.call(c.context,t,n,i,r),!0;case 6:return c.fn.call(c.context,t,n,i,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,n);break;case 4:c[u].fn.call(c[u].context,t,n,i);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};Nt.prototype.on=function(e,t,n){return Xu(this,e,t,n,!1)};Nt.prototype.once=function(e,t,n){return Xu(this,e,t,n,!0)};Nt.prototype.removeListener=function(e,t,n,i){var r=zt?zt+e:e;if(!this._events[r])return this;if(!t)return Pr(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!i||o.once)&&(!n||o.context===n)&&Pr(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||i&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Pr(this,r)}return this};Nt.prototype.removeAllListeners=function(e){var t;return e?(t=zt?zt+e:e,this._events[t]&&Pr(this,t)):(this._events=new Cs,this._eventsCount=0),this};Nt.prototype.off=Nt.prototype.removeListener;Nt.prototype.addListener=Nt.prototype.on;Nt.prefixed=zt;Nt.EventEmitter=Nt;Mc=Nt;var vi={};_i(vi,"ConnectionType",()=>Yn);_i(vi,"PeerErrorType",()=>Mt);_i(vi,"BaseConnectionErrorType",()=>Ya);_i(vi,"DataConnectionErrorType",()=>Sc);_i(vi,"SerializationType",()=>Jr);_i(vi,"SocketEventType",()=>Hn);_i(vi,"ServerMessageType",()=>kt);var Yn=(function(s){return s.Data="data",s.Media="media",s})({}),Mt=(function(s){return s.BrowserIncompatible="browser-incompatible",s.Disconnected="disconnected",s.InvalidID="invalid-id",s.InvalidKey="invalid-key",s.Network="network",s.PeerUnavailable="peer-unavailable",s.SslUnavailable="ssl-unavailable",s.ServerError="server-error",s.SocketError="socket-error",s.SocketClosed="socket-closed",s.UnavailableID="unavailable-id",s.WebRTC="webrtc",s})({}),Ya=(function(s){return s.NegotiationFailed="negotiation-failed",s.ConnectionClosed="connection-closed",s})({}),Sc=(function(s){return s.NotOpenYet="not-open-yet",s.MessageToBig="message-too-big",s})({}),Jr=(function(s){return s.Binary="binary",s.BinaryUTF8="binary-utf8",s.JSON="json",s.None="raw",s})({}),Hn=(function(s){return s.Message="message",s.Disconnected="disconnected",s.Error="error",s.Close="close",s})({}),kt=(function(s){return s.Heartbeat="HEARTBEAT",s.Candidate="CANDIDATE",s.Offer="OFFER",s.Answer="ANSWER",s.Open="OPEN",s.Error="ERROR",s.IdTaken="ID-TAKEN",s.InvalidKey="INVALID-KEY",s.Leave="LEAVE",s.Expire="EXPIRE",s})({});const Yu="1.5.5";class Bv extends Mc.EventEmitter{constructor(e,t,n,i,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+i+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Yu),this._disconnected=!1,this._socket.onmessage=i=>{let r;try{r=JSON.parse(i.data),xe.log("Server message received:",r)}catch{xe.log("Invalid server message",i.data);return}this.emit(Hn.Message,r)},this._socket.onclose=i=>{this._disconnected||(xe.log("Socket closed.",i),this._cleanup(),this._disconnected=!0,this.emit(Hn.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),xe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){xe.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:kt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Hn.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class $u{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Yn.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,i={ordered:!!e.reliable},r=t.createDataChannel(n.label,i);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){xe.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,i=this.connection.type,r=this.connection.provider;xe.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(xe.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:kt.Candidate,payload:{candidate:o.candidate,type:i,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":xe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Ya.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":xe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Ya.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":xe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},xe.log("Listening for data channel"),e.ondatachannel=o=>{xe.log("Received data channel");const a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},xe.log("Listening for remote stream"),e.ontrack=o=>{xe.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,n);if(c.type===Yn.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){xe.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const i=this.connection.dataChannel;i&&(n=!!i.readyState&&i.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);xe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),xe.log("Set localDescription:",n,`for:${this.connection.peer}`);let i={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Yn.Data){const r=this.connection;i={...i,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:kt.Offer,payload:i,dst:this.connection.peer})}catch(i){i!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Mt.WebRTC,i),xe.log("Failed to setLocalDescription, ",i))}}catch(n){t.emitError(Mt.WebRTC,n),xe.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();xe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),xe.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:kt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(i){t.emitError(Mt.WebRTC,i),xe.log("Failed to setLocalDescription, ",i)}}catch(n){t.emitError(Mt.WebRTC,n),xe.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,i=this.connection.provider;xe.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),xe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){i.emitError(Mt.WebRTC,o),xe.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){xe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),xe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Mt.WebRTC,t),xe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(xe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return xe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){xe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class qu extends Mc.EventEmitter{emitError(e,t){xe.error("Error:",t),this.emit("error",new Fv(`${e}`,t))}}class Fv extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class ju extends qu{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}var Ka;const bs=class bs extends ju{get type(){return Yn.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||bs.ID_PREFIX+Ht.randomToken(),this._negotiator=new $u(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{xe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{xe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){xe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case kt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case kt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:xe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){xe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const i of n)this.handleMessage(i);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Ka=new WeakMap,is(bs,Ka,bs.ID_PREFIX="mc_");let Fr=bs;class zv{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:i,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${i}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Yu),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){xe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Ht.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Ht.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw xe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var Ja,Qa;const hi=class hi extends ju{get type(){return Yn.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||hi.ID_PREFIX+Wu(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new $u(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{xe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{xe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{xe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Sc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case kt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case kt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:xe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Ja=new WeakMap,Qa=new WeakMap,is(hi,Ja,hi.ID_PREFIX="dc_"),is(hi,Qa,hi.MAX_BUFFERED_AMOUNT=8388608);let zr=hi;class bc extends zr{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>zr.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return xe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Yo extends bc{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new Vu,this.serialization=Jr.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=lu(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const i=Lv(n.data);this._handleDataMessage({data:i})}}_send(e,t){const n=hu(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);xe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class Gv extends bc{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Jr.None}}class Hv extends bc{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=Ht.chunkedMTU){this.emitError(Sc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Jr.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var ec;const ws=class ws extends qu{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Gv,json:Hv,binary:Yo,"binary-utf8":Yo,default:Yo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:Ht.CLOUD_HOST,port:Ht.CLOUD_PORT,path:"/",key:ws.DEFAULT_KEY,token:Ht.randomToken(),config:Ht.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Ht.CLOUD_HOST?this._options.secure=Ht.isSecure():this._options.host==Ht.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&xe.setLogFunction(this._options.logFunction),xe.logLevel=this._options.debug||0,this._api=new zv(t),this._socket=this._createServerConnection(),!Ht.supports.audioVideo&&!Ht.supports.data){this._delayedAbort(Mt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!Ht.validateId(n)){this._delayedAbort(Mt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(i=>this._initialize(i)).catch(i=>this._abort(Mt.ServerError,i))}_createServerConnection(){const e=new Bv(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Hn.Message,t=>{this._handleMessage(t)}),e.on(Hn.Error,t=>{this._abort(Mt.SocketError,t)}),e.on(Hn.Disconnected,()=>{this.disconnected||(this.emitError(Mt.Network,"Lost connection to server."),this.disconnect())}),e.on(Hn.Close,()=>{this.disconnected||this._abort(Mt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,i=e.src;switch(t){case kt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case kt.Error:this._abort(Mt.ServerError,n.msg);break;case kt.IdTaken:this._abort(Mt.UnavailableID,`ID "${this.id}" is taken`);break;case kt.InvalidKey:this._abort(Mt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case kt.Leave:xe.log(`Received leave message from ${i}`),this._cleanupPeer(i),this._connections.delete(i);break;case kt.Expire:this.emitError(Mt.PeerUnavailable,`Could not connect to peer ${i}`);break;case kt.Offer:{const r=n.connectionId;let o=this.getConnection(i,r);if(o&&(o.close(),xe.warn(`Offer received for existing Connection ID:${r}`)),n.type===Yn.Media){const c=new Fr(i,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(i,o),this.emit("call",c)}else if(n.type===Yn.Data){const c=new this._serializers[n.serialization](i,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(i,o),this.emit("connection",c)}else{xe.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){xe.warn(`You received a malformed message from ${i} of type ${t}`);return}const r=n.connectionId,o=this.getConnection(i,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):xe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){xe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Mt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){xe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Mt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){xe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const i=new Fr(e,this,{...n,_stream:t});return this._addConnection(e,i),i}_addConnection(e,t){xe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const i of n)if(i.connectionId===t)return i;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){xe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(xe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;xe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)xe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)xe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Mt.ServerError,t))}};ec=new WeakMap,is(ws,ec,ws.DEFAULT_KEY="peerjs");let Gr=ws;function $a(s,e){const t=Math.sqrt(s*s+e*e),i=Math.max(0,1-Math.pow(t/95,2.2)),r=Math.sin(s*.045)*Math.cos(e*.045)*4.5+Math.sin(s*.11+1.3)*Math.sin(e*.09+.7)*1.8+Math.cos((s+e)*.03)*2.2;return i*(7.5+r)-1.5}function Vv(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}class Wv{constructor(){this.resources=new Map,this.structures=new Map,this.worldTime=.25,this.nextStructureId=1,this.generateResources()}generateResources(){const e=Vv(424242),t={tree:90,rock:40,berry:35},n={tree:100,rock:120,berry:30};let i=1;Object.keys(t).forEach(r=>{let o=0,a=0;for(;o<t[r]&&a<1500;){a++;const c=e()*Math.PI*2,l=12+e()*72,h=Math.cos(c)*l,u=Math.sin(c)*l,d=$a(h,u);if(d<.7||r==="rock"&&d<2)continue;const f=`${r}_${i++}`;this.resources.set(f,{id:f,type:r,pos:{x:h,y:d,z:u},hp:n[r],maxHp:n[r],depleted:!1}),o++}})}harvestResource(e,t,n){const i=this.resources.get(e);if(!i||i.depleted)return null;const r=Math.max(5,Math.min(50,t));i.hp=Math.max(0,i.hp-r);const o=i.type==="berry"?2:Math.max(1,Math.round(r/10));return i.hp===0&&(i.depleted=!0,setTimeout(()=>{i.hp=i.maxHp,i.depleted=!1,n(i)},45e3)),{node:i,yieldAmount:o}}placeStructure(e,t,n,i){const r=`struct_${this.nextStructureId++}`,o={campfire:100,wood_floor:250,wood_wall:250,stone_wall:450,wood_door:200,torch:40,workbench:180,chest:180},a={id:r,type:e,pos:{x:t.x,y:$a(t.x,t.z),z:t.z},rotY:n,ownerId:i,hp:o[e]};return this.structures.set(r,a),a}advanceTime(e){this.worldTime=(this.worldTime+e/240)%1}}const ph="survival-island-room-",mh="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Xv(){let s="";for(let e=0;e<5;e++)s+=mh[Math.floor(Math.random()*mh.length)];return s}function Yv(s){return s.trim().toUpperCase().replace(/^SI-/,"").replace(/[^A-Z0-9]/g,"")}class $v{constructor(e){k(this,"ws",null);k(this,"peer",null);k(this,"hostConn",null);k(this,"peerSessions",new Map);k(this,"hostWorld",null);k(this,"hostPlayer",null);k(this,"hostTimeTimer",null);k(this,"nextPeerPlayerNum",1);k(this,"scene");k(this,"remotePlayers",new Map);k(this,"myPlayerId",null);k(this,"connected",!1);k(this,"activeRoomCode",null);k(this,"onWelcome");k(this,"onResourceUpdated");k(this,"onStructurePlaced");k(this,"onWorldTime");k(this,"onChat");this.scene=e}connect(e,t){return this.disconnect(),new Promise((n,i)=>{const r=new WebSocket(e);this.ws=r;const o=setTimeout(()=>{r.close(),i(new Error("Sunucuya bağlanılamadı (zaman aşımı)."))},4e3);r.onopen=()=>{clearTimeout(o),this.connected=!0,this.send({type:"join",name:t}),n()},r.onerror=()=>{clearTimeout(o),i(new Error("Sunucu bağlantısı başarısız. Sunucu çalışıyor mu?"))},r.onclose=()=>{this.connected=!1},r.onmessage=a=>{const c=JSON.parse(a.data);this.handleMessage(c)}})}hostRoom(e){this.disconnect();const t=Xv(),n=`${ph}${t}`;return new Promise((i,r)=>{const o=new Gr(n);this.peer=o;let a=!1;const c=setTimeout(()=>{a||(a=!0,this.disconnect(),r(new Error("Oda kurulamadı (zaman aşımı). Tekrar deneyin.")))},1e4);o.on("open",()=>{if(a)return;a=!0,clearTimeout(c);const l=(e||"Kurucu").slice(0,18).trim()||"Kurucu",h=new Wv;this.hostWorld=h,this.activeRoomCode=t,this.myPlayerId="p_host",this.connected=!0;const u=this.getBeachSpawn(),d={id:"p_host",name:l,pos:u,rotY:0,hp:100,hunger:100,thirst:100,warmth:100,stamina:100,heldItem:"rock"};this.hostPlayer=d,this.handleMessage({type:"welcome",playerId:"p_host",worldTime:h.worldTime,players:[d],resources:Array.from(h.resources.values()),structures:Array.from(h.structures.values())}),this.hostTimeTimer=setInterval(()=>{if(!this.hostWorld)return;this.hostWorld.advanceTime(2);const f={type:"world_time",worldTime:this.hostWorld.worldTime};this.broadcastToPeers(f),this.handleMessage(f)},2e3),o.on("connection",f=>this.attachHostPeerConnection(f)),i(t)}),o.on("error",l=>{a||(a=!0,clearTimeout(c),this.disconnect(),r(new Error(`Oda kurma hatası: ${l.message||"Bağlantı başarısız."}`)))})})}joinRoom(e,t){this.disconnect();const n=Yv(e);if(!n)return Promise.reject(new Error("Geçerli bir oda kodu girin (ör. A3K9P)."));const i=`${ph}${n}`;return new Promise((r,o)=>{const a=new Gr;this.peer=a;let c=!1;const l=u=>{c||(c=!0,clearTimeout(h),this.disconnect(),o(new Error(u)))},h=setTimeout(()=>{l("Odaya bağlanılamadı. Oda kodu yanlış olabilir veya kurucu çevrimdışı.")},12e3);a.on("open",()=>{const u=a.connect(i,{reliable:!0});this.hostConn=u,u.on("open",()=>{this.activeRoomCode=n,this.connected=!0,u.send({type:"join",name:t})}),u.on("data",d=>{const f=d;if(f.type==="welcome"&&!c){c=!0,clearTimeout(h),this.handleMessage(f),r();return}this.handleMessage(f)}),u.on("close",()=>{var d;this.connected=!1,(d=this.onChat)==null||d.call(this,"Sistem","Oda kurucusuyla bağlantı kesildi.")}),u.on("error",()=>{l("Oda bağlantısı kurulamadı.")})}),a.on("error",u=>{const d=u.type==="peer-unavailable"?"Bu oda koduna sahip aktif bir oyun bulunamadı.":`Bağlantı hatası: ${u.message||"Odaya ulaşılamadı."}`;l(d)})})}disconnect(){this.hostTimeTimer&&(clearInterval(this.hostTimeTimer),this.hostTimeTimer=null),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null),this.hostConn&&(this.hostConn.close(),this.hostConn=null);for(const e of this.peerSessions.values())e.conn.close();this.peerSessions.clear(),this.peer&&(this.peer.destroy(),this.peer=null);for(const e of Array.from(this.remotePlayers.keys()))this.removeRemotePlayer(e);this.hostWorld=null,this.hostPlayer=null,this.myPlayerId=null,this.activeRoomCode=null,this.connected=!1}getBeachSpawn(){const e=Math.random()*Math.PI*2,t=58,n=Math.cos(e)*t,i=Math.sin(e)*t,r=Math.max(1,$a(n,i)+1.8);return{x:n,y:r,z:i}}attachHostPeerConnection(e){const t=`p_${this.nextPeerPlayerNum++}`;let n=!1;e.on("data",i=>{const r=i;if(!r||typeof r!="object")return;if(r.type==="join"&&!n&&this.hostWorld&&this.hostPlayer){n=!0;const a=(r.name||`Survivor_${t}`).slice(0,18).trim()||`Survivor_${t}`,c={id:t,name:a,pos:this.getBeachSpawn(),rotY:0,hp:100,hunger:100,thirst:100,warmth:100,stamina:100,heldItem:"rock"};this.peerSessions.set(t,{conn:e,player:c});const l=[this.hostPlayer,...Array.from(this.peerSessions.values()).map(d=>d.player)];e.send({type:"welcome",playerId:t,worldTime:this.hostWorld.worldTime,players:l,resources:Array.from(this.hostWorld.resources.values()),structures:Array.from(this.hostWorld.structures.values())});const h={type:"player_joined",player:c};this.broadcastToPeers(h,t),this.handleMessage(h);const u={type:"chat",sender:"Sistem",text:`${a} adaya katıldı.`};this.broadcastToPeers(u),this.handleMessage(u);return}const o=this.peerSessions.get(t);o&&this.processHostClientMessage(t,o.player,r)}),e.on("close",()=>{const i=this.peerSessions.get(t);if(i){this.peerSessions.delete(t);const r={type:"player_left",playerId:t};this.broadcastToPeers(r),this.handleMessage(r);const o={type:"chat",sender:"Sistem",text:`${i.player.name} adadan ayrıldı.`};this.broadcastToPeers(o),this.handleMessage(o)}})}processHostClientMessage(e,t,n){if(this.hostWorld)switch(n.type){case"move":{t.pos=n.pos,t.rotY=n.rotY,t.heldItem=n.heldItem;const i={type:"player_moved",playerId:e,pos:n.pos,rotY:n.rotY,heldItem:n.heldItem};this.broadcastToPeers(i,e),e!==this.myPlayerId&&this.handleMessage(i);break}case"harvest":{const i=this.hostWorld.harvestResource(n.resourceId,n.damage,r=>{const o={type:"resource_updated",resource:r};this.broadcastToPeers(o),this.handleMessage(o)});if(i){const r={type:"resource_updated",resource:i.node,harvestedBy:e,yieldAmount:i.yieldAmount};this.broadcastToPeers(r),this.handleMessage(r)}break}case"build":{const r={type:"structure_placed",structure:this.hostWorld.placeStructure(n.structureType,n.pos,n.rotY,e)};this.broadcastToPeers(r),this.handleMessage(r);break}case"chat":{const i=n.text.trim().slice(0,140);if(i){const r={type:"chat",sender:t.name,text:i};this.broadcastToPeers(r),this.handleMessage(r)}break}}}broadcastToPeers(e,t){for(const[n,i]of this.peerSessions)n!==t&&i.conn.open&&i.conn.send(e)}handleMessage(e){var t,n,i,r,o;switch(e.type){case"welcome":this.myPlayerId=e.playerId;for(const a of e.players)a.id!==this.myPlayerId&&this.spawnRemotePlayer(a);(t=this.onWelcome)==null||t.call(this,e);break;case"player_joined":e.player.id!==this.myPlayerId&&this.spawnRemotePlayer(e.player);break;case"player_left":this.removeRemotePlayer(e.playerId);break;case"player_moved":{const a=this.remotePlayers.get(e.playerId);a&&(a.targetPos.set(e.pos.x,e.pos.y,e.pos.z),a.targetRotY=e.rotY);break}case"resource_updated":(n=this.onResourceUpdated)==null||n.call(this,e);break;case"structure_placed":(i=this.onStructurePlaced)==null||i.call(this,e);break;case"world_time":(r=this.onWorldTime)==null||r.call(this,e.worldTime);break;case"chat":(o=this.onChat)==null||o.call(this,e.sender,e.text);break}}spawnRemotePlayer(e){if(this.remotePlayers.has(e.id))return;const t=new We,n=new I(new jr(.35,1,4,8),new j({color:3900150,roughness:.7}));n.position.y=-.75,n.castShadow=!0,t.add(n);const i=new I(new Xn(.26,8,8),new j({color:15843965,roughness:.7}));i.position.y=.05,i.castShadow=!0,t.add(i);const r=this.createNameSprite(e.name);r.position.y=.65,t.add(r),t.position.set(e.pos.x,e.pos.y,e.pos.z),this.scene.add(t),this.remotePlayers.set(e.id,{group:t,targetPos:new L(e.pos.x,e.pos.y,e.pos.z),targetRotY:e.rotY})}createNameSprite(e){const t=document.createElement("canvas");t.width=256,t.height=64;const n=t.getContext("2d");n.fillStyle="rgba(15, 23, 42, 0.72)",n.fillRect(16,12,224,40),n.font="bold 24px Segoe UI, sans-serif",n.fillStyle="#f8fafc",n.textAlign="center",n.textBaseline="middle",n.fillText(e,128,32);const i=new Us(t),r=new qr({map:i,transparent:!0}),o=new fc(r);return o.scale.set(1.8,.45,1),o}removeRemotePlayer(e){const t=this.remotePlayers.get(e);t&&(this.scene.remove(t.group),this.remotePlayers.delete(e))}updateRemotePlayers(e){const t=Math.min(1,e*12);for(const n of this.remotePlayers.values())n.group.position.lerp(n.targetPos,t),n.group.rotation.y=n.targetRotY}sendMove(e,t,n){this.send({type:"move",pos:e,rotY:t,heldItem:n})}sendHarvest(e,t){this.send({type:"harvest",resourceId:e,damage:t})}sendBuild(e,t,n){this.send({type:"build",structureType:e,pos:t,rotY:n})}sendChat(e){this.send({type:"chat",text:e})}send(e){if(this.ws&&this.ws.readyState===WebSocket.OPEN){this.ws.send(JSON.stringify(e));return}if(this.hostConn&&this.hostConn.open){this.hostConn.send(e);return}this.hostWorld&&this.hostPlayer&&this.myPlayerId==="p_host"&&this.processHostClientMessage("p_host",this.hostPlayer,e)}}const qv={wood:"wood",plank:"plank",dirt:"dirt",stone:"cobble",stone_brick:"stone_brick",hay_bale:"hay_bale",workbench:"workbench",chest:"chest",torch:"torch",lantern:"lantern",campfire:"campfire",wood_floor:"plank",wood_wall:"plank",stone_wall:"cobble",wood_door:"plank"};class jv{constructor(e,t,n){k(this,"camera");k(this,"position",new L(0,10,12));k(this,"yaw",0);k(this,"pitch",0);k(this,"velocityY",0);k(this,"onGround",!1);k(this,"keys",new Set);k(this,"raycaster",new ov);k(this,"swingTimer",0);k(this,"handGroup",new We);k(this,"selectionBox");k(this,"world");k(this,"ui");k(this,"isLeftMouseDown",!1);k(this,"miningTarget",null);k(this,"mineSoundTimer",0);k(this,"gunFireCooldown",0);k(this,"gunRecoil",0);k(this,"tracers",[]);k(this,"cameraMode",0);k(this,"steveGroup",new We);k(this,"steveLeftLeg");k(this,"steveRightLeg");k(this,"steveLeftArm");k(this,"steveRightArm");k(this,"helmetGroup",new We);k(this,"walkPhase",0);k(this,"onAttackEnemy");k(this,"onAttackAnimal");k(this,"onAttackNpc");k(this,"onDropItem");k(this,"onSaveRequested");k(this,"onFallDamage");k(this,"isCreativeMode",!1);k(this,"isPeacefulMode",!1);k(this,"isFlying",!1);k(this,"lastSpaceTap",0);k(this,"isTouchDevice",typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0));k(this,"touchMoveX",0);k(this,"touchMoveZ",0);k(this,"touchJump",!1);k(this,"touchSprint",!1);k(this,"activeVehicle",null);k(this,"vehicleManager");k(this,"enemyGroup");k(this,"animalGroup");k(this,"npcGroup");k(this,"fallStartY",null);k(this,"halfW",.28);k(this,"playerH",1.75);k(this,"eyeH",1.55);this.camera=e,this.world=t,this.ui=n;const i=this.world.getSurfaceY(0,12);this.position.set(.5,i+1.2,12.5),this.handGroup.position.set(.32,-.28,-.52),this.camera.add(this.handGroup),this.buildSteveCharacter(),this.steveGroup.visible=!1,this.world.scene.add(this.steveGroup);const r=new J_(new B(1.006,1.006,1.006));this.selectionBox=new O_(r,new Na({color:0})),this.selectionBox.visible=!1,this.world.scene.add(this.selectionBox),this.updateHeldVisual(this.ui.getHeldItem()),this.ui.onSlotChanged=o=>this.updateHeldVisual(o),this.bindEvents()}buildSteveCharacter(){const e=new j({color:14262391,roughness:.8}),t=new j({color:4861465,roughness:.9}),n=new j({color:440020,roughness:.85}),i=new j({color:2450411,roughness:.85}),r=new at({color:1976635}),o=new B(.22,.7,.22);this.steveLeftLeg=new I(o,i),this.steveLeftLeg.position.set(-.11,.35,0),this.steveRightLeg=new I(o,i),this.steveRightLeg.position.set(.11,.35,0);const a=new I(new B(.46,.65,.24),n);a.position.set(0,1.025,0);const c=new B(.2,.65,.2);this.steveLeftArm=new I(c,e),this.steveLeftArm.position.set(-.34,1.025,0),this.steveRightArm=new I(c,e),this.steveRightArm.position.set(.34,1.025,0);const l=new I(new B(.42,.42,.42),e);l.position.set(0,1.56,0);const h=new I(new B(.43,.12,.43),t);h.position.set(0,1.73,0);const u=new I(new B(.07,.05,.04),r);u.position.set(-.1,1.58,-.21);const d=new I(new B(.07,.05,.04),r);d.position.set(.1,1.58,-.21);const f=new j({color:2278750,roughness:.25,metalness:.35}),_=new j({color:593174,roughness:.1,metalness:.8}),v=new I(new B(.49,.48,.5),f);v.position.set(0,1.58,0);const p=new I(new B(.42,.18,.08),_);p.position.set(0,1.58,-.24);const m=new I(new B(.1,.49,.52),new j({color:1579035}));m.position.set(0,1.58,0),this.helmetGroup.add(v,p,m),this.helmetGroup.visible=!1,this.steveGroup.add(this.steveLeftLeg,this.steveRightLeg,a,this.steveLeftArm,this.steveRightArm,l,h,u,d,this.helmetGroup)}updateHeldVisual(e){if(this.handGroup.clear(),e==="fist"){const t=new I(new B(.14,.14,.18),new j({color:14856583,roughness:.75}));this.handGroup.add(t)}else if(e==="wood_shovel"||e==="stone_shovel"||e==="iron_shovel"||e==="diamond_shovel"){const t=new We,n=new I(new B(.038,.36,.038),new j({color:8146213}));n.position.set(0,-.02,0);const i=e==="diamond_shovel"?2282478:e==="iron_shovel"?14870768:e==="stone_shovel"?9741240:14251782,r=new j({color:i,metalness:e==="iron_shovel"||e==="diamond_shovel"?.45:.1,roughness:.32}),o=new I(new B(.055,.05,.055),r);o.position.set(0,.16,0);const a=new I(new B(.16,.17,.035),r);a.position.set(0,.25,0);const c=new I(new B(.1,.05,.035),r);c.position.set(0,.35,0),t.add(n,o,a,c),t.rotation.set(-.45,-.25,.15),this.handGroup.add(t)}else if(e==="wood_pickaxe"||e==="stone_pickaxe"||e==="iron_pickaxe"||e==="diamond_pickaxe"){const t=new We,n=new I(new B(.038,.38,.038),new j({color:8146213})),i=e==="diamond_pickaxe"?2282478:e==="iron_pickaxe"?14870768:e==="stone_pickaxe"?9741240:14251782,r=new j({color:i,metalness:e==="iron_pickaxe"||e==="diamond_pickaxe"?.45:.1,roughness:.32}),o=new I(new B(.12,.06,.06),r);o.position.set(0,.2,0);const a=new I(new B(.12,.045,.045),r);a.position.set(-.1,.17,0),a.rotation.z=.42;const c=new I(new B(.12,.045,.045),r);c.position.set(.1,.17,0),c.rotation.z=-.42,t.add(n,o,a,c),t.rotation.set(-.42,-.3,.15),this.handGroup.add(t)}else if(e==="wood_axe"||e==="stone_axe"||e==="iron_axe"||e==="diamond_axe"){const t=new We,n=new I(new B(.038,.38,.038),new j({color:8146213})),i=e==="diamond_axe"?2282478:e==="iron_axe"?14870768:e==="stone_axe"?9741240:14251782,r=new j({color:i,metalness:e==="iron_axe"||e==="diamond_axe"?.45:.1,roughness:.32}),o=new I(new B(.13,.14,.045),r);o.position.set(-.06,.17,0);const a=new I(new B(.04,.17,.03),r);a.position.set(-.13,.17,0),t.add(n,o,a),t.rotation.set(-.42,-.28,.15),this.handGroup.add(t)}else if(e==="wood_sword"||e==="stone_sword"||e==="iron_sword"||e==="diamond_sword"){const t=new We,n=e==="diamond_sword"?2282478:e==="iron_sword"?14870768:e==="stone_sword"?9741240:14251782,i=new I(new B(.038,.12,.038),new j({color:7877903}));i.position.set(0,-.06,0);const r=new I(new B(.16,.04,.05),new j({color:9584654}));r.position.set(0,.01,0);const o=new I(new B(.07,.36,.025),new j({color:n,metalness:e==="iron_sword"||e==="diamond_sword"?.45:.1,roughness:.28}));o.position.set(0,.2,0),t.add(i,r,o),t.rotation.set(-.42,-.25,.15),this.handGroup.add(t)}else if(e==="m4a1"||e==="ak47"||e==="akr"||e==="akm"){const t=new We;if(e==="m4a1"){const n=new j({color:988970,metalness:.75,roughness:.3}),i=new j({color:3359061,metalness:.8,roughness:.25}),r=new I(new B(.055,.08,.32),n),o=new I(new B(.06,.065,.22),i);o.position.set(0,.01,-.24);const a=new I(new St(.012,.014,.24,8),i);a.rotation.x=Math.PI/2,a.position.set(0,.01,-.44);const c=new I(new B(.04,.055,.11),n);c.position.set(0,.065,-.02);const l=new I(new B(.045,.095,.2),n);l.position.set(0,-.01,.25);const h=new I(new B(.035,.14,.05),i);h.position.set(0,-.09,-.06),h.rotation.x=.06;const u=new I(new B(.036,.09,.04),n);u.position.set(0,-.07,.09),u.rotation.x=.25,t.add(r,o,a,c,l,h,u)}else if(e==="ak47"){const n=new j({color:1976635,metalness:.8,roughness:.35}),i=new j({color:11817737,roughness:.65}),r=new I(new B(.055,.08,.3),n),o=new I(new B(.058,.065,.18),i);o.position.set(0,.005,-.22);const a=new I(new St(.012,.014,.26,8),n);a.rotation.x=Math.PI/2,a.position.set(0,.015,-.42);const c=new I(new B(.045,.09,.22),i);c.position.set(0,-.02,.25),c.rotation.x=.08;const l=new I(new B(.036,.16,.055),n);l.position.set(0,-.1,-.05),l.rotation.x=.35;const h=new I(new B(.036,.09,.04),i);h.position.set(0,-.07,.09),h.rotation.x=.25,t.add(r,o,a,c,l,h)}else if(e==="akr"){const n=new j({color:1120295,metalness:.6,roughness:.35}),i=new j({color:16096779,metalness:.9,roughness:.2}),r=new I(new B(.058,.085,.32),n),o=new I(new St(.013,.015,.3,8),i);o.rotation.x=Math.PI/2,o.position.set(0,.01,-.34);const a=new I(new B(.042,.045,.07),i);a.position.set(0,.065,-.02);const c=new I(new B(.045,.085,.2),n);c.position.set(0,-.01,.24);const l=new I(new B(.04,.16,.06),i);l.position.set(0,-.1,-.05),l.rotation.x=.32,t.add(r,o,a,c,l)}else{const n=new j({color:4153874,metalness:.4,roughness:.5}),i=new j({color:10105874,roughness:.45}),r=new j({color:4674921,metalness:.85,roughness:.25}),o=new I(new B(.055,.08,.32),n),a=new I(new St(.013,.015,.3,8),r);a.rotation.x=Math.PI/2,a.position.set(0,.01,-.34);const c=new I(new B(.045,.085,.2),n);c.position.set(0,-.01,.24);const l=new I(new B(.038,.16,.055),i);l.position.set(0,-.1,-.05),l.rotation.x=.34,t.add(o,a,c,l)}t.rotation.set(.05,-.08,0),this.handGroup.add(t)}else if(e==="stick"){const t=new I(new St(.02,.02,.42,6),new j({color:9584654}));t.rotation.x=Math.PI/4,this.handGroup.add(t)}else if(e==="torch"){const t=new I(new B(.05,.34,.05),new j({color:7877903})),n=new I(new B(.07,.09,.07),new at({color:16347926}));n.position.y=.2,this.handGroup.add(t,n)}else if(e==="lantern"){const t=new We,n=new j({color:3359061,metalness:.65,roughness:.35}),i=new I(new B(.16,.035,.16),n);i.position.y=-.09;const r=new I(new B(.16,.035,.16),n);r.position.y=.09;const o=new I(new B(.1,.03,.1),n);o.position.y=.12;const a=new I(new Zr(.035,.008,6,12),n);a.position.y=.155;const c=new I(new B(.11,.15,.11),new j({color:16707722,emissive:16096779,emissiveIntensity:1.5,roughness:.2}));t.add(i,r,o,a,c);for(const[l,h]of[[-.07,-.07],[.07,-.07],[-.07,.07],[.07,.07]]){const u=new I(new B(.018,.18,.018),n);u.position.set(l,0,h),t.add(u)}this.handGroup.add(t)}else if(e==="bread"){const t=new I(new jr(.07,.14,4,8),new j({color:14251782,roughness:.8}));t.rotation.z=Math.PI/2,this.handGroup.add(t)}else if(e==="wheat"){const t=new j({color:16436245,roughness:.85}),n=new I(new St(.015,.02,.34,5),t),i=new I(new St(.015,.02,.32,5),t);i.rotation.z=.18;const r=new I(new B(.07,.04,.05),new j({color:10033947}));this.handGroup.add(n,i,r)}else if(e==="emerald"||e==="diamond"){const t=e==="emerald"?1096065:2282478,n=new I(new vc(.1,0),new j({color:t,roughness:.2,metalness:.3,emissive:t,emissiveIntensity:.2}));this.handGroup.add(n)}else if(e==="apple"){const t=new I(new Xn(.09,8,8),new j({color:15680580,roughness:.45})),n=new I(new B(.02,.05,.02),new j({color:7877903}));n.position.y=.1;const i=new I(new B(.05,.02,.03),new j({color:2278750}));i.position.set(.03,.1,0),this.handGroup.add(t,n,i)}else if(e==="plank"){const t=new I(new B(.22,.22,.22),new j({map:this.world.textures.plank,roughness:.85}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else if(e==="stone_brick"){const t=new I(new B(.22,.22,.22),new j({map:this.world.textures.stone_brick,roughness:.85}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else if(e==="hay_bale"){const t=new I(new B(.22,.22,.22),new j({map:this.world.textures.hay_bale,roughness:.9}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else if(e==="wood_floor"){const t=new I(new B(.24,.07,.24),new j({map:this.world.textures.plank,roughness:.85}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else if(e==="wood_wall"||e==="stone_wall"){const t=e==="stone_wall"?this.world.textures.cobble:this.world.textures.plank,n=new I(new B(.24,.24,.08),new j({map:t,roughness:.85}));n.rotation.set(-.15,.45,.08),this.handGroup.add(n)}else if(e==="wood_door"){const t=new I(new B(.18,.34,.05),new j({map:this.world.textures.plank,roughness:.85})),n=new I(new Xn(.02,6,6),new j({color:16638023}));n.position.set(.05,0,.03),t.add(n),t.rotation.set(-.15,.4,.05),this.handGroup.add(t)}else if(e==="workbench"){const t=new I(new B(.22,.22,.22),new j({map:this.world.textures.workbench,roughness:.8}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else if(e==="dirt"){const t=new I(new B(.22,.22,.22),new j({map:this.world.textures.dirt,roughness:.95}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else if(e==="stone"){const t=new I(new B(.22,.22,.22),new j({map:this.world.textures.cobble,roughness:.9}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else if(e==="chest"){const t=new I(new B(.22,.2,.22),new j({map:this.world.textures.chest,roughness:.8}));t.rotation.set(-.2,.45,.1),this.handGroup.add(t)}else this.handGroup.add(new I(new B(.18,.18,.18),new j({color:10265519})))}isGameActive(){const e=document.getElementById("hud");return e!==null&&e.style.display==="block"}bindEvents(){window.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("keydown",e=>{var n,i,r;const t=(((n=document.activeElement)==null?void 0:n.tagName)||"").toUpperCase();if(!(t==="INPUT"||t==="TEXTAREA"||!this.isGameActive()||this.ui.isChatOpen)){if(e.code==="F5"){e.preventDefault(),this.cameraMode=(this.cameraMode+1)%3,this.steveGroup.visible=this.cameraMode!==0,this.handGroup.visible=this.cameraMode===0;return}if(e.code==="Tab"){e.preventDefault(),this.ui.toggleCrafting();return}if(e.code==="KeyE"){e.preventDefault(),this.ui.toggleInventory();return}if(e.code==="KeyI"){e.preventDefault(),this.ui.toggleInfo();return}if(e.code==="KeyY"){e.preventDefault(),this.isCreativeMode?this.ui.toggleCreativeCatalog():this.ui.addChatMessage("Sistem","Y kataloğu sadece Yaratıcı Modda açılabilir.");return}if(e.key.toLowerCase()==="ç"||e.code==="Backslash"){e.preventDefault(),this.ui.toggleVehicleMenu();return}if(e.code==="KeyF"){if(e.preventDefault(),this.activeVehicle)this.activeVehicle.speed=0,this.helmetGroup.visible=!1,this.position.set(this.activeVehicle.mesh.position.x+1.4,this.world.getGroundYNear(this.activeVehicle.mesh.position.x+1.4,this.activeVehicle.mesh.position.y+1,this.activeVehicle.mesh.position.z),this.activeVehicle.mesh.position.z),this.activeVehicle=null,this.steveGroup.visible=this.cameraMode!==0,this.handGroup.visible=this.cameraMode===0;else if(this.vehicleManager){this.raycaster.setFromCamera(new ae(0,0),this.camera);const o=this.raycaster.intersectObjects(this.vehicleManager.group.children,!0).find(c=>c.distance<=5&&typeof c.object.userData.vehicleId=="string"),a=o?this.vehicleManager.getVehicleById(o.object.userData.vehicleId):this.vehicleManager.vehicles.find(c=>{const l=c.mesh.position.x-this.position.x,h=c.mesh.position.z-this.position.z;return l*l+h*h<=3.5*3.5});a&&(a.aiRole="none",a.aiDriver&&(a.aiDriver.visible=!1),this.activeVehicle=a,this.yaw=a.yaw,this.pitch=0,this.isFlying=!1,this.handGroup.visible=this.cameraMode===0)}return}if(e.code==="Space"&&!e.repeat&&this.isCreativeMode&&!this.activeVehicle){const o=performance.now();o-this.lastSpaceTap<300?(this.isFlying=!this.isFlying,this.velocityY=0,this.fallStartY=null,this.lastSpaceTap=0):this.lastSpaceTap=o}if(e.code==="Escape"&&(this.ui.isInventoryOpen||this.ui.isWorkbenchOpen||this.ui.isChestOpen||this.ui.isTradeOpen||this.ui.isCreativeOpen||this.ui.isVehicleMenuOpen||this.ui.isTeleportOpen||this.ui.isCraftingOpen||this.ui.isInfoOpen)){this.ui.closeAllModals(),this.ui.refresh();return}if(e.code==="Enter"){e.preventDefault(),this.ui.openChat();return}if(e.code.startsWith("Digit")){const o=Number(e.code.replace("Digit","")),a=o===0?9:o>=1&&o<=9?o-1:-1;a>=0&&(e.shiftKey?this.ui.moveHotbarSlotToInventory(a):(this.ui.isInventoryOpen||this.ui.isWorkbenchOpen)&&this.ui.hasPendingCraft()?this.ui.placePendingCraftInHotbar(a):this.ui.selectSlot(a))}if(e.code==="KeyQ"){const o=this.ui.dropActiveOrSelected();if(o){const a=new L(0,0,-1).applyEuler(new Dt(0,this.yaw,0));(i=this.onDropItem)==null||i.call(this,o,{x:this.position.x+a.x*1.8,y:this.position.y+1,z:this.position.z+a.z*1.8})}}e.code==="KeyK"&&((r=this.onSaveRequested)==null||r.call(this)),this.keys.add(e.code)}}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("mousemove",e=>{document.pointerLockElement===document.body&&(this.yaw-=e.movementX*.0022,this.pitch=it.clamp(this.pitch-e.movementY*.0022,-Math.PI/2.05,Math.PI/2.05))}),window.addEventListener("mousedown",e=>{var t;if(this.isGameActive()&&!(this.ui.isCraftingOpen||this.ui.isInventoryOpen||this.ui.isWorkbenchOpen||this.ui.isChestOpen||this.ui.isTradeOpen||this.ui.isCreativeOpen||this.ui.isVehicleMenuOpen||this.ui.isTeleportOpen||this.ui.isInfoOpen||this.ui.isChatOpen)){if(document.pointerLockElement!==document.body){((t=e.target)==null?void 0:t.id)==="game-canvas"&&document.body.requestPointerLock();return}e.button===0?(this.isLeftMouseDown=!0,this.performLeftClickInstant()):e.button===2&&this.performRightClick()}}),window.addEventListener("mouseup",e=>{e.button===0&&(this.isLeftMouseDown=!1,this.cancelMining())}),window.addEventListener("wheel",e=>{if(!this.isGameActive()||this.ui.isCraftingOpen||this.ui.isInventoryOpen||this.ui.isWorkbenchOpen||this.ui.isChestOpen||this.ui.isTradeOpen||this.ui.isCreativeOpen||this.ui.isVehicleMenuOpen||this.ui.isTeleportOpen||this.ui.isInfoOpen||this.ui.isChatOpen)return;const t=e.deltaY>0?1:-1,n=(this.ui.activeSlot+t+10)%10;this.ui.selectSlot(n)}),this.bindTouchControls()}bindTouchControls(){var g,T,w,C,R;const e=document.getElementById("touch-controls"),t=document.getElementById("touch-joystick"),n=document.getElementById("touch-knob"),i=document.getElementById("game-canvas");if(!e||!t||!n||!i)return;const r=()=>{this.isTouchDevice=!0,e.style.display="block"};this.isTouchDevice?r():window.addEventListener("touchstart",r,{once:!0,passive:!0});let o=null;const a=42,c=(x,y)=>{const P=t.getBoundingClientRect(),G=P.left+P.width/2,F=P.top+P.height/2;let $=x-G,q=y-F;const Y=Math.hypot($,q);Y>a&&($=$/Y*a,q=q/Y*a),n.style.transform=`translate(${$}px, ${q}px)`,this.touchMoveX=$/a,this.touchMoveZ=q/a};t.addEventListener("touchstart",x=>{if(x.preventDefault(),o!==null)return;const y=x.changedTouches[0];o=y.identifier,c(y.clientX,y.clientY)},{passive:!1}),t.addEventListener("touchmove",x=>{x.preventDefault();for(let y=0;y<x.changedTouches.length;y++){const P=x.changedTouches[y];if(P.identifier===o){c(P.clientX,P.clientY);break}}},{passive:!1});const l=x=>{for(let y=0;y<x.changedTouches.length;y++)if(x.changedTouches[y].identifier===o){o=null,n.style.transform="translate(0px, 0px)",this.touchMoveX=0,this.touchMoveZ=0;break}};t.addEventListener("touchend",l),t.addEventListener("touchcancel",l);let h=null,u=0,d=0;i.addEventListener("touchstart",x=>{if(!this.isGameActive()||h!==null)return;const y=x.changedTouches[0];h=y.identifier,u=y.clientX,d=y.clientY},{passive:!0}),i.addEventListener("touchmove",x=>{if(this.isGameActive())for(let y=0;y<x.changedTouches.length;y++){const P=x.changedTouches[y];if(P.identifier===h){const G=P.clientX-u,F=P.clientY-d;u=P.clientX,d=P.clientY,this.yaw-=G*.0045,this.pitch=it.clamp(this.pitch-F*.0045,-Math.PI/2.05,Math.PI/2.05);break}}},{passive:!0});const f=x=>{for(let y=0;y<x.changedTouches.length;y++)if(x.changedTouches[y].identifier===h){h=null;break}};i.addEventListener("touchend",f),i.addEventListener("touchcancel",f);const _=document.getElementById("tbtn-attack");_==null||_.addEventListener("touchstart",x=>{x.preventDefault(),this.isGameActive()&&(this.isLeftMouseDown=!0,this.performLeftClickInstant())},{passive:!1});const v=()=>{this.isLeftMouseDown=!1,this.cancelMining()};_==null||_.addEventListener("touchend",v),_==null||_.addEventListener("touchcancel",v),(g=document.getElementById("tbtn-place"))==null||g.addEventListener("touchstart",x=>{x.preventDefault(),this.isGameActive()&&this.performRightClick()},{passive:!1});const p=document.getElementById("tbtn-jump");p==null||p.addEventListener("touchstart",x=>{if(x.preventDefault(),!!this.isGameActive()&&(this.touchJump=!0,this.isCreativeMode&&!this.activeVehicle)){const y=performance.now();y-this.lastSpaceTap<300?(this.isFlying=!this.isFlying,this.velocityY=0,this.lastSpaceTap=0):this.lastSpaceTap=y}},{passive:!1});const m=()=>{this.touchJump=!1};p==null||p.addEventListener("touchend",m),p==null||p.addEventListener("touchcancel",m);const M=document.getElementById("tbtn-sprint");M==null||M.addEventListener("touchstart",x=>{x.preventDefault(),this.touchSprint=!this.touchSprint,M.classList.toggle("active",this.touchSprint)},{passive:!1});const S=x=>{window.dispatchEvent(new KeyboardEvent("keydown",{code:x,bubbles:!0}))};(T=document.getElementById("tbtn-inv"))==null||T.addEventListener("touchstart",x=>{x.preventDefault(),S("KeyE")},{passive:!1}),(w=document.getElementById("tbtn-craft"))==null||w.addEventListener("touchstart",x=>{x.preventDefault(),S("Tab")},{passive:!1}),(C=document.getElementById("tbtn-vehicle"))==null||C.addEventListener("touchstart",x=>{x.preventDefault(),S(this.activeVehicle?"KeyF":"BracketRight")},{passive:!1}),(R=document.getElementById("tbtn-info"))==null||R.addEventListener("touchstart",x=>{x.preventDefault(),S("KeyI")},{passive:!1})}cancelMining(){this.miningTarget&&(this.world.resetBlockHp(this.miningTarget.x,this.miningTarget.y,this.miningTarget.z),this.miningTarget=null)}spawnBulletTracer(e){const t=new L(.28,-.18,-.9).applyMatrix4(this.camera.matrixWorld),n=new Rt().setFromPoints([t,e]),i=new Na({color:16436245,transparent:!0,opacity:.95}),r=new nu(n,i);this.world.scene.add(r),this.tracers.push({line:r,life:.12})}performLeftClickInstant(){var r,o,a;const e=this.ui.getHeldItem(),t=e==="m4a1"||e==="ak47"||e==="akr"||e==="akm";if(t?(this.gunRecoil=.085,this.gunFireCooldown=.11,pt.playGunshot()):this.swingTimer<=0&&(this.swingTimer=.22),e==="berry"||e==="bread"||e==="apple"||e==="raw_beef"||e==="raw_mutton"||e==="raw_rabbit"||e==="raw_pork"||e==="cooked_meat"){this.ui.eatFoodFromActiveSlot();return}this.raycaster.setFromCamera(new ae(0,0),this.camera);const n=t?75:4;let i=14;if(e==="akr"?i=55:e==="akm"?i=52:e==="ak47"?i=48:e==="m4a1"?i=44:e==="diamond_sword"?i=85:e==="iron_sword"?i=60:e==="stone_sword"?i=45:e==="wood_sword"?i=30:e==="diamond_axe"?i=38:e==="iron_axe"?i=30:e==="stone_axe"?i=24:e==="wood_axe"&&(i=18),!t&&!this.onGround&&this.velocityY<-.5&&(i=Math.round(i*1.5)),this.enemyGroup){const c=this.raycaster.intersectObjects(this.enemyGroup.children,!0).find(l=>l.distance<=n&&typeof l.object.userData.enemyId=="string");if(c){t?this.spawnBulletTracer(c.point):pt.playHit(),(r=this.onAttackEnemy)==null||r.call(this,c.object.userData.enemyId,i);return}}if(this.animalGroup){const c=this.raycaster.intersectObjects(this.animalGroup.children,!0).find(l=>l.distance<=n&&typeof l.object.userData.animalId=="string");if(c){t?this.spawnBulletTracer(c.point):pt.playHit(),(o=this.onAttackAnimal)==null||o.call(this,c.object.userData.animalId,i);return}}if(this.npcGroup){const c=this.raycaster.intersectObjects(this.npcGroup.children,!0).find(l=>l.distance<=n&&typeof l.object.userData.npcId=="string");if(c){t?this.spawnBulletTracer(c.point):pt.playHit(),(a=this.onAttackNpc)==null||a.call(this,c.object.userData.npcId,i);return}}if(t){const c=this.raycaster.ray.origin.clone().add(this.raycaster.ray.direction.clone().multiplyScalar(65));this.spawnBulletTracer(c)}}computeBlockDps(e,t){if(this.isCreativeMode)return 99999;const n=t==="grass"||t==="dirt"||t==="sand",i=t==="wood"||t==="plank"||t==="workbench"||t==="chest",r=t==="stone"||t==="cobble"||t==="stone_brick"||t==="coal_ore"||t==="iron_ore"||t==="diamond_ore";return n?e==="diamond_shovel"?350:e==="iron_shovel"?200:e==="stone_shovel"?130:e==="wood_shovel"?70:24:i?e==="diamond_axe"?280:e==="iron_axe"?180:e==="stone_axe"?115:e==="wood_axe"?65:18:r?e==="diamond_pickaxe"?320:e==="iron_pickaxe"?185:e==="stone_pickaxe"?105:e==="wood_pickaxe"?50:4:45}performRightClick(){if(this.raycaster.setFromCamera(new ae(0,0),this.camera),this.npcGroup){const c=this.raycaster.intersectObjects(this.npcGroup.children,!0).find(l=>l.distance<=4.2&&typeof l.object.userData.npcId=="string");if(c&&c.object.userData.npcId.startsWith("npc_villager_")){this.ui.openTrade();return}}const e=this.raycaster.intersectObjects(this.world.worldGroup.children,!1).find(c=>c.distance<=4.8&&c.object.userData.blockType!=="water");if(e){const c=this.world.getBlockAtHit(e);if(c&&c.type==="workbench"){this.ui.openWorkbench();return}if(c&&c.type==="chest"){this.ui.openChest(this.world.getChestSlots(c.x,c.y,c.z));return}}const t=this.ui.getHeldItem();if(t==="fist")return;if(t==="berry"||t==="bread"||t==="apple"||t==="raw_beef"||t==="raw_mutton"||t==="raw_rabbit"||t==="raw_pork"||t==="cooked_meat"){this.ui.eatFoodFromActiveSlot();return}const n=qv[t];if(!n||!e||!e.face)return;const i=this.world.getBlockAtHit(e);if(!i)return;const r=i.x+Math.round(e.face.normal.x),o=i.y+Math.round(e.face.normal.y),a=i.z+Math.round(e.face.normal.z);r+1>this.position.x-this.halfW&&r<this.position.x+this.halfW&&a+1>this.position.z-this.halfW&&a<this.position.z+this.halfW&&o+1>this.position.y&&o<this.position.y+this.playerH||this.world.placeBlock(r,o,a,n)&&(pt.playBuild(),this.isCreativeMode||this.ui.consumeActiveSlot(1))}collidesAt(e,t,n){const i=Math.floor(e-this.halfW),r=Math.floor(e+this.halfW),o=Math.floor(t+1e-4),a=Math.floor(t+this.playerH),c=Math.floor(n-this.halfW),l=Math.floor(n+this.halfW);for(let h=i;h<=r;h++)for(let u=o;u<=a;u++)for(let d=c;d<=l;d++)if(this.world.isSolid(h,u,d))return!0;return!1}update(e){var v;const t=this.ui.isChatOpen||this.ui.isCraftingOpen||this.ui.isInventoryOpen||this.ui.isWorkbenchOpen||this.ui.isChestOpen||this.ui.isTradeOpen||this.ui.isCreativeOpen||this.ui.isVehicleMenuOpen||this.ui.isTeleportOpen||this.ui.isInfoOpen;for(let p=this.tracers.length-1;p>=0;p--){const m=this.tracers[p];m.life-=e,m.life<=0&&(this.world.scene.remove(m.line),m.line.geometry.dispose(),m.line.material.dispose(),this.tracers.splice(p,1))}this.gunFireCooldown=Math.max(0,this.gunFireCooldown-e),this.gunRecoil=Math.max(0,this.gunRecoil-e*.65);const n=this.ui.getHeldItem(),i=n==="m4a1"||n==="ak47"||n==="akr"||n==="akm";if(this.isLeftMouseDown&&i&&!t&&this.gunFireCooldown<=0&&this.performLeftClickInstant(),this.gunRecoil>0&&(this.handGroup.position.set(.32,-.28+this.gunRecoil*.25,-.52+this.gunRecoil),this.handGroup.rotation.x=this.gunRecoil*1.4),t&&this.isLeftMouseDown&&(this.isLeftMouseDown=!1,this.cancelMining()),this.activeVehicle&&this.vehicleManager){const p=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),m=(this.keys.has("KeyA")?1:0)-(this.keys.has("KeyD")?1:0),M=t?0:it.clamp(p-this.touchMoveZ,-1,1),S=t?0:it.clamp(m-this.touchMoveX,-1,1),g=!t&&(this.keys.has("Space")||this.touchJump),T=!t&&(this.keys.has("ShiftLeft")||this.keys.has("KeyB")||this.touchSprint),w=this.vehicleManager.driveVehicle(this.activeVehicle,e,M,S,g,T);this.position.set(w.x,w.y,w.z);const C=this.activeVehicle.kind==="ninja_h2r";if(this.helmetGroup.visible=C,this.steveGroup.scale.y=C?.88:.72,this.steveGroup.visible=this.cameraMode!==0,this.handGroup.visible=this.cameraMode===0,C)this.steveGroup.position.set(w.x,this.activeVehicle.mesh.position.y+.35,w.z),this.steveGroup.rotation.y=this.activeVehicle.yaw;else{const x=new L(-.38,.14,-.05).applyEuler(new Dt(0,this.activeVehicle.yaw,0));this.steveGroup.position.set(this.activeVehicle.mesh.position.x+x.x,this.activeVehicle.mesh.position.y+x.y,this.activeVehicle.mesh.position.z+x.z),this.steveGroup.rotation.y=this.activeVehicle.yaw}if(this.selectionBox.visible=!1,this.camera.rotation.order="YXZ",this.cameraMode===0){if(C)this.camera.position.set(w.x,w.y+.8,w.z);else{const x=new L(-.38,1.38,-.05).applyEuler(new Dt(0,this.activeVehicle.yaw,0));this.camera.position.set(this.activeVehicle.mesh.position.x+x.x,this.activeVehicle.mesh.position.y+x.y,this.activeVehicle.mesh.position.z+x.z)}this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch}else{const x=this.cameraMode===1?1:-1,y=(C?3.8:5.4)*x,P=new L(0,0,y).applyEuler(new Dt(this.pitch*.6,this.yaw,0));this.camera.position.set(w.x+P.x,Math.max(this.activeVehicle.mesh.position.y+1.2,w.y+1.6+P.y),w.z+P.z),this.camera.lookAt(w.x,w.y+.6,w.z)}const R=Math.abs(Math.round(this.activeVehicle.speed*3.6));this.ui.setTargetHint(`${this.activeVehicle.label} — ${R} km/h | Space: Zıpla | F5: Kamera | F: İn`);return}const r=!this.isFlying&&!t&&(this.keys.has("ControlLeft")||this.keys.has("ControlRight")),o=new L;this.keys.has("KeyW")&&(o.z-=1),this.keys.has("KeyS")&&(o.z+=1),this.keys.has("KeyA")&&(o.x-=1),this.keys.has("KeyD")&&(o.x+=1),o.x+=this.touchMoveX,o.z+=this.touchMoveZ;const a=o.lengthSq()>.01&&!t,c=!r&&(this.keys.has("ShiftLeft")||this.touchSprint)&&a&&(this.isCreativeMode||this.isPeacefulMode||this.ui.vitals.hunger>0),l=this.isFlying?c?15:9.5:r?2.5:c?7.6:4.8;if(c&&!this.isCreativeMode&&!this.isPeacefulMode&&(this.ui.vitals.hunger=Math.max(0,this.ui.vitals.hunger-e*.45)),a){o.normalize().applyEuler(new Dt(0,this.yaw,0));const p=it.clamp(this.position.x+o.x*l*e,this.world.minXZ+.5,this.world.maxXZ+.5);this.collidesAt(p,this.position.y,this.position.z)||(this.position.x=p);const m=it.clamp(this.position.z+o.z*l*e,this.world.minXZ+.5,this.world.maxXZ+.5);this.collidesAt(this.position.x,this.position.y,m)||(this.position.z=m)}const h=this.world.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.3),Math.floor(this.position.z))==="water";if(this.isFlying){let p=0;!t&&(this.keys.has("Space")||this.touchJump)?p=8.5:!t&&(this.keys.has("ControlLeft")||this.keys.has("KeyC"))&&(p=-8.5);const m=it.clamp(this.position.y+p*e,1,this.world.heightY+18);this.collidesAt(this.position.x,m,this.position.z)?p<0&&(this.isFlying=!1,this.onGround=!0):this.position.y=m,this.velocityY=0,this.fallStartY=null}else{(this.keys.has("Space")||this.touchJump)&&!t&&(h?(this.velocityY=4.8,this.onGround=!1):this.onGround&&(this.velocityY=7.8,this.onGround=!1)),this.velocityY-=(h?6:21)*e;const p=this.position.y+this.velocityY*e;if(!this.onGround&&this.velocityY<0&&this.fallStartY===null&&(this.fallStartY=this.position.y),this.collidesAt(this.position.x,p,this.position.z)){if(this.velocityY<0){for(this.position.y=Math.floor(p+1e-4)+1;this.collidesAt(this.position.x,this.position.y,this.position.z)&&this.position.y<this.world.heightY+10;)this.position.y+=.1;if(this.fallStartY!==null){const m=this.fallStartY-this.position.y;m>3.6&&!this.isCreativeMode&&!h&&((v=this.onFallDamage)==null||v.call(this,Math.round((m-3)*6))),this.fallStartY=null}this.onGround=!0}this.velocityY=0}else this.position.y=Math.max(1,p),this.onGround=!1}if(this.helmetGroup.visible=!1,this.steveGroup.scale.y=r?.78:1,this.steveGroup.position.copy(this.position),this.steveGroup.rotation.y=this.yaw,a){this.walkPhase+=e*l*2.4;const p=Math.sin(this.walkPhase)*.6;this.steveLeftLeg.rotation.x=p,this.steveRightLeg.rotation.x=-p,this.steveLeftArm.rotation.x=-p*.8,this.steveRightArm.rotation.x=p*.8}else this.steveLeftLeg.rotation.x=0,this.steveRightLeg.rotation.x=0,this.steveLeftArm.rotation.x=0,this.steveRightArm.rotation.x=0;const u=r?1.12:this.eyeH;if(this.camera.rotation.order="YXZ",this.cameraMode===0)this.camera.position.set(this.position.x,this.position.y+u,this.position.z),this.camera.rotation.y=this.yaw,this.camera.rotation.x=this.pitch;else{const m=4.2*(this.cameraMode===1?1:-1),M=new L(0,0,m).applyEuler(new Dt(this.pitch*.6,this.yaw,0));this.camera.position.set(this.position.x+M.x,Math.max(1.5,this.position.y+u+.4+M.y),this.position.z+M.z),this.camera.lookAt(this.position.x,this.position.y+1.25,this.position.z)}if(this.swingTimer>0){this.swingTimer=Math.max(0,this.swingTimer-e);const p=Math.sin(this.swingTimer/.22*Math.PI);this.handGroup.position.set(.32-p*.12,-.28-p*.12,-.52-p*.18),this.handGroup.rotation.x=-p*.9}else this.handGroup.position.set(.32,-.28,-.52),this.handGroup.rotation.x=0;this.raycaster.setFromCamera(new ae(0,0),this.camera);const d=this.npcGroup?this.raycaster.intersectObjects(this.npcGroup.children,!0).find(p=>p.distance<=4.2&&typeof p.object.userData.npcId=="string"&&p.object.userData.npcId.startsWith("npc_villager_")):void 0,f=this.raycaster.intersectObjects(this.world.worldGroup.children,!1).find(p=>p.distance<=(this.cameraMode===0?4.8:7.5)&&p.object.userData.blockType!=="water"),_=this.vehicleManager?this.raycaster.intersectObjects(this.vehicleManager.group.children,!0).find(p=>p.distance<=5&&typeof p.object.userData.vehicleId=="string"):void 0;if(_&&(!f||_.distance<=f.distance)){const p=this.vehicleManager.getVehicleById(_.object.userData.vehicleId);if(p){this.selectionBox.visible=!1,this.cancelMining(),this.ui.setTargetHint(`${p.label} — F: Bin`);return}}if(d&&(!f||d.distance<=f.distance)){this.selectionBox.visible=!1,this.cancelMining(),this.ui.setTargetHint("Köylü — Sağ Tık: Takas Yap (10 Ekmek → 1 Zümrüt)");return}if(f){const p=this.world.getBlockAtHit(f);if(p){if(this.selectionBox.position.set(p.x+.5,p.y+.5,p.z+.5),this.selectionBox.visible=!0,this.isLeftMouseDown&&(p.type!=="bedrock"||this.isCreativeMode)&&!t){this.miningTarget&&(this.miningTarget.x!==p.x||this.miningTarget.y!==p.y||this.miningTarget.z!==p.z)&&this.cancelMining(),this.miningTarget={x:p.x,y:p.y,z:p.z};const S=this.computeBlockDps(this.ui.getHeldItem(),p.type);this.world.hitBlock(p.x,p.y,p.z,S*e,this.isCreativeMode)&&(this.miningTarget=null),this.swingTimer<=0&&(this.swingTimer=.22),this.mineSoundTimer-=e,this.mineSoundTimer<=0&&(this.mineSoundTimer=.26,p.type==="stone"||p.type==="stone_brick"||p.type==="coal_ore"||p.type==="iron_ore"||p.type==="diamond_ore"||p.type==="cobble"?pt.playMine():pt.playChop())}else this.isLeftMouseDown||this.cancelMining();const m=this.world.getBlockHpInfo(p.x,p.y,p.z),M=hv[p.type]||p.type;p.type==="bedrock"?this.ui.setTargetHint(this.isCreativeMode?`${M} — Sol Tık: Kır (Yaratıcı)`:`${M} (Kırılamaz)`):p.type==="workbench"?this.ui.setTargetHint(`${M} — Sağ Tık: 3×3 Üretim | Sol Tık: Kır`):p.type==="chest"?this.ui.setTargetHint(`${M} — Sağ Tık: Aç | Sol Tık: Kır`):this.ui.setTargetHint(`${M} (${m?`${Math.ceil(m.hp)}/${m.maxHp}`:""}) — Sol Tık Basılı: Kır`)}else this.selectionBox.visible=!1,this.cancelMining(),this.ui.setTargetHint(null)}else this.selectionBox.visible=!1,this.cancelMining(),this.ui.setTargetHint(null)}}class Zv{constructor(e){k(this,"hotbarSlots",Array.from({length:10},()=>null));k(this,"inventorySlots",Array.from({length:30},()=>null));k(this,"invCraftSlots",Array.from({length:4},()=>null));k(this,"wbCraftSlots",Array.from({length:9},()=>null));k(this,"vitals",{hp:100,hunger:100,thirst:100,warmth:90,stamina:100});k(this,"activeSlot",0);k(this,"isCraftingOpen",!1);k(this,"isInventoryOpen",!1);k(this,"isWorkbenchOpen",!1);k(this,"isChestOpen",!1);k(this,"isTradeOpen",!1);k(this,"isCreativeOpen",!1);k(this,"isVehicleMenuOpen",!1);k(this,"isTeleportOpen",!1);k(this,"isInfoOpen",!1);k(this,"isChatOpen",!1);k(this,"onSlotChanged");k(this,"onSummonVehicle");k(this,"onTeleport");k(this,"selectedMove",null);k(this,"pendingCraft",null);k(this,"activeChestSlots",[]);k(this,"hudHeartsEl",document.getElementById("hud-hearts"));k(this,"hudHungersEl",document.getElementById("hud-hungers"));k(this,"hotbarEl",document.getElementById("hotbar"));k(this,"invGridEl",document.getElementById("inv-grid"));k(this,"invHotbarGridEl",document.getElementById("inv-hotbar-grid"));k(this,"invCraftGridEl",document.getElementById("inv-craft-grid"));k(this,"invCraftOutputEl",document.getElementById("inv-craft-output"));k(this,"wbGridEl",document.getElementById("wb-inv-grid"));k(this,"wbHotbarGridEl",document.getElementById("wb-hotbar-grid"));k(this,"wbCraftGridEl",document.getElementById("wb-craft-grid"));k(this,"wbCraftOutputEl",document.getElementById("wb-craft-output"));k(this,"chestModal",document.getElementById("chest-modal"));k(this,"chestGridEl",document.getElementById("chest-grid"));k(this,"chestInvGridEl",document.getElementById("chest-inv-grid"));k(this,"chestHotbarGridEl",document.getElementById("chest-hotbar-grid"));k(this,"tradeModal",document.getElementById("trade-modal"));k(this,"tradeListEl",document.getElementById("trade-list"));k(this,"creativeModal",document.getElementById("creative-modal"));k(this,"creativeCatalogGridEl",document.getElementById("creative-catalog-grid"));k(this,"vehicleSummonModal",document.getElementById("vehicle-summon-modal"));k(this,"teleportModal",document.getElementById("teleport-modal"));k(this,"timeLabel",document.getElementById("time-label"));k(this,"targetHint",document.getElementById("target-hint"));k(this,"craftingModal",document.getElementById("crafting-modal"));k(this,"craftingListEl",document.getElementById("crafting-list"));k(this,"inventoryModal",document.getElementById("inventory-modal"));k(this,"workbenchModal",document.getElementById("workbench-modal"));k(this,"infoModal",document.getElementById("info-modal"));k(this,"chatMessages",document.getElementById("chat-messages"));k(this,"chatInput",document.getElementById("chat-input"));document.getElementById("info-badge").onclick=t=>{t.stopPropagation(),this.toggleInfo()},document.getElementById("btn-summon-motor").onclick=t=>{var n;t.stopPropagation(),(n=this.onSummonVehicle)==null||n.call(this,"ninja_h2r"),this.closeAllModals()},document.getElementById("btn-summon-car").onclick=t=>{var n;t.stopPropagation(),(n=this.onSummonVehicle)==null||n.call(this,"passat"),this.closeAllModals()},document.getElementById("btn-summon-revuelto").onclick=t=>{var n;t.stopPropagation(),(n=this.onSummonVehicle)==null||n.call(this,"revuelto"),this.closeAllModals()},document.getElementById("btn-summon-chiron").onclick=t=>{var n;t.stopPropagation(),(n=this.onSummonVehicle)==null||n.call(this,"chiron"),this.closeAllModals()},document.getElementById("btn-teleport-menu").onclick=t=>{t.stopPropagation(),this.toggleTeleportMenu()},document.querySelectorAll(".tp-btn").forEach(t=>{t.onclick=n=>{var r;n.stopPropagation();const i=t.dataset.tp;(r=this.onTeleport)==null||r.call(this,i),this.closeAllModals()}}),this.chatInput.addEventListener("keydown",t=>{if(t.key==="Enter"){const n=this.chatInput.value.trim();n&&e(n),this.chatInput.value="",this.closeChat()}else t.key==="Escape"&&this.closeChat();t.stopPropagation()}),this.refresh()}getHeldItem(){var e;return((e=this.hotbarSlots[this.activeSlot])==null?void 0:e.id)??"fist"}addItem(e,t){var i;return ms(this.hotbarSlots,this.inventorySlots,e,t)>0?((i=this.onSlotChanged)==null||i.call(this,this.getHeldItem()),this.refresh(),!0):!1}consumeActiveSlot(e=1){var n;const t=this.hotbarSlots[this.activeSlot];t&&(t.count-=e,t.count<=0&&(this.hotbarSlots[this.activeSlot]=null),(n=this.onSlotChanged)==null||n.call(this,this.getHeldItem()),this.refresh())}dropActiveOrSelected(){var n;if((this.isInventoryOpen||this.isWorkbenchOpen)&&this.selectedMove){const i=this.getSlotList(this.selectedMove.area),r=i[this.selectedMove.index];if(!r)return null;const o=r.id;return r.count-=1,r.count<=0&&(i[this.selectedMove.index]=null),this.selectedMove=null,(n=this.onSlotChanged)==null||n.call(this,this.getHeldItem()),this.refresh(),o}const e=this.hotbarSlots[this.activeSlot];if(!e)return null;const t=e.id;return this.consumeActiveSlot(1),t}eatFoodFromActiveSlot(){const e=this.hotbarSlots[this.activeSlot];return e?e.id==="berry"?(this.consumeActiveSlot(1),this.vitals.hunger=Math.min(100,this.vitals.hunger+22),this.vitals.thirst=Math.min(100,this.vitals.thirst+10),pt.playEat(),this.refresh(),!0):e.id==="cooked_meat"?(this.consumeActiveSlot(1),this.vitals.hunger=Math.min(100,this.vitals.hunger+45),this.vitals.hp=Math.min(100,this.vitals.hp+15),pt.playEat(),this.refresh(),!0):e.id==="bread"?(this.consumeActiveSlot(1),this.vitals.hunger=Math.min(100,this.vitals.hunger+35),this.vitals.hp=Math.min(100,this.vitals.hp+10),pt.playEat(),this.refresh(),!0):e.id==="apple"?(this.consumeActiveSlot(1),this.vitals.hunger=Math.min(100,this.vitals.hunger+18),this.vitals.thirst=Math.min(100,this.vitals.thirst+8),pt.playEat(),this.refresh(),!0):e.id==="raw_beef"||e.id==="raw_mutton"||e.id==="raw_rabbit"||e.id==="raw_pork"?(this.consumeActiveSlot(1),this.vitals.hunger=Math.min(100,this.vitals.hunger+12),this.vitals.hp=Math.max(1,this.vitals.hp-5),pt.playEat(),this.refresh(),!0):!1:!1}selectSlot(e){var t;e<0||e>=10||(this.activeSlot=e,(t=this.onSlotChanged)==null||t.call(this,this.getHeldItem()),this.renderHotbar())}moveHotbarSlotToInventory(e){var i;if(e<0||e>=10)return!1;const t=this.hotbarSlots[e];if(!t)return!1;const n=ms([],this.inventorySlots,t.id,t.count);return n<=0?!1:(t.count-=n,t.count<=0&&(this.hotbarSlots[e]=null),pt.playPickup(),(i=this.onSlotChanged)==null||i.call(this,this.getHeldItem()),this.refresh(),!0)}returnCraftItems(e){for(let t=0;t<e.length;t++){const n=e[t];n&&(ms(this.hotbarSlots,this.inventorySlots,n.id,n.count),e[t]=null)}}closeAllModals(){this.returnCraftItems(this.invCraftSlots),this.returnCraftItems(this.wbCraftSlots),this.isCraftingOpen=!1,this.isInventoryOpen=!1,this.isWorkbenchOpen=!1,this.isChestOpen=!1,this.isTradeOpen=!1,this.isCreativeOpen=!1,this.isVehicleMenuOpen=!1,this.isTeleportOpen=!1,this.isInfoOpen=!1,this.selectedMove=null,this.pendingCraft=null,this.craftingModal.style.display="none",this.inventoryModal.style.display="none",this.workbenchModal.style.display="none",this.chestModal.style.display="none",this.tradeModal.style.display="none",this.creativeModal.style.display="none",this.vehicleSummonModal.style.display="none",this.teleportModal.style.display="none",this.infoModal.style.display="none"}toggleTeleportMenu(){const e=!this.isTeleportOpen;this.closeAllModals(),this.isTeleportOpen=e,this.teleportModal.style.display=e?"block":"none",e&&document.pointerLockElement&&document.exitPointerLock(),this.refresh()}toggleVehicleMenu(){const e=!this.isVehicleMenuOpen;this.closeAllModals(),this.isVehicleMenuOpen=e,this.vehicleSummonModal.style.display=e?"block":"none",e&&document.pointerLockElement&&document.exitPointerLock(),this.refresh()}toggleCreativeCatalog(){const e=!this.isCreativeOpen;this.closeAllModals(),this.isCreativeOpen=e,this.creativeModal.style.display=e?"block":"none",e&&document.pointerLockElement&&document.exitPointerLock(),this.refresh()}toggleCrafting(){const e=!this.isCraftingOpen;this.closeAllModals(),this.isCraftingOpen=e,this.craftingModal.style.display=e?"block":"none",e&&document.pointerLockElement&&document.exitPointerLock(),this.refresh()}toggleInventory(){if(this.isWorkbenchOpen||this.isChestOpen||this.isTradeOpen||this.isCreativeOpen||this.isVehicleMenuOpen||this.isTeleportOpen){this.closeAllModals(),this.refresh();return}const e=!this.isInventoryOpen;this.closeAllModals(),this.isInventoryOpen=e,this.inventoryModal.style.display=e?"block":"none",e&&document.pointerLockElement&&document.exitPointerLock(),this.refresh()}openWorkbench(){this.closeAllModals(),this.isWorkbenchOpen=!0,this.workbenchModal.style.display="block",document.pointerLockElement&&document.exitPointerLock(),this.refresh()}openChest(e){this.closeAllModals(),this.activeChestSlots=e,this.isChestOpen=!0,this.chestModal.style.display="block",document.pointerLockElement&&document.exitPointerLock(),this.refresh()}openTrade(){this.closeAllModals(),this.isTradeOpen=!0,this.tradeModal.style.display="block",document.pointerLockElement&&document.exitPointerLock(),this.refresh()}hasPendingCraft(){return this.pendingCraft!==null}placePendingCraftInHotbar(e){return e<0||e>=10?!1:this.placePendingCraftInSlot("hotbar",e)}placePendingCraftInSlot(e,t){var u;if(!this.pendingCraft)return!1;const{grid:n,size:i,output:r,count:o}=this.pendingCraft,a=sh(n,i);if(!a||a.output!==r)return this.pendingCraft=null,this.refresh(),!1;const c=this.getSlotList(e),l=c[t],h=fn[r].maxStack;if(!l)c[t]={id:r,count:o};else if(l.id===r&&l.count+o<=h)l.count+=o;else if(!this.addItem(r,o))return!1;return this.consumeCraftGridOnce(n),this.pendingCraft=null,pt.playPickup(),(u=this.onSlotChanged)==null||u.call(this,this.getHeldItem()),this.refresh(),!0}consumeCraftGridOnce(e){for(let t=0;t<e.length;t++){const n=e[t];n&&(n.count-=1,n.count<=0&&(e[t]=null))}}toggleInfo(){const e=!this.isInfoOpen;this.closeAllModals(),this.isInfoOpen=e,this.infoModal.style.display=e?"block":"none",e&&document.pointerLockElement&&document.exitPointerLock()}openChat(){this.isChatOpen=!0,this.chatInput.style.display="block",this.chatInput.focus(),document.pointerLockElement&&document.exitPointerLock()}closeChat(){this.isChatOpen=!1,this.chatInput.style.display="none",this.chatInput.blur()}addChatMessage(e,t){const n=document.createElement("div");n.innerHTML=`<strong style="color:#fbbf24">${this.escapeHtml(e)}:</strong> ${this.escapeHtml(t)}`,this.chatMessages.appendChild(n),this.chatMessages.scrollTop=this.chatMessages.scrollHeight}escapeHtml(e){return e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]||t)}canCraftRecipe(e){return e.ingredients.every(t=>zi(this.hotbarSlots,this.inventorySlots,t.id)>=t.count)}craftRecipe(e){if(this.canCraftRecipe(e)){for(const t of e.ingredients)ih(this.hotbarSlots,this.inventorySlots,t.id,t.count);this.addItem(e.output,e.outputCount)}}setTargetHint(e){e?(this.targetHint.textContent=e,this.targetHint.style.display="block"):this.targetHint.style.display="none"}updateTimeLabel(e){e>=.2&&e<.4?this.timeLabel.textContent="Sabah":e>=.4&&e<.65?this.timeLabel.textContent="Öğle":e>=.65&&e<.82?this.timeLabel.textContent="Akşam":this.timeLabel.textContent="Gece (Soğuk!)"}refresh(){this.renderHudStatusIcons(),this.renderHotbar(),this.isInventoryOpen&&this.renderInventory(),this.isWorkbenchOpen&&this.renderWorkbench(),this.isChestOpen&&this.renderChest(),this.isTradeOpen&&this.renderTrade(),this.isCreativeOpen&&this.renderCreativeCatalog(),this.isCraftingOpen&&this.renderCraftingList()}renderHudStatusIcons(){const e=Math.round(Math.max(0,Math.min(100,this.vitals.hp))/10);let t="";for(let r=0;r<10;r++){const o=r<e;t+=`<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.8-9.5-9.2C1 8.4 3.2 5 6.8 5c2 0 3.8 1.1 5.2 2.8C13.4 6.1 15.2 5 17.2 5 20.8 5 23 8.4 21.5 11.8 19.5 16.2 12 21 12 21z" fill="${o?"#ef4444":"#334155"}" stroke="#0f172a" stroke-width="1.6"/></svg>`}this.hudHeartsEl.innerHTML=t;const n=Math.round(Math.max(0,Math.min(100,this.vitals.hunger))/10);let i="";for(let r=0;r<10;r++){const o=r<n;i+=`<svg viewBox="0 0 24 24"><path d="M5 13 C5 8 10 5 15 6 C19 7 20 12 17 16 C14 19 8 19 6 16 Z" fill="${o?"#d97706":"#334155"}" stroke="#0f172a" stroke-width="1.6"/><path d="M9 11 Q12 9 14 12" stroke="${o?"#fde68a":"#475569"}" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`}this.hudHungersEl.innerHTML=i}renderCreativeCatalog(){this.creativeCatalogGridEl.innerHTML="";for(const e of Object.values(fn)){const t=document.createElement("div");t.className="slot",t.title=`${e.name} (Tıkla: ${e.maxStack} adet al)`,t.innerHTML=`${e.svg}<span>${e.name}</span>`,t.onclick=()=>{this.addItem(e.id,e.maxStack),pt.playPickup()},this.creativeCatalogGridEl.appendChild(t)}}getSlotList(e){return e==="hotbar"?this.hotbarSlots:e==="inventory"?this.inventorySlots:e==="invCraft"?this.invCraftSlots:e==="chest"?this.activeChestSlots:this.wbCraftSlots}renderSlotContent(e,t){const n=t?`<span class="slot-key">${t}</span>`:"";if(!e)return`${n}<span style="color:#475569">Boş</span>`;const i=fn[e.id],r=e.count>1?`<span class="slot-count">${e.count}</span>`:"";return`${n}${i.svg}<span>${i.name}</span>${r}`}renderHotbar(){this.hotbarEl.innerHTML="";for(let e=0;e<10;e++){const t=document.createElement("div");t.className="slot"+(e===this.activeSlot?" active":"");const n=e===9?"0":String(e+1);t.innerHTML=this.renderSlotContent(this.hotbarSlots[e],n),t.onclick=()=>this.selectSlot(e),this.hotbarEl.appendChild(t)}}renderInventory(){this.invCraftGridEl.innerHTML="";for(let e=0;e<4;e++)this.invCraftGridEl.appendChild(this.createInteractiveSlot("invCraft",e,this.invCraftSlots[e]));this.renderCraftOutput(this.invCraftSlots,2,this.invCraftOutputEl),this.invGridEl.innerHTML="";for(let e=0;e<30;e++)this.invGridEl.appendChild(this.createInteractiveSlot("inventory",e,this.inventorySlots[e]));this.invHotbarGridEl.innerHTML="";for(let e=0;e<10;e++){const t=e===9?"0":String(e+1);this.invHotbarGridEl.appendChild(this.createInteractiveSlot("hotbar",e,this.hotbarSlots[e],t))}}renderWorkbench(){this.wbCraftGridEl.innerHTML="";for(let e=0;e<9;e++)this.wbCraftGridEl.appendChild(this.createInteractiveSlot("wbCraft",e,this.wbCraftSlots[e]));this.renderCraftOutput(this.wbCraftSlots,3,this.wbCraftOutputEl),this.wbGridEl.innerHTML="";for(let e=0;e<30;e++)this.wbGridEl.appendChild(this.createInteractiveSlot("inventory",e,this.inventorySlots[e]));this.wbHotbarGridEl.innerHTML="";for(let e=0;e<10;e++){const t=e===9?"0":String(e+1);this.wbHotbarGridEl.appendChild(this.createInteractiveSlot("hotbar",e,this.hotbarSlots[e],t))}}renderCraftOutput(e,t,n){const i=sh(e,t);if(!i){this.pendingCraft&&this.pendingCraft.grid===e&&(this.pendingCraft=null),n.classList.remove("selected-move"),n.innerHTML='<span style="color:#475569;font-size:10px;">Sonuç</span>',n.onclick=null;return}const r=fn[i.output],o=this.pendingCraft!==null&&this.pendingCraft.grid===e&&this.pendingCraft.output===i.output;n.classList.toggle("selected-move",o),n.title="Sol Tık + 1-0: Slota al | Shift+Sol Tık: Envantere aktar",n.innerHTML=`${r.svg}<span>${r.name}</span>${i.count>1?`<span class="slot-count">${i.count}</span>`:""}`,n.onclick=a=>{if(a.shiftKey){if(!this.addItem(i.output,i.count))return;this.consumeCraftGridOnce(e),this.pendingCraft=null,pt.playPickup(),this.refresh();return}this.selectedMove=null,o?this.pendingCraft=null:this.pendingCraft={grid:e,size:t,output:i.output,count:i.count},this.refresh()}}renderChest(){this.chestGridEl.innerHTML="";for(let e=0;e<20;e++)this.chestGridEl.appendChild(this.createInteractiveSlot("chest",e,this.activeChestSlots[e]??null));this.chestInvGridEl.innerHTML="";for(let e=0;e<30;e++)this.chestInvGridEl.appendChild(this.createInteractiveSlot("inventory",e,this.inventorySlots[e]));this.chestHotbarGridEl.innerHTML="";for(let e=0;e<10;e++){const t=e===9?"0":String(e+1);this.chestHotbarGridEl.appendChild(this.createInteractiveSlot("hotbar",e,this.hotbarSlots[e],t))}}renderTrade(){const e=fn.bread,t=fn.emerald,n=zi(this.hotbarSlots,this.inventorySlots,"bread"),i=zi(this.hotbarSlots,this.inventorySlots,"emerald"),r=n>=10;this.tradeListEl.innerHTML="";const o=document.createElement("div");o.className="craft-item",o.innerHTML=`
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:26px;height:26px;">${e.svg}</div>
        <span><strong>10 Ekmek</strong> <span style="color:#94a3b8;font-size:11px;">(Sende: ${n})</span></span>
        <span style="color:#fbbf24;font-weight:900;font-size:16px;">→</span>
        <div style="width:26px;height:26px;">${t.svg}</div>
        <span><strong>1 Zümrüt</strong> <span style="color:#94a3b8;font-size:11px;">(Sende: ${i})</span></span>
      </div>
    `;const a=document.createElement("button");a.textContent="Takas Yap",a.disabled=!r,a.onclick=()=>{zi(this.hotbarSlots,this.inventorySlots,"bread")<10||(ih(this.hotbarSlots,this.inventorySlots,"bread",10),this.addItem("emerald",1),pt.playPickup(),this.refresh())},o.appendChild(a),this.tradeListEl.appendChild(o)}createInteractiveSlot(e,t,n,i){var a,c;const r=document.createElement("div"),o=((a=this.selectedMove)==null?void 0:a.area)===e&&((c=this.selectedMove)==null?void 0:c.index)===t;return r.className="slot"+(o?" selected-move":""),r.innerHTML=this.renderSlotContent(n,i),r.onclick=l=>{var _,v,p;if(this.pendingCraft&&(e==="hotbar"||e==="inventory")){this.placePendingCraftInSlot(e,t);return}if(l.shiftKey&&this.isChestOpen&&n){const m=this.getSlotList(e);if(e==="chest"){const M=ms(this.hotbarSlots,this.inventorySlots,n.id,n.count);M>0&&(n.count-=M,n.count<=0&&(m[t]=null),pt.playPickup(),(_=this.onSlotChanged)==null||_.call(this,this.getHeldItem()),this.refresh());return}if(e==="hotbar"||e==="inventory"){const M=ms([],this.activeChestSlots,n.id,n.count);M>0&&(n.count-=M,n.count<=0&&(m[t]=null),pt.playPickup(),(v=this.onSlotChanged)==null||v.call(this,this.getHeldItem()),this.refresh());return}}if(!this.selectedMove){n&&(this.selectedMove={area:e,index:t},this.refresh());return}const h=this.getSlotList(this.selectedMove.area),u=this.getSlotList(e),d=h[this.selectedMove.index],f=u[t];if((e==="invCraft"||e==="wbCraft")&&d&&!f&&d.count>1)u[t]={id:d.id,count:1},d.count-=1,d.count<=0&&(h[this.selectedMove.index]=null);else if(d&&f&&d.id===f.id&&(this.selectedMove.area!==e||this.selectedMove.index!==t)){const m=fn[f.id].maxStack,M=Math.min(d.count,m-f.count);f.count+=M,d.count-=M,d.count<=0&&(h[this.selectedMove.index]=null)}else u[t]=d,h[this.selectedMove.index]=f;this.selectedMove=null,(p=this.onSlotChanged)==null||p.call(this,this.getHeldItem()),this.refresh()},r.ondblclick=()=>{const l=n&&(n.id==="raw_beef"||n.id==="raw_mutton"||n.id==="raw_rabbit"||n.id==="raw_pork");if(n&&(n.id==="berry"||n.id==="bread"||n.id==="apple"||n.id==="cooked_meat"||l)){const h=this.getSlotList(e);n.id==="berry"?(this.vitals.hunger=Math.min(100,this.vitals.hunger+22),this.vitals.thirst=Math.min(100,this.vitals.thirst+10)):n.id==="bread"?(this.vitals.hunger=Math.min(100,this.vitals.hunger+35),this.vitals.hp=Math.min(100,this.vitals.hp+10)):n.id==="apple"?(this.vitals.hunger=Math.min(100,this.vitals.hunger+18),this.vitals.thirst=Math.min(100,this.vitals.thirst+8)):n.id==="cooked_meat"?(this.vitals.hunger=Math.min(100,this.vitals.hunger+45),this.vitals.hp=Math.min(100,this.vitals.hp+15)):(this.vitals.hunger=Math.min(100,this.vitals.hunger+12),this.vitals.hp=Math.max(1,this.vitals.hp-5)),n.count-=1,n.count<=0&&(h[t]=null),pt.playEat(),this.selectedMove=null,this.refresh()}},r}renderCraftingList(){this.craftingListEl.innerHTML="";for(const e of mv){const t=fn[e.output],n=this.canCraftRecipe(e),i=e.ingredients.map(a=>`${a.count} ${fn[a.id].name}`).join(", "),r=document.createElement("div");r.className="craft-item",r.innerHTML=`
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:26px;height:26px;">${t.svg}</div>
          <div>
            <strong>${t.name}${e.outputCount>1?` x${e.outputCount}`:""}</strong>
            <div style="font-size:11px;color:#94a3b8">${i}</div>
          </div>
        </div>
      `;const o=document.createElement("button");o.textContent="Üret",o.disabled=!n,o.onclick=()=>this.craftRecipe(e),r.appendChild(o),this.craftingListEl.appendChild(r)}}}class Kv{constructor(e,t){k(this,"group",new We);k(this,"vehicles",[]);k(this,"world");k(this,"nextId",1);this.world=t,e.add(this.group),this.spawnVillageVehicles()}spawnVillageVehicles(){for(const t of this.vehicles)this.group.remove(t.mesh);this.vehicles=[],this.nextId=1;for(const t of jn)this.spawnVehicle("passat",t.cx-8,t.cz-3,0,"shopper"),this.spawnVehicle("passat",t.cx+8,t.cz+3,Math.PI),this.spawnVehicle("ninja_h2r",t.cx-5,t.cz+4,0),this.spawnVehicle("ninja_h2r",t.cx+5,t.cz-4,0),this.spawnVehicle("revuelto",t.cx-12,t.cz+4,0,"shopper"),this.spawnVehicle("revuelto",t.cx+12,t.cz-4,0),this.spawnVehicle("chiron",t.cx-12,t.cz-4,0),this.spawnVehicle("chiron",t.cx+12,t.cz+4,0);const e=[{kind:"revuelto",z:-11,xOff:0},{kind:"revuelto",z:-7,xOff:0},{kind:"revuelto",z:-3,xOff:0},{kind:"chiron",z:1,xOff:0},{kind:"chiron",z:5,xOff:0},{kind:"chiron",z:9,xOff:0},{kind:"passat",z:-9,xOff:-8},{kind:"passat",z:-5,xOff:-8},{kind:"passat",z:-1,xOff:-8},{kind:"ninja_h2r",z:3,xOff:-8},{kind:"ninja_h2r",z:7,xOff:-8},{kind:"ninja_h2r",z:11,xOff:-8}];for(const t of e)this.spawnVehicle(t.kind,-357+t.xOff,t.z,-Math.PI/2,"racer")}makeMiniVillagerDriver(){const e=new We,t=new I(new B(.42,.55,.35),new j({color:7877903,roughness:.9}));t.position.y=.3;const n=new I(new B(.34,.38,.34),new j({color:14262391,roughness:.85}));return n.position.y=.78,e.add(t,n),e}spawnVehicle(e,t,n,i=0,r="none"){const o=`vehicle_${this.nextId++}`,a=this.world.getActualGroundY(t,n),{mesh:c,wheels:l}=e==="ninja_h2r"?this.buildNinjaH2R(o):e==="passat"?this.buildPassat(o):e==="revuelto"?this.buildRevuelto(o):this.buildChiron(o);c.position.set(t,a,n),c.rotation.y=i;let h;r!=="none"&&(h=this.makeMiniVillagerDriver(),h.position.set(e==="ninja_h2r"?0:-.38,.55,0),c.add(h)),this.group.add(c);const u={ninja_h2r:"Kawasaki Ninja H2R",passat:"VW Passat Aşiret Paket",revuelto:"Lamborghini Revuelto",chiron:"Bugatti Chiron"};this.vehicles.push({id:o,kind:e,label:u[e],mesh:c,wheels:l,yaw:i,speed:0,vy:0,onGround:!0,maxSpeed:139,accel:75,turnSpeed:e==="ninja_h2r"?2.6:2.1,radius:e==="ninja_h2r"?.75:1.4,seatHeight:e==="ninja_h2r"?.85:.95,aiRole:r,aiTargetZ:n<0?95:-70,aiLaneZ:n,aiStartX:t,aiFinished:!1,aiBoardAnim:r!=="none"?1.5:0,aiDriver:h})}buildNinjaH2R(e){const t=new We,n=[],i=new j({color:1579035,roughness:.35,metalness:.55}),r=new j({color:2278750,roughness:.3,metalness:.4}),o=new j({color:592139,roughness:.9}),a=new j({color:9741240,metalness:.8,roughness:.25}),c=new j({color:14870768,metalness:.9,roughness:.2}),l=R=>{R.userData.vehicleId=e,R.castShadow=!0},h=new St(.32,.32,.22,16);h.rotateZ(Math.PI/2);const u=new St(.2,.2,.23,12);u.rotateZ(Math.PI/2);for(const R of[-.72,.72]){const x=new We,y=new I(h,o),P=new I(u,a);l(y),x.add(y,P),x.position.set(0,.32,R),n.push(x),t.add(x)}const d=new I(new B(.34,.36,.95),r);d.position.set(0,.55,0),l(d);const f=new I(new B(.42,.32,.55),i);f.position.set(0,.44,.05),l(f);const _=new I(new B(.42,.26,.55),i);_.position.set(0,.82,-.05),l(_);const v=new I(new B(.32,.12,.45),o);v.position.set(0,.78,.38),l(v);const p=new I(new B(.26,.16,.42),r);p.position.set(0,.9,.68),p.rotation.x=.25,l(p);const m=new I(new B(.46,.42,.52),i);m.position.set(0,.84,-.58),m.rotation.x=-.22,l(m);const M=new I(new B(.36,.24,.04),new j({color:988970,transparent:!0,opacity:.75,roughness:.1}));M.position.set(0,1.08,-.52),M.rotation.x=-.55,t.add(M);const S=new I(new B(.24,.04,.18),r);S.position.set(-.3,.84,-.62),S.rotation.z=.18;const g=new I(new B(.24,.04,.18),r);g.position.set(.3,.84,-.62),g.rotation.z=-.18,t.add(S,g);const T=new I(new B(.32,.09,.05),new at({color:14742270}));T.position.set(0,.82,-.84),t.add(T);const w=new I(new B(.68,.05,.06),c);w.position.set(0,.96,-.44);const C=new I(new St(.06,.08,.65,8),c);return C.rotation.x=Math.PI/2-.18,C.position.set(.24,.4,.5),t.add(d,f,_,v,p,m,w,C),{mesh:t,wheels:n}}buildPassat(e){const t=new We,n=[],i=new j({color:1120295,roughness:.25,metalness:.65}),r=new j({color:988970,roughness:.1,metalness:.6,transparent:!0,opacity:.38}),o=new j({color:1976635,roughness:.85}),a=new j({color:2696484,roughness:.7}),c=new j({color:14870768,roughness:.15,metalness:.92}),l=new j({color:592139,roughness:.9}),h=W=>{W.userData.vehicleId=e,W.castShadow=!0},u=new I(new B(1.95,.72,4.25),i);u.position.set(0,.64,0),h(u);const d=new I(new B(1.76,.82,2.2),r);d.position.set(0,1.4,.15),h(d);const f=new I(new B(1.58,.24,.36),o);f.position.set(0,1.1,-.72);const _=new I(new Zr(.15,.028,8,16),a);_.position.set(-.38,1.24,-.54),_.rotation.x=.45;const v=new I(new B(.24,.22,1.15),o);v.position.set(0,.98,-.05);const p=new I(new St(.025,.025,.16,8),c);p.position.set(0,1.14,-.25);const m=new I(new B(.46,.52,.46),a);m.position.set(-.4,1.12,-.05);const M=new I(new B(.46,.52,.46),a);M.position.set(.4,1.12,-.05);const S=new I(new B(1.48,.5,.48),a);S.position.set(0,1.12,.74),t.add(f,_,v,p,m,M,S);const g=new I(new B(1.78,.09,2.1),i);g.position.set(0,1.85,.15),h(g);const T=new I(new B(.06,.12,.18),i);T.position.set(0,1.94,.85),t.add(T);const w=new I(new B(1.15,.26,.06),c);w.position.set(0,.64,-2.08);const C=new I(new St(.11,.11,.07,12),c);C.rotation.x=Math.PI/2,C.position.set(0,.65,-2.1);const R=new at({color:16317180}),x=new I(new B(.32,.12,.06),R);x.position.set(-.72,.68,-2.08);const y=new I(new B(.32,.12,.06),R);y.position.set(.72,.68,-2.08);const P=new at({color:15680580}),G=new I(new B(.42,.13,.06),P);G.position.set(-.66,.72,2.08);const F=new I(new B(.42,.13,.06),P);F.position.set(.66,.72,2.08);const $=new I(new B(1.4,.05,.04),c);$.position.set(0,.56,2.08);const q=new St(.36,.36,.24,16);q.rotateZ(Math.PI/2);const Y=new St(.22,.22,.25,10);Y.rotateZ(Math.PI/2);const ee=[[-.9,-1.3],[.9,-1.3],[-.9,1.3],[.9,1.3]];for(const[W,ce]of ee){const pe=new We,we=new I(q,l),Ge=new I(Y,c);h(we),pe.add(we,Ge),pe.position.set(W,.36,ce),n.push(pe),t.add(pe)}return t.add(u,d,g,w,C,x,y,G,F,$),{mesh:t,wheels:n}}buildRevuelto(e){const t=new We,n=[],i=new j({color:16347926,roughness:.22,metalness:.55}),r=new j({color:1579035,roughness:.35,metalness:.5}),o=new j({color:593174,roughness:.1,transparent:!0,opacity:.38}),a=new j({color:592139,roughness:.9}),c=new j({color:3359061,metalness:.85,roughness:.2}),l=F=>{F.userData.vehicleId=e,F.castShadow=!0},h=new I(new B(2.12,.52,4.55),i);h.position.set(0,.5,0),l(h);const u=new I(new B(1.98,.24,1.35),i);u.position.set(0,.62,-1.65),u.rotation.x=.22,l(u);const d=new I(new B(2.16,.08,.55),r);d.position.set(0,.24,-2.25);const f=new I(new B(1.72,.08,1.05),o);f.position.set(0,1.24,-.78),f.rotation.x=.62;const _=new I(new B(1.76,.76,1.85),o);_.position.set(0,1.24,.05),l(_);const v=new I(new B(1.74,.08,1.45),r);v.position.set(0,1.66,.12),l(v);const p=new I(new B(.14,.44,1.15),r);p.position.set(-1.05,.58,.45);const m=new I(new B(.14,.44,1.15),r);m.position.set(1.05,.58,.45);const M=new I(new B(2.04,.07,.38),r);M.position.set(0,1.15,2.08);const S=new at({color:16707722}),g=new I(new B(.36,.07,.06),S);g.position.set(-.74,.52,-2.35);const T=new I(new B(.07,.22,.06),S);T.position.set(-.88,.58,-2.34);const w=new I(new B(.36,.07,.06),S);w.position.set(.74,.52,-2.35);const C=new I(new B(.07,.22,.06),S);C.position.set(.88,.58,-2.34);const R=new at({color:15680580}),x=new I(new B(.45,.09,.06),R);x.position.set(-.7,.68,2.28);const y=new I(new B(.45,.09,.06),R);y.position.set(.7,.68,2.28);const P=new St(.36,.36,.28,16);P.rotateZ(Math.PI/2);const G=new St(.24,.24,.29,10);G.rotateZ(Math.PI/2);for(const[F,$]of[[-.98,-1.35],[.98,-1.35],[-.98,1.35],[.98,1.35]]){const q=new We,Y=new I(P,a),ee=new I(G,c);l(Y),q.add(Y,ee),q.position.set(F,.36,$),n.push(q),t.add(q)}return t.add(h,u,d,f,_,v,p,m,M,g,T,w,C,x,y),{mesh:t,wheels:n}}buildChiron(e){const t=new We,n=[],i=new j({color:2450411,roughness:.2,metalness:.6}),r=new j({color:988970,roughness:.25,metalness:.65}),o=new j({color:14870768,roughness:.15,metalness:.92}),a=new j({color:593174,roughness:.1,transparent:!0,opacity:.38}),c=new j({color:592139,roughness:.9}),l=C=>{C.userData.vehicleId=e,C.castShadow=!0},h=new I(new B(2.04,.66,2.3),i);h.position.set(0,.58,-1.05),l(h);const u=new I(new B(2.06,.72,2.15),r);u.position.set(0,.61,1.12),l(u);const d=new I(new B(.08,.68,1.25),o);d.position.set(-1.04,.75,.1);const f=new I(new B(.08,.68,1.25),o);f.position.set(1.04,.75,.1);const _=new I(new B(.56,.42,.08),o);_.position.set(0,.56,-2.21);const v=new I(new B(1.74,.78,1.9),a);v.position.set(0,1.26,-.05),l(v);const p=new I(new B(1.72,.09,1.75),r);p.position.set(0,1.69,0),l(p);const m=new at({color:14742270}),M=new I(new B(.38,.09,.06),m);M.position.set(-.72,.64,-2.21);const S=new I(new B(.38,.09,.06),m);S.position.set(.72,.64,-2.21);const g=new I(new B(1.75,.09,.06),new at({color:15680580}));g.position.set(0,.72,2.2);const T=new St(.37,.37,.28,16);T.rotateZ(Math.PI/2);const w=new St(.24,.24,.29,10);w.rotateZ(Math.PI/2);for(const[C,R]of[[-.96,-1.35],[.96,-1.35],[-.96,1.35],[.96,1.35]]){const x=new We,y=new I(T,c),P=new I(w,o);l(y),x.add(y,P),x.position.set(C,.37,R),n.push(x),t.add(x)}return t.add(h,u,d,f,_,v,p,M,S,g),{mesh:t,wheels:n}}getVehicleById(e){return this.vehicles.find(t=>t.id===e)}updateAiVehicles(e,t){for(const n of this.vehicles)if(!(n===t||!n.aiRole||n.aiRole==="none")){if(n.aiDriver&&n.aiBoardAnim&&n.aiBoardAnim>0){n.aiBoardAnim=Math.max(0,n.aiBoardAnim-e);const i=n.aiBoardAnim/1.5,r=n.kind==="ninja_h2r"?0:-.38;n.aiDriver.position.set(r-i*1.4,.55+Math.sin(i*Math.PI)*.35,0);continue}if(n.aiRole==="racer"){if(this.world.trafficTimer<5){(n.aiFinished||n.mesh.position.x>-340)&&(n.mesh.position.x=n.aiStartX??-357,n.speed=0,n.aiFinished=!1,n.aiBoardAnim=1.5);continue}if(this.world.trafficLight==="green"&&!n.aiFinished){const i=n.kind==="passat"?45:85;n.speed=it.lerp(n.speed,i,Math.min(1,e*1.5)),n.mesh.position.x+=n.speed*e,n.mesh.position.x>=152&&(n.aiFinished=!0,n.speed=0)}else n.speed=it.lerp(n.speed,0,Math.min(1,e*4));n.mesh.position.y=this.world.getGroundYNear(n.mesh.position.x,n.mesh.position.y,n.mesh.position.z);for(const i of n.wheels)i.rotation.x-=n.speed*e*2.5;continue}if(n.aiRole==="shopper"){const i=n.aiTargetZ??95,r=i-n.mesh.position.z;if(Math.abs(r)<3)n.aiTargetZ=i>0?-240:240;else{const o=r>0?1:-1;n.yaw=o>0?Math.PI:0,n.mesh.rotation.y=n.yaw,n.speed=11,n.mesh.position.z+=o*n.speed*e,n.mesh.position.x=it.lerp(n.mesh.position.x,280,Math.min(1,e*1.5)),n.mesh.position.y=this.world.getGroundYNear(n.mesh.position.x,n.mesh.position.y,n.mesh.position.z);for(const a of n.wheels)a.rotation.x-=n.speed*e*2.5}}}}summonVehicle(e,t){let n=null,i=1/0;for(const c of this.vehicles){if(c.kind!==e)continue;const l=c.mesh.position.x-t.x,h=c.mesh.position.z-t.z,u=l*l+h*h;u<i&&(i=u,n=c)}if(!n)return null;const r=it.clamp(t.x+2.8,this.world.minXZ+3,this.world.maxXZ-3),o=it.clamp(t.z+2.8,this.world.minXZ+3,this.world.maxXZ-3),a=this.world.getGroundYNear(r,t.y+1,o);return n.mesh.position.set(r,a,o),n.speed=0,n.vy=0,n.onGround=!0,n}driveVehicle(e,t,n,i,r,o){if(o?e.speed=it.lerp(e.speed,0,Math.min(1,t*6)):n!==0?e.speed=it.clamp(e.speed+n*e.accel*t,-e.maxSpeed*.4,e.maxSpeed):e.speed=it.lerp(e.speed,0,Math.min(1,t*2.2)),r&&e.onGround&&(e.vy=8.8,e.onGround=!1),Math.abs(e.speed)>.4){const v=e.speed>=0?1:-1;e.yaw+=i*e.turnSpeed*v*t}const a=-Math.sin(e.yaw),c=-Math.cos(e.yaw),l=it.clamp(e.mesh.position.x+a*e.speed*t,this.world.minXZ+2,this.world.maxXZ-2),h=it.clamp(e.mesh.position.z+c*e.speed*t,this.world.minXZ+2,this.world.maxXZ-2),u=this.world.getGroundYNear(l,e.mesh.position.y,h);e.onGround&&(this.world.isSolid(Math.floor(l),Math.floor(e.mesh.position.y+.6),Math.floor(h))||u-e.mesh.position.y>1.3)?e.speed=0:(e.mesh.position.x=l,e.mesh.position.z=h),e.vy-=21*t;const f=e.mesh.position.y+e.vy*t,_=this.world.getGroundYNear(e.mesh.position.x,e.mesh.position.y,e.mesh.position.z);f<=_?(e.mesh.position.y=_,e.vy=0,e.onGround=!0):(e.mesh.position.y=f,e.onGround=!1),e.mesh.rotation.y=e.yaw;for(const v of e.wheels)v.rotation.x-=e.speed*t*2.5;return{x:e.mesh.position.x,y:e.mesh.position.y+e.seatHeight,z:e.mesh.position.z}}}class Jv{constructor(e,t){k(this,"group",new We);k(this,"npcs",[]);k(this,"golemRespawnQueue",[]);k(this,"golemAggro",!1);k(this,"nextId",1);k(this,"world");this.world=t,e.add(this.group),this.spawnVillagePopulation()}getGroundY(e,t,n=27){return this.world.getGroundYNear(e,n,t)}spawnVillagePopulation(){const e=[{dx:-6,dz:-2},{dx:-2,dz:-4},{dx:3,dz:-4},{dx:6,dz:-2},{dx:-6,dz:3},{dx:6,dz:3}];for(const t of jn){for(const n of e)this.spawnVillager(t.cx+n.dx-.5,27,t.cz+n.dz,t.cx,t.cz),this.spawnVillager(t.cx+n.dx+.5,27,t.cz+n.dz,t.cx,t.cz);this.spawnIronGolem(t.cx-4,27,t.cz-3,t.cx,t.cz),this.spawnIronGolem(t.cx+4,27,t.cz+3,t.cx,t.cz)}}makeHpUi(e,t){const n=new I(new B(.92,.1,.06),new at({color:1976635}));n.position.y=t;const i=new I(new B(.9,.08,.07),new at({color:15680580}));i.position.y=t;const r=this.makeHpSprite(`${e}/${e}`);return r.position.y=t+.3,{bg:n,fill:i,label:r}}makeHpSprite(e){const t=document.createElement("canvas");t.width=160,t.height=44;const n=t.getContext("2d");n.fillStyle="rgba(15, 23, 42, 0.82)",n.beginPath(),n.roundRect(4,4,152,36,8),n.fill(),n.fillStyle="#fde68a",n.font="bold 22px Segoe UI, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,80,23);const i=new Us(t),r=new qr({map:i,transparent:!0,depthTest:!1}),o=new fc(r);return o.scale.set(1.1,.32,1),o}spawnVillager(e,t,n,i,r){const o=`npc_villager_${this.nextId++}`,a=new We,c=new I(new B(.65,1.35,.45),new j({color:7877903,roughness:.9}));c.position.y=.675,c.castShadow=!0,c.userData.npcId=o;const l=new I(new B(.48,.65,.48),new j({color:14262391,roughness:.85}));l.position.y=1.675,l.userData.npcId=o;const h=new I(new B(.14,.22,.16),new j({color:12748896}));h.position.set(0,1.56,.28);const u=this.makeHpUi(80,2.35);a.add(c,l,h,u.bg,u.fill,u.label),a.position.set(e,t,n),this.group.add(a),this.npcs.push({id:o,kind:"villager",homeCx:i,homeCz:r,mesh:a,hpBarFill:u.fill,hpLabelSprite:u.label,hp:80,maxHp:80,dirX:1,dirZ:0,wanderTimer:2,attackCooldown:0})}spawnIronGolem(e,t,n,i,r){const o=`npc_golem_${this.nextId++}`,a=new We,c=new j({color:14078929,roughness:.65}),l=new j({color:4159532,roughness:.9}),h=new I(new B(.95,1.1,.55),c);h.position.y=.55,h.castShadow=!0,h.userData.npcId=o;const u=new I(new B(1.35,1.25,.75),c);u.position.y=1.725,u.castShadow=!0,u.userData.npcId=o;const d=new I(new B(1.37,.25,.77),l);d.position.y=1.9;const f=new I(new B(.35,1.75,.35),c);f.position.set(-.88,1.45,0),f.userData.npcId=o;const _=new I(new B(.35,1.75,.35),c);_.position.set(.88,1.45,0),_.userData.npcId=o;const v=new I(new B(.55,.65,.55),c);v.position.y=2.675,v.userData.npcId=o;const p=new at({color:15680580}),m=new I(new B(.08,.06,.05),p);m.position.set(-.12,2.7,.28);const M=new I(new B(.08,.06,.05),p);M.position.set(.12,2.7,.28);const S=this.makeHpUi(800,3.35);a.add(h,u,d,f,_,v,m,M,S.bg,S.fill,S.label),a.position.set(e,t,n),this.group.add(a),this.npcs.push({id:o,kind:"golem",homeCx:i,homeCz:r,mesh:a,hpBarFill:S.fill,hpLabelSprite:S.label,hp:800,maxHp:800,dirX:0,dirZ:1,wanderTimer:3,attackCooldown:0})}update(e,t,n){for(let i=this.golemRespawnQueue.length-1;i>=0;i--)if(this.golemRespawnQueue[i].timer-=e,this.golemRespawnQueue[i].timer<=0){const r=this.golemRespawnQueue[i];this.spawnIronGolem(r.x,this.getGroundY(r.x,r.z),r.z,r.homeCx,r.homeCz),this.golemRespawnQueue.splice(i,1)}for(const i of this.npcs){const r=t.x-i.mesh.position.x,o=t.z-i.mesh.position.z,a=r*r+o*o;if(a>4900){i.mesh.visible=!1;continue}if(i.mesh.visible=!0,i.attackCooldown=Math.max(0,i.attackCooldown-e),i.kind==="golem"&&this.golemAggro){const d=Math.sqrt(a);if(d>2.2){const f=it.clamp(i.mesh.position.x+r/d*4.2*e,-490,490),_=it.clamp(i.mesh.position.z+o/d*4.2*e,-490,490);if(!this.world.isSolid(Math.floor(f),Math.floor(i.mesh.position.y+.5),Math.floor(_))){const p=this.getGroundY(f,_,i.mesh.position.y);p-i.mesh.position.y<=.6&&i.mesh.position.set(f,p,_)}i.mesh.lookAt(t.x,i.mesh.position.y,t.z)}else i.attackCooldown<=0&&(i.attackCooldown=1.4,n(25));continue}if(i.wanderTimer-=e,i.wanderTimer<=0){i.wanderTimer=2+Math.random()*3.5;const d=Math.random()*Math.PI*2;i.dirX=Math.cos(d),i.dirZ=Math.sin(d)}const c=i.kind==="golem"?1.1:1.5,l=it.clamp(i.mesh.position.x+i.dirX*c*e,i.homeCx-13,i.homeCx+13),h=it.clamp(i.mesh.position.z+i.dirZ*c*e,i.homeCz-13,i.homeCz+13);if(this.world.isSolid(Math.floor(l),Math.floor(i.mesh.position.y+.5),Math.floor(h)))i.dirX=-i.dirX,i.dirZ=-i.dirZ;else{const d=this.getGroundY(l,h,i.mesh.position.y);d-i.mesh.position.y<=.6&&i.mesh.position.set(l,d,h)}i.mesh.lookAt(i.mesh.position.x+i.dirX,i.mesh.position.y,i.mesh.position.z+i.dirZ)}}damageNpc(e,t,n){var l,h;const i=this.npcs.findIndex(u=>u.id===e);if(i===-1)return{isVillagerAttacked:!1};const r=this.npcs[i];this.golemAggro=!0,r.hp-=t;const o=Math.max(0,r.hp/r.maxHp);r.hpBarFill.scale.x=Math.max(.001,o),r.hpBarFill.position.x=-(1-o)*.45;const a=r.hpLabelSprite.material;(l=a.map)==null||l.dispose(),a.dispose();const c=this.makeHpSprite(`${Math.max(0,Math.ceil(r.hp))}/${r.maxHp}`);if(c.position.copy(r.hpLabelSprite.position),r.mesh.remove(r.hpLabelSprite),r.mesh.add(c),r.hpLabelSprite=c,r.hp<=0){const u=r.hpLabelSprite.material;(h=u.map)==null||h.dispose(),u.dispose();const d={x:r.mesh.position.x,y:r.mesh.position.y+.5,z:r.mesh.position.z},f=r.kind==="golem"?"Demir Golem":"Köylü",_=r.kind==="golem"?"iron_ore":"berry";r.kind==="golem"&&this.golemRespawnQueue.push({x:r.homeCx+(Math.random()<.5?-4:4),z:r.homeCz+(Math.random()<.5?-3:3),homeCx:r.homeCx,homeCz:r.homeCz,timer:30}),this.group.remove(r.mesh),this.npcs.splice(i,1),n(_,d,f)}return{isVillagerAttacked:!0}}resetAggro(){this.golemAggro=!1}}const Zu=document.getElementById("game-canvas");Zu.addEventListener("webglcontextlost",s=>{s.preventDefault()});window.addEventListener("error",s=>{console.error("Uncaught error:",s.error)});window.addEventListener("unhandledrejection",s=>{console.error("Unhandled rejection:",s.reason)});const Kn=new L_({canvas:Zu,antialias:!0,powerPreference:"high-performance"});Kn.setSize(window.innerWidth,window.innerHeight);Kn.setPixelRatio(Math.min(window.devicePixelRatio,1.5));Kn.shadowMap.enabled=!0;Kn.shadowMap.type=wh;Kn.toneMapping=Th;Kn.toneMappingExposure=1.32;const Jn=new I_,As=new Kt(75,window.innerWidth/window.innerHeight,.1,350);Jn.add(As);const He=new dv(Jn),Xt=new $v(Jn),Qr=new pv(Jn,He),eo=new fv(Jn,He),Os=new Jv(Jn,He),Rs=new Kv(Jn,He),Ku=new _v(He,"minimap"),Qv=document.getElementById("weather-label");eo.spawnInitialAnimals();const Ju={creative:"Yaratıcı",peaceful:"Barışçıl",survival:"Hayatta Kalma",hardcore:"Zorlu (HardCore)"};function Ps(s,e){var t;localStorage.setItem(s,e),(t=window.desktopStorage)==null||t.setItem(s,e)}function Qu(s){return localStorage.getItem(s)}function wc(s){var e;localStorage.removeItem(s),(e=window.desktopStorage)==null||e.removeItem(s)}if(window.desktopStorage){const s=window.desktopStorage.loadAll();for(const[e,t]of Object.entries(s))typeof t=="string"&&localStorage.setItem(e,t)}let gn=!1,Ct="survival",Ot=Qu("survival_island_current_user")||"",Hr=1;const Lr="survival_island_accounts_v1";function to(s,e){return`survival_island_save_${s}_island_${e}`}const ne=new Zv(s=>{gn?ne.addChatMessage("Sen",s):Xt.sendChat(s)}),De=new jv(As,He,ne);De.enemyGroup=Qr.group;De.animalGroup=eo.group;De.npcGroup=Os.group;De.vehicleManager=Rs;ne.onSummonVehicle=s=>{const e=Rs.summonVehicle(s,De.position);e&&ne.addChatMessage("Araç",`${e.label} yanına ışınlandı!`)};ne.onTeleport=s=>{const t={koy1:{x:280.5,y:27.2,z:-234.5,label:"Köy 1"},koy2:{x:280.5,y:27.2,z:234.5,label:"Köy 2"},market:{x:274.5,y:27.2,z:.5,label:"Market & AVM & Pazar"},yaris:{x:-362.5,y:27.2,z:.5,label:"Yarış Pisti Başlangıcı"},tribun:{x:-100.5,y:31.2,z:-25.5,label:"Seyirci Tribünü"}}[s];De.activeVehicle&&(De.activeVehicle.speed=0,De.activeVehicle.mesh.position.set(t.x,t.y,t.z)),De.position.set(t.x,t.y,t.z),He.rebuildMeshes(t.x,t.z),ne.addChatMessage("Işınlanma",`${t.label} noktasına ışınlandın!`)};De.onAttackEnemy=(s,e)=>{Qr.damageEnemy(s,e,(t,n)=>{He.spawnDrop(t,2,n),ne.addChatMessage("Savaş","Canavarı yendin!")})};De.onAttackAnimal=(s,e)=>{eo.damageAnimal(s,e,(t,n,i)=>{for(const r of t)He.spawnDrop(r.item,r.count,n);ne.addChatMessage("Av",`${i} avladın!`)})};De.onAttackNpc=(s,e)=>{Os.damageNpc(s,e,(n,i,r)=>{He.spawnDrop(n,1,i),ne.addChatMessage("Köy",`${r} yenildi!`)}).isVillagerAttacked&&ne.addChatMessage("Köy","⚠ Demir Golem sana kızdı!")};De.onDropItem=(s,e)=>{He.spawnDrop(s,1,e,1.2)};function Ir(s){if(Ls||Ct==="creative")return;Ls=!0,Ct==="hardcore"&&gn&&Ot&&wc(to(Ot,Hr));const e=Vr.querySelector("h2"),t=document.getElementById("btn-respawn");Ct==="hardcore"?(e&&(e.textContent="HardCore Modda Öldün! (Ada Silindi)"),t.textContent="Ana Menüye Dön"):(e&&(e.textContent=s||"Hayatta Kalamadın!"),t.textContent="Sahilde Yeniden Doğ"),Vr.style.display="flex",document.pointerLockElement&&document.exitPointerLock()}De.onFallDamage=s=>{Ct!=="creative"&&(pt.playHurt(),ne.vitals.hp=Math.max(0,ne.vitals.hp-s),ne.refresh(),ne.vitals.hp<=0&&Ir("Yüksekten Düştün!"))};const Vr=document.getElementById("death-overlay");let Ls=!1,gh=!1;document.getElementById("btn-respawn").addEventListener("click",()=>{if(Ct==="hardcore"){Vr.style.display="none",Ns.style.display="none",no.style.display="flex",Ot&&so();return}Ls=!1,Os.resetAggro(),Vr.style.display="none";const s=He.getActualGroundY(0,12);De.position.set(.5,s+.2,12.5),ne.vitals.hp=100,ne.vitals.hunger=100,ne.vitals.thirst=100,ne.vitals.warmth=90,ne.vitals.stamina=100,ne.refresh(),ne.addChatMessage("Sistem","Adada yeniden doğdun.")});Xt.onWelcome=s=>{He.worldTime=s.worldTime,ne.updateTimeLabel(He.worldTime)};Xt.onWorldTime=s=>{He.worldTime=s,ne.updateTimeLabel(s)};Xt.onChat=(s,e)=>{ne.addChatMessage(s,e)};function ed(){if(!gn||!Ot)return;const s={version:1,gameMode:Ct,pos:{x:De.position.x,y:De.position.y,z:De.position.z},yaw:De.yaw,pitch:De.pitch,vitals:{...ne.vitals},hotbarSlots:ne.hotbarSlots.map(e=>e?{...e}:null),inventorySlots:ne.inventorySlots.map(e=>e?{...e}:null),worldTime:He.worldTime,blocks:He.serializeModifiedBlocks()};Ps(to(Ot,Hr),JSON.stringify(s)),ne.addChatMessage("Sistem",`✔ Ada ${Hr} kaydedildi!`)}function ex(s,e){try{const t=localStorage.getItem(to(s,e));if(!t)return null;const n=JSON.parse(t);return n&&n.version===1?n:null}catch{return null}}De.onSaveRequested=ed;document.getElementById("btn-save-game").addEventListener("click",s=>{s.stopPropagation(),ed()});const no=document.getElementById("join-overlay"),Ns=document.getElementById("hud"),un=document.getElementById("join-status"),td=document.getElementById("server-url");function tx(){const s=window.location.protocol==="https:"?"wss:":"ws:";return window.location.port==="5173"?`${s}//${window.location.hostname}:8080`:window.location.host?`${s}//${window.location.host}`:"ws://localhost:8080"}td.value=tx();const qa=document.getElementById("mode-label"),nd=document.getElementById("auth-view"),id=document.getElementById("menu-view"),ja=document.getElementById("auth-subtitle"),sd=document.getElementById("auth-username"),rd=document.getElementById("auth-password"),Za=document.getElementById("btn-login"),nx=document.getElementById("btn-open-register"),_h=document.getElementById("register-actions"),ix=document.getElementById("logged-user"),vh=document.getElementById("island-list");function Ec(){try{const s=JSON.parse(Qu(Lr)||"{}");return s[123]||(s[123]="123",Ps(Lr,JSON.stringify(s))),s}catch{const s={123:"123"};return Ps(Lr,JSON.stringify(s)),s}}function Tc(s){Ot=s,Ps("survival_island_current_user",s),ix.textContent=s,nd.style.display="none",id.style.display="block",ja.textContent="10 farklı adadan birini seç veya çok oyunculu bağlan",un.textContent="",so()}function io(s=!1){id.style.display="none",nd.style.display="block",un.textContent="",s?(ja.textContent="Yeni Hesap Oluştur — Kullanıcı Adı ve Şifre belirle",Za.parentElement.style.display="none",_h.style.display="flex"):(ja.textContent="Devam etmek için hesabına giriş yap veya yeni hesap oluştur",Za.parentElement.style.display="flex",_h.style.display="none")}nx.addEventListener("click",()=>io(!0));document.getElementById("btn-register-back").addEventListener("click",()=>io(!1));document.getElementById("btn-register-submit").addEventListener("click",()=>{const s=sd.value.trim(),e=rd.value;if(s.length<2||e.length<3){un.textContent="Kullanıcı adı en az 2, şifre en az 3 karakter olmalı.";return}const t=Ec();if(t[s]){un.textContent="Bu kullanıcı adı zaten kayıtlı!";return}t[s]=e,Ps(Lr,JSON.stringify(t)),Tc(s)});Za.addEventListener("click",()=>{const s=sd.value.trim(),e=rd.value,t=Ec();if(!t[s]||t[s]!==e){un.textContent="Kullanıcı adı veya şifre hatalı!";return}Tc(s)});document.getElementById("btn-logout-account").addEventListener("click",()=>{Ot="",wc("survival_island_current_user"),io(!1)});function so(){vh.innerHTML="";for(let s=1;s<=10;s++){const e=ex(Ot,s),t=document.createElement("div");t.className="island-slot";const n=document.createElement("div");if(e){const o=zi(e.hotbarSlots,e.inventorySlots,"wood"),a=Ju[e.gameMode??"survival"];n.innerHTML=`<strong>Ada ${s}</strong><div style="font-size:10px;color:#4ade80;">${a} (${o}🪵)</div>`}else n.innerHTML=`<strong>Ada ${s}</strong><div style="font-size:10px;color:#94a3b8;">Boş Slot</div>`;const i=document.createElement("div");i.style.display="flex",i.style.gap="4px";const r=document.createElement("button");if(r.className="play-btn",r.textContent=e?"Devam Et":"Oluştur",r.onclick=()=>{e?ad(s,e,e.gameMode??"survival"):rx(s)},i.appendChild(r),e){const o=document.createElement("button");o.className="del-btn",o.textContent="🗑",o.title="Adayı Sıfırla",o.onclick=()=>{wc(to(Ot,s)),so()},i.appendChild(o)}t.appendChild(n),t.appendChild(i),vh.appendChild(t)}}const Cc=document.getElementById("mode-select-overlay"),sx=document.getElementById("mode-target-slot");let od=1;function rx(s){od=s,sx.textContent=String(s),Cc.style.display="flex"}document.getElementById("btn-mode-cancel").addEventListener("click",()=>{Cc.style.display="none"});document.querySelectorAll(".mode-choice-btn").forEach(s=>{s.addEventListener("click",()=>{const e=s.dataset.mode||"survival";Cc.style.display="none",ad(od,null,e)})});function ad(s,e,t="survival"){gn=!0,Hr=s,Ct=(e==null?void 0:e.gameMode)??t,De.isCreativeMode=Ct==="creative",De.isPeacefulMode=Ct==="peaceful",De.isFlying=!1,De.activeVehicle=null,Ls=!1,Qr.clearAll(),Os.resetAggro(),ne.closeAllModals();const n=Ju[Ct];if(e){for(qa.textContent=`Ada ${s} (${n})`,He.loadSavedBlocks(77777+s*1337,e.blocks,e.pos.x,e.pos.z),Rs.spawnVillageVehicles(),De.position.set(e.pos.x,e.pos.y,e.pos.z),De.yaw=e.yaw,De.pitch=e.pitch,Object.assign(ne.vitals,e.vitals),ne.hotbarSlots=e.hotbarSlots,ne.inventorySlots=e.inventorySlots;ne.inventorySlots.length<30;)ne.inventorySlots.push(null);He.worldTime=e.worldTime,ne.addChatMessage("Sistem",`Ada ${s} (${n}) kayıtlı oyundan devam edildi.`)}else{qa.textContent=`Ada ${s} (${n})`,He.resetWorld(77777+s*1337),Rs.spawnVillageVehicles(),Ku.preRenderTerrain(He);const i=He.getSurfaceY(262,-238);De.position.set(262.5,i+1.2,-238.5),He.rebuildMeshes(262,-238),De.yaw=0,De.pitch=0,ne.vitals={hp:100,hunger:100,thirst:100,warmth:90,stamina:100},ne.hotbarSlots=Array.from({length:10},()=>null),ne.inventorySlots=Array.from({length:30},()=>null),Ct==="creative"&&(ne.hotbarSlots[0]={id:"diamond_pickaxe",count:1},ne.hotbarSlots[1]={id:"diamond_sword",count:1},ne.hotbarSlots[2]={id:"diamond_axe",count:1},ne.hotbarSlots[3]={id:"diamond_shovel",count:1},ne.hotbarSlots[4]={id:"plank",count:64},ne.hotbarSlots[5]={id:"stone_brick",count:64},ne.hotbarSlots[6]={id:"lantern",count:16},ne.hotbarSlots[7]={id:"chest",count:4},ne.hotbarSlots[8]={id:"workbench",count:4},ne.hotbarSlots[9]={id:"bread",count:16}),He.worldTime=.25,ne.addChatMessage("Sistem",`Ada ${s} (${n}) oluşturuldu! Sol Tık: Kır, Sağ Tık: Koy.`)}ne.updateTimeLabel(He.worldTime),ne.refresh(),no.style.display="none",Ns.style.display="block"}const Ac=document.getElementById("btn-copy-invite"),cd=document.getElementById("room-code"),xh=new URLSearchParams(window.location.search),yh=xh.get("oda")||xh.get("room");yh&&(cd.value=yh.toUpperCase());Ac.addEventListener("click",s=>{var t;if(s.stopPropagation(),!Xt.activeRoomCode)return;const e=`${window.location.origin}${window.location.pathname}?oda=${Xt.activeRoomCode}`;(t=navigator.clipboard)==null||t.writeText(e).then(()=>ne.addChatMessage("Sistem",`Davet linki kopyalandı: ${e}`),()=>ne.addChatMessage("Sistem",`Oda Kodu: ${Xt.activeRoomCode} — Link: ${e}`))});document.getElementById("btn-exit-game").addEventListener("click",s=>{s.stopPropagation(),Xt.disconnect(),Ac.style.display="none",ne.closeAllModals(),document.pointerLockElement&&document.exitPointerLock(),Ns.style.display="none",no.style.display="flex",Ot&&so()});function Rc(s,e){gn=!1,qa.textContent=s,Ac.style.display=e?"inline-block":"none",no.style.display="none",Ns.style.display="block",ne.refresh()}document.getElementById("btn-host-mp").addEventListener("click",async()=>{un.textContent="P2P Oda kuruluyor...";try{const s=await Xt.hostRoom(Ot||"Kurucu");Rc(`Çok Oyunculu (Oda: ${s})`,!0);const e=`${window.location.origin}${window.location.pathname}?oda=${s}`;ne.addChatMessage("Sistem",`Oda kuruldu! Oda Kodu: ${s} — Arkadaşlarına davet linkini gönder.`),ne.addChatMessage("Sistem",`Davet Linki: ${e}`)}catch(s){un.textContent=s instanceof Error?s.message:"Oda kurulamadı."}});document.getElementById("btn-join-room").addEventListener("click",async()=>{un.textContent="Odaya bağlanılıyor...";try{await Xt.joinRoom(cd.value,Ot||"Gezgin"),Rc(`Çok Oyunculu (Oda: ${Xt.activeRoomCode??""})`,!0)}catch(s){un.textContent=s instanceof Error?s.message:"Odaya bağlanılamadı."}});document.getElementById("btn-join-mp").addEventListener("click",async()=>{un.textContent="Bağlanılıyor...";try{await Xt.connect(td.value.trim(),Ot||"Gezgin"),Rc("Çok Oyunculu",!1)}catch(s){un.textContent=s instanceof Error?s.message:"Bağlantı hatası."}});const ox=Ec();Ot&&ox[Ot]?Tc(Ot):io(!1);window.addEventListener("resize",()=>{As.aspect=window.innerWidth/window.innerHeight,As.updateProjectionMatrix(),Kn.setSize(window.innerWidth,window.innerHeight)});const Mh=new rv;let $o=0,qo=0,jo=65;const Sh={sunny:"Güneşli",rainy:"Yağmurlu",foggy:"Sisli"};function ld(){requestAnimationFrame(ld);try{const s=Math.min(.05,Mh.getDelta()),e=Mh.elapsedTime;if(Ns.style.display==="block"&&!Ls){if(De.update(s),Xt.updateRemotePlayers(s),eo.update(s,De.position),Rs.updateAiVehicles(s,De.activeVehicle),He.updateDrops(e,De.position,(r,o)=>ne.addItem(r,o)),Ku.update(De.position,De.yaw,He.campfirePositions),jo-=s,jo<=0){jo=65;const r=["sunny","rainy","foggy"];He.weather=r[(r.indexOf(He.weather)+1)%r.length],Qv.textContent=Sh[He.weather],ne.addChatMessage("Hava",`Hava durumu değişti: ${Sh[He.weather]}`)}gn&&(He.worldTime=(He.worldTime+s/240)%1);const t=He.worldTime<.2||He.worldTime>.82;gh&&!t&&ne.addChatMessage("Sistem","☀ Geceyi sağ salim atlattın!"),gh=t;const n=gn&&(Ct==="peaceful"||Ct==="creative"),i=gn&&Ct==="hardcore";if(Qr.update(s,t,He.weather,De.position,He.campfirePositions,r=>{Ct!=="creative"&&(pt.playHurt(),ne.vitals.hp=Math.max(0,ne.vitals.hp-r),ne.refresh(),ne.vitals.hp<=0&&Ir("Canavarlar Tarafından Yenildin!"))},n,i),Os.update(s,De.position,r=>{Ct!=="creative"&&(pt.playHurt(),ne.vitals.hp=Math.max(0,ne.vitals.hp-r),ne.refresh(),ne.vitals.hp<=0&&Ir("Demir Golem Tarafından Yenildin!"))}),$o+=s,!gn&&$o>=.05&&($o=0,Xt.sendMove({x:De.position.x,y:De.position.y,z:De.position.z},De.yaw,ne.getHeldItem())),qo+=s,qo>=1){if(qo=0,Ct==="creative")ne.vitals.hp=100,ne.vitals.hunger=100,ne.vitals.thirst=100,ne.vitals.warmth=100,ne.vitals.stamina=100;else if(Ct==="peaceful")ne.vitals.hunger=100,ne.vitals.thirst=100,ne.vitals.warmth=100,ne.vitals.hp=Math.min(100,ne.vitals.hp+4);else{const r=i?1.5:1;ne.vitals.hunger=Math.max(0,ne.vitals.hunger-.18*r),ne.vitals.hunger>=80&&(ne.vitals.hp=Math.min(100,ne.vitals.hp+1.5)),ne.vitals.hunger<=0&&((i||ne.vitals.hp>5)&&(ne.vitals.hp=Math.max(0,ne.vitals.hp-2*r)),ne.vitals.hp<=0&&Ir("Açlıktan Öldün!"))}gn&&ne.updateTimeLabel(He.worldTime),ne.refresh()}}He.update(e,s,De.position),Kn.render(Jn,As)}catch(s){console.error("Frame error:",s)}}ld();
