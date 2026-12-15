/*
The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


*/

/* three.min.js */
console.warn('Scripts "build/three.js" and "build/three.min.js" are deprecated with r150+, and will be removed with r160. Please use ES Modules or alternatives: https://threejs.org/docs/index.html#manual/en/introduction/Installation'),
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).THREE={})}(this,(function(t){"use strict";const e="160",n=1,i=2,r=3,s=0,a=1,o=100,l=204,c=205,h=0,u=1,d=2,p=0,m=1,f=2,g=3,_=4,v=5,x=6,y="attached",M="detached",S=300,b=301,T=302,E=303,w=304,A=306,R=1e3,C=1001,L=1002,P=1003,I=1004,U=1005,D=1006,N=1007,O=1008,F=1009,B=1012,z=1013,G=1014,H=1015,V=1016,k=1017,W=1018,X=1020,j=1023,q=1026,Y=1027,Z=1029,J=1031,K=1033,$=33776,Q=33777,tt=33778,et=33779,nt=35840,it=35841,rt=35842,st=35843,at=36196,ot=37492,lt=37496,ct=37808,ht=37809,ut=37810,dt=37811,pt=37812,mt=37813,ft=37814,gt=37815,_t=37816,vt=37817,xt=37818,yt=37819,Mt=37820,St=37821,bt=36492,Tt=36494,Et=36495,wt=36284,At=36285,Rt=36286,Ct=2300,Lt=2301,Pt=2302,It=2400,Ut=2401,Dt=2402,Nt=2500,Ot=2501,Ft=3e3,Bt=3001,zt="",Gt="srgb",Ht="srgb-linear",Vt="display-p3",kt="display-p3-linear",Wt="linear",Xt="srgb",jt="rec709",qt="p3",Yt=7680,Zt=35044,Jt="300 es",Kt=1035,$t=2e3,Qt=2001;class te{addEventListener(t,e){void 0===this._listeners&&(this._listeners={});const n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)}hasEventListener(t,e){if(void 0===this._listeners)return!1;const n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)}removeEventListener(t,e){if(void 0===this._listeners)return;const n=this._listeners[t];if(void 0!==n){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}}dispatchEvent(t){if(void 0===this._listeners)return;const e=this._listeners[t.type];if(void 0!==e){t.target=this;const n=e.slice(0);for(let e=0,i=n.length;e<i;e++)n[e].call(this,t);t.target=null}}}const ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ne=1234567;const ie=Math.PI/180,re=180/Math.PI;function se(){const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ee[255&t]+ee[t>>8&255]+ee[t>>16&255]+ee[t>>24&255]+"-"+ee[255&e]+ee[e>>8&255]+"-"+ee[e>>16&15|64]+ee[e>>24&255]+"-"+ee[63&n|128]+ee[n>>8&255]+"-"+ee[n>>16&255]+ee[n>>24&255]+ee[255&i]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function oe(t,e){return(t%e+e)%e}function le(t,e,n){return(1-n)*t+n*e}function ce(t){return 0==(t&t-1)&&0!==t}function he(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ue(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function de(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:ie,RAD2DEG:re,generateUUID:se,clamp:ae,euclideanModulo:oe,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:le,damp:function(t,e,n,i){return le(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(oe(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){void 0!==t&&(ne=t);let e=ne+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*ie},radToDeg:function(t){return t*re},isPowerOfTwo:ce,ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:he,setQuaternionFromProperEuler:function(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:de,denormalize:ue};class me{constructor(t=0,e=0){me.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,i,r,s,a,o,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l)}set(t,e,n,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],f=i[3],g=i[6],_=i[1],v=i[4],x=i[7],y=i[2],M=i[5],S=i[8];return r[0]=s*m+a*_+o*y,r[3]=s*f+a*v+o*M,r[6]=s*g+a*x+o*S,r[1]=l*m+c*_+h*y,r[4]=l*f+c*v+h*M,r[7]=l*g+c*x+h*S,r[2]=u*m+d*_+p*y,r[5]=u*f+d*v+p*M,r[8]=u*g+d*x+p*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,u=a*o-c*r,d=l*r-s*o,p=e*h+n*u+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=h*m,t[1]=(i*l-c*n)*m,t[2]=(a*n-i*s)*m,t[3]=u*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*o-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ge.makeScale(t,e)),this}rotate(t){return this.premultiply(ge.makeRotation(-t)),this}translate(t,e){return this.premultiply(ge.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<9;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return(new this.constructor).fromArray(this.elements)}}const ge=new fe;function _e(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}const ve={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:Uint8ClampedArray,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};function xe(t,e){return new ve[t](e)}function ye(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Me(){const t=ye("canvas");return t.style.display="block",t}const Se={};function be(t){t in Se||(Se[t]=!0,console.warn(t))}const Te=(new fe).set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ee=(new fe).set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),we={[Ht]:{transfer:Wt,primaries:jt,toReference:t=>t,fromReference:t=>t},[Gt]:{transfer:Xt,primaries:jt,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[kt]:{transfer:Wt,primaries:qt,toReference:t=>t.applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te)},[Vt]:{transfer:Xt,primaries:qt,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te).convertLinearToSRGB()}},Ae=new Set([Ht,kt]),Re={enabled:!0,_workingColorSpace:Ht,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Ae.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(!1===this.enabled||e===n||!e||!n)return t;const i=we[e].toReference;return(0,we[n].fromReference)(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return we[t].primaries},getTransfer:function(t){return t===zt?Wt:we[t].transfer}};function Ce(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function Le(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}let Pe;class Ie{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if("undefined"==typeof HTMLCanvasElement)return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{void 0===Pe&&(Pe=ye("canvas")),Pe.width=t.width,Pe.height=t.height;const n=Pe.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const e=ye("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let t=0;t<r.length;t++)r[t]=255*Ce(r[t]/255);return n.putImageData(i,0,0),e}if(t.data){const e=t.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(255*Ce(e[t]/255)):e[t]=Ce(e[t]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ue=0;class De{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ue++}),this.uuid=se(),this.data=t,this.version=0}set needsUpdate(t){!0===t&&this.version++}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.images[this.uuid])return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(null!==i){let t;if(Array.isArray(i)){t=[];for(let e=0,n=i.length;e<n;e++)i[e].isDataTexture?t.push(Ne(i[e].image)):t.push(Ne(i[e]))}else t=Ne(i);n.url=t}return e||(t.images[this.uuid]=n),n}}function Ne(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap?Ie.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Oe=0;class Fe extends te{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=Fe.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oe++}),this.uuid=se(),this.name="",this.source=new De(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,"string"==typeof c?this.colorSpace=c:(be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Bt?Gt:zt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return(new this.constructor).copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.textures[this.uuid])return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==S)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case R:t.x=t.x-Math.floor(t.x);break;case C:t.x=t.x<0?0:1;break;case L:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case R:t.y=t.y-Math.floor(t.y);break;case C:t.y=t.y<0?0:1;break;case L:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){!0===t&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?Bt:Ft}set encoding(t){be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bt?Gt:zt}}Fe.DEFAULT_IMAGE=null,Fe.DEFAULT_MAPPING=S,Fe.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,i=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],f=o[6],g=o[10];if(Math.abs(c-u)<s&&Math.abs(h-m)<s&&Math.abs(p-f)<s){if(Math.abs(c+u)<a&&Math.abs(h+m)<a&&Math.abs(p+f)<a&&Math.abs(l+d+g-3)<a)return this.set(1,0,0,0),this;e=Math.PI;const t=(l+1)/2,o=(d+1)/2,_=(g+1)/2,v=(c+u)/4,x=(h+m)/4,y=(p+f)/4;return t>o&&t>_?t<s?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(t),i=v/n,r=x/n):o>_?o<s?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(o),n=v/i,r=y/i):_<s?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=x/r,i=y/r),this.set(n,i,r,e),this}let _=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(f-p)/_,this.y=(h-m)/_,this.z=(u-c)/_,this.w=Math.acos((l+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ze extends te{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const i={width:t,height:e,depth:1};void 0!==n.encoding&&(be("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Bt?Gt:zt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:D,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){this.width===t&&this.height===e&&this.depth===n||(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return(new this.constructor).copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new De(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ge extends ze{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class He extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ve extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ke{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3];const u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(0===a)return t[e+0]=o,t[e+1]=l,t[e+2]=c,void(t[e+3]=h);if(1===a)return t[e+0]=u,t[e+1]=d,t[e+2]=p,void(t[e+3]=m);if(h!==m||o!==u||l!==d||c!==p){let t=1-a;const e=o*u+l*d+c*p+h*m,n=e>=0?1:-1,i=1-e*e;if(i>Number.EPSILON){const r=Math.sqrt(i),s=Math.atan2(r,e*n);t=Math.sin(t*s)/r,a=Math.sin(a*s)/r}const r=a*n;if(o=o*t+u*r,l=l*t+d*r,c=c*t+p*r,h=h*t+m*r,t===1-a){const t=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=t,l*=t,c*=t,h*=t}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,s){const a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return!0===e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){const t=.5/Math.sqrt(u+1);this._w=.25/t,this._x=(c-o)*t,this._y=(r-l)*t,this._z=(s-i)*t}else if(n>a&&n>h){const t=2*Math.sqrt(1+n-a-h);this._w=(c-o)/t,this._x=.25*t,this._y=(i+s)/t,this._z=(r+l)/t}else if(a>h){const t=2*Math.sqrt(1+a-n-h);this._w=(r-l)/t,this._x=(i+s)/t,this._y=.25*t,this._z=(o+c)/t}else{const t=2*Math.sqrt(1+h-n-a);this._w=(s-i)/t,this._x=(r+l)/t,this._y=(o+c)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(0===n)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(0===e)return this;if(1===e)return this.copy(t);const n=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const t=1-e;return this._w=t*s+e*this._w,this._x=t*n+e*this._x,this._y=t*i+e*this._y,this._z=t*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class We{constructor(t=0,e=0,n=0){We.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return void 0===n&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(je.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(je.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=2*(s*i-a*n),c=2*(a*e-r*i),h=2*(r*n-s*e);return this.x=e+o*l+s*h-a*c,this.y=n+o*c+a*l-r*h,this.z=i+o*h+r*c-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(0===e)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xe.copy(this).projectOnVector(t),this.sub(Xe)}reflect(t){return this.sub(Xe.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=2*(Math.random()-.5),e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xe=new We,je=new ke;class qe{constructor(t=new We(1/0,1/0,1/0),e=new We(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(void 0!==n){const i=n.getAttribute("position");if(!0===e&&void 0!==i&&!0!==t.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)!0===t.isMesh?t.getVertexPosition(e,Ze):Ze.fromBufferAttribute(i,e),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else void 0!==t.boundingBox?(null===t.boundingBox&&t.computeBoundingBox(),Je.copy(t.boundingBox)):(null===n.boundingBox&&n.computeBoundingBox(),Je.copy(n.boundingBox)),Je.applyMatrix4(t.matrixWorld),this.union(Je)}const i=t.children;for(let t=0,n=i.length;t<n;t++)this.expandByObject(i[t],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rn),sn.subVectors(this.max,rn),Ke.subVectors(t.a,rn),$e.subVectors(t.b,rn),Qe.subVectors(t.c,rn),tn.subVectors($e,Ke),en.subVectors(Qe,$e),nn.subVectors(Ke,Qe);let e=[0,-tn.z,tn.y,0,-en.z,en.y,0,-nn.z,nn.y,tn.z,0,-tn.x,en.z,0,-en.x,nn.z,0,-nn.x,-tn.y,tn.x,0,-en.y,en.x,0,-nn.y,nn.x,0];return!!ln(e,Ke,$e,Qe,sn)&&(e=[1,0,0,0,1,0,0,0,1],!!ln(e,Ke,$e,Qe,sn)&&(an.crossVectors(tn,en),e=[an.x,an.y,an.z],ln(e,Ke,$e,Qe,sn)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Ze).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ye)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ye=[new We,new We,new We,new We,new We,new We,new We,new We],Ze=new We,Je=new qe,Ke=new We,$e=new We,Qe=new We,tn=new We,en=new We,nn=new We,rn=new We,sn=new We,an=new We,on=new We;function ln(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){on.fromArray(t,s);const a=r.x*Math.abs(on.x)+r.y*Math.abs(on.y)+r.z*Math.abs(on.z),o=e.dot(on),l=n.dot(on),c=i.dot(on);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const cn=new qe,hn=new We,un=new We;class dn{constructor(t=new We,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;void 0!==e?n.copy(e):cn.setFromPoints(t).getCenter(n);let i=0;for(let e=0,r=t.length;e<r;e++)i=Math.max(i,n.distanceToSquared(t[e]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hn.subVectors(t,this.center);const e=hn.lengthSq();if(e>this.radius*this.radius){const t=Math.sqrt(e),n=.5*(t-this.radius);this.center.addScaledVector(hn,n/t),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(!0===this.center.equals(t.center)?this.radius=Math.max(this.radius,t.radius):(un.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hn.copy(t.center).add(un)),this.expandByPoint(hn.copy(t.center).sub(un))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return(new this.constructor).copy(this)}}const pn=new We,mn=new We,fn=new We,gn=new We,_n=new We,vn=new We,xn=new We;class yn{constructor(t=new We,e=new We(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mn.copy(t).add(e).multiplyScalar(.5),fn.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(mn);const r=.5*t.distanceTo(e),s=-this.direction.dot(fn),a=gn.dot(this.direction),o=-gn.dot(fn),l=gn.lengthSq(),c=Math.abs(1-s*s);let h,u,d,p;if(c>0)if(h=s*o-a,u=s*a-o,p=r*c,h>=0)if(u>=-p)if(u<=p){const t=1/c;h*=t,u*=t,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(mn).addScaledVector(fn,u),d}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=n-s,o=n+s;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return null===n?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);if(0===e)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,s=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,s=(t.min.y-u.y)*c),n>s||r>i?null:((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),h>=0?(a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return null!==this.intersectBox(t,pn)}intersectTriangle(t,e,n,i,r){_n.subVectors(e,t),vn.subVectors(n,t),xn.crossVectors(_n,vn);let s,a=this.direction.dot(xn);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}gn.subVectors(this.origin,t);const o=s*this.direction.dot(vn.crossVectors(gn,vn));if(o<0)return null;const l=s*this.direction.dot(_n.cross(gn));if(l<0)return null;if(o+l>a)return null;const c=-s*gn.dot(xn);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return(new this.constructor).copy(this)}}class Mn{constructor(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){Mn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f)}set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return(new Mn).fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Sn.setFromMatrixColumn(t,0).length(),r=1/Sn.setFromMatrixColumn(t,1).length(),s=1/Sn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if("XYZ"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=n+i*l,e[5]=t-r*l,e[9]=-a*o,e[2]=r-t*l,e[6]=i+n*l,e[10]=s*o}else if("YXZ"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t+r*a,e[4]=i*a-n,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=n*a-i,e[6]=r+t*a,e[10]=s*o}else if("ZXY"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t-r*a,e[4]=-s*h,e[8]=i+n*a,e[1]=n+i*a,e[5]=s*c,e[9]=r-t*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if("ZYX"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=i*l-n,e[8]=t*l+r,e[1]=o*h,e[5]=r*l+t,e[9]=n*l-i,e[2]=-l,e[6]=a*o,e[10]=s*o}else if("YZX"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=r-t*h,e[8]=i*h+n,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=n*h+i,e[10]=t-r*h}else if("XZY"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=t*h+r,e[5]=s*c,e[9]=n*h-i,e[2]=i*h-n,e[6]=a*c,e[10]=r*h+t}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tn,t,En)}lookAt(t,e,n){const i=this.elements;return Rn.subVectors(t,e),0===Rn.lengthSq()&&(Rn.z=1),Rn.normalize(),wn.crossVectors(n,Rn),0===wn.lengthSq()&&(1===Math.abs(n.z)?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),wn.crossVectors(n,Rn)),wn.normalize(),An.crossVectors(Rn,wn),i[0]=wn.x,i[4]=An.x,i[8]=Rn.x,i[1]=wn.y,i[5]=An.y,i[9]=Rn.y,i[2]=wn.z,i[6]=An.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],f=n[10],g=n[14],_=n[3],v=n[7],x=n[11],y=n[15],M=i[0],S=i[4],b=i[8],T=i[12],E=i[1],w=i[5],A=i[9],R=i[13],C=i[2],L=i[6],P=i[10],I=i[14],U=i[3],D=i[7],N=i[11],O=i[15];return r[0]=s*M+a*E+o*C+l*U,r[4]=s*S+a*w+o*L+l*D,r[8]=s*b+a*A+o*P+l*N,r[12]=s*T+a*R+o*I+l*O,r[1]=c*M+h*E+u*C+d*U,r[5]=c*S+h*w+u*L+d*D,r[9]=c*b+h*A+u*P+d*N,r[13]=c*T+h*R+u*I+d*O,r[2]=p*M+m*E+f*C+g*U,r[6]=p*S+m*w+f*L+g*D,r[10]=p*b+m*A+f*P+g*N,r[14]=p*T+m*R+f*I+g*O,r[3]=_*M+v*E+x*C+y*U,r[7]=_*S+v*w+x*L+y*D,r[11]=_*b+v*A+x*P+y*N,r[15]=_*T+v*R+x*I+y*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14];return t[3]*(+r*o*h-i*l*h-r*a*u+n*l*u+i*a*d-n*o*d)+t[7]*(+e*o*d-e*l*u+r*s*u-i*s*d+i*l*c-r*o*c)+t[11]*(+e*l*h-e*a*d-r*s*h+n*s*d+r*a*c-n*l*c)+t[15]*(-i*a*c-e*o*h+e*a*u+i*s*h-n*s*u+n*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],_=h*f*l-m*u*l+m*o*d-a*f*d-h*o*g+a*u*g,v=p*u*l-c*f*l-p*o*d+s*f*d+c*o*g-s*u*g,x=c*m*l-p*h*l+p*a*d-s*m*d-c*a*g+s*h*g,y=p*h*o-c*m*o-p*a*u+s*m*u+c*a*f-s*h*f,M=e*_+n*v+i*x+r*y;if(0===M)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=_*S,t[1]=(m*u*r-h*f*r-m*i*d+n*f*d+h*i*g-n*u*g)*S,t[2]=(a*f*r-m*o*r+m*i*l-n*f*l-a*i*g+n*o*g)*S,t[3]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*d-n*o*d)*S,t[4]=v*S,t[5]=(c*f*r-p*u*r+p*i*d-e*f*d-c*i*g+e*u*g)*S,t[6]=(p*o*r-s*f*r-p*i*l+e*f*l+s*i*g-e*o*g)*S,t[7]=(s*u*r-c*o*r+c*i*l-e*u*l-s*i*d+e*o*d)*S,t[8]=x*S,t[9]=(p*h*r-c*m*r-p*n*d+e*m*d+c*n*g-e*h*g)*S,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*g+e*a*g)*S,t[11]=(c*a*r-s*h*r-c*n*l+e*h*l+s*n*d-e*a*d)*S,t[12]=y*S,t[13]=(c*m*i-p*h*i+p*n*u-e*m*u-c*n*f+e*h*f)*S,t[14]=(p*a*i-s*m*i-p*n*o+e*m*o+s*n*f-e*a*f)*S,t[15]=(s*h*i-c*a*i+c*n*o-e*h*o-s*n*u+e*a*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,h=a+a,u=r*l,d=r*c,p=r*h,m=s*c,f=s*h,g=a*h,_=o*l,v=o*c,x=o*h,y=n.x,M=n.y,S=n.z;return i[0]=(1-(m+g))*y,i[1]=(d+x)*y,i[2]=(p-v)*y,i[3]=0,i[4]=(d-x)*M,i[5]=(1-(u+g))*M,i[6]=(f+_)*M,i[7]=0,i[8]=(p+v)*S,i[9]=(f-_)*S,i[10]=(1-(u+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Sn.set(i[0],i[1],i[2]).length();const s=Sn.set(i[4],i[5],i[6]).length(),a=Sn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const o=1/r,l=1/s,c=1/a;return bn.elements[0]*=o,bn.elements[1]*=o,bn.elements[2]*=o,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=c,bn.elements[9]*=c,bn.elements[10]*=c,e.setFromRotationMatrix(bn),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s,a=2e3){const o=this.elements,l=2*r/(e-t),c=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let d,p;if(a===$t)d=-(s+r)/(s-r),p=-2*s*r/(s-r);else{if(a!==Qt)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-s/(s-r),p=-s*r/(s-r)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=2e3){const o=this.elements,l=1/(e-t),c=1/(n-i),h=1/(s-r),u=(e+t)*l,d=(n+i)*c;let p,m;if(a===$t)p=(s+r)*h,m=-2*h;else{if(a!==Qt)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);p=r*h,m=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=m,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<16;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Sn=new We,bn=new Mn,Tn=new We(0,0,0),En=new We(1,1,1),wn=new We,An=new We,Rn=new We,Cn=new Mn,Ln=new ke;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,!0===n&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cn,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ln.setFromEuler(this),this.setFromQuaternion(Ln,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class In{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return 0!=(this.mask&t.mask)}isEnabled(t){return 0!=(this.mask&(1<<t|0))}}let Un=0;const Dn=new We,Nn=new ke,On=new Mn,Fn=new We,Bn=new We,zn=new We,Gn=new ke,Hn=new We(1,0,0),Vn=new We(0,1,0),kn=new We(0,0,1),Wn={type:"added"},Xn={type:"removed"};class jn extends te{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=se(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();const t=new We,e=new Pn,n=new ke,i=new We(1,1,1);e._onChange((function(){n.setFromEuler(e,!1)})),n._onChange((function(){e.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mn},normalMatrix:{value:new fe}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new In,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(Hn,t)}rotateY(t){return this.rotateOnAxis(Vn,t)}rotateZ(t){return this.rotateOnAxis(kn,t)}translateOnAxis(t,e){return Dn.copy(t).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hn,t)}translateY(t){return this.translateOnAxis(Vn,t)}translateZ(t){return this.translateOnAxis(kn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fn.copy(t):Fn.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Bn,Fn,this.up):On.lookAt(Fn,Bn,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Nn.setFromRotationMatrix(On),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(null!==t.parent&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Wn)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}const e=this.children.indexOf(t);return-1!==e&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xn)),this}removeFromParent(){const t=this.parent;return null!==t&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,t,zn),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,Gn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(!1===this.visible)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const i=e[n];!0!==i.matrixWorldAutoUpdate&&!0!==t||i.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(!0===t&&null!==n&&!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===e){const t=this.children;for(let e=0,n=t.length;e<n;e++){const n=t[e];!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=void 0===t||"string"==typeof t,n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};function r(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((t=>({boxInitialized:t.boxInitialized,boxMin:t.box.min.toArray(),boxMax:t.box.max.toArray(),sphereInitialized:t.sphereInitialized,sphereRadius:t.sphere.radius,sphereCenter:t.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),null!==this.boundingSphere&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),null!==this.boundingBox&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const e=this.geometry.parameters;if(void 0!==e&&void 0!==e.shapes){const n=e.shapes;if(Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const i=n[e];r(t.shapes,i)}else r(t.shapes,n)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){const e=[];for(let n=0,i=this.material.length;n<i;n++)e.push(r(t.materials,this.material[n]));i.material=e}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let e=0;e<this.children.length;e++)i.children.push(this.children[e].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let e=0;e<this.animations.length;e++){const n=this.animations[e];i.animations.push(r(t.animations,n))}}if(e){const e=s(t.geometries),i=s(t.materials),r=s(t.textures),a=s(t.images),o=s(t.shapes),l=s(t.skeletons),c=s(t.animations),h=s(t.nodes);e.length>0&&(n.geometries=e),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),c.length>0&&(n.animations=c),h.length>0&&(n.nodes=h)}return n.object=i,n;function s(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}}clone(t){return(new this.constructor).copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(let e=0;e<t.children.length;e++){const n=t.children[e];this.add(n.clone())}return this}}jn.DEFAULT_UP=new We(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new We,Yn=new We,Zn=new We,Jn=new We,Kn=new We,$n=new We,Qn=new We,ti=new We,ei=new We,ni=new We;let ii=!1;class ri{constructor(t=new We,e=new We,n=new We){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qn.subVectors(i,e),Yn.subVectors(n,e),Zn.subVectors(t,e);const s=qn.dot(qn),a=qn.dot(Yn),o=qn.dot(Zn),l=Yn.dot(Yn),c=Yn.dot(Zn),h=s*l-a*a;if(0===h)return r.set(0,0,0),null;const u=1/h,d=(l*o-a*c)*u,p=(s*c-a*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return null!==this.getBarycoord(t,e,n,i,Jn)&&(Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1)}static getUV(t,e,n,i,r,s,a,o){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),this.getInterpolation(t,e,n,i,r,s,a,o)}static getInterpolation(t,e,n,i,r,s,a,o){return null===this.getBarycoord(t,e,n,i,Jn)?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Jn.x),o.addScaledVector(s,Jn.y),o.addScaledVector(a,Jn.z),o)}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),Yn.subVectors(t,e),qn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),.5*qn.cross(Yn).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let s,a;Kn.subVectors(i,n),$n.subVectors(r,n),ti.subVectors(t,n);const o=Kn.dot(ti),l=$n.dot(ti);if(o<=0&&l<=0)return e.copy(n);ei.subVectors(t,i);const c=Kn.dot(ei),h=$n.dot(ei);if(c>=0&&h<=c)return e.copy(i);const u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(n).addScaledVector(Kn,s);ni.subVectors(t,r);const d=Kn.dot(ni),p=$n.dot(ni);if(p>=0&&d<=p)return e.copy(r);const m=d*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector($n,a);const f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return Qn.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Qn,a);const g=1/(f+m+u);return s=m*g,a=u*g,e.copy(n).addScaledVector(Kn,s).addScaledVector($n,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const si={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function li(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}class ci{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(void 0===e&&void 0===n){const e=t;e&&e.isColor?this.copy(e):"number"==typeof e?this.setHex(e):"string"==typeof e&&this.setStyle(e)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=oe(t,1),e=ae(e,0,1),n=ae(n,0,1),0===e)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=li(r,i,t+1/3),this.g=li(r,i,t),this.b=li(r,i,t-1/3)}return Re.toWorkingColorSpace(this,i),this}setStyle(t,e=Gt){function n(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=i[1],r=n.length;if(3===r)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(6===r)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gt){const n=si[t.toLowerCase()];return void 0!==n?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ce(t.r),this.g=Ce(t.g),this.b=Ce(t.b),this}copyLinearToSRGB(t){return this.r=Le(t.r),this.g=Le(t.g),this.b=Le(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gt){return Re.fromWorkingColorSpace(hi.copy(this),t),65536*Math.round(ae(255*hi.r,0,255))+256*Math.round(ae(255*hi.g,0,255))+Math.round(ae(255*hi.b,0,255))}getHexString(t=Gt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(hi.copy(this),e);const n=hi.r,i=hi.g,r=hi.b,s=Math.max(n,i,r),a=Math.min(n,i,r);let o,l;const c=(a+s)/2;if(a===s)o=0,l=0;else{const t=s-a;switch(l=c<=.5?t/(s+a):t/(2-s-a),s){case n:o=(i-r)/t+(i<r?6:0);break;case i:o=(r-n)/t+2;break;case r:o=(n-i)/t+4}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Gt){Re.fromWorkingColorSpace(hi.copy(this),t);const e=hi.r,n=hi.g,i=hi.b;return t!==Gt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(oi);const n=le(ai.h,oi.h,e),i=le(ai.s,oi.s,e),r=le(ai.l,oi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hi=new ci;ci.NAMES=si;let ui=0;class di extends te{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=se(),this.name="",this.type="Material",this.blending=1,this.side=s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=l,this.blendDst=c,this.blendEquation=o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yt,this.stencilZFail=Yt,this.stencilZPass=Yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(void 0!==t)for(const e in t){const n=t[e];if(void 0===n){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];void 0!==i?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){const e=void 0===t||"string"==typeof t;e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}if(n.uuid=this.uuid,n.type=this.type,""!==this.name&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),void 0!==this.roughness&&(n.roughness=this.roughness),void 0!==this.metalness&&(n.metalness=this.metalness),void 0!==this.sheen&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),void 0!==this.sheenRoughness&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),void 0!==this.specularIntensity&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),void 0!==this.shininess&&(n.shininess=this.shininess),void 0!==this.clearcoat&&(n.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),void 0!==this.iridescence&&(n.iridescence=this.iridescence),void 0!==this.iridescenceIOR&&(n.iridescenceIOR=this.iridescenceIOR),void 0!==this.iridescenceThicknessRange&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),void 0!==this.anisotropy&&(n.anisotropy=this.anisotropy),void 0!==this.anisotropyRotation&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,void 0!==this.combine&&(n.combine=this.combine)),void 0!==this.envMapIntensity&&(n.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(n.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.transmission&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),void 0!==this.thickness&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),void 0!==this.attenuationDistance&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),void 0!==this.attenuationColor&&(n.attenuationColor=this.attenuationColor.getHex()),void 0!==this.size&&(n.size=this.size),null!==this.shadowSide&&(n.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(n.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(n.blending=this.blending),this.side!==s&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==l&&(n.blendSrc=this.blendSrc),this.blendDst!==c&&(n.blendDst=this.blendDst),this.blendEquation!==o&&(n.blendEquation=this.blendEquation),null!==this.blendSrcAlpha&&(n.blendSrcAlpha=this.blendSrcAlpha),null!==this.blendDstAlpha&&(n.blendDstAlpha=this.blendDstAlpha),null!==this.blendEquationAlpha&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),0!==this.blendAlpha&&(n.blendAlpha=this.blendAlpha),3!==this.depthFunc&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),255!==this.stencilWriteMask&&(n.stencilWriteMask=this.stencilWriteMask),519!==this.stencilFunc&&(n.stencilFunc=this.stencilFunc),0!==this.stencilRef&&(n.stencilRef=this.stencilRef),255!==this.stencilFuncMask&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yt&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),void 0!==this.rotation&&0!==this.rotation&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),0!==this.polygonOffsetFactor&&(n.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(n.polygonOffsetUnits=this.polygonOffsetUnits),void 0!==this.linewidth&&1!==this.linewidth&&(n.linewidth=this.linewidth),void 0!==this.dashSize&&(n.dashSize=this.dashSize),void 0!==this.gapSize&&(n.gapSize=this.gapSize),void 0!==this.scale&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(n.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){const e=i(t.textures),r=i(t.images);e.length>0&&(n.textures=e),r.length>0&&(n.images=r)}return n}clone(){return(new this.constructor).copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(null!==e){const t=e.length;n=new Array(t);for(let i=0;i!==t;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){!0===t&&this.version++}}class pi extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mi=fi();function fi(){const t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let t=0;t<256;++t){const e=t-127;e<-27?(i[t]=0,i[256|t]=32768,r[t]=24,r[256|t]=24):e<-14?(i[t]=1024>>-e-14,i[256|t]=1024>>-e-14|32768,r[t]=-e-1,r[256|t]=-e-1):e<=15?(i[t]=e+15<<10,i[256|t]=e+15<<10|32768,r[t]=13,r[256|t]=13):e<128?(i[t]=31744,i[256|t]=64512,r[t]=24,r[256|t]=24):(i[t]=31744,i[256|t]=64512,r[t]=13,r[256|t]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let t=1;t<1024;++t){let e=t<<13,n=0;for(;0==(8388608&e);)e<<=1,n-=8388608;e&=-8388609,n+=947912704,s[t]=e|n}for(let t=1024;t<2048;++t)s[t]=939524096+(t-1024<<13);for(let t=1;t<31;++t)a[t]=t<<23;a[31]=1199570944,a[32]=2147483648;for(let t=33;t<63;++t)a[t]=2147483648+(t-32<<23);a[63]=3347054592;for(let t=1;t<64;++t)32!==t&&(o[t]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function gi(t){Math.abs(t)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),t=ae(t,-65504,65504),mi.floatView[0]=t;const e=mi.uint32View[0],n=e>>23&511;return mi.baseTable[n]+((8388607&e)>>mi.shiftTable[n])}function _i(t){const e=t>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[e]+(1023&t)]+mi.exponentTable[e],mi.floatView[0]}const vi={toHalfFloat:gi,fromHalfFloat:_i},xi=new We,yi=new me;class Mi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=n,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=H,this.version=0}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(2===this.itemSize)for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix3(t),this.setXY(e,yi.x,yi.y);else if(3===this.itemSize)for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ue(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return""!==this.name&&(t.name=this.name),this.usage!==Zt&&(t.usage=this.usage),t}}class Si extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bi extends Mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ti extends Mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ei=0;const wi=new Mn,Ai=new jn,Ri=new We,Ci=new qe,Li=new qe,Pi=new We;class Ii extends te{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=se(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_e(t)?bi:Si)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return void 0!==this.attributes[t]}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;void 0!==e&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(void 0!==n){const e=(new fe).getNormalMatrix(t);n.applyNormalMatrix(e),n.needsUpdate=!0}const i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(t),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,n){return wi.makeTranslation(t,e,n),this.applyMatrix4(wi),this}scale(t,e,n){return wi.makeScale(t,e,n),this.applyMatrix4(wi),this}lookAt(t){return Ai.lookAt(t),Ai.updateMatrix(),this.applyMatrix4(Ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n];e.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new Ti(e,3)),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new We(-1/0,-1/0,-1/0),new We(1/0,1/0,1/0));if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pi),Pi.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pi)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new We,1/0);if(t){const n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Li.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(Ci.min,Li.min),Ci.expandByPoint(Pi),Pi.addVectors(Ci.max,Li.max),Ci.expandByPoint(Pi)):(Ci.expandByPoint(Li.min),Ci.expandByPoint(Li.max))}Ci.getCenter(n);let i=0;for(let e=0,r=t.count;e<r;e++)Pi.fromBufferAttribute(t,e),i=Math.max(i,n.distanceToSquared(Pi));if(e)for(let r=0,s=e.length;r<s;r++){const s=e[r],a=this.morphTargetsRelative;for(let e=0,r=s.count;e<r;e++)Pi.fromBufferAttribute(s,e),a&&(Ri.fromBufferAttribute(t,e),Pi.add(Ri)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(null===t||void 0===e.position||void 0===e.normal||void 0===e.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const n=t.array,i=e.position.array,r=e.normal.array,s=e.uv.array,a=i.length/3;!1===this.hasAttribute("tangent")&&this.setAttribute("tangent",new Mi(new Float32Array(4*a),4));const o=this.getAttribute("tangent").array,l=[],c=[];for(let t=0;t<a;t++)l[t]=new We,c[t]=new We;const h=new We,u=new We,d=new We,p=new me,m=new me,f=new me,g=new We,_=new We;function v(t,e,n){h.fromArray(i,3*t),u.fromArray(i,3*e),d.fromArray(i,3*n),p.fromArray(s,2*t),m.fromArray(s,2*e),f.fromArray(s,2*n),u.sub(h),d.sub(h),m.sub(p),f.sub(p);const r=1/(m.x*f.y-f.x*m.y);isFinite(r)&&(g.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(r),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(r),l[t].add(g),l[e].add(g),l[n].add(g),c[t].add(_),c[e].add(_),c[n].add(_))}let x=this.groups;0===x.length&&(x=[{start:0,count:n.length}]);for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)v(n[t+0],n[t+1],n[t+2])}const y=new We,M=new We,S=new We,b=new We;function T(t){S.fromArray(r,3*t),b.copy(S);const e=l[t];y.copy(e),y.sub(S.multiplyScalar(S.dot(e))).normalize(),M.crossVectors(b,e);const n=M.dot(c[t])<0?-1:1;o[4*t]=y.x,o[4*t+1]=y.y,o[4*t+2]=y.z,o[4*t+3]=n}for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)T(n[t+0]),T(n[t+1]),T(n[t+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(void 0!==e){let n=this.getAttribute("normal");if(void 0===n)n=new Mi(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let t=0,e=n.count;t<e;t++)n.setXYZ(t,0,0,0);const i=new We,r=new We,s=new We,a=new We,o=new We,l=new We,c=new We,h=new We;if(t)for(let u=0,d=t.count;u<d;u+=3){const d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let t=0,a=e.count;t<a;t+=3)i.fromBufferAttribute(e,t+0),r.fromBufferAttribute(e,t+1),s.fromBufferAttribute(e,t+2),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),n.setXYZ(t+0,c.x,c.y,c.z),n.setXYZ(t+1,c.x,c.y,c.z),n.setXYZ(t+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(t,e){const n=t.array,i=t.itemSize,r=t.normalized,s=new n.constructor(e.length*i);let a=0,o=0;for(let r=0,l=e.length;r<l;r++){a=t.isInterleavedBufferAttribute?e[r]*t.data.stride+t.offset:e[r]*i;for(let t=0;t<i;t++)s[o++]=n[a++]}return new Mi(s,i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ii,n=this.index.array,i=this.attributes;for(const r in i){const s=t(i[r],n);e.setAttribute(r,s)}const r=this.morphAttributes;for(const i in r){const s=[],a=r[i];for(let e=0,i=a.length;e<i;e++){const i=t(a[e],n);s.push(i)}e.morphAttributes[i]=s}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let t=0,n=s.length;t<n;t++){const n=s[t];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){const e=this.parameters;for(const n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};const e=this.index;null!==e&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const e in n){const i=n[e];t.data.attributes[e]=i.toJSON(t.data)}const i={};let r=!1;for(const e in this.morphAttributes){const n=this.morphAttributes[e],s=[];for(let e=0,i=n.length;e<i;e++){const i=n[e];s.push(i.toJSON(t.data))}s.length>0&&(i[e]=s,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return null!==a&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return(new this.constructor).copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;null!==n&&this.setIndex(n.clone(e));const i=t.attributes;for(const t in i){const n=i[t];this.setAttribute(t,n.clone(e))}const r=t.morphAttributes;for(const t in r){const n=[],i=r[t];for(let t=0,r=i.length;t<r;t++)n.push(i[t].clone(e));this.morphAttributes[t]=n}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let t=0,e=s.length;t<e;t++){const e=s[t];this.addGroup(e.start,e.count,e.materialIndex)}const a=t.boundingBox;null!==a&&(this.boundingBox=a.clone());const o=t.boundingSphere;return null!==o&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ui=new Mn,Di=new yn,Ni=new dn,Oi=new We,Fi=new We,Bi=new We,zi=new We,Gi=new We,Hi=new We,Vi=new me,ki=new me,Wi=new me,Xi=new We,ji=new We,qi=new We,Yi=new We,Zi=new We;class Ji extends jn{constructor(t=new Ii,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Hi.set(0,0,0);for(let n=0,i=r.length;n<i;n++){const i=a[n],o=r[n];0!==i&&(Gi.fromBufferAttribute(o,t),s?Hi.addScaledVector(Gi,i):Hi.addScaledVector(Gi.sub(e),i))}e.add(Hi)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(void 0!==i){if(null===n.boundingSphere&&n.computeBoundingSphere(),Ni.copy(n.boundingSphere),Ni.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!1===Ni.containsPoint(Di.origin)){if(null===Di.intersectSphere(Ni,Oi))return;if(Di.origin.distanceToSquared(Oi)>(t.far-t.near)**2)return}Ui.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Ui),null!==n.boundingBox&&!1===Di.intersectsBox(n.boundingBox)||this._computeIntersections(t,e,Di)}}_computeIntersections(t,e,n){let i;const r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(null!==a)if(Array.isArray(s))for(let r=0,o=u.length;r<o;r++){const o=u[r],p=s[o.materialIndex];for(let r=Math.max(o.start,d.start),s=Math.min(a.count,Math.min(o.start+o.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=o.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),o=Math.min(a.count,d.start+d.count);r<o;r+=3){i=Ki(this,s,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}else if(void 0!==o)if(Array.isArray(s))for(let r=0,a=u.length;r<a;r++){const a=u[r],p=s[a.materialIndex];for(let r=Math.max(a.start,d.start),s=Math.min(o.count,Math.min(a.start+a.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=a.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),a=Math.min(o.count,d.start+d.count);r<a;r+=3){i=Ki(this,s,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}}}function Ki(t,e,n,i,r,o,l,c,h,u){t.getVertexPosition(c,Fi),t.getVertexPosition(h,Bi),t.getVertexPosition(u,zi);const d=function(t,e,n,i,r,o,l,c){let h;if(h=e.side===a?i.intersectTriangle(l,o,r,!0,c):i.intersectTriangle(r,o,l,e.side===s,c),null===h)return null;Zi.copy(c),Zi.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Zi);return u<n.near||u>n.far?null:{distance:u,point:Zi.clone(),object:t}}(t,e,n,i,Fi,Bi,zi,Yi);if(d){r&&(Vi.fromBufferAttribute(r,c),ki.fromBufferAttribute(r,h),Wi.fromBufferAttribute(r,u),d.uv=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me)),o&&(Vi.fromBufferAttribute(o,c),ki.fromBufferAttribute(o,h),Wi.fromBufferAttribute(o,u),d.uv1=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me),d.uv2=d.uv1),l&&(Xi.fromBufferAttribute(l,c),ji.fromBufferAttribute(l,h),qi.fromBufferAttribute(l,u),d.normal=ri.getInterpolation(Yi,Fi,Bi,zi,Xi,ji,qi,new We),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const t={a:c,b:h,c:u,normal:new We,materialIndex:0};ri.getNormal(Fi,Bi,zi,t.normal),d.face=t}return d}class $i extends Ii{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],h=[];let u=0,d=0;function p(t,e,n,i,r,s,p,m,f,g,_){const v=s/f,x=p/g,y=s/2,M=p/2,S=m/2,b=f+1,T=g+1;let E=0,w=0;const A=new We;for(let s=0;s<T;s++){const a=s*x-M;for(let o=0;o<b;o++){const u=o*v-y;A[t]=u*i,A[e]=a*r,A[n]=S,l.push(A.x,A.y,A.z),A[t]=0,A[e]=0,A[n]=m>0?1:-1,c.push(A.x,A.y,A.z),h.push(o/f),h.push(1-s/g),E+=1}}for(let t=0;t<g;t++)for(let e=0;e<f;e++){const n=u+e+b*t,i=u+e+b*(t+1),r=u+(e+1)+b*(t+1),s=u+(e+1)+b*t;o.push(n,i,s),o.push(i,r,s),w+=6}a.addGroup(d,w,_),d+=w,u+=E}p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Ti(l,3)),this.setAttribute("normal",new Ti(c,3)),this.setAttribute("uv",new Ti(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function tr(t){const e={};for(let n=0;n<t.length;n++){const i=Qi(t[n]);for(const t in i)e[t]=i[t]}return e}function er(t){return null===t.getRenderTarget()?t.outputColorSpace:Re.workingColorSpace}const nr={clone:Qi,merge:tr};class ir extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==t&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=function(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const i=this.uniforms[n].value;i&&i.isTexture?e.uniforms[n]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[n]={type:"m4",value:i.toArray()}:e.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const t in this.extensions)!0===this.extensions[t]&&(n[t]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rr extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=$t}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return(new this.constructor).copy(this)}}class sr extends rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=2*re*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(.5*ie*this.fov);return.5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*re*Math.atan(Math.tan(.5*ie*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(.5*ie*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const s=this.view;if(null!==this.view&&this.view.enabled){const t=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/t,e-=s.offsetY*n/a,i*=s.width/t,n*=s.height/a}const a=this.filmOffset;0!==a&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90;class or extends jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sr(ar,1,t,e);i.layers=this.layers,this.add(i);const r=new sr(ar,1,t,e);r.layers=this.layers,this.add(r);const s=new sr(ar,1,t,e);s.layers=this.layers,this.add(s);const a=new sr(ar,1,t,e);a.layers=this.layers,this.add(a);const o=new sr(ar,1,t,e);o.layers=this.layers,this.add(o);const l=new sr(ar,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,s,a,o]=e;for(const t of e)this.remove(t);if(t===$t)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(t!==Qt)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(const t of e)this.add(t),t.updateMatrixWorld()}update(t,e){null===this.parent&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,s),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,o),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class lr extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){super(t=void 0!==t?t:[],e=void 0!==e?e:b,n,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cr extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];void 0!==e.encoding&&(be("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Bt?Gt:zt),this.texture=new lr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=void 0!==e.generateMipmaps&&e.generateMipmaps,this.texture.minFilter=void 0!==e.minFilter?e.minFilter:D}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:"\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t",fragmentShader:"\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t"},i=new $i(5,5,5),r=new ir({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:a,blending:0});r.uniforms.tEquirect.value=e;const s=new Ji(i,r),o=e.minFilter;e.minFilter===O&&(e.minFilter=D);return new or(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(r)}}const hr=new We,ur=new We,dr=new fe;class pr{constructor(t=new We(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=hr.subVectors(n,e).cross(ur.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hr),i=this.normal.dot(n);if(0===i)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dr.getNormalMatrix(t),i=this.coplanarPoint(hr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return(new this.constructor).copy(this)}}const mr=new dn,fr=new We;class gr{constructor(t=new pr,e=new pr,n=new pr,i=new pr,r=new pr,s=new pr){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,r=i[0],s=i[1],a=i[2],o=i[3],l=i[4],c=i[5],h=i[6],u=i[7],d=i[8],p=i[9],m=i[10],f=i[11],g=i[12],_=i[13],v=i[14],x=i[15];if(n[0].setComponents(o-r,u-l,f-d,x-g).normalize(),n[1].setComponents(o+r,u+l,f+d,x+g).normalize(),n[2].setComponents(o+s,u+c,f+p,x+_).normalize(),n[3].setComponents(o-s,u-c,f-p,x-_).normalize(),n[4].setComponents(o-a,u-h,f-m,x-v).normalize(),e===$t)n[5].setComponents(o+a,u+h,f+m,x+v).normalize();else{if(e!==Qt)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(a,h,m,v).normalize()}return this}intersectsObject(t){if(void 0!==t.boundingSphere)null===t.boundingSphere&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;null===e.boundingSphere&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let t=0;t<6;t++){if(e[t].distanceToPoint(n)<i)return!1}return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return(new this.constructor).copy(this)}}function _r(){let t=null,e=!1,n=null,i=null;function r(e,s){n(e,s),i=t.requestAnimationFrame(r)}return{start:function(){!0!==e&&null!==n&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(t){n=t},setContext:function(e){t=e}}}function vr(t,e){const n=e.isWebGL2,i=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),i.get(t)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);const n=i.get(e);n&&(t.deleteBuffer(n.buffer),i.delete(e))},update:function(e,r){if(e.isGLBufferAttribute){const t=i.get(e);return void((!t||t.version<e.version)&&i.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}e.isInterleavedBufferAttribute&&(e=e.data);const s=i.get(e);if(void 0===s)i.set(e,function(e,i){const r=e.array,s=e.usage,a=r.byteLength,o=t.createBuffer();let l;if(t.bindBuffer(i,o),t.bufferData(i,r,s),e.onUploadCallback(),r instanceof Float32Array)l=t.FLOAT;else if(r instanceof Uint16Array)if(e.isFloat16BufferAttribute){if(!n)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");l=t.HALF_FLOAT}else l=t.UNSIGNED_SHORT;else if(r instanceof Int16Array)l=t.SHORT;else if(r instanceof Uint32Array)l=t.UNSIGNED_INT;else if(r instanceof Int32Array)l=t.INT;else if(r instanceof Int8Array)l=t.BYTE;else if(r instanceof Uint8Array)l=t.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+r);l=t.UNSIGNED_BYTE}return{buffer:o,type:l,bytesPerElement:r.BYTES_PER_ELEMENT,version:e.version,size:a}}(e,r));else if(s.version<e.version){if(s.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");!function(e,i,r){const s=i.array,a=i._updateRange,o=i.updateRanges;if(t.bindBuffer(r,e),-1===a.count&&0===o.length&&t.bufferSubData(r,0,s),0!==o.length){for(let e=0,i=o.length;e<i;e++){const i=o[e];n?t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s,i.start,i.count):t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s.subarray(i.start,i.start+i.count))}i.clearUpdateRanges()}-1!==a.count&&(n?t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s,a.offset,a.count):t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s.subarray(a.offset,a.offset+a.count)),a.count=-1),i.onUploadCallback()}(s.buffer,e,r),s.version=e.version}}}}class xr extends Ii{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],m=[],f=[];for(let t=0;t<c;t++){const e=t*u-s;for(let n=0;n<l;n++){const i=n*h-r;p.push(i,-e,0),m.push(0,0,1),f.push(n/a),f.push(1-t/o)}}for(let t=0;t<o;t++)for(let e=0;e<a;e++){const n=e+l*t,i=e+l*(t+1),r=e+1+l*(t+1),s=e+1+l*t;d.push(n,i,s),d.push(i,r,s)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.width,t.height,t.widthSegments,t.heightSegments)}}const yr={alphahash_fragment:"#ifdef USE_ALPHAHASH\n\tif ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",alphahash_pars_fragment:"#ifdef USE_ALPHAHASH\n\tconst float ALPHA_HASH_SCALE = 0.05;\n\tfloat hash2D( vec2 value ) {\n\t\treturn fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n\t}\n\tfloat hash3D( vec3 value ) {\n\t\treturn hash2D( vec2( hash2D( value.xy ), value.z ) );\n\t}\n\tfloat getAlphaHashThreshold( vec3 position ) {\n\t\tfloat maxDeriv = max(\n\t\t\tlength( dFdx( position.xyz ) ),\n\t\t\tlength( dFdy( position.xyz ) )\n\t\t);\n\t\tfloat pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n\t\tvec2 pixScales = vec2(\n\t\t\texp2( floor( log2( pixScale ) ) ),\n\t\t\texp2( ceil( log2( pixScale ) ) )\n\t\t);\n\t\tvec2 alpha = vec2(\n\t\t\thash3D( floor( pixScales.x * position.xyz ) ),\n\t\t\thash3D( floor( pixScales.y * position.xyz ) )\n\t\t);\n\t\tfloat lerpFactor = fract( log2( pixScale ) );\n\t\tfloat x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n\t\tfloat a = min( lerpFactor, 1.0 - lerpFactor );\n\t\tvec3 cases = vec3(\n\t\t\tx * x / ( 2.0 * a * ( 1.0 - a ) ),\n\t\t\t( x - 0.5 * a ) / ( 1.0 - a ),\n\t\t\t1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n\t\t);\n\t\tfloat threshold = ( x < ( 1.0 - a ) )\n\t\t\t? ( ( x < a ) ? cases.x : cases.y )\n\t\t\t: cases.z;\n\t\treturn clamp( threshold , 1.0e-6, 1.0 );\n\t}\n#endif",alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef USE_ALPHATEST\n\tif ( diffuseColor.a < alphaTest ) discard;\n#endif",alphatest_pars_fragment:"#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_CLEARCOAT ) \n\t\tclearcoatSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_SHEEN ) \n\t\tsheenSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",batching_pars_vertex:"#ifdef USE_BATCHING\n\tattribute float batchId;\n\tuniform highp sampler2D batchingTexture;\n\tmat4 getBatchingMatrix( const in float i ) {\n\t\tint size = textureSize( batchingTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",batching_vertex:"#ifdef USE_BATCHING\n\tmat4 batchingMatrix = getBatchingMatrix( batchId );\n#endif",begin_vertex:"vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n\tvPosition = vec3( position );\n#endif",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated",iridescence_fragment:"#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\treturn vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n\t\tvec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",color_fragment:"#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif",color_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif",common:"#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n\tvarying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat luminance( const in vec3 rgb ) {\n\tconst vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );\n\treturn dot( weights, rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n\tmat3 bm = mat3( batchingMatrix );\n\ttransformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n\ttransformedNormal = bm * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = bm * transformedTangent;\n\t#endif\n#endif\n#ifdef USE_INSTANCING\n\tmat3 im = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n\ttransformedNormal = im * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = im * transformedTangent;\n\t#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\ttransformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:"\nconst mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(\n\tvec3( 0.8224621, 0.177538, 0.0 ),\n\tvec3( 0.0331941, 0.9668058, 0.0 ),\n\tvec3( 0.0170827, 0.0723974, 0.9105199 )\n);\nconst mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.2249401, - 0.2249404, 0.0 ),\n\tvec3( - 0.0420569, 1.0420571, 0.0 ),\n\tvec3( - 0.0196376, - 0.0786361, 1.0982735 )\n);\nvec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );\n}\nvec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );\n}\nvec4 LinearTransferOETF( in vec4 value ) {\n\treturn value;\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn sRGBTransferOETF( value );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}",lightmap_fragment:"#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\treflectedLight.indirectDiffuse += lightMapIrradiance;\n#endif",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_fragment:"LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",lights_lambert_pars_fragment:"varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert",lights_pars_begin:"uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n\tuniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\t#if defined ( LEGACY_LIGHTS )\n\t\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\t\treturn pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t\t}\n\t\treturn 1.0;\n\t#else\n\t\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\t\tif ( cutoffDistance > 0.0 ) {\n\t\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t\t}\n\t\treturn distanceFalloff;\n\t#endif\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif",lights_toon_fragment:"ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",lights_toon_pars_fragment:"varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tif( material.anisotropy == 0.0 ) {\n\t\tanisotropyV = vec2( 1.0, 0.0 );\n\t} else {\n\t\tanisotropyV /= material.anisotropy;\n\t\tmaterial.anisotropy = saturate( material.anisotropy );\n\t}\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometryNormal;\n\t\tvec3 viewDir = geometryViewDir;\n\t\tvec3 position = geometryPosition;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n\tgeometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometryViewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometryPosition, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometryPosition, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\t#if defined( USE_LIGHT_PROBES )\n\t\tirradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n\t#endif\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometryNormal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );\n\t\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",map_particle_pars_fragment:"#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphcolor_vertex:"#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\t\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\t\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\t\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n\t#endif\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t\tuniform sampler2DArray morphTargetsTexture;\n\t\tuniform ivec2 morphTargetsTextureSize;\n\t\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t\t}\n\t#else\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\tuniform float morphTargetInfluences[ 8 ];\n\t\t#else\n\t\t\tuniform float morphTargetInfluences[ 4 ];\n\t\t#endif\n\t#endif\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\t\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\t\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\t\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t\t#endif\n\t#endif\n#endif",normal_fragment_begin:"float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal,\n\t\t#if defined( USE_NORMALMAP )\n\t\t\tvNormalMapUv\n\t\t#elif defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tvClearcoatNormalMapUv\n\t\t#else\n\t\t\tvUv\n\t\t#endif\n\t\t);\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 nonPerturbedNormal = normal;",normal_fragment_maps:"#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",normal_pars_fragment:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_pars_vertex:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_vertex:"#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = nonPerturbedNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",clearcoat_pars_fragment:"#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif",iridescence_pars_fragment:"#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif",opaque_fragment:"#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec2 packDepthToRG( in highp float v ) {\n\treturn packDepthToRGBA( v ).yx;\n}\nfloat unpackRGToDepth( const in highp vec2 v ) {\n\treturn unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n\tmvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",shadowmap_pars_vertex:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tint size = textureSize( boneTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.6605, - 0.1246, - 0.0182 ),\n\tvec3( - 0.5876, 1.1329, - 0.1006 ),\n\tvec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n\tvec3( 0.6274, 0.0691, 0.0164 ),\n\tvec3( 0.3293, 0.9195, 0.0880 ),\n\tvec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n\tvec3 x2 = x * x;\n\tvec3 x4 = x2 * x2;\n\treturn + 15.5 * x4 * x2\n\t\t- 40.14 * x4 * x\n\t\t+ 31.96 * x4\n\t\t- 6.868 * x2 * x\n\t\t+ 0.4298 * x2\n\t\t+ 0.1191 * x\n\t\t- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n\tconst mat3 AgXInsetMatrix = mat3(\n\t\tvec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n\t\tvec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n\t\tvec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n\t);\n\tconst mat3 AgXOutsetMatrix = mat3(\n\t\tvec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n\t\tvec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n\t\tvec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n\t);\n\tconst float AgxMinEv = - 12.47393;\tconst float AgxMaxEv = 4.026069;\n\tcolor = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n\tcolor *= toneMappingExposure;\n\tcolor = AgXInsetMatrix * color;\n\tcolor = max( color, 1e-10 );\tcolor = log2( color );\n\tcolor = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n\tcolor = clamp( color, 0.0, 1.0 );\n\tcolor = agxDefaultContrastApprox( color );\n\tcolor = AgXOutsetMatrix * color;\n\tcolor = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n\tcolor = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n\treturn color;\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",transmission_fragment:"#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",transmission_pars_fragment:"#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\trefractionCoords += 1.0;\n\t\trefractionCoords /= 2.0;\n\t\tvec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\tvec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif",uv_pars_fragment:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_pars_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_BATCHING\n\t\tworldPosition = batchingMatrix * worldPosition;\n\t#endif\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",background_frag:"uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\ttexColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",backgroundCube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",backgroundCube_frag:"#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",cube_frag:"uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",depth_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",meshbasic_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshnormal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",meshnormal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n\t#endif\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshtoon_vert:"#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshtoon_frag:"#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",shadow_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}"},Mr={common:{diffuse:{value:new ci(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ci(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ci(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ci(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Sr={basic:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.fog]),vertexShader:yr.meshbasic_vert,fragmentShader:yr.meshbasic_frag},lambert:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshlambert_vert,fragmentShader:yr.meshlambert_frag},phong:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},specular:{value:new ci(1118481)},shininess:{value:30}}]),vertexShader:yr.meshphong_vert,fragmentShader:yr.meshphong_frag},standard:{uniforms:tr([Mr.common,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.roughnessmap,Mr.metalnessmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag},toon:{uniforms:tr([Mr.common,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.gradientmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshtoon_vert,fragmentShader:yr.meshtoon_frag},matcap:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,{matcap:{value:null}}]),vertexShader:yr.meshmatcap_vert,fragmentShader:yr.meshmatcap_frag},points:{uniforms:tr([Mr.points,Mr.fog]),vertexShader:yr.points_vert,fragmentShader:yr.points_frag},dashed:{uniforms:tr([Mr.common,Mr.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yr.linedashed_vert,fragmentShader:yr.linedashed_frag},depth:{uniforms:tr([Mr.common,Mr.displacementmap]),vertexShader:yr.depth_vert,fragmentShader:yr.depth_frag},normal:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,{opacity:{value:1}}]),vertexShader:yr.meshnormal_vert,fragmentShader:yr.meshnormal_frag},sprite:{uniforms:tr([Mr.sprite,Mr.fog]),vertexShader:yr.sprite_vert,fragmentShader:yr.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yr.background_vert,fragmentShader:yr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:yr.backgroundCube_vert,fragmentShader:yr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yr.cube_vert,fragmentShader:yr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yr.equirect_vert,fragmentShader:yr.equirect_frag},distanceRGBA:{uniforms:tr([Mr.common,Mr.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yr.distanceRGBA_vert,fragmentShader:yr.distanceRGBA_frag},shadow:{uniforms:tr([Mr.lights,Mr.fog,{color:{value:new ci(0)},opacity:{value:1}}]),vertexShader:yr.shadow_vert,fragmentShader:yr.shadow_frag}};Sr.physical={uniforms:tr([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ci(0)},specularColor:{value:new ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag};const br={r:0,b:0,g:0};function Tr(t,e,n,i,r,o,l){const c=new ci(0);let h,u,d=!0===o?0:1,p=null,m=0,f=null;function g(e,n){e.getRGB(br,er(t)),i.buffers.color.setClear(br.r,br.g,br.b,n,l)}return{getClearColor:function(){return c},setClearColor:function(t,e=1){c.set(t),d=e,g(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(t){d=t,g(c,d)},render:function(o,_){let v=!1,x=!0===_.isScene?_.background:null;if(x&&x.isTexture){x=(_.backgroundBlurriness>0?n:e).get(x)}null===x?g(c,d):x&&x.isColor&&(g(x,1),v=!0);const y=t.xr.getEnvironmentBlendMode();"additive"===y?i.buffers.color.setClear(0,0,0,1,l):"alpha-blend"===y&&i.buffers.color.setClear(0,0,0,0,l),(t.autoClear||v)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),x&&(x.isCubeTexture||x.mapping===A)?(void 0===u&&(u=new Ji(new $i(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:Qi(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:a,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&!1===x.isRenderTargetTexture?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,p===x&&m===x.version&&f===t.toneMapping||(u.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),u.layers.enableAll(),o.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(void 0===h&&(h=new Ji(new xr(2,2),new ir({name:"BackgroundMaterial",uniforms:Qi(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:s,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,!0===x.matrixAutoUpdate&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),p===x&&m===x.version&&f===t.toneMapping||(h.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),h.layers.enableAll(),o.unshift(h,h.geometry,h.material,0,0,null))}}}function Er(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||null!==s,o={},l=p(null);let c=l,h=!1;function u(e){return i.isWebGL2?t.bindVertexArray(e):s.bindVertexArrayOES(e)}function d(e){return i.isWebGL2?t.deleteVertexArray(e):s.deleteVertexArrayOES(e)}function p(t){const e=[],n=[],i=[];for(let t=0;t<r;t++)e[t]=0,n[t]=0,i[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:e,enabledAttributes:n,attributeDivisors:i,object:t,attributes:{},index:null}}function m(){const t=c.newAttributes;for(let e=0,n=t.length;e<n;e++)t[e]=0}function f(t){g(t,0)}function g(n,r){const s=c.newAttributes,a=c.enabledAttributes,o=c.attributeDivisors;if(s[n]=1,0===a[n]&&(t.enableVertexAttribArray(n),a[n]=1),o[n]!==r){(i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](n,r),o[n]=r}}function _(){const e=c.newAttributes,n=c.enabledAttributes;for(let i=0,r=n.length;i<r;i++)n[i]!==e[i]&&(t.disableVertexAttribArray(i),n[i]=0)}function v(e,n,i,r,s,a,o){!0===o?t.vertexAttribIPointer(e,n,i,s,a):t.vertexAttribPointer(e,n,i,r,s,a)}function x(){y(),h=!0,c!==l&&(c=l,u(c.object))}function y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(r,l,d,x,y){let M=!1;if(a){const e=function(e,n,r){const a=!0===r.wireframe;let l=o[e.id];void 0===l&&(l={},o[e.id]=l);let c=l[n.id];void 0===c&&(c={},l[n.id]=c);let h=c[a];void 0===h&&(h=p(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),c[a]=h);return h}(x,d,l);c!==e&&(c=e,u(c.object)),M=function(t,e,n,i){const r=c.attributes,s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){const n=r[e];let i=s[e];if(void 0===i&&("instanceMatrix"===e&&t.instanceMatrix&&(i=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(i=t.instanceColor)),void 0===n)return!0;if(n.attribute!==i)return!0;if(i&&n.data!==i.data)return!0;a++}}return c.attributesNum!==a||c.index!==i}(r,x,d,y),M&&function(t,e,n,i){const r={},s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){let n=s[e];void 0===n&&("instanceMatrix"===e&&t.instanceMatrix&&(n=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(n=t.instanceColor));const i={};i.attribute=n,n&&n.data&&(i.data=n.data),r[e]=i,a++}}c.attributes=r,c.attributesNum=a,c.index=i}(r,x,d,y)}else{const t=!0===l.wireframe;c.geometry===x.id&&c.program===d.id&&c.wireframe===t||(c.geometry=x.id,c.program=d.id,c.wireframe=t,M=!0)}null!==y&&n.update(y,t.ELEMENT_ARRAY_BUFFER),(M||h)&&(h=!1,function(r,s,a,o){if(!1===i.isWebGL2&&(r.isInstancedMesh||o.isInstancedBufferGeometry)&&null===e.get("ANGLE_instanced_arrays"))return;m();const l=o.attributes,c=a.getAttributes(),h=s.defaultAttributeValues;for(const e in c){const s=c[e];if(s.location>=0){let a=l[e];if(void 0===a&&("instanceMatrix"===e&&r.instanceMatrix&&(a=r.instanceMatrix),"instanceColor"===e&&r.instanceColor&&(a=r.instanceColor)),void 0!==a){const e=a.normalized,l=a.itemSize,c=n.get(a);if(void 0===c)continue;const h=c.buffer,u=c.type,d=c.bytesPerElement,p=!0===i.isWebGL2&&(u===t.INT||u===t.UNSIGNED_INT||a.gpuType===z);if(a.isInterleavedBufferAttribute){const n=a.data,i=n.stride,c=a.offset;if(n.isInstancedInterleavedBuffer){for(let t=0;t<s.locationSize;t++)g(s.location+t,n.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,i*d,(c+l/s.locationSize*t)*d,p)}else{if(a.isInstancedBufferAttribute){for(let t=0;t<s.locationSize;t++)g(s.location+t,a.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=a.meshPerAttribute*a.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,l*d,l/s.locationSize*t*d,p)}}else if(void 0!==h){const n=h[e];if(void 0!==n)switch(n.length){case 2:t.vertexAttrib2fv(s.location,n);break;case 3:t.vertexAttrib3fv(s.location,n);break;case 4:t.vertexAttrib4fv(s.location,n);break;default:t.vertexAttrib1fv(s.location,n)}}}}_()}(r,l,d,x),null!==y&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(y).buffer))},reset:x,resetDefaultState:y,dispose:function(){x();for(const t in o){const e=o[t];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t]}},releaseStatesOfGeometry:function(t){if(void 0===o[t.id])return;const e=o[t.id];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t.id]},releaseStatesOfProgram:function(t){for(const e in o){const n=o[e];if(void 0===n[t.id])continue;const i=n[t.id];for(const t in i)d(i[t].object),delete i[t];delete n[t.id]}},initAttributes:m,enableAttribute:f,disableUnusedAttributes:_}}function wr(t,e,n,i){const r=i.isWebGL2;let s;this.setMode=function(t){s=t},this.render=function(e,i){t.drawArrays(s,e,i),n.update(i,s,1)},this.renderInstances=function(i,a,o){if(0===o)return;let l,c;if(r)l=t,c="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",null===l)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[c](s,i,a,o),n.update(a,s,o)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const a=e.get("WEBGL_multi_draw");if(null===a)for(let e=0;e<r;e++)this.render(t[e],i[e]);else{a.multiDrawArraysWEBGL(s,t,0,i,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Ar(t,e,n){let i;function r(e){if("highp"===e){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const s="undefined"!=typeof WebGL2RenderingContext&&"WebGL2RenderingContext"===t.constructor.name;let a=void 0!==n.precision?n.precision:"highp";const o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);const l=s||e.has("WEBGL_draw_buffers"),c=!0===n.logarithmicDepthBuffer,h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(void 0!==i)return i;if(!0===e.has("EXT_texture_filter_anisotropic")){const n=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:f,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:v&&x,maxSamples:s?t.getParameter(t.MAX_SAMPLES):0}}function Rr(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new pr,o=new fe,l={value:null,needsUpdate:!1};function c(t,n,i,r){const s=null!==t?t.length:0;let c=null;if(0!==s){if(c=l.value,!0!==r||null===c){const e=i+4*s,r=n.matrixWorldInverse;o.getNormalMatrix(r),(null===c||c.length<e)&&(c=new Float32Array(e));for(let e=0,n=i;e!==s;++e,n+=4)a.copy(t[e]).applyMatrix4(r,o),a.normal.toArray(c,n),c[n+3]=a.constant}l.value=c,l.needsUpdate=!0}return e.numPlanes=s,e.numIntersection=0,c}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,e){const n=0!==t.length||e||0!==i||r;return r=e,i=t.length,n},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(t,e){n=c(t,e,0)},this.setState=function(a,o,h){const u=a.clippingPlanes,d=a.clipIntersection,p=a.clipShadows,m=t.get(a);if(!r||null===u||0===u.length||s&&!p)s?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0);e.numPlanes=i,e.numIntersection=0}();else{const t=s?0:i,e=4*t;let r=m.clippingState||null;l.value=r,r=c(u,o,e,h);for(let t=0;t!==e;++t)r[t]=n[t];m.clippingState=r,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=t}}}function Cr(t){let e=new WeakMap;function n(t,e){return e===E?t.mapping=b:e===w&&(t.mapping=T),t}function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping;if(s===E||s===w){if(e.has(r)){return n(e.get(r).texture,r.mapping)}{const s=r.image;if(s&&s.height>0){const a=new cr(s.height/2);return a.fromEquirectangularTexture(t,r),e.set(r,a),r.addEventListener("dispose",i),n(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}class Lr extends rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,s){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,s=n+t,a=i+e,o=i-e;if(null!==this.view&&this.view.enabled){const t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=t*this.view.offsetX,s=r+t*this.view.width,a-=e*this.view.offsetY,o=a-e*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}const Pr=[.125,.215,.35,.446,.526,.582],Ir=20,Ur=new Lr,Dr=new ci;let Nr=null,Or=0,Fr=0;const Br=(1+Math.sqrt(5))/2,zr=1/Br,Gr=[new We(1,1,1),new We(-1,1,1),new We(1,1,-1),new We(-1,1,-1),new We(0,Br,zr),new We(0,Br,-zr),new We(zr,0,Br),new We(-zr,0,Br),new We(Br,zr,0),new We(-Br,zr,0)];class Hr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){null===this._cubemapMaterial&&(this._cubemapMaterial=Xr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){null===this._equirectMaterial&&(this._equirectMaterial=Wr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),null!==this._cubemapMaterial&&this._cubemapMaterial.dispose(),null!==this._equirectMaterial&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){null!==this._blurMaterial&&this._blurMaterial.dispose(),null!==this._pingPongRenderTarget&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Or,Fr),t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===b||t.mapping===T?this._setSize(0===t.image.length?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:D,minFilter:D,generateMipmaps:!1,type:V,format:j,colorSpace:Ht,depthBuffer:!1},i=Vr(t,e,n);if(null===this._pingPongRenderTarget||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){null!==this._pingPongRenderTarget&&this._dispose(),this._pingPongRenderTarget=Vr(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(t){const e=[],n=[],i=[];let r=t;const s=t-4+1+Pr.length;for(let a=0;a<s;a++){const s=Math.pow(2,r);n.push(s);let o=1/s;a>t-4?o=Pr[a-t+4-1]:0===a&&(o=0),i.push(o);const l=1/(s-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,p=6,m=3,f=2,g=1,_=new Float32Array(m*p*d),v=new Float32Array(f*p*d),x=new Float32Array(g*p*d);for(let t=0;t<d;t++){const e=t%3*2/3-1,n=t>2?0:-1,i=[e,n,0,e+2/3,n,0,e+2/3,n+1,0,e,n,0,e+2/3,n+1,0,e,n+1,0];_.set(i,m*p*t),v.set(u,f*p*t);const r=[t,t,t,t,t,t];x.set(r,g*p*t)}const y=new Ii;y.setAttribute("position",new Mi(_,m)),y.setAttribute("uv",new Mi(v,f)),y.setAttribute("faceIndex",new Mi(x,g)),e.push(y),r>4&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}(i)),this._blurMaterial=function(t,e,n){const i=new Float32Array(Ir),r=new We(0,1,0),s=new ir({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1});return s}(i,t,e)}return i}_compileMaterial(t){const e=new Ji(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,i){const r=new sr(90,1,e,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Dr),l.toneMapping=p,l.autoClear=!1;const u=new pi({name:"PMREM.Background",side:a,depthWrite:!1,depthTest:!1}),d=new Ji(new $i,u);let m=!1;const f=t.background;f?f.isColor&&(u.color.copy(f),t.background=null,m=!0):(u.color.copy(Dr),m=!0);for(let e=0;e<6;e++){const n=e%3;0===n?(r.up.set(0,s[e],0),r.lookAt(o[e],0,0)):1===n?(r.up.set(0,0,s[e]),r.lookAt(0,o[e],0)):(r.up.set(0,s[e],0),r.lookAt(0,0,o[e]));const a=this._cubeSize;kr(i,n*a,e>2?a:0,a,a),l.setRenderTarget(i),m&&l.render(d,r),l.render(t,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===b||t.mapping===T;i?(null===this._cubemapMaterial&&(this._cubemapMaterial=Xr()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===t.isRenderTargetTexture?-1:1):null===this._equirectMaterial&&(this._equirectMaterial=Wr());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ji(this._lodPlanes[0],r);r.uniforms.envMap.value=t;const a=this._cubeSize;kr(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(s,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let e=1;e<this._lodPlanes.length;e++){const n=Math.sqrt(this._sigmas[e]*this._sigmas[e]-this._sigmas[e-1]*this._sigmas[e-1]),i=Gr[(e-1)%Gr.length];this._blur(t,e-1,e,n,i)}e.autoClear=n}_blur(t,e,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,i,"latitudinal",r),this._halfBlur(s,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,s,a){const o=this._renderer,l=this._blurMaterial;"latitudinal"!==s&&"longitudinal"!==s&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new Ji(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,p=r/d,m=isFinite(r)?1+Math.floor(3*p):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);const f=[];let g=0;for(let t=0;t<Ir;++t){const e=t/p,n=Math.exp(-e*e/2);f.push(n),0===t?g+=n:t<m&&(g+=2*n)}for(let t=0;t<f.length;t++)f[t]=f[t]/g;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value="latitudinal"===s,a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=d,h.mipInt.value=_-n;const v=this._sizeLods[i];kr(e,3*v*(i>_-4?i-_+4:0),4*(this._cubeSize-v),3*v,2*v),o.setRenderTarget(e),o.render(c,Ur)}}function Vr(t,e,n){const i=new Ge(t,e,n);return i.texture.mapping=A,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Wr(){return new ir({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function Xr(){return new ir({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function jr(){return"\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t"}function qr(t){let e=new WeakMap,n=null;function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping,a=s===E||s===w,o=s===b||s===T;if(a||o){if(r.isRenderTargetTexture&&!0===r.needsPMREMUpdate){r.needsPMREMUpdate=!1;let i=e.get(r);return null===n&&(n=new Hr(t)),i=a?n.fromEquirectangular(r,i):n.fromCubemap(r,i),e.set(r,i),i.texture}if(e.has(r))return e.get(r).texture;{const s=r.image;if(a&&s&&s.height>0||o&&s&&function(t){let e=0;const n=6;for(let i=0;i<n;i++)void 0!==t[i]&&e++;return e===n}(s)){null===n&&(n=new Hr(t));const s=a?n.fromEquirectangular(r):n.fromCubemap(r);return e.set(r,s),r.addEventListener("dispose",i),s.texture}return null}}}return r},dispose:function(){e=new WeakMap,null!==n&&(n.dispose(),n=null)}}}function Yr(t){const e={};function n(n){if(void 0!==e[n])return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(t){return null!==n(t)},init:function(t){t.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(t){const e=n(t);return null===e&&console.warn("THREE.WebGLRenderer: "+t+" extension not supported."),e}}}function Zr(t,e,n,i){const r={},s=new WeakMap;function a(t){const o=t.target;null!==o.index&&e.remove(o.index);for(const t in o.attributes)e.remove(o.attributes[t]);for(const t in o.morphAttributes){const n=o.morphAttributes[t];for(let t=0,i=n.length;t<i;t++)e.remove(n[t])}o.removeEventListener("dispose",a),delete r[o.id];const l=s.get(o);l&&(e.remove(l),s.delete(o)),i.releaseStatesOfGeometry(o),!0===o.isInstancedBufferGeometry&&delete o._maxInstanceCount,n.memory.geometries--}function o(t){const n=[],i=t.index,r=t.attributes.position;let a=0;if(null!==i){const t=i.array;a=i.version;for(let e=0,i=t.length;e<i;e+=3){const i=t[e+0],r=t[e+1],s=t[e+2];n.push(i,r,r,s,s,i)}}else{if(void 0===r)return;{const t=r.array;a=r.version;for(let e=0,i=t.length/3-1;e<i;e+=3){const t=e+0,i=e+1,r=e+2;n.push(t,i,i,r,r,t)}}}const o=new(_e(n)?bi:Si)(n,1);o.version=a;const l=s.get(t);l&&e.remove(l),s.set(t,o)}return{get:function(t,e){return!0===r[e.id]||(e.addEventListener("dispose",a),r[e.id]=!0,n.memory.geometries++),e},update:function(n){const i=n.attributes;for(const n in i)e.update(i[n],t.ARRAY_BUFFER);const r=n.morphAttributes;for(const n in r){const i=r[n];for(let n=0,r=i.length;n<r;n++)e.update(i[n],t.ARRAY_BUFFER)}},getWireframeAttribute:function(t){const e=s.get(t);if(e){const n=t.index;null!==n&&e.version<n.version&&o(t)}else o(t);return s.get(t)}}}function Jr(t,e,n,i){const r=i.isWebGL2;let s,a,o;this.setMode=function(t){s=t},this.setIndex=function(t){a=t.type,o=t.bytesPerElement},this.render=function(e,i){t.drawElements(s,i,a,e*o),n.update(i,s,1)},this.renderInstances=function(i,l,c){if(0===c)return;let h,u;if(r)h=t,u="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",null===h)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](s,l,a,i*o,c),n.update(l,s,c)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const l=e.get("WEBGL_multi_draw");if(null===l)for(let e=0;e<r;e++)this.render(t[e]/o,i[e]);else{l.multiDrawElementsWEBGL(s,i,0,a,t,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Kr(t){const e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function $r(t,e){return t[0]-e[0]}function Qr(t,e){return Math.abs(e[1])-Math.abs(t[1])}function ts(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,a=new Be,o=[];for(let t=0;t<8;t++)o[t]=[t,0];return{update:function(l,c,h){const u=l.morphTargetInfluences;if(!0===e.isWebGL2){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=void 0!==d?d.length:0;let m=s.get(c);if(void 0===m||m.count!==p){void 0!==m&&m.texture.dispose();const _=void 0!==c.morphAttributes.position,v=void 0!==c.morphAttributes.normal,x=void 0!==c.morphAttributes.color,y=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],S=c.morphAttributes.color||[];let b=0;!0===_&&(b=1),!0===v&&(b=2),!0===x&&(b=3);let T=c.attributes.position.count*b,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*E*4*p),A=new He(w,T,E,p);A.type=H,A.needsUpdate=!0;const R=4*b;for(let L=0;L<p;L++){const P=y[L],I=M[L],U=S[L],D=T*E*4*L;for(let N=0;N<P.count;N++){const O=N*R;!0===_&&(a.fromBufferAttribute(P,N),w[D+O+0]=a.x,w[D+O+1]=a.y,w[D+O+2]=a.z,w[D+O+3]=0),!0===v&&(a.fromBufferAttribute(I,N),w[D+O+4]=a.x,w[D+O+5]=a.y,w[D+O+6]=a.z,w[D+O+7]=0),!0===x&&(a.fromBufferAttribute(U,N),w[D+O+8]=a.x,w[D+O+9]=a.y,w[D+O+10]=a.z,w[D+O+11]=4===U.itemSize?a.w:1)}}function C(){A.dispose(),s.delete(c),c.removeEventListener("dispose",C)}m={count:p,texture:A,size:new me(T,E)},s.set(c,m),c.addEventListener("dispose",C)}let f=0;for(let F=0;F<u.length;F++)f+=u[F];const g=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(t,"morphTargetBaseInfluence",g),h.getUniforms().setValue(t,"morphTargetInfluences",u),h.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const B=void 0===u?0:u.length;let z=i[c.id];if(void 0===z||z.length!==B){z=[];for(let X=0;X<B;X++)z[X]=[X,0];i[c.id]=z}for(let j=0;j<B;j++){const q=z[j];q[0]=j,q[1]=u[j]}z.sort(Qr);for(let Y=0;Y<8;Y++)Y<B&&z[Y][1]?(o[Y][0]=z[Y][0],o[Y][1]=z[Y][1]):(o[Y][0]=Number.MAX_SAFE_INTEGER,o[Y][1]=0);o.sort($r);const G=c.morphAttributes.position,V=c.morphAttributes.normal;let k=0;for(let Z=0;Z<8;Z++){const J=o[Z],K=J[0],$=J[1];K!==Number.MAX_SAFE_INTEGER&&$?(G&&c.getAttribute("morphTarget"+Z)!==G[K]&&c.setAttribute("morphTarget"+Z,G[K]),V&&c.getAttribute("morphNormal"+Z)!==V[K]&&c.setAttribute("morphNormal"+Z,V[K]),r[Z]=$,k+=$):(G&&!0===c.hasAttribute("morphTarget"+Z)&&c.deleteAttribute("morphTarget"+Z),V&&!0===c.hasAttribute("morphNormal"+Z)&&c.deleteAttribute("morphNormal"+Z),r[Z]=0)}const W=c.morphTargetsRelative?1:1-k;h.getUniforms().setValue(t,"morphTargetBaseInfluence",W),h.getUniforms().setValue(t,"morphTargetInfluences",r)}}}}function es(t,e,n,i){let r=new WeakMap;function s(t){const e=t.target;e.removeEventListener("dispose",s),n.remove(e.instanceMatrix),null!==e.instanceColor&&n.remove(e.instanceColor)}return{update:function(a){const o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(!1===a.hasEventListener("dispose",s)&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),null!==a.instanceColor&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){const t=a.skeleton;r.get(t)!==o&&(t.update(),r.set(t,o))}return c},dispose:function(){r=new WeakMap}}}class ns extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){if((c=void 0!==c?c:q)!==q&&c!==Y)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&c===q&&(n=G),void 0===n&&c===Y&&(n=X),super(null,i,r,s,a,o,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=void 0!==a?a:P,this.minFilter=void 0!==o?o:P,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return null!==this.compareFunction&&(e.compareFunction=this.compareFunction),e}}const is=new Fe,rs=new ns(1,1);rs.compareFunction=515;const ss=new He,as=new Ve,os=new lr,ls=[],cs=[],hs=new Float32Array(16),us=new Float32Array(9),ds=new Float32Array(4);function ps(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=ls[r];if(void 0===s&&(s=new Float32Array(r),ls[r]=s),0!==e){i.toArray(s,0);for(let i=1,r=0;i!==e;++i)r+=n,t[i].toArray(s,r)}return s}function ms(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fs(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function gs(t,e){let n=cs[e];void 0===n&&(n=new Int32Array(e),cs[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function _s(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function vs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2fv(this.addr,e),fs(n,e)}}function xs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ms(n,e))return;t.uniform3fv(this.addr,e),fs(n,e)}}function ys(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4fv(this.addr,e),fs(n,e)}}function Ms(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;ds.set(i),t.uniformMatrix2fv(this.addr,!1,ds),fs(n,i)}}function Ss(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;us.set(i),t.uniformMatrix3fv(this.addr,!1,us),fs(n,i)}}function bs(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;hs.set(i),t.uniformMatrix4fv(this.addr,!1,hs),fs(n,i)}}function Ts(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Es(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2iv(this.addr,e),fs(n,e)}}function ws(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3iv(this.addr,e),fs(n,e)}}function As(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4iv(this.addr,e),fs(n,e)}}function Rs(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Cs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2uiv(this.addr,e),fs(n,e)}}function Ls(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3uiv(this.addr,e),fs(n,e)}}function Ps(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4uiv(this.addr,e),fs(n,e)}}function Is(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?rs:is;n.setTexture2D(e||s,r)}function Us(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||as,r)}function Ds(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||os,r)}function Ns(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ss,r)}function Os(t,e){t.uniform1fv(this.addr,e)}function Fs(t,e){const n=ps(e,this.size,2);t.uniform2fv(this.addr,n)}function Bs(t,e){const n=ps(e,this.size,3);t.uniform3fv(this.addr,n)}function zs(t,e){const n=ps(e,this.size,4);t.uniform4fv(this.addr,n)}function Gs(t,e){const n=ps(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Hs(t,e){const n=ps(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Vs(t,e){const n=ps(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ks(t,e){t.uniform1iv(this.addr,e)}function Ws(t,e){t.uniform2iv(this.addr,e)}function Xs(t,e){t.uniform3iv(this.addr,e)}function js(t,e){t.uniform4iv(this.addr,e)}function qs(t,e){t.uniform1uiv(this.addr,e)}function Ys(t,e){t.uniform2uiv(this.addr,e)}function Zs(t,e){t.uniform3uiv(this.addr,e)}function Js(t,e){t.uniform4uiv(this.addr,e)}function Ks(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2D(e[t]||is,s[t])}function $s(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture3D(e[t]||as,s[t])}function Qs(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTextureCube(e[t]||os,s[t])}function ta(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2DArray(e[t]||ss,s[t])}class ea{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(t){switch(t){case 5126:return _s;case 35664:return vs;case 35665:return xs;case 35666:return ys;case 35674:return Ms;case 35675:return Ss;case 35676:return bs;case 5124:case 35670:return Ts;case 35667:case 35671:return Es;case 35668:case 35672:return ws;case 35669:case 35673:return As;case 5125:return Rs;case 36294:return Cs;case 36295:return Ls;case 36296:return Ps;case 35678:case 36198:case 36298:case 36306:case 35682:return Is;case 35679:case 36299:case 36307:return Us;case 35680:case 36300:case 36308:case 36293:return Ds;case 36289:case 36303:case 36311:case 36292:return Ns}}(e.type)}}class na{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(t){switch(t){case 5126:return Os;case 35664:return Fs;case 35665:return Bs;case 35666:return zs;case 35674:return Gs;case 35675:return Hs;case 35676:return Vs;case 5124:case 35670:return ks;case 35667:case 35671:return Ws;case 35668:case 35672:return Xs;case 35669:case 35673:return js;case 5125:return qs;case 36294:return Ys;case 36295:return Zs;case 36296:return Js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ks;case 35679:case 36299:case 36307:return $s;case 35680:case 36300:case 36308:case 36293:return Qs;case 36289:case 36303:case 36311:case 36292:return ta}}(e.type)}}class ia{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const s=i[r];s.setValue(t,e[s.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function sa(t,e){t.seq.push(e),t.map[e.id]=e}function aa(t,e,n){const i=t.name,r=i.length;for(ra.lastIndex=0;;){const s=ra.exec(i),a=ra.lastIndex;let o=s[1];const l="]"===s[2],c=s[3];if(l&&(o|=0),void 0===c||"["===c&&a+2===r){sa(n,void 0===c?new ea(o,t,e):new na(o,t,e));break}{let t=n.map[o];void 0===t&&(t=new ia(o),sa(n,t)),n=t}}}class oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const n=t.getActiveUniform(e,i);aa(n,t.getUniformLocation(e,n.name),this)}}setValue(t,e,n,i){const r=this.map[e];void 0!==r&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];void 0!==i&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,s=e.length;r!==s;++r){const s=e[r],a=n[s.id];!1!==a.needsUpdate&&s.setValue(t,a.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function la(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const ca=37297;let ha=0;function ua(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&""===r)return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const i=parseInt(s[1]);return n.toUpperCase()+"\n\n"+r+"\n\n"+function(t,e){const n=t.split("\n"),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let t=r;t<s;t++){const r=t+1;i.push(`${r===e?">":" "} ${r}: ${n[t]}`)}return i.join("\n")}(t.getShaderSource(e),i)}return r}function da(t,e){const n=function(t){const e=Re.getPrimaries(Re.workingColorSpace),n=Re.getPrimaries(t);let i;switch(e===n?i="":e===qt&&n===jt?i="LinearDisplayP3ToLinearSRGB":e===jt&&n===qt&&(i="LinearSRGBToLinearDisplayP3"),t){case Ht:case kt:return[i,"LinearTransferOETF"];case Gt:case Vt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function pa(t,e){let n;switch(e){case m:n="Linear";break;case f:n="Reinhard";break;case g:n="OptimizedCineon";break;case _:n="ACESFilmic";break;case x:n="AgX";break;case v:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function ma(t){return""!==t}function fa(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ga(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _a=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(t){return t.replace(_a,ya)}const xa=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ya(t,e){let n=yr[e];if(void 0===n){const t=xa.get(e);if(void 0===t)throw new Error("Can not resolve #include <"+e+">");n=yr[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t)}return va(n)}const Ma=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sa(t){return t.replace(Ma,ba)}function ba(t,e,n,i){let r="";for(let t=parseInt(e);t<parseInt(n);t++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return r}function Ta(t){let e="precision "+t.precision+" float;\nprecision "+t.precision+" int;";return"highp"===t.precision?e+="\n#define HIGH_PRECISION":"mediump"===t.precision?e+="\n#define MEDIUM_PRECISION":"lowp"===t.precision&&(e+="\n#define LOW_PRECISION"),e}function Ea(t,e,s,a){const o=t.getContext(),l=s.defines;let c=s.vertexShader,m=s.fragmentShader;const f=function(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===n?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===i?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===r&&(e="SHADOWMAP_TYPE_VSM"),e}(s),g=function(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case b:case T:e="ENVMAP_TYPE_CUBE";break;case A:e="ENVMAP_TYPE_CUBE_UV"}return e}(s),_=function(t){let e="ENVMAP_MODE_REFLECTION";t.envMap&&t.envMapMode===T&&(e="ENVMAP_MODE_REFRACTION");return e}(s),v=function(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case h:e="ENVMAP_BLENDING_MULTIPLY";break;case u:e="ENVMAP_BLENDING_MIX";break;case d:e="ENVMAP_BLENDING_ADD"}return e}(s),x=function(t){const e=t.envMapCubeUVHeight;if(null===e)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}(s),y=s.isWebGL2?"":function(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||"physical"===t.shaderID?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ma).join("\n")}(s),M=function(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ma).join("\n")}(s),S=function(t){const e=[];for(const n in t){const i=t[n];!1!==i&&e.push("#define "+n+" "+i)}return e.join("\n")}(l),E=o.createProgram();let w,R,C=s.glslVersion?"#version "+s.glslVersion+"\n":"";s.isRawShaderMaterial?(w=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),w.length>0&&(w+="\n"),R=[y,"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),R.length>0&&(R+="\n")):(w=[Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+_:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&!1===s.flatShading?"#define USE_MORPHNORMALS":"",s.morphColors&&s.isWebGL2?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(ma).join("\n"),R=[y,Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+g:"",s.envMap?"#define "+_:"",s.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==p?"#define TONE_MAPPING":"",s.toneMapping!==p?yr.tonemapping_pars_fragment:"",s.toneMapping!==p?pa("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",yr.colorspace_pars_fragment,da("linearToOutputTexel",s.outputColorSpace),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"","\n"].filter(ma).join("\n")),c=va(c),c=fa(c,s),c=ga(c,s),m=va(m),m=fa(m,s),m=ga(m,s),c=Sa(c),m=Sa(m),s.isWebGL2&&!0!==s.isRawShaderMaterial&&(C="#version 300 es\n",w=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+w,R=["precision mediump sampler2DArray;","#define varying in",s.glslVersion===Jt?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion===Jt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+R);const L=C+w+c,P=C+R+m,I=la(o,o.VERTEX_SHADER,L),U=la(o,o.FRAGMENT_SHADER,P);function D(e){if(t.debug.checkShaderErrors){const n=o.getProgramInfoLog(E).trim(),i=o.getShaderInfoLog(I).trim(),r=o.getShaderInfoLog(U).trim();let s=!0,a=!0;if(!1===o.getProgramParameter(E,o.LINK_STATUS))if(s=!1,"function"==typeof t.debug.onShaderError)t.debug.onShaderError(o,E,I,U);else{const t=ua(o,I,"vertex"),e=ua(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+"\n\nProgram Info Log: "+n+"\n"+t+"\n"+e)}else""!==n?console.warn("THREE.WebGLProgram: Program Info Log:",n):""!==i&&""!==r||(a=!1);a&&(e.diagnostics={runnable:s,programLog:n,vertexShader:{log:i,prefix:w},fragmentShader:{log:r,prefix:R}})}o.deleteShader(I),o.deleteShader(U),N=new oa(o,E),O=function(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const i=t.getActiveAttrib(e,r),s=i.name;let a=1;i.type===t.FLOAT_MAT2&&(a=2),i.type===t.FLOAT_MAT3&&(a=3),i.type===t.FLOAT_MAT4&&(a=4),n[s]={type:i.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}(o,E)}let N,O;o.attachShader(E,I),o.attachShader(E,U),void 0!==s.index0AttributeName?o.bindAttribLocation(E,0,s.index0AttributeName):!0===s.morphTargets&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E),this.getUniforms=function(){return void 0===N&&D(this),N},this.getAttributes=function(){return void 0===O&&D(this),O};let F=!1===s.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===F&&(F=o.getProgramParameter(E,ca)),F},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=ha++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=U,this}let wa=0;class Aa{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return!1===s.has(i)&&(s.add(i),i.usedTimes++),!1===s.has(r)&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const t of e)t.usedTimes--,0===t.usedTimes&&this.shaderCache.delete(t.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return void 0===n&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return void 0===n&&(n=new Ra(t),e.set(t,n)),n}}class Ra{constructor(t){this.id=wa++,this.code=t,this.usedTimes=0}}function Ca(t,e,n,i,r,s,o){const l=new In,c=new Aa,h=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(t){return 0===t?"uv":`uv${t}`}return{getParameters:function(s,l,h,v,x){const y=v.fog,M=x.geometry,S=s.isMeshStandardMaterial?v.environment:null,b=(s.isMeshStandardMaterial?n:e).get(s.envMap||S),T=b&&b.mapping===A?b.image.height:null,E=g[s.type];null!==s.precision&&(f=r.getMaxPrecision(s.precision),f!==s.precision&&console.warn("THREE.WebGLProgram.getParameters:",s.precision,"not supported, using",f,"instead."));const w=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,R=void 0!==w?w.length:0;let C,L,P,I,U=0;if(void 0!==M.morphAttributes.position&&(U=1),void 0!==M.morphAttributes.normal&&(U=2),void 0!==M.morphAttributes.color&&(U=3),E){const t=Sr[E];C=t.vertexShader,L=t.fragmentShader}else C=s.vertexShader,L=s.fragmentShader,c.update(s),P=c.getVertexShaderID(s),I=c.getFragmentShaderID(s);const D=t.getRenderTarget(),N=!0===x.isInstancedMesh,O=!0===x.isBatchedMesh,F=!!s.map,B=!!s.matcap,z=!!b,G=!!s.aoMap,H=!!s.lightMap,V=!!s.bumpMap,k=!!s.normalMap,W=!!s.displacementMap,X=!!s.emissiveMap,j=!!s.metalnessMap,q=!!s.roughnessMap,Y=s.anisotropy>0,Z=s.clearcoat>0,J=s.iridescence>0,K=s.sheen>0,$=s.transmission>0,Q=Y&&!!s.anisotropyMap,tt=Z&&!!s.clearcoatMap,et=Z&&!!s.clearcoatNormalMap,nt=Z&&!!s.clearcoatRoughnessMap,it=J&&!!s.iridescenceMap,rt=J&&!!s.iridescenceThicknessMap,st=K&&!!s.sheenColorMap,at=K&&!!s.sheenRoughnessMap,ot=!!s.specularMap,lt=!!s.specularColorMap,ct=!!s.specularIntensityMap,ht=$&&!!s.transmissionMap,ut=$&&!!s.thicknessMap,dt=!!s.gradientMap,pt=!!s.alphaMap,mt=s.alphaTest>0,ft=!!s.alphaHash,gt=!!s.extensions,_t=!!M.attributes.uv1,vt=!!M.attributes.uv2,xt=!!M.attributes.uv3;let yt=p;return s.toneMapped&&(null!==D&&!0!==D.isXRRenderTarget||(yt=t.toneMapping)),{isWebGL2:u,shaderID:E,shaderType:s.type,shaderName:s.name,vertexShader:C,fragmentShader:L,defines:s.defines,customVertexShaderID:P,customFragmentShaderID:I,isRawShaderMaterial:!0===s.isRawShaderMaterial,glslVersion:s.glslVersion,precision:f,batching:O,instancing:N,instancingColor:N&&null!==x.instanceColor,supportsVertexTextures:m,outputColorSpace:null===D?t.outputColorSpace:!0===D.isXRRenderTarget?D.texture.colorSpace:Ht,map:F,matcap:B,envMap:z,envMapMode:z&&b.mapping,envMapCubeUVHeight:T,aoMap:G,lightMap:H,bumpMap:V,normalMap:k,displacementMap:m&&W,emissiveMap:X,normalMapObjectSpace:k&&1===s.normalMapType,normalMapTangentSpace:k&&0===s.normalMapType,metalnessMap:j,roughnessMap:q,anisotropy:Y,anisotropyMap:Q,clearcoat:Z,clearcoatMap:tt,clearcoatNormalMap:et,clearcoatRoughnessMap:nt,iridescence:J,iridescenceMap:it,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:st,sheenRoughnessMap:at,specularMap:ot,specularColorMap:lt,specularIntensityMap:ct,transmission:$,transmissionMap:ht,thicknessMap:ut,gradientMap:dt,opaque:!1===s.transparent&&1===s.blending,alphaMap:pt,alphaTest:mt,alphaHash:ft,combine:s.combine,mapUv:F&&_(s.map.channel),aoMapUv:G&&_(s.aoMap.channel),lightMapUv:H&&_(s.lightMap.channel),bumpMapUv:V&&_(s.bumpMap.channel),normalMapUv:k&&_(s.normalMap.channel),displacementMapUv:W&&_(s.displacementMap.channel),emissiveMapUv:X&&_(s.emissiveMap.channel),metalnessMapUv:j&&_(s.metalnessMap.channel),roughnessMapUv:q&&_(s.roughnessMap.channel),anisotropyMapUv:Q&&_(s.anisotropyMap.channel),clearcoatMapUv:tt&&_(s.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(s.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(s.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(s.iridescenceThicknessMap.channel),sheenColorMapUv:st&&_(s.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(s.sheenRoughnessMap.channel),specularMapUv:ot&&_(s.specularMap.channel),specularColorMapUv:lt&&_(s.specularColorMap.channel),specularIntensityMapUv:ct&&_(s.specularIntensityMap.channel),transmissionMapUv:ht&&_(s.transmissionMap.channel),thicknessMapUv:ut&&_(s.thicknessMap.channel),alphaMapUv:pt&&_(s.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(k||Y),vertexColors:s.vertexColors,vertexAlphas:!0===s.vertexColors&&!!M.attributes.color&&4===M.attributes.color.itemSize,vertexUv1s:_t,vertexUv2s:vt,vertexUv3s:xt,pointsUvs:!0===x.isPoints&&!!M.attributes.uv&&(F||pt),fog:!!y,useFog:!0===s.fog,fogExp2:y&&y.isFogExp2,flatShading:!0===s.flatShading,sizeAttenuation:!0===s.sizeAttenuation,logarithmicDepthBuffer:d,skinning:!0===x.isSkinnedMesh,morphTargets:void 0!==M.morphAttributes.position,morphNormals:void 0!==M.morphAttributes.normal,morphColors:void 0!==M.morphAttributes.color,morphTargetsCount:R,morphTextureStride:U,numDirLights:l.directional.length,numPointLights:l.point.length,numSpotLights:l.spot.length,numSpotLightMaps:l.spotLightMap.length,numRectAreaLights:l.rectArea.length,numHemiLights:l.hemi.length,numDirLightShadows:l.directionalShadowMap.length,numPointLightShadows:l.pointShadowMap.length,numSpotLightShadows:l.spotShadowMap.length,numSpotLightShadowsWithMaps:l.numSpotLightShadowsWithMaps,numLightProbes:l.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:s.dithering,shadowMapEnabled:t.shadowMap.enabled&&h.length>0,shadowMapType:t.shadowMap.type,toneMapping:yt,useLegacyLights:t._useLegacyLights,decodeVideoTexture:F&&!0===s.map.isVideoTexture&&Re.getTransfer(s.map.colorSpace)===Xt,premultipliedAlpha:s.premultipliedAlpha,doubleSided:2===s.side,flipSided:s.side===a,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionDerivatives:gt&&!0===s.extensions.derivatives,extensionFragDepth:gt&&!0===s.extensions.fragDepth,extensionDrawBuffers:gt&&!0===s.extensions.drawBuffers,extensionShaderTextureLOD:gt&&!0===s.extensions.shaderTextureLOD,extensionClipCullDistance:gt&&s.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()}},getProgramCacheKey:function(e){const n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),void 0!==e.defines)for(const t in e.defines)n.push(t),n.push(e.defines[t]);return!1===e.isRawShaderMaterial&&(!function(t,e){t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapCubeUVHeight),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.morphAttributeCount),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbes),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking)}(n,e),function(t,e){l.disableAll(),e.isWebGL2&&l.enable(0);e.supportsVertexTextures&&l.enable(1);e.instancing&&l.enable(2);e.instancingColor&&l.enable(3);e.matcap&&l.enable(4);e.envMap&&l.enable(5);e.normalMapObjectSpace&&l.enable(6);e.normalMapTangentSpace&&l.enable(7);e.clearcoat&&l.enable(8);e.iridescence&&l.enable(9);e.alphaTest&&l.enable(10);e.vertexColors&&l.enable(11);e.vertexAlphas&&l.enable(12);e.vertexUv1s&&l.enable(13);e.vertexUv2s&&l.enable(14);e.vertexUv3s&&l.enable(15);e.vertexTangents&&l.enable(16);e.anisotropy&&l.enable(17);e.alphaHash&&l.enable(18);e.batching&&l.enable(19);t.push(l.mask),l.disableAll(),e.fog&&l.enable(0);e.useFog&&l.enable(1);e.flatShading&&l.enable(2);e.logarithmicDepthBuffer&&l.enable(3);e.skinning&&l.enable(4);e.morphTargets&&l.enable(5);e.morphNormals&&l.enable(6);e.morphColors&&l.enable(7);e.premultipliedAlpha&&l.enable(8);e.shadowMapEnabled&&l.enable(9);e.useLegacyLights&&l.enable(10);e.doubleSided&&l.enable(11);e.flipSided&&l.enable(12);e.useDepthPacking&&l.enable(13);e.dithering&&l.enable(14);e.transmission&&l.enable(15);e.sheen&&l.enable(16);e.opaque&&l.enable(17);e.pointsUvs&&l.enable(18);e.decodeVideoTexture&&l.enable(19);t.push(l.mask)}(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()},getUniforms:function(t){const e=g[t.type];let n;if(e){const t=Sr[e];n=nr.clone(t.uniforms)}else n=t.uniforms;return n},acquireProgram:function(e,n){let i;for(let t=0,e=h.length;t<e;t++){const e=h[t];if(e.cacheKey===n){i=e,++i.usedTimes;break}}return void 0===i&&(i=new Ea(t,n,e,s),h.push(i)),i},releaseProgram:function(t){if(0==--t.usedTimes){const e=h.indexOf(t);h[e]=h[h.length-1],h.pop(),t.destroy()}},releaseShaderCache:function(t){c.remove(t)},programs:h,dispose:function(){c.dispose()}}}function La(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function Pa(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ia(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ua(){const t=[];let e=0;const n=[],i=[],r=[];function s(n,i,r,s,a,o){let l=t[e];return void 0===l?(l={id:n.id,object:n,geometry:i,material:r,groupOrder:s,renderOrder:n.renderOrder,z:a,group:o},t[e]=l):(l.id=n.id,l.object=n,l.geometry=i,l.material=r,l.groupOrder=s,l.renderOrder=n.renderOrder,l.z=a,l.group=o),e++,l}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.push(h):!0===a.transparent?r.push(h):n.push(h)},unshift:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.unshift(h):!0===a.transparent?r.unshift(h):n.unshift(h)},finish:function(){for(let n=e,i=t.length;n<i;n++){const e=t[n];if(null===e.id)break;e.id=null,e.object=null,e.geometry=null,e.material=null,e.group=null}},sort:function(t,e){n.length>1&&n.sort(t||Pa),i.length>1&&i.sort(e||Ia),r.length>1&&r.sort(e||Ia)}}}function Da(){let t=new WeakMap;return{get:function(e,n){const i=t.get(e);let r;return void 0===i?(r=new Ua,t.set(e,[r])):n>=i.length?(r=new Ua,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function Na(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new We,color:new ci};break;case"SpotLight":n={position:new We,direction:new We,color:new ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new We,color:new ci,distance:0,decay:0};break;case"HemisphereLight":n={direction:new We,skyColor:new ci,groundColor:new ci};break;case"RectAreaLight":n={color:new ci,position:new We,halfWidth:new We,halfHeight:new We}}return t[e.id]=n,n}}}let Oa=0;function Fa(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ba(t,e){const n=new Na,i=function(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let t=0;t<9;t++)r.probe.push(new We);const s=new We,a=new Mn,o=new Mn;return{setup:function(s,a){let o=0,l=0,c=0;for(let t=0;t<9;t++)r.probe[t].set(0,0,0);let h=0,u=0,d=0,p=0,m=0,f=0,g=0,_=0,v=0,x=0,y=0;s.sort(Fa);const M=!0===a?Math.PI:1;for(let t=0,e=s.length;t<e;t++){const e=s[t],a=e.color,S=e.intensity,b=e.distance,T=e.shadow&&e.shadow.map?e.shadow.map.texture:null;if(e.isAmbientLight)o+=a.r*S*M,l+=a.g*S*M,c+=a.b*S*M;else if(e.isLightProbe){for(let t=0;t<9;t++)r.probe[t].addScaledVector(e.sh.coefficients[t],S);y++}else if(e.isDirectionalLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.directionalShadow[h]=n,r.directionalShadowMap[h]=T,r.directionalShadowMatrix[h]=e.shadow.matrix,f++}r.directional[h]=t,h++}else if(e.isSpotLight){const t=n.get(e);t.position.setFromMatrixPosition(e.matrixWorld),t.color.copy(a).multiplyScalar(S*M),t.distance=b,t.coneCos=Math.cos(e.angle),t.penumbraCos=Math.cos(e.angle*(1-e.penumbra)),t.decay=e.decay,r.spot[d]=t;const s=e.shadow;if(e.map&&(r.spotLightMap[v]=e.map,v++,s.updateMatrices(e),e.castShadow&&x++),r.spotLightMatrix[d]=s.matrix,e.castShadow){const t=i.get(e);t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize=s.mapSize,r.spotShadow[d]=t,r.spotShadowMap[d]=T,_++}d++}else if(e.isRectAreaLight){const t=n.get(e);t.color.copy(a).multiplyScalar(S),t.halfWidth.set(.5*e.width,0,0),t.halfHeight.set(0,.5*e.height,0),r.rectArea[p]=t,p++}else if(e.isPointLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),t.distance=e.distance,t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,r.pointShadow[u]=n,r.pointShadowMap[u]=T,r.pointShadowMatrix[u]=e.shadow.matrix,g++}r.point[u]=t,u++}else if(e.isHemisphereLight){const t=n.get(e);t.skyColor.copy(e.color).multiplyScalar(S*M),t.groundColor.copy(e.groundColor).multiplyScalar(S*M),r.hemi[m]=t,m++}}p>0&&(e.isWebGL2?!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):!0===t.has("OES_texture_half_float_linear")?(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=o,r.ambient[1]=l,r.ambient[2]=c;const S=r.hash;S.directionalLength===h&&S.pointLength===u&&S.spotLength===d&&S.rectAreaLength===p&&S.hemiLength===m&&S.numDirectionalShadows===f&&S.numPointShadows===g&&S.numSpotShadows===_&&S.numSpotMaps===v&&S.numLightProbes===y||(r.directional.length=h,r.spot.length=d,r.rectArea.length=p,r.point.length=u,r.hemi.length=m,r.directionalShadow.length=f,r.directionalShadowMap.length=f,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=f,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=_+v-x,r.spotLightMap.length=v,r.numSpotLightShadowsWithMaps=x,r.numLightProbes=y,S.directionalLength=h,S.pointLength=u,S.spotLength=d,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=f,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=y,r.version=Oa++)},setupView:function(t,e){let n=0,i=0,l=0,c=0,h=0;const u=e.matrixWorldInverse;for(let e=0,d=t.length;e<d;e++){const d=t[e];if(d.isDirectionalLight){const t=r.directional[n];t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),n++}else if(d.isSpotLight){const t=r.spot[l];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),l++}else if(d.isRectAreaLight){const t=r.rectArea[c];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),o.identity(),a.copy(d.matrixWorld),a.premultiply(u),o.extractRotation(a),t.halfWidth.set(.5*d.width,0,0),t.halfHeight.set(0,.5*d.height,0),t.halfWidth.applyMatrix4(o),t.halfHeight.applyMatrix4(o),c++}else if(d.isPointLight){const t=r.point[i];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),i++}else if(d.isHemisphereLight){const t=r.hemi[h];t.direction.setFromMatrixPosition(d.matrixWorld),t.direction.transformDirection(u),h++}}},state:r}}function za(t,e){const n=new Ba(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(t){n.setup(i,t)},setupLightsView:function(t){n.setupView(i,t)},pushLight:function(t){i.push(t)},pushShadow:function(t){r.push(t)}}}function Ga(t,e){let n=new WeakMap;return{get:function(i,r=0){const s=n.get(i);let a;return void 0===s?(a=new za(t,e),n.set(i,[a])):r>=s.length?(a=new za(t,e),s.push(a)):a=s[r],a},dispose:function(){n=new WeakMap}}}class Ha extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Va extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ka(t,e,i){let o=new gr;const l=new me,c=new me,h=new Be,u=new Ha({depthPacking:3201}),d=new Va,p={},m=i.maxTextureSize,f={[s]:a,[a]:s,2:2},g=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"}),_=g.clone();_.defines.HORIZONTAL_PASS=1;const v=new Ii;v.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ji(v,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n;let M=this.type;function S(n,i){const r=e.update(x);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),null===n.mapPass&&(n.mapPass=new Ge(l.x,l.y)),g.uniforms.shadow_pass.value=n.map.texture,g.uniforms.resolution.value=n.mapSize,g.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(i,null,r,g,x,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(i,null,r,_,x,null)}function b(e,n,i,s){let a=null;const o=!0===i.isPointLight?e.customDistanceMaterial:e.customDepthMaterial;if(void 0!==o)a=o;else if(a=!0===i.isPointLight?d:u,t.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&0!==n.clippingPlanes.length||n.displacementMap&&0!==n.displacementScale||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){const t=a.uuid,e=n.uuid;let i=p[t];void 0===i&&(i={},p[t]=i);let r=i[e];void 0===r&&(r=a.clone(),i[e]=r,n.addEventListener("dispose",E)),a=r}if(a.visible=n.visible,a.wireframe=n.wireframe,a.side=s===r?null!==n.shadowSide?n.shadowSide:n.side:null!==n.shadowSide?n.shadowSide:f[n.side],a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===i.isPointLight&&!0===a.isMeshDistanceMaterial){t.properties.get(a).light=i}return a}function T(n,i,s,a,l){if(!1===n.visible)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&l===r)&&(!n.frustumCulled||o.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,n.matrixWorld);const r=e.update(n),o=n.material;if(Array.isArray(o)){const e=r.groups;for(let c=0,h=e.length;c<h;c++){const h=e[c],u=o[h.materialIndex];if(u&&u.visible){const e=b(n,u,a,l);n.onBeforeShadow(t,n,i,s,r,e,h),t.renderBufferDirect(s,null,r,e,n,h),n.onAfterShadow(t,n,i,s,r,e,h)}}}else if(o.visible){const e=b(n,o,a,l);n.onBeforeShadow(t,n,i,s,r,e,null),t.renderBufferDirect(s,null,r,e,n,null),n.onAfterShadow(t,n,i,s,r,e,null)}}const c=n.children;for(let t=0,e=c.length;t<e;t++)T(c[t],i,s,a,l)}function E(t){t.target.removeEventListener("dispose",E);for(const e in p){const n=p[e],i=t.target.uuid;if(i in n){n[i].dispose(),delete n[i]}}}this.render=function(e,n,i){if(!1===y.enabled)return;if(!1===y.autoUpdate&&!1===y.needsUpdate)return;if(0===e.length)return;const s=t.getRenderTarget(),a=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);const p=M!==r&&this.type===r,f=M===r&&this.type!==r;for(let s=0,a=e.length;s<a;s++){const a=e[s],u=a.shadow;if(void 0===u){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(!1===u.autoUpdate&&!1===u.needsUpdate)continue;l.copy(u.mapSize);const g=u.getFrameExtents();if(l.multiply(g),c.copy(u.mapSize),(l.x>m||l.y>m)&&(l.x>m&&(c.x=Math.floor(m/g.x),l.x=c.x*g.x,u.mapSize.x=c.x),l.y>m&&(c.y=Math.floor(m/g.y),l.y=c.y*g.y,u.mapSize.y=c.y)),null===u.map||!0===p||!0===f){const t=this.type!==r?{minFilter:P,magFilter:P}:{};null!==u.map&&u.map.dispose(),u.map=new Ge(l.x,l.y,t),u.map.texture.name=a.name+".shadowMap",u.camera.updateProjectionMatrix()}t.setRenderTarget(u.map),t.clear();const _=u.getViewportCount();for(let t=0;t<_;t++){const e=u.getViewport(t);h.set(c.x*e.x,c.y*e.y,c.x*e.z,c.y*e.w),d.viewport(h),u.updateMatrices(a,t),o=u.getFrustum(),T(n,i,u.camera,a,this.type)}!0!==u.isPointLightShadow&&this.type===r&&S(u,i),u.needsUpdate=!1}M=this.type,y.needsUpdate=!1,t.setRenderTarget(s,a,u)}}function Wa(t,e,n){const i=n.isWebGL2;const r=new function(){let e=!1;const n=new Be;let i=null;const r=new Be(0,0,0,0);return{setMask:function(n){i===n||e||(t.colorMask(n,n,n,n),i=n)},setLocked:function(t){e=t},setClear:function(e,i,s,a,o){!0===o&&(e*=a,i*=a,s*=a),n.set(e,i,s,a),!1===r.equals(n)&&(t.clearColor(e,i,s,a),r.copy(n))},reset:function(){e=!1,i=null,r.set(-1,0,0,0)}}},s=new function(){let e=!1,n=null,i=null,r=null;return{setTest:function(e){e?j(t.DEPTH_TEST):q(t.DEPTH_TEST)},setMask:function(i){n===i||e||(t.depthMask(i),n=i)},setFunc:function(e){if(i!==e){switch(e){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:default:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL)}i=e}},setLocked:function(t){e=t},setClear:function(e){r!==e&&(t.clearDepth(e),r=e)},reset:function(){e=!1,n=null,i=null,r=null}}},h=new function(){let e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null;return{setTest:function(n){e||(n?j(t.STENCIL_TEST):q(t.STENCIL_TEST))},setMask:function(i){n===i||e||(t.stencilMask(i),n=i)},setFunc:function(e,n,a){i===e&&r===n&&s===a||(t.stencilFunc(e,n,a),i=e,r=n,s=a)},setOp:function(e,n,i){a===e&&o===n&&l===i||(t.stencilOp(e,n,i),a=e,o=n,l=i)},setLocked:function(t){e=t},setClear:function(e){c!==e&&(t.clearStencil(e),c=e)},reset:function(){e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null}}},u=new WeakMap,d=new WeakMap;let p={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null;const D=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,O=0;const F=t.getParameter(t.VERSION);-1!==F.indexOf("WebGL")?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=O>=1):-1!==F.indexOf("OpenGL ES")&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=O>=2);let B=null,z={};const G=t.getParameter(t.SCISSOR_BOX),H=t.getParameter(t.VIEWPORT),V=(new Be).fromArray(G),k=(new Be).fromArray(H);function W(e,n,r,s){const a=new Uint8Array(4),o=t.createTexture();t.bindTexture(e,o),t.texParameteri(e,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(e,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let o=0;o<r;o++)!i||e!==t.TEXTURE_3D&&e!==t.TEXTURE_2D_ARRAY?t.texImage2D(n+o,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,a):t.texImage3D(n,0,t.RGBA,1,1,s,0,t.RGBA,t.UNSIGNED_BYTE,a);return o}const X={};function j(e){!0!==p[e]&&(t.enable(e),p[e]=!0)}function q(e){!1!==p[e]&&(t.disable(e),p[e]=!1)}X[t.TEXTURE_2D]=W(t.TEXTURE_2D,t.TEXTURE_2D,1),X[t.TEXTURE_CUBE_MAP]=W(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(X[t.TEXTURE_2D_ARRAY]=W(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),X[t.TEXTURE_3D]=W(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),h.setClear(0),j(t.DEPTH_TEST),s.setFunc(3),K(!1),$(1),j(t.CULL_FACE),J(0);const Y={[o]:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};if(i)Y[103]=t.MIN,Y[104]=t.MAX;else{const t=e.get("EXT_blend_minmax");null!==t&&(Y[103]=t.MIN_EXT,Y[104]=t.MAX_EXT)}const Z={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,[l]:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,[c]:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function J(e,n,i,r,s,a,l,c,h,u){if(0!==e){if(!1===v&&(j(t.BLEND),v=!0),5===e)s=s||n,a=a||i,l=l||r,n===y&&s===b||(t.blendEquationSeparate(Y[n],Y[s]),y=n,b=s),i===M&&r===S&&a===T&&l===E||(t.blendFuncSeparate(Z[i],Z[r],Z[a],Z[l]),M=i,S=r,T=a,E=l),!1!==c.equals(w)&&h===A||(t.blendColor(c.r,c.g,c.b,h),w.copy(c),A=h),x=e,R=!1;else if(e!==x||u!==R){if(y===o&&b===o||(t.blendEquation(t.FUNC_ADD),y=o,b=o),u)switch(e){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}M=null,S=null,T=null,E=null,w.set(0,0,0),A=0,x=e,R=u}}else!0===v&&(q(t.BLEND),v=!1)}function K(e){C!==e&&(e?t.frontFace(t.CW):t.frontFace(t.CCW),C=e)}function $(e){0!==e?(j(t.CULL_FACE),e!==L&&(1===e?t.cullFace(t.BACK):2===e?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):q(t.CULL_FACE),L=e}function Q(e,n,i){e?(j(t.POLYGON_OFFSET_FILL),I===n&&U===i||(t.polygonOffset(n,i),I=n,U=i)):q(t.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:h},enable:j,disable:q,bindFramebuffer:function(e,n){return m[e]!==n&&(t.bindFramebuffer(e,n),m[e]=n,i&&(e===t.DRAW_FRAMEBUFFER&&(m[t.FRAMEBUFFER]=n),e===t.FRAMEBUFFER&&(m[t.DRAW_FRAMEBUFFER]=n)),!0)},drawBuffers:function(i,r){let s=g,a=!1;if(i)if(s=f.get(r),void 0===s&&(s=[],f.set(r,s)),i.isWebGLMultipleRenderTargets){const e=i.texture;if(s.length!==e.length||s[0]!==t.COLOR_ATTACHMENT0){for(let n=0,i=e.length;n<i;n++)s[n]=t.COLOR_ATTACHMENT0+n;s.length=e.length,a=!0}}else s[0]!==t.COLOR_ATTACHMENT0&&(s[0]=t.COLOR_ATTACHMENT0,a=!0);else s[0]!==t.BACK&&(s[0]=t.BACK,a=!0);a&&(n.isWebGL2?t.drawBuffers(s):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(s))},useProgram:function(e){return _!==e&&(t.useProgram(e),_=e,!0)},setBlending:J,setMaterial:function(e,n){2===e.side?q(t.CULL_FACE):j(t.CULL_FACE);let i=e.side===a;n&&(i=!i),K(i),1===e.blending&&!1===e.transparent?J(0):J(e.blending,e.blendEquation,e.blendSrc,e.blendDst,e.blendEquationAlpha,e.blendSrcAlpha,e.blendDstAlpha,e.blendColor,e.blendAlpha,e.premultipliedAlpha),s.setFunc(e.depthFunc),s.setTest(e.depthTest),s.setMask(e.depthWrite),r.setMask(e.colorWrite);const o=e.stencilWrite;h.setTest(o),o&&(h.setMask(e.stencilWriteMask),h.setFunc(e.stencilFunc,e.stencilRef,e.stencilFuncMask),h.setOp(e.stencilFail,e.stencilZFail,e.stencilZPass)),Q(e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits),!0===e.alphaToCoverage?j(t.SAMPLE_ALPHA_TO_COVERAGE):q(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:$,setLineWidth:function(e){e!==P&&(N&&t.lineWidth(e),P=e)},setPolygonOffset:Q,setScissorTest:function(e){e?j(t.SCISSOR_TEST):q(t.SCISSOR_TEST)},activeTexture:function(e){void 0===e&&(e=t.TEXTURE0+D-1),B!==e&&(t.activeTexture(e),B=e)},bindTexture:function(e,n,i){void 0===i&&(i=null===B?t.TEXTURE0+D-1:B);let r=z[i];void 0===r&&(r={type:void 0,texture:void 0},z[i]=r),r.type===e&&r.texture===n||(B!==i&&(t.activeTexture(i),B=i),t.bindTexture(e,n||X[e]),r.type=e,r.texture=n)},unbindTexture:function(){const e=z[B];void 0!==e&&void 0!==e.type&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexImage3D:function(){try{t.compressedTexImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},updateUBOMapping:function(e,n){let i=d.get(n);void 0===i&&(i=new WeakMap,d.set(n,i));let r=i.get(e);void 0===r&&(r=t.getUniformBlockIndex(n,e.name),i.set(e,r))},uniformBlockBinding:function(e,n){const i=d.get(n).get(e);u.get(n)!==i&&(t.uniformBlockBinding(n,i,e.__bindingPointIndex),u.set(n,i))},texStorage2D:function(){try{t.texStorage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texStorage3D:function(){try{t.texStorage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage2D:function(){try{t.texSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage3D:function(){try{t.texSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===V.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),V.copy(e))},viewport:function(e){!1===k.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),k.copy(e))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),!0===i&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},B=null,z={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null,V.set(0,0,t.canvas.width,t.canvas.height),k.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),h.reset()}}}function Xa(t,e,n,i,r,s,a){const o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c="undefined"!=typeof navigator&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(t){}function m(t,e){return p?new OffscreenCanvas(t,e):ye("canvas")}function f(t,e,n,i){let r=1;if((t.width>i||t.height>i)&&(r=i/Math.max(t.width,t.height)),r<1||!0===e){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const i=e?he:Math.floor,s=i(r*t.width),a=i(r*t.height);void 0===u&&(u=m(s,a));const o=n?m(s,a):u;o.width=s,o.height=a;return o.getContext("2d").drawImage(t,0,0,s,a),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+s+"x"+a+")."),o}return"data"in t&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+")."),t}return t}function g(t){return ce(t.width)&&ce(t.height)}function _(t,e){return t.generateMipmaps&&e&&t.minFilter!==P&&t.minFilter!==D}function v(e){t.generateMipmap(e)}function x(n,i,r,s,a=!1){if(!1===o)return i;if(null!==n){if(void 0!==t[n])return t[n];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+n+"'")}let l=i;if(i===t.RED&&(r===t.FLOAT&&(l=t.R32F),r===t.HALF_FLOAT&&(l=t.R16F),r===t.UNSIGNED_BYTE&&(l=t.R8)),i===t.RED_INTEGER&&(r===t.UNSIGNED_BYTE&&(l=t.R8UI),r===t.UNSIGNED_SHORT&&(l=t.R16UI),r===t.UNSIGNED_INT&&(l=t.R32UI),r===t.BYTE&&(l=t.R8I),r===t.SHORT&&(l=t.R16I),r===t.INT&&(l=t.R32I)),i===t.RG&&(r===t.FLOAT&&(l=t.RG32F),r===t.HALF_FLOAT&&(l=t.RG16F),r===t.UNSIGNED_BYTE&&(l=t.RG8)),i===t.RGBA){const e=a?Wt:Re.getTransfer(s);r===t.FLOAT&&(l=t.RGBA32F),r===t.HALF_FLOAT&&(l=t.RGBA16F),r===t.UNSIGNED_BYTE&&(l=e===Xt?t.SRGB8_ALPHA8:t.RGBA8),r===t.UNSIGNED_SHORT_4_4_4_4&&(l=t.RGBA4),r===t.UNSIGNED_SHORT_5_5_5_1&&(l=t.RGB5_A1)}return l!==t.R16F&&l!==t.R32F&&l!==t.RG16F&&l!==t.RG32F&&l!==t.RGBA16F&&l!==t.RGBA32F||e.get("EXT_color_buffer_float"),l}function y(t,e,n){return!0===_(t,n)||t.isFramebufferTexture&&t.minFilter!==P&&t.minFilter!==D?Math.log2(Math.max(e.width,e.height))+1:void 0!==t.mipmaps&&t.mipmaps.length>0?t.mipmaps.length:t.isCompressedTexture&&Array.isArray(t.image)?e.mipmaps.length:1}function M(e){return e===P||e===I||e===U?t.NEAREST:t.LINEAR}function S(t){const e=t.target;e.removeEventListener("dispose",S),function(t){const e=i.get(t);if(void 0===e.__webglInit)return;const n=t.source,r=d.get(n);if(r){const i=r[e.__cacheKey];i.usedTimes--,0===i.usedTimes&&T(t),0===Object.keys(r).length&&d.delete(n)}i.remove(t)}(e),e.isVideoTexture&&h.delete(e)}function b(e){const n=e.target;n.removeEventListener("dispose",b),function(e){const n=e.texture,r=i.get(e),s=i.get(n);void 0!==s.__webglTexture&&(t.deleteTexture(s.__webglTexture),a.memory.textures--);e.depthTexture&&e.depthTexture.dispose();if(e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(r.__webglFramebuffer[e]))for(let n=0;n<r.__webglFramebuffer[e].length;n++)t.deleteFramebuffer(r.__webglFramebuffer[e][n]);else t.deleteFramebuffer(r.__webglFramebuffer[e]);r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer[e])}else{if(Array.isArray(r.__webglFramebuffer))for(let e=0;e<r.__webglFramebuffer.length;e++)t.deleteFramebuffer(r.__webglFramebuffer[e]);else t.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&t.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let e=0;e<r.__webglColorRenderbuffer.length;e++)r.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(r.__webglColorRenderbuffer[e]);r.__webglDepthRenderbuffer&&t.deleteRenderbuffer(r.__webglDepthRenderbuffer)}if(e.isWebGLMultipleRenderTargets)for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);r.__webglTexture&&(t.deleteTexture(r.__webglTexture),a.memory.textures--),i.remove(n[e])}i.remove(n),i.remove(e)}(n)}function T(e){const n=i.get(e);t.deleteTexture(n.__webglTexture);const r=e.source;delete d.get(r)[n.__cacheKey],a.memory.textures--}let E=0;function w(e,r){const s=i.get(e);if(e.isVideoTexture&&function(t){const e=a.render.frame;h.get(t)!==e&&(h.set(t,e),t.update())}(e),!1===e.isRenderTargetTexture&&e.version>0&&s.__version!==e.version){const t=e.image;if(null===t)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(!1!==t.complete)return void J(s,e,r);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(t.TEXTURE_2D,s.__webglTexture,t.TEXTURE0+r)}const A={[R]:t.REPEAT,[C]:t.CLAMP_TO_EDGE,[L]:t.MIRRORED_REPEAT},z={[P]:t.NEAREST,[I]:t.NEAREST_MIPMAP_NEAREST,[U]:t.NEAREST_MIPMAP_LINEAR,[D]:t.LINEAR,[N]:t.LINEAR_MIPMAP_NEAREST,[O]:t.LINEAR_MIPMAP_LINEAR},k={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function W(n,s,a){if(a?(t.texParameteri(n,t.TEXTURE_WRAP_S,A[s.wrapS]),t.texParameteri(n,t.TEXTURE_WRAP_T,A[s.wrapT]),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,A[s.wrapR]),t.texParameteri(n,t.TEXTURE_MAG_FILTER,z[s.magFilter]),t.texParameteri(n,t.TEXTURE_MIN_FILTER,z[s.minFilter])):(t.texParameteri(n,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(n,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),s.wrapS===C&&s.wrapT===C||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(n,t.TEXTURE_MAG_FILTER,M(s.magFilter)),t.texParameteri(n,t.TEXTURE_MIN_FILTER,M(s.minFilter)),s.minFilter!==P&&s.minFilter!==D&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),s.compareFunction&&(t.texParameteri(n,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(n,t.TEXTURE_COMPARE_FUNC,k[s.compareFunction])),!0===e.has("EXT_texture_filter_anisotropic")){const a=e.get("EXT_texture_filter_anisotropic");if(s.magFilter===P)return;if(s.minFilter!==U&&s.minFilter!==O)return;if(s.type===H&&!1===e.has("OES_texture_float_linear"))return;if(!1===o&&s.type===V&&!1===e.has("OES_texture_half_float_linear"))return;(s.anisotropy>1||i.get(s).__currentAnisotropy)&&(t.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy)}}function Z(e,n){let i=!1;void 0===e.__webglInit&&(e.__webglInit=!0,n.addEventListener("dispose",S));const r=n.source;let s=d.get(r);void 0===s&&(s={},d.set(r,s));const o=function(t){const e=[];return e.push(t.wrapS),e.push(t.wrapT),e.push(t.wrapR||0),e.push(t.magFilter),e.push(t.minFilter),e.push(t.anisotropy),e.push(t.internalFormat),e.push(t.format),e.push(t.type),e.push(t.generateMipmaps),e.push(t.premultiplyAlpha),e.push(t.flipY),e.push(t.unpackAlignment),e.push(t.colorSpace),e.join()}(n);if(o!==e.__cacheKey){void 0===s[o]&&(s[o]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,i=!0),s[o].usedTimes++;const r=s[e.__cacheKey];void 0!==r&&(s[e.__cacheKey].usedTimes--,0===r.usedTimes&&T(n)),e.__cacheKey=o,e.__webglTexture=s[o].texture}return i}function J(e,a,l){let c=t.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=t.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=t.TEXTURE_3D);const h=Z(e,a),u=a.source;n.bindTexture(c,e.__webglTexture,t.TEXTURE0+l);const d=i.get(u);if(u.version!==d.__version||!0===h){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),p=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);const m=function(t){return!o&&(t.wrapS!==C||t.wrapT!==C||t.minFilter!==P&&t.minFilter!==D)}(a)&&!1===g(a.image);let M=f(a.image,m,!1,r.maxTextureSize);M=nt(a,M);const S=g(M)||o,b=s.convert(a.format,a.colorSpace);let T,E=s.convert(a.type),w=x(a.internalFormat,b,E,a.colorSpace,a.isVideoTexture);W(c,a,S);const A=a.mipmaps,R=o&&!0!==a.isVideoTexture&&w!==at,L=void 0===d.__version||!0===h,I=y(a,M,S);if(a.isDepthTexture)w=t.DEPTH_COMPONENT,o?w=a.type===H?t.DEPTH_COMPONENT32F:a.type===G?t.DEPTH_COMPONENT24:a.type===X?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT16:a.type===H&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),a.format===q&&w===t.DEPTH_COMPONENT&&a.type!==B&&a.type!==G&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),a.type=G,E=s.convert(a.type)),a.format===Y&&w===t.DEPTH_COMPONENT&&(w=t.DEPTH_STENCIL,a.type!==X&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),a.type=X,E=s.convert(a.type))),L&&(R?n.texStorage2D(t.TEXTURE_2D,1,w,M.width,M.height):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,null));else if(a.isDataTexture)if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,b,E,M.data)):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,M.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){R&&L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,A[0].width,A[0].height,M.depth);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,T.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,T.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,E,T.data):n.texImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,b,E,T.data)}else{R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,T.data):n.compressedTexImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data)}else if(a.isDataArrayTexture)R?(L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isData3DTexture)R?(L&&n.texStorage3D(t.TEXTURE_3D,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_3D,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isFramebufferTexture){if(L)if(R)n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height);else{let e=M.width,i=M.height;for(let r=0;r<I;r++)n.texImage2D(t.TEXTURE_2D,r,w,e,i,0,b,E,null),e>>=1,i>>=1}}else if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,b,E,T):n.texImage2D(t.TEXTURE_2D,e,w,b,E,T);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,b,E,M)):n.texImage2D(t.TEXTURE_2D,0,w,b,E,M);_(a,S)&&v(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}function K(e,r,a,o,c,h){const u=s.convert(a.format,a.colorSpace),d=s.convert(a.type),p=x(a.internalFormat,u,d,a.colorSpace);if(!i.get(r).__hasExternalTextures){const e=Math.max(1,r.width>>h),i=Math.max(1,r.height>>h);c===t.TEXTURE_3D||c===t.TEXTURE_2D_ARRAY?n.texImage3D(c,h,p,e,i,r.depth,0,u,d,null):n.texImage2D(c,h,p,e,i,0,u,d,null)}n.bindFramebuffer(t.FRAMEBUFFER,e),et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,0,tt(r)):(c===t.TEXTURE_2D||c>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,h),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $(e,n,i){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer&&!n.stencilBuffer){let r=!0===o?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(i||et(n)){const e=n.depthTexture;e&&e.isDepthTexture&&(e.type===H?r=t.DEPTH_COMPONENT32F:e.type===G&&(r=t.DEPTH_COMPONENT24));const i=tt(n);et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,i,r,n.width,n.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,i,r,n.width,n.height)}else t.renderbufferStorage(t.RENDERBUFFER,r,n.width,n.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e)}else if(n.depthBuffer&&n.stencilBuffer){const r=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,e)}else{const e=!0===n.isWebGLMultipleRenderTargets?n.texture:[n.texture];for(let r=0;r<e.length;r++){const a=e[r],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),h=x(a.internalFormat,o,c,a.colorSpace),u=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,u,h,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,u,h,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,h,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Q(e){const r=i.get(e),s=!0===e.isWebGLCubeRenderTarget;if(e.depthTexture&&!r.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");!function(e,r){if(r&&r.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,e),!r.depthTexture||!r.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(r.depthTexture).__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),w(r.depthTexture,0);const s=i.get(r.depthTexture).__webglTexture,a=tt(r);if(r.depthTexture.format===q)et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0);else{if(r.depthTexture.format!==Y)throw new Error("Unknown depthTexture format");et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0)}}(r.__webglFramebuffer,e)}else if(s){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]=t.createRenderbuffer(),$(r.__webglDepthbuffer[i],e,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer=t.createRenderbuffer(),$(r.__webglDepthbuffer,e,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function tt(t){return Math.min(r.maxSamples,t.samples)}function et(t){const n=i.get(t);return o&&t.samples>0&&!0===e.has("WEBGL_multisampled_render_to_texture")&&!1!==n.__useRenderToTexture}function nt(t,n){const i=t.colorSpace,r=t.format,s=t.type;return!0===t.isCompressedTexture||!0===t.isVideoTexture||t.format===Kt||i!==Ht&&i!==zt&&(Re.getTransfer(i)===Xt?!1===o?!0===e.has("EXT_sRGB")&&r===j?(t.format=Kt,t.minFilter=D,t.generateMipmaps=!1):n=Ie.sRGBToLinear(n):r===j&&s===F||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",i)),n}this.allocateTextureUnit=function(){const t=E;return t>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+r.maxTextures),E+=1,t},this.resetTextureUnits=function(){E=0},this.setTexture2D=w,this.setTexture2DArray=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_2D_ARRAY,s.__webglTexture,t.TEXTURE0+r)},this.setTexture3D=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_3D,s.__webglTexture,t.TEXTURE0+r)},this.setTextureCube=function(e,a){const l=i.get(e);e.version>0&&l.__version!==e.version?function(e,a,l){if(6!==a.image.length)return;const c=Z(e,a),h=a.source;n.bindTexture(t.TEXTURE_CUBE_MAP,e.__webglTexture,t.TEXTURE0+l);const u=i.get(h);if(h.version!==u.__version||!0===c){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),d=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);const p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,M=[];for(let t=0;t<6;t++)M[t]=p||m?m?a.image[t].image:a.image[t]:f(a.image[t],!1,!0,r.maxCubemapSize),M[t]=nt(a,M[t]);const S=M[0],b=g(S)||o,T=s.convert(a.format,a.colorSpace),E=s.convert(a.type),w=x(a.internalFormat,T,E,a.colorSpace),A=o&&!0!==a.isVideoTexture,R=void 0===u.__version||!0===c;let C,L=y(a,S,b);if(W(t.TEXTURE_CUBE_MAP,a,b),p){A&&R&&n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,S.width,S.height);for(let e=0;e<6;e++){C=M[e].mipmaps;for(let i=0;i<C.length;i++){const r=C[i];a.format!==j?null!==T?A?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,r.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,r.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,T,E,r.data)}}}else{C=a.mipmaps,A&&R&&(C.length>0&&L++,n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,M[0].width,M[0].height));for(let e=0;e<6;e++)if(m){A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,M[e].width,M[e].height,T,E,M[e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,M[e].width,M[e].height,0,T,E,M[e].data);for(let i=0;i<C.length;i++){const r=C[i].image[e].image;A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,r.width,r.height,0,T,E,r.data)}}else{A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,T,E,M[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,T,E,M[e]);for(let i=0;i<C.length;i++){const r=C[i];A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,T,E,r.image[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,T,E,r.image[e])}}}_(a,b)&&v(t.TEXTURE_CUBE_MAP),u.__version=h.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}(l,e,a):n.bindTexture(t.TEXTURE_CUBE_MAP,l.__webglTexture,t.TEXTURE0+a)},this.rebindTextures=function(e,n,r){const s=i.get(e);void 0!==n&&K(s.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),void 0!==r&&Q(e)},this.setupRenderTarget=function(e){const l=e.texture,c=i.get(e),h=i.get(l);e.addEventListener("dispose",b),!0!==e.isWebGLMultipleRenderTargets&&(void 0===h.__webglTexture&&(h.__webglTexture=t.createTexture()),h.__version=l.version,a.memory.textures++);const u=!0===e.isWebGLCubeRenderTarget,d=!0===e.isWebGLMultipleRenderTargets,p=g(e)||o;if(u){c.__webglFramebuffer=[];for(let e=0;e<6;e++)if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer[e]=[];for(let n=0;n<l.mipmaps.length;n++)c.__webglFramebuffer[e][n]=t.createFramebuffer()}else c.__webglFramebuffer[e]=t.createFramebuffer()}else{if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer=[];for(let e=0;e<l.mipmaps.length;e++)c.__webglFramebuffer[e]=t.createFramebuffer()}else c.__webglFramebuffer=t.createFramebuffer();if(d)if(r.drawBuffers){const n=e.texture;for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);void 0===r.__webglTexture&&(r.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&e.samples>0&&!1===et(e)){const i=d?l:[l];c.__webglMultisampledFramebuffer=t.createFramebuffer(),c.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let n=0;n<i.length;n++){const r=i[n];c.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,c.__webglColorRenderbuffer[n]);const a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),l=x(r.internalFormat,a,o,r.colorSpace,!0===e.isXRRenderTarget),h=tt(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,h,l,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,c.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(c.__webglDepthRenderbuffer=t.createRenderbuffer(),$(c.__webglDepthRenderbuffer,e,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(u){n.bindTexture(t.TEXTURE_CUBE_MAP,h.__webglTexture),W(t.TEXTURE_CUBE_MAP,l,p);for(let n=0;n<6;n++)if(o&&l.mipmaps&&l.mipmaps.length>0)for(let i=0;i<l.mipmaps.length;i++)K(c.__webglFramebuffer[n][i],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(l,p)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){const r=e.texture;for(let s=0,a=r.length;s<a;s++){const a=r[s],o=i.get(a);n.bindTexture(t.TEXTURE_2D,o.__webglTexture),W(t.TEXTURE_2D,a,p),K(c.__webglFramebuffer,e,a,t.COLOR_ATTACHMENT0+s,t.TEXTURE_2D,0),_(a,p)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let i=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o?i=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(i,h.__webglTexture),W(i,l,p),o&&l.mipmaps&&l.mipmaps.length>0)for(let n=0;n<l.mipmaps.length;n++)K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,i,n);else K(c.__webglFramebuffer,e,l,t.COLOR_ATTACHMENT0,i,0);_(l,p)&&v(i),n.unbindTexture()}e.depthBuffer&&Q(e)},this.updateRenderTargetMipmap=function(e){const r=g(e)||o,s=!0===e.isWebGLMultipleRenderTargets?e.texture:[e.texture];for(let a=0,o=s.length;a<o;a++){const o=s[a];if(_(o,r)){const r=e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,s=i.get(o).__webglTexture;n.bindTexture(r,s),v(r),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(o&&e.samples>0&&!1===et(e)){const r=e.isWebGLMultipleRenderTargets?e.texture:[e.texture],s=e.width,a=e.height;let o=t.COLOR_BUFFER_BIT;const l=[],h=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,u=i.get(e),d=!0===e.isWebGLMultipleRenderTargets;if(d)for(let e=0;e<r.length;e++)n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<r.length;n++){l.push(t.COLOR_ATTACHMENT0+n),e.depthBuffer&&l.push(h);const p=void 0!==u.__ignoreDepthValues&&u.__ignoreDepthValues;if(!1===p&&(e.depthBuffer&&(o|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&(o|=t.STENCIL_BUFFER_BIT)),d&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,u.__webglColorRenderbuffer[n]),!0===p&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[h]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[h])),d){const e=i.get(r[n]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,s,a,0,0,s,a,o,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,l)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<r.length;e++){n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,u.__webglColorRenderbuffer[e]);const s=i.get(r[e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,s,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=K,this.useMultisampledRTT=et}function ja(t,e,n){const i=n.isWebGL2;return{convert:function(n,r=""){let s;const a=Re.getTransfer(r);if(n===F)return t.UNSIGNED_BYTE;if(n===k)return t.UNSIGNED_SHORT_4_4_4_4;if(n===W)return t.UNSIGNED_SHORT_5_5_5_1;if(1010===n)return t.BYTE;if(1011===n)return t.SHORT;if(n===B)return t.UNSIGNED_SHORT;if(n===z)return t.INT;if(n===G)return t.UNSIGNED_INT;if(n===H)return t.FLOAT;if(n===V)return i?t.HALF_FLOAT:(s=e.get("OES_texture_half_float"),null!==s?s.HALF_FLOAT_OES:null);if(1021===n)return t.ALPHA;if(n===j)return t.RGBA;if(1024===n)return t.LUMINANCE;if(1025===n)return t.LUMINANCE_ALPHA;if(n===q)return t.DEPTH_COMPONENT;if(n===Y)return t.DEPTH_STENCIL;if(n===Kt)return s=e.get("EXT_sRGB"),null!==s?s.SRGB_ALPHA_EXT:null;if(1028===n)return t.RED;if(n===Z)return t.RED_INTEGER;if(1030===n)return t.RG;if(n===J)return t.RG_INTEGER;if(n===K)return t.RGBA_INTEGER;if(n===$||n===Q||n===tt||n===et)if(a===Xt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),null===s)return null;if(n===$)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),null===s)return null;if(n===$)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===nt||n===it||n===rt||n===st){if(s=e.get("WEBGL_compressed_texture_pvrtc"),null===s)return null;if(n===nt)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===it)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rt)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===st)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===at)return s=e.get("WEBGL_compressed_texture_etc1"),null!==s?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===ot||n===lt){if(s=e.get("WEBGL_compressed_texture_etc"),null===s)return null;if(n===ot)return a===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(n===ct||n===ht||n===ut||n===dt||n===pt||n===mt||n===ft||n===gt||n===_t||n===vt||n===xt||n===yt||n===Mt||n===St){if(s=e.get("WEBGL_compressed_texture_astc"),null===s)return null;if(n===ct)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ht)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ut)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ft)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_t)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===St)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===bt||n===Tt||n===Et){if(s=e.get("EXT_texture_compression_bptc"),null===s)return null;if(n===bt)return a===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tt)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Et)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(36283===n||n===wt||n===At||n===Rt){if(s=e.get("EXT_texture_compression_rgtc"),null===s)return null;if(n===bt)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wt)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===At)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rt)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===X?i?t.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),null!==s?s.UNSIGNED_INT_24_8_WEBGL:null):void 0!==t[n]?t[n]:null}}}class qa extends sr{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ya extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Za={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new We,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new We),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new We,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new We),this._grip}dispatchEvent(t){return null!==this._targetRay&&this._targetRay.dispatchEvent(t),null!==this._grip&&this._grip.dispatchEvent(t),null!==this._hand&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&"visible-blurred"!==e.session.visibilityState){if(l&&t.hand){s=!0;for(const i of t.hand.values()){const t=e.getJointPose(i,n),r=this._getHandJoint(l,i);null!==t&&(r.matrix.fromArray(t.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,r.jointRadius=t.radius),r.visible=null!==t}const i=l.joints["index-finger-tip"],r=l.joints["thumb-tip"],a=i.position.distanceTo(r.position),o=.02,c=.005;l.inputState.pinching&&a>o+c?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&a<=o-c&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else null!==o&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),null!==r&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));null!==a&&(i=e.getPose(t.targetRaySpace,n),null===i&&null!==r&&(i=r),null!==i&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Za)))}return null!==a&&(a.visible=null!==i),null!==o&&(o.visible=null!==r),null!==l&&(l.visible=null!==s),this}_getHandJoint(t,e){if(void 0===t.joints[e.jointName]){const n=new Ya;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ka extends te{constructor(t,e){super();const n=this;let i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null;const m=e.getContextAttributes();let f=null,g=null;const _=[],v=[],x=new me;let y=null;const M=new sr;M.layers.enable(1),M.viewport=new Be;const S=new sr;S.layers.enable(2),S.viewport=new Be;const b=[M,S],T=new qa;T.layers.enable(1),T.layers.enable(2);let E=null,w=null;function A(t){const e=v.indexOf(t.inputSource);if(-1===e)return;const n=_[e];void 0!==n&&(n.update(t.inputSource,t.frame,l||s),n.dispatchEvent({type:t.type,data:t.inputSource}))}function R(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",C);for(let t=0;t<_.length;t++){const e=v[t];null!==e&&(v[t]=null,_[t].disconnect(e))}E=null,w=null,t.setRenderTarget(f),d=null,u=null,h=null,i=null,g=null,D.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function C(t){for(let e=0;e<t.removed.length;e++){const n=t.removed[e],i=v.indexOf(n);i>=0&&(v[i]=null,_[i].disconnect(n))}for(let e=0;e<t.added.length;e++){const n=t.added[e];let i=v.indexOf(n);if(-1===i){for(let t=0;t<_.length;t++){if(t>=v.length){v.push(n),i=t;break}if(null===v[t]){v[t]=n,i=t;break}}if(-1===i)break}const r=_[i];r&&r.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getTargetRaySpace()},this.getControllerGrip=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getGripSpace()},this.getHand=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getHandSpace()},this.setFramebufferScaleFactor=function(t){r=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){a=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(t){l=t},this.getBaseLayer=function(){return null!==u?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(c){if(i=c,null!==i){if(f=t.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",R),i.addEventListener("inputsourceschange",C),!0!==m.xrCompatible&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),void 0===i.renderState.layers||!1===t.capabilities.isWebGL2){const n={antialias:void 0!==i.renderState.layers||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,n),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Ge(d.framebufferWidth,d.framebufferHeight,{format:j,type:F,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,s=null,a=null;m.depth&&(a=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,n=m.stencil?Y:q,s=m.stencil?X:G);const o={colorFormat:e.RGBA8,depthFormat:a,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(o),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),g=new Ge(u.textureWidth,u.textureHeight,{format:j,type:F,depthTexture:new ns(u.textureWidth,u.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});t.properties.get(g).__ignoreDepthValues=u.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),D.setContext(i),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(null!==i)return i.environmentBlendMode};const L=new We,P=new We;function I(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(null===i)return;T.near=S.near=M.near=t.near,T.far=S.far=M.far=t.far,E===T.near&&w===T.far||(i.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,w=T.far);const e=t.parent,n=T.cameras;I(T,e);for(let t=0;t<n.length;t++)I(n[t],e);2===n.length?function(t,e,n){L.setFromMatrixPosition(e.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);const i=L.distanceTo(P),r=e.projectionMatrix.elements,s=n.projectionMatrix.elements,a=r[14]/(r[10]-1),o=r[14]/(r[10]+1),l=(r[9]+1)/r[5],c=(r[9]-1)/r[5],h=(r[8]-1)/r[0],u=(s[8]+1)/s[0],d=a*h,p=a*u,m=i/(-h+u),f=m*-h;e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(f),t.translateZ(m),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert();const g=a+m,_=o+m,v=d-f,x=p+(i-f),y=l*o/_*g,M=c*o/_*g;t.projectionMatrix.makePerspective(v,x,y,M,g,_),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}(T,M,S):T.projectionMatrix.copy(M.projectionMatrix),function(t,e,n){null===n?t.matrix.copy(e.matrixWorld):(t.matrix.copy(n.matrixWorld),t.matrix.invert(),t.matrix.multiply(e.matrixWorld));t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(e.projectionMatrix),t.projectionMatrixInverse.copy(e.projectionMatrixInverse),t.isPerspectiveCamera&&(t.fov=2*re*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1)}(t,T,e)},this.getCamera=function(){return T},this.getFoveation=function(){if(null!==u||null!==d)return o},this.setFoveation=function(t){o=t,null!==u&&(u.fixedFoveation=t),null!==d&&void 0!==d.fixedFoveation&&(d.fixedFoveation=t)};let U=null;const D=new _r;D.setAnimationLoop((function(e,i){if(c=i.getViewerPose(l||s),p=i,null!==c){const e=c.views;null!==d&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let n=!1;e.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let i=0;i<e.length;i++){const r=e[i];let s=null;if(null!==d)s=d.getViewport(r);else{const e=h.getViewSubImage(u,r);s=e.viewport,0===i&&(t.setRenderTargetTextures(g,e.colorTexture,u.ignoreDepthValues?void 0:e.depthStencilTexture),t.setRenderTarget(g))}let a=b[i];void 0===a&&(a=new sr,a.layers.enable(i),a.viewport=new Be,b[i]=a),a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(r.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(s.x,s.y,s.width,s.height),0===i&&(T.matrix.copy(a.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),!0===n&&T.cameras.push(a)}}for(let t=0;t<_.length;t++){const e=v[t],n=_[t];null!==e&&void 0!==n&&n.update(e,i,l||s)}U&&U(e,i),i.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:i}),p=null})),this.setAnimationLoop=function(t){U=t},this.dispose=function(){}}}function $a(t,e){function n(t,e){!0===t.matrixAutoUpdate&&t.updateMatrix(),e.value.copy(t.matrix)}function i(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,n(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,n(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,n(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===a&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,n(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===a&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,n(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,n(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);const s=e.get(r).envMap;if(s&&(i.envMap.value=s,i.flipEnvMap.value=s.isCubeTexture&&!1===s.isRenderTargetTexture?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;const e=!0===t._useLegacyLights?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*e,n(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(e,n){n.color.getRGB(e.fogColor.value,er(t)),n.isFog?(e.fogNear.value=n.near,e.fogFar.value=n.far):n.isFogExp2&&(e.fogDensity.value=n.density)},refreshMaterialUniforms:function(t,r,s,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(t,r):r.isMeshToonMaterial?(i(t,r),function(t,e){e.gradientMap&&(t.gradientMap.value=e.gradientMap)}(t,r)):r.isMeshPhongMaterial?(i(t,r),function(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4)}(t,r)):r.isMeshStandardMaterial?(i(t,r),function(t,i){t.metalness.value=i.metalness,i.metalnessMap&&(t.metalnessMap.value=i.metalnessMap,n(i.metalnessMap,t.metalnessMapTransform));t.roughness.value=i.roughness,i.roughnessMap&&(t.roughnessMap.value=i.roughnessMap,n(i.roughnessMap,t.roughnessMapTransform));const r=e.get(i).envMap;r&&(t.envMapIntensity.value=i.envMapIntensity)}(t,r),r.isMeshPhysicalMaterial&&function(t,e,i){t.ior.value=e.ior,e.sheen>0&&(t.sheenColor.value.copy(e.sheenColor).multiplyScalar(e.sheen),t.sheenRoughness.value=e.sheenRoughness,e.sheenColorMap&&(t.sheenColorMap.value=e.sheenColorMap,n(e.sheenColorMap,t.sheenColorMapTransform)),e.sheenRoughnessMap&&(t.sheenRoughnessMap.value=e.sheenRoughnessMap,n(e.sheenRoughnessMap,t.sheenRoughnessMapTransform)));e.clearcoat>0&&(t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.clearcoatMap&&(t.clearcoatMap.value=e.clearcoatMap,n(e.clearcoatMap,t.clearcoatMapTransform)),e.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=e.clearcoatRoughnessMap,n(e.clearcoatRoughnessMap,t.clearcoatRoughnessMapTransform)),e.clearcoatNormalMap&&(t.clearcoatNormalMap.value=e.clearcoatNormalMap,n(e.clearcoatNormalMap,t.clearcoatNormalMapTransform),t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),e.side===a&&t.clearcoatNormalScale.value.negate()));e.iridescence>0&&(t.iridescence.value=e.iridescence,t.iridescenceIOR.value=e.iridescenceIOR,t.iridescenceThicknessMinimum.value=e.iridescenceThicknessRange[0],t.iridescenceThicknessMaximum.value=e.iridescenceThicknessRange[1],e.iridescenceMap&&(t.iridescenceMap.value=e.iridescenceMap,n(e.iridescenceMap,t.iridescenceMapTransform)),e.iridescenceThicknessMap&&(t.iridescenceThicknessMap.value=e.iridescenceThicknessMap,n(e.iridescenceThicknessMap,t.iridescenceThicknessMapTransform)));e.transmission>0&&(t.transmission.value=e.transmission,t.transmissionSamplerMap.value=i.texture,t.transmissionSamplerSize.value.set(i.width,i.height),e.transmissionMap&&(t.transmissionMap.value=e.transmissionMap,n(e.transmissionMap,t.transmissionMapTransform)),t.thickness.value=e.thickness,e.thicknessMap&&(t.thicknessMap.value=e.thicknessMap,n(e.thicknessMap,t.thicknessMapTransform)),t.attenuationDistance.value=e.attenuationDistance,t.attenuationColor.value.copy(e.attenuationColor));e.anisotropy>0&&(t.anisotropyVector.value.set(e.anisotropy*Math.cos(e.anisotropyRotation),e.anisotropy*Math.sin(e.anisotropyRotation)),e.anisotropyMap&&(t.anisotropyMap.value=e.anisotropyMap,n(e.anisotropyMap,t.anisotropyMapTransform)));t.specularIntensity.value=e.specularIntensity,t.specularColor.value.copy(e.specularColor),e.specularColorMap&&(t.specularColorMap.value=e.specularColorMap,n(e.specularColorMap,t.specularColorMapTransform));e.specularIntensityMap&&(t.specularIntensityMap.value=e.specularIntensityMap,n(e.specularIntensityMap,t.specularIntensityMapTransform))}(t,r,l)):r.isMeshMatcapMaterial?(i(t,r),function(t,e){e.matcap&&(t.matcap.value=e.matcap)}(t,r)):r.isMeshDepthMaterial?i(t,r):r.isMeshDistanceMaterial?(i(t,r),function(t,n){const i=e.get(n).light;t.referencePosition.value.setFromMatrixPosition(i.matrixWorld),t.nearDistance.value=i.shadow.camera.near,t.farDistance.value=i.shadow.camera.far}(t,r)):r.isMeshNormalMaterial?i(t,r):r.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform))}(t,r),r.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(t,r)):r.isPointsMaterial?function(t,e,i,r){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*i,t.scale.value=.5*r,e.map&&(t.map.value=e.map,n(e.map,t.uvTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r,s,o):r.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r):r.isShadowMaterial?(t.color.value.copy(r.color),t.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Qa(t,e,n,i){let r={},s={},a=[];const o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(t,e,n,i){const r=t.value,s=e+"_"+n;if(void 0===i[s])return i[s]="number"==typeof r||"boolean"==typeof r?r:r.clone(),!0;{const t=i[s];if("number"==typeof r||"boolean"==typeof r){if(t!==r)return i[s]=r,!0}else if(!1===t.equals(r))return t.copy(r),!0}return!1}function c(t){const e={boundary:0,storage:0};return"number"==typeof t||"boolean"==typeof t?(e.boundary=4,e.storage=4):t.isVector2?(e.boundary=8,e.storage=8):t.isVector3||t.isColor?(e.boundary=16,e.storage=12):t.isVector4?(e.boundary=16,e.storage=16):t.isMatrix3?(e.boundary=48,e.storage=48):t.isMatrix4?(e.boundary=64,e.storage=64):t.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",t),e}function h(e){const n=e.target;n.removeEventListener("dispose",h);const i=a.indexOf(n.__bindingPointIndex);a.splice(i,1),t.deleteBuffer(r[n.id]),delete r[n.id],delete s[n.id]}return{bind:function(t,e){const n=e.program;i.uniformBlockBinding(t,n)},update:function(n,u){let d=r[n.id];void 0===d&&(!function(t){const e=t.uniforms;let n=0;const i=16;for(let t=0,r=e.length;t<r;t++){const r=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0,e=r.length;t<e;t++){const e=r[t],s=Array.isArray(e.value)?e.value:[e.value];for(let t=0,r=s.length;t<r;t++){const r=c(s[t]),a=n%i;0!==a&&i-a<r.boundary&&(n+=i-a),e.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),e.__offset=n,n+=r.storage}}}const r=n%i;r>0&&(n+=i-r);t.__size=n,t.__cache={}}(n),d=function(e){const n=function(){for(let t=0;t<o;t++)if(-1===a.indexOf(t))return a.push(t),t;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();e.__bindingPointIndex=n;const i=t.createBuffer(),r=e.__size,s=e.usage;return t.bindBuffer(t.UNIFORM_BUFFER,i),t.bufferData(t.UNIFORM_BUFFER,r,s),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,n,i),i}(n),r[n.id]=d,n.addEventListener("dispose",h));const p=u.program;i.updateUBOMapping(n,p);const m=e.render.frame;s[n.id]!==m&&(!function(e){const n=r[e.id],i=e.uniforms,s=e.__cache;t.bindBuffer(t.UNIFORM_BUFFER,n);for(let e=0,n=i.length;e<n;e++){const n=Array.isArray(i[e])?i[e]:[i[e]];for(let i=0,r=n.length;i<r;i++){const r=n[i];if(!0===l(r,e,i,s)){const e=r.__offset,n=Array.isArray(r.value)?r.value:[r.value];let i=0;for(let s=0;s<n.length;s++){const a=n[s],o=c(a);"number"==typeof a||"boolean"==typeof a?(r.__data[0]=a,t.bufferSubData(t.UNIFORM_BUFFER,e+i,r.__data)):a.isMatrix3?(r.__data[0]=a.elements[0],r.__data[1]=a.elements[1],r.__data[2]=a.elements[2],r.__data[3]=0,r.__data[4]=a.elements[3],r.__data[5]=a.elements[4],r.__data[6]=a.elements[5],r.__data[7]=0,r.__data[8]=a.elements[6],r.__data[9]=a.elements[7],r.__data[10]=a.elements[8],r.__data[11]=0):(a.toArray(r.__data,i),i+=o.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,e,r.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}(n),s[n.id]=m)},dispose:function(){for(const e in r)t.deleteBuffer(r[e]);a=[],r={},s={}}}}class to{constructor(t={}){const{canvas:n=Me(),context:i=null,depth:r=!0,stencil:o=!0,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1}=t;let f;this.isWebGLRenderer=!0,f=null!==i?i.getContextAttributes().alpha:l;const g=new Uint32Array(4),_=new Int32Array(4);let v=null,x=null;const y=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=p,this.toneMappingExposure=1;const S=this;let b=!1,T=0,E=0,w=null,A=-1,R=null;const C=new Be,L=new Be;let P=null;const I=new ci(0);let U=0,D=n.width,N=n.height,z=1,q=null,Y=null;const $=new Be(0,0,D,N),Q=new Be(0,0,D,N);let tt=!1;const et=new gr;let nt=!1,it=!1,rt=null;const st=new Mn,at=new me,ot=new We,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ct(){return null===w?z:1}let ht,ut,dt,pt,mt,ft,gt,_t,vt,xt,yt,Mt,St,bt,Tt,Et,wt,At,Rt,Ct,Lt,Pt,It,Ut,Dt=i;function Nt(t,e){for(let i=0;i<t.length;i++){const r=t[i],s=n.getContext(r,e);if(null!==s)return s}return null}try{const t={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${e}`),n.addEventListener("webglcontextlost",Bt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",Vt,!1),null===Dt){const e=["webgl2","webgl","experimental-webgl"];if(!0===S.isWebGL1Renderer&&e.shift(),Dt=Nt(e,t),null===Dt)throw Nt(e)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}"undefined"!=typeof WebGLRenderingContext&&Dt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),void 0===Dt.getShaderPrecisionFormat&&(Dt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}function Ot(){ht=new Yr(Dt),ut=new Ar(Dt,ht,t),ht.init(ut),Pt=new ja(Dt,ht,ut),dt=new Wa(Dt,ht,ut),pt=new Kr(Dt),mt=new La,ft=new Xa(Dt,ht,dt,mt,ut,Pt,pt),gt=new Cr(S),_t=new qr(S),vt=new vr(Dt,ut),It=new Er(Dt,ht,vt,ut),xt=new Zr(Dt,vt,pt,It),yt=new es(Dt,xt,vt,pt),Rt=new ts(Dt,ut,ft),Et=new Rr(mt),Mt=new Ca(S,gt,_t,ht,ut,It,Et),St=new $a(S,mt),bt=new Da,Tt=new Ga(ht,ut),At=new Tr(S,gt,_t,dt,yt,f,h),wt=new ka(S,yt,ut),Ut=new Qa(Dt,pt,ut,dt),Ct=new wr(Dt,ht,pt,ut),Lt=new Jr(Dt,ht,pt,ut),pt.programs=Mt.programs,S.capabilities=ut,S.extensions=ht,S.properties=mt,S.renderLists=bt,S.shadowMap=wt,S.state=dt,S.info=pt}Ot();const Ft=new Ka(S,Dt);function Bt(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const t=pt.autoReset,e=wt.enabled,n=wt.autoUpdate,i=wt.needsUpdate,r=wt.type;Ot(),pt.autoReset=t,wt.enabled=e,wt.autoUpdate=n,wt.needsUpdate=i,wt.type=r}function Vt(t){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",t.statusMessage)}function kt(t){const e=t.target;e.removeEventListener("dispose",kt),function(t){(function(t){const e=mt.get(t).programs;void 0!==e&&(e.forEach((function(t){Mt.releaseProgram(t)})),t.isShaderMaterial&&Mt.releaseShaderCache(t))})(t),mt.remove(t)}(e)}function Wt(t,e,n){!0===t.transparent&&2===t.side&&!1===t.forceSinglePass?(t.side=a,t.needsUpdate=!0,Qt(t,e,n),t.side=s,t.needsUpdate=!0,Qt(t,e,n),t.side=2):Qt(t,e,n)}this.xr=Ft,this.getContext=function(){return Dt},this.getContextAttributes=function(){return Dt.getContextAttributes()},this.forceContextLoss=function(){const t=ht.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){const t=ht.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(t){void 0!==t&&(z=t,this.setSize(D,N,!1))},this.getSize=function(t){return t.set(D,N)},this.setSize=function(t,e,i=!0){Ft.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(D=t,N=e,n.width=Math.floor(t*z),n.height=Math.floor(e*z),!0===i&&(n.style.width=t+"px",n.style.height=e+"px"),this.setViewport(0,0,t,e))},this.getDrawingBufferSize=function(t){return t.set(D*z,N*z).floor()},this.setDrawingBufferSize=function(t,e,i){D=t,N=e,z=i,n.width=Math.floor(t*i),n.height=Math.floor(e*i),this.setViewport(0,0,t,e)},this.getCurrentViewport=function(t){return t.copy(C)},this.getViewport=function(t){return t.copy($)},this.setViewport=function(t,e,n,i){t.isVector4?$.set(t.x,t.y,t.z,t.w):$.set(t,e,n,i),dt.viewport(C.copy($).multiplyScalar(z).floor())},this.getScissor=function(t){return t.copy(Q)},this.setScissor=function(t,e,n,i){t.isVector4?Q.set(t.x,t.y,t.z,t.w):Q.set(t,e,n,i),dt.scissor(L.copy(Q).multiplyScalar(z).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(t){dt.setScissorTest(tt=t)},this.setOpaqueSort=function(t){q=t},this.setTransparentSort=function(t){Y=t},this.getClearColor=function(t){return t.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(t=!0,e=!0,n=!0){let i=0;if(t){let t=!1;if(null!==w){const e=w.texture.format;t=e===K||e===J||e===Z}if(t){const t=w.texture.type,e=t===F||t===G||t===B||t===X||t===k||t===W,n=At.getClearColor(),i=At.getClearAlpha(),r=n.r,s=n.g,a=n.b;e?(g[0]=r,g[1]=s,g[2]=a,g[3]=i,Dt.clearBufferuiv(Dt.COLOR,0,g)):(_[0]=r,_[1]=s,_[2]=a,_[3]=i,Dt.clearBufferiv(Dt.COLOR,0,_))}else i|=Dt.COLOR_BUFFER_BIT}e&&(i|=Dt.DEPTH_BUFFER_BIT),n&&(i|=Dt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Dt.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Bt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",Vt,!1),bt.dispose(),Tt.dispose(),mt.dispose(),gt.dispose(),_t.dispose(),yt.dispose(),It.dispose(),Ut.dispose(),Mt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",jt),Ft.removeEventListener("sessionend",qt),rt&&(rt.dispose(),rt=null),Yt.stop()},this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=lt);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=function(t,e,n,i,r){!0!==e.isScene&&(e=lt);ft.resetTextureUnits();const s=e.fog,a=i.isMeshStandardMaterial?e.environment:null,o=null===w?S.outputColorSpace:!0===w.isXRRenderTarget?w.texture.colorSpace:Ht,l=(i.isMeshStandardMaterial?_t:gt).get(i.envMap||a),c=!0===i.vertexColors&&!!n.attributes.color&&4===n.attributes.color.itemSize,h=!!n.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),u=!!n.morphAttributes.position,d=!!n.morphAttributes.normal,m=!!n.morphAttributes.color;let f=p;i.toneMapped&&(null!==w&&!0!==w.isXRRenderTarget||(f=S.toneMapping));const g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=void 0!==g?g.length:0,v=mt.get(i),y=x.state.lights;if(!0===nt&&(!0===it||t!==R)){const e=t===R&&i.id===A;Et.setState(i,t,e)}let M=!1;i.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||v.outputColorSpace!==o||r.isBatchedMesh&&!1===v.batching?M=!0:r.isBatchedMesh||!0!==v.batching?r.isInstancedMesh&&!1===v.instancing?M=!0:r.isInstancedMesh||!0!==v.instancing?r.isSkinnedMesh&&!1===v.skinning?M=!0:r.isSkinnedMesh||!0!==v.skinning?r.isInstancedMesh&&!0===v.instancingColor&&null===r.instanceColor||r.isInstancedMesh&&!1===v.instancingColor&&null!==r.instanceColor||v.envMap!==l||!0===i.fog&&v.fog!==s?M=!0:void 0===v.numClippingPlanes||v.numClippingPlanes===Et.numPlanes&&v.numIntersection===Et.numIntersection?(v.vertexAlphas!==c||v.vertexTangents!==h||v.morphTargets!==u||v.morphNormals!==d||v.morphColors!==m||v.toneMapping!==f||!0===ut.isWebGL2&&v.morphTargetsCount!==_)&&(M=!0):M=!0:M=!0:M=!0:M=!0:(M=!0,v.__version=i.version);let b=v.currentProgram;!0===M&&(b=Qt(i,e,r));let T=!1,E=!1,C=!1;const L=b.getUniforms(),P=v.uniforms;dt.useProgram(b.program)&&(T=!0,E=!0,C=!0);i.id!==A&&(A=i.id,E=!0);if(T||R!==t){L.setValue(Dt,"projectionMatrix",t.projectionMatrix),L.setValue(Dt,"viewMatrix",t.matrixWorldInverse);const e=L.map.cameraPosition;void 0!==e&&e.setValue(Dt,ot.setFromMatrixPosition(t.matrixWorld)),ut.logarithmicDepthBuffer&&L.setValue(Dt,"logDepthBufFC",2/(Math.log(t.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&L.setValue(Dt,"isOrthographic",!0===t.isOrthographicCamera),R!==t&&(R=t,E=!0,C=!0)}if(r.isSkinnedMesh){L.setOptional(Dt,r,"bindMatrix"),L.setOptional(Dt,r,"bindMatrixInverse");const t=r.skeleton;t&&(ut.floatVertexTextures?(null===t.boneTexture&&t.computeBoneTexture(),L.setValue(Dt,"boneTexture",t.boneTexture,ft)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}r.isBatchedMesh&&(L.setOptional(Dt,r,"batchingTexture"),L.setValue(Dt,"batchingTexture",r._matricesTexture,ft));const I=n.morphAttributes;(void 0!==I.position||void 0!==I.normal||void 0!==I.color&&!0===ut.isWebGL2)&&Rt.update(r,n,b);(E||v.receiveShadow!==r.receiveShadow)&&(v.receiveShadow=r.receiveShadow,L.setValue(Dt,"receiveShadow",r.receiveShadow));i.isMeshGouraudMaterial&&null!==i.envMap&&(P.envMap.value=l,P.flipEnvMap.value=l.isCubeTexture&&!1===l.isRenderTargetTexture?-1:1);E&&(L.setValue(Dt,"toneMappingExposure",S.toneMappingExposure),v.needsLights&&(D=C,(U=P).ambientLightColor.needsUpdate=D,U.lightProbe.needsUpdate=D,U.directionalLights.needsUpdate=D,U.directionalLightShadows.needsUpdate=D,U.pointLights.needsUpdate=D,U.pointLightShadows.needsUpdate=D,U.spotLights.needsUpdate=D,U.spotLightShadows.needsUpdate=D,U.rectAreaLights.needsUpdate=D,U.hemisphereLights.needsUpdate=D),s&&!0===i.fog&&St.refreshFogUniforms(P,s),St.refreshMaterialUniforms(P,i,z,N,rt),oa.upload(Dt,te(v),P,ft));var U,D;i.isShaderMaterial&&!0===i.uniformsNeedUpdate&&(oa.upload(Dt,te(v),P,ft),i.uniformsNeedUpdate=!1);i.isSpriteMaterial&&L.setValue(Dt,"center",r.center);if(L.setValue(Dt,"modelViewMatrix",r.modelViewMatrix),L.setValue(Dt,"normalMatrix",r.normalMatrix),L.setValue(Dt,"modelMatrix",r.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){const t=i.uniformsGroups;for(let e=0,n=t.length;e<n;e++)if(ut.isWebGL2){const n=t[e];Ut.update(n,b),Ut.bind(n,b)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return b}(t,e,n,i,r);dt.setMaterial(i,a);let l=n.index,c=1;if(!0===i.wireframe){if(l=xt.getWireframeAttribute(n),void 0===l)return;c=2}const h=n.drawRange,u=n.attributes.position;let d=h.start*c,m=(h.start+h.count)*c;null!==s&&(d=Math.max(d,s.start*c),m=Math.min(m,(s.start+s.count)*c)),null!==l?(d=Math.max(d,0),m=Math.min(m,l.count)):null!=u&&(d=Math.max(d,0),m=Math.min(m,u.count));const f=m-d;if(f<0||f===1/0)return;let g;It.setup(r,i,o,n,l);let _=Ct;if(null!==l&&(g=vt.get(l),_=Lt,_.setIndex(g)),r.isMesh)!0===i.wireframe?(dt.setLineWidth(i.wireframeLinewidth*ct()),_.setMode(Dt.LINES)):_.setMode(Dt.TRIANGLES);else if(r.isLine){let t=i.linewidth;void 0===t&&(t=1),dt.setLineWidth(t*ct()),r.isLineSegments?_.setMode(Dt.LINES):r.isLineLoop?_.setMode(Dt.LINE_LOOP):_.setMode(Dt.LINE_STRIP)}else r.isPoints?_.setMode(Dt.POINTS):r.isSprite&&_.setMode(Dt.TRIANGLES);if(r.isBatchedMesh)_.renderMultiDraw(r._multiDrawStarts,r._multiDrawCounts,r._multiDrawCount);else if(r.isInstancedMesh)_.renderInstances(d,f,r.count);else if(n.isInstancedBufferGeometry){const t=void 0!==n._maxInstanceCount?n._maxInstanceCount:1/0,e=Math.min(n.instanceCount,t);_.renderInstances(d,f,e)}else _.render(d,f)},this.compile=function(t,e,n=null){null===n&&(n=t),x=Tt.get(n),x.init(),M.push(x),n.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),t!==n&&t.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),x.setupLights(S._useLegacyLights);const i=new Set;return t.traverse((function(t){const e=t.material;if(e)if(Array.isArray(e))for(let r=0;r<e.length;r++){const s=e[r];Wt(s,n,t),i.add(s)}else Wt(e,n,t),i.add(e)})),M.pop(),x=null,i},this.compileAsync=function(t,e,n=null){const i=this.compile(t,e,n);return new Promise((e=>{function n(){i.forEach((function(t){mt.get(t).currentProgram.isReady()&&i.delete(t)})),0!==i.size?setTimeout(n,10):e(t)}null!==ht.get("KHR_parallel_shader_compile")?n():setTimeout(n,10)}))};let Xt=null;function jt(){Yt.stop()}function qt(){Yt.start()}const Yt=new _r;function Zt(t,e,n,i){if(!1===t.visible)return;if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)x.pushLight(t),t.castShadow&&x.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||et.intersectsSprite(t)){i&&ot.setFromMatrixPosition(t.matrixWorld).applyMatrix4(st);const e=yt.update(t),r=t.material;r.visible&&v.push(t,e,r,n,ot.z,null)}}else if((t.isMesh||t.isLine||t.isPoints)&&(!t.frustumCulled||et.intersectsObject(t))){const e=yt.update(t),r=t.material;if(i&&(void 0!==t.boundingSphere?(null===t.boundingSphere&&t.computeBoundingSphere(),ot.copy(t.boundingSphere.center)):(null===e.boundingSphere&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(t.matrixWorld).applyMatrix4(st)),Array.isArray(r)){const i=e.groups;for(let s=0,a=i.length;s<a;s++){const a=i[s],o=r[a.materialIndex];o&&o.visible&&v.push(t,e,o,n,ot.z,a)}}else r.visible&&v.push(t,e,r,n,ot.z,null)}const r=t.children;for(let t=0,s=r.length;t<s;t++)Zt(r[t],e,n,i)}function Jt(t,e,n,i){const r=t.opaque,s=t.transmissive,o=t.transparent;x.setupLightsView(n),!0===nt&&Et.setGlobalState(S.clippingPlanes,n),s.length>0&&function(t,e,n,i){const r=!0===n.isScene?n.overrideMaterial:null;if(null!==r)return;const s=ut.isWebGL2;null===rt&&(rt=new Ge(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")?V:F,minFilter:O,samples:s?4:0}));S.getDrawingBufferSize(at),s?rt.setSize(at.x,at.y):rt.setSize(he(at.x),he(at.y));const o=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(I),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5);S.clear();const l=S.toneMapping;S.toneMapping=p,Kt(t,n,i),ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt);let c=!1;for(let t=0,r=e.length;t<r;t++){const r=e[t],s=r.object,o=r.geometry,l=r.material,h=r.group;if(2===l.side&&s.layers.test(i.layers)){const t=l.side;l.side=a,l.needsUpdate=!0,$t(s,n,i,o,l,h),l.side=t,l.needsUpdate=!0,c=!0}}!0===c&&(ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt));S.setRenderTarget(o),S.setClearColor(I,U),S.toneMapping=l}(r,s,e,n),i&&dt.viewport(C.copy(i)),r.length>0&&Kt(r,e,n),s.length>0&&Kt(s,e,n),o.length>0&&Kt(o,e,n),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Kt(t,e,n){const i=!0===e.isScene?e.overrideMaterial:null;for(let r=0,s=t.length;r<s;r++){const s=t[r],a=s.object,o=s.geometry,l=null===i?s.material:i,c=s.group;a.layers.test(n.layers)&&$t(a,e,n,o,l,c)}}function $t(t,e,n,i,r,o){t.onBeforeRender(S,e,n,i,r,o),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),r.onBeforeRender(S,e,n,i,t,o),!0===r.transparent&&2===r.side&&!1===r.forceSinglePass?(r.side=a,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=s,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=2):S.renderBufferDirect(n,e,i,r,t,o),t.onAfterRender(S,e,n,i,r,o)}function Qt(t,e,n){!0!==e.isScene&&(e=lt);const i=mt.get(t),r=x.state.lights,s=x.state.shadowsArray,a=r.state.version,o=Mt.getParameters(t,r.state,s,e,n),l=Mt.getProgramCacheKey(o);let c=i.programs;i.environment=t.isMeshStandardMaterial?e.environment:null,i.fog=e.fog,i.envMap=(t.isMeshStandardMaterial?_t:gt).get(t.envMap||i.environment),void 0===c&&(t.addEventListener("dispose",kt),c=new Map,i.programs=c);let h=c.get(l);if(void 0!==h){if(i.currentProgram===h&&i.lightsStateVersion===a)return ee(t,o),h}else o.uniforms=Mt.getUniforms(t),t.onBuild(n,o,S),t.onBeforeCompile(o,S),h=Mt.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;return(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(u.clippingPlanes=Et.uniform),ee(t,o),i.needsLights=function(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&!0===t.lights}(t),i.lightsStateVersion=a,i.needsLights&&(u.ambientLightColor.value=r.state.ambient,u.lightProbe.value=r.state.probe,u.directionalLights.value=r.state.directional,u.directionalLightShadows.value=r.state.directionalShadow,u.spotLights.value=r.state.spot,u.spotLightShadows.value=r.state.spotShadow,u.rectAreaLights.value=r.state.rectArea,u.ltc_1.value=r.state.rectAreaLTC1,u.ltc_2.value=r.state.rectAreaLTC2,u.pointLights.value=r.state.point,u.pointLightShadows.value=r.state.pointShadow,u.hemisphereLights.value=r.state.hemi,u.directionalShadowMap.value=r.state.directionalShadowMap,u.directionalShadowMatrix.value=r.state.directionalShadowMatrix,u.spotShadowMap.value=r.state.spotShadowMap,u.spotLightMatrix.value=r.state.spotLightMatrix,u.spotLightMap.value=r.state.spotLightMap,u.pointShadowMap.value=r.state.pointShadowMap,u.pointShadowMatrix.value=r.state.pointShadowMatrix),i.currentProgram=h,i.uniformsList=null,h}function te(t){if(null===t.uniformsList){const e=t.currentProgram.getUniforms();t.uniformsList=oa.seqWithValue(e.seq,t.uniforms)}return t.uniformsList}function ee(t,e){const n=mt.get(t);n.outputColorSpace=e.outputColorSpace,n.batching=e.batching,n.instancing=e.instancing,n.instancingColor=e.instancingColor,n.skinning=e.skinning,n.morphTargets=e.morphTargets,n.morphNormals=e.morphNormals,n.morphColors=e.morphColors,n.morphTargetsCount=e.morphTargetsCount,n.numClippingPlanes=e.numClippingPlanes,n.numIntersection=e.numClipIntersection,n.vertexAlphas=e.vertexAlphas,n.vertexTangents=e.vertexTangents,n.toneMapping=e.toneMapping}Yt.setAnimationLoop((function(t){Xt&&Xt(t)})),"undefined"!=typeof self&&Yt.setContext(self),this.setAnimationLoop=function(t){Xt=t,Ft.setAnimationLoop(t),null===t?Yt.stop():Yt.start()},Ft.addEventListener("sessionstart",jt),Ft.addEventListener("sessionend",qt),this.render=function(t,e){if(void 0!==e&&!0!==e.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===b)return;!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),null===e.parent&&!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),!0===Ft.enabled&&!0===Ft.isPresenting&&(!0===Ft.cameraAutoUpdate&&Ft.updateCamera(e),e=Ft.getCamera()),!0===t.isScene&&t.onBeforeRender(S,t,e,w),x=Tt.get(t,M.length),x.init(),M.push(x),st.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),et.setFromProjectionMatrix(st),it=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,it),v=bt.get(t,y.length),v.init(),y.push(v),Zt(t,e,0,S.sortObjects),v.finish(),!0===S.sortObjects&&v.sort(q,Y),this.info.render.frame++,!0===nt&&Et.beginShadows();const n=x.state.shadowsArray;if(wt.render(n,t,e),!0===nt&&Et.endShadows(),!0===this.info.autoReset&&this.info.reset(),At.render(v,t),x.setupLights(S._useLegacyLights),e.isArrayCamera){const n=e.cameras;for(let e=0,i=n.length;e<i;e++){const i=n[e];Jt(v,t,i,i.viewport)}}else Jt(v,t,e);null!==w&&(ft.updateMultisampleRenderTarget(w),ft.updateRenderTargetMipmap(w)),!0===t.isScene&&t.onAfterRender(S,t,e),It.resetDefaultState(),A=-1,R=null,M.pop(),x=M.length>0?M[M.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(t,e,n){mt.get(t.texture).__webglTexture=e,mt.get(t.depthTexture).__webglTexture=n;const i=mt.get(t);i.__hasExternalTextures=!0,i.__hasExternalTextures&&(i.__autoAllocateDepthBuffer=void 0===n,i.__autoAllocateDepthBuffer||!0===ht.has("WEBGL_multisampled_render_to_texture")&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),i.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(t,e){const n=mt.get(t);n.__webglFramebuffer=e,n.__useDefaultFramebuffer=void 0===e},this.setRenderTarget=function(t,e=0,n=0){w=t,T=e,E=n;let i=!0,r=null,s=!1,a=!1;if(t){const o=mt.get(t);void 0!==o.__useDefaultFramebuffer?(dt.bindFramebuffer(Dt.FRAMEBUFFER,null),i=!1):void 0===o.__webglFramebuffer?ft.setupRenderTarget(t):o.__hasExternalTextures&&ft.rebindTextures(t,mt.get(t.texture).__webglTexture,mt.get(t.depthTexture).__webglTexture);const l=t.texture;(l.isData3DTexture||l.isDataArrayTexture||l.isCompressedArrayTexture)&&(a=!0);const c=mt.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(r=Array.isArray(c[e])?c[e][n]:c[e],s=!0):r=ut.isWebGL2&&t.samples>0&&!1===ft.useMultisampledRTT(t)?mt.get(t).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,C.copy(t.viewport),L.copy(t.scissor),P=t.scissorTest}else C.copy($).multiplyScalar(z).floor(),L.copy(Q).multiplyScalar(z).floor(),P=tt;if(dt.bindFramebuffer(Dt.FRAMEBUFFER,r)&&ut.drawBuffers&&i&&dt.drawBuffers(t,r),dt.viewport(C),dt.scissor(L),dt.setScissorTest(P),s){const i=mt.get(t.texture);Dt.framebufferTexture2D(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,Dt.TEXTURE_CUBE_MAP_POSITIVE_X+e,i.__webglTexture,n)}else if(a){const i=mt.get(t.texture),r=e||0;Dt.framebufferTextureLayer(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,i.__webglTexture,n||0,r)}A=-1},this.readRenderTargetPixels=function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=mt.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){dt.bindFramebuffer(Dt.FRAMEBUFFER,o);try{const a=t.texture,o=a.format,l=a.type;if(o!==j&&Pt.convert(o)!==Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");const c=l===V&&(ht.has("EXT_color_buffer_half_float")||ut.isWebGL2&&ht.has("EXT_color_buffer_float"));if(!(l===F||Pt.convert(l)===Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_TYPE)||l===H&&(ut.isWebGL2||ht.has("OES_texture_float")||ht.has("WEBGL_color_buffer_float"))||c))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r&&Dt.readPixels(e,n,i,r,Pt.convert(o),Pt.convert(l),s)}finally{const t=null!==w?mt.get(w).__webglFramebuffer:null;dt.bindFramebuffer(Dt.FRAMEBUFFER,t)}}},this.copyFramebufferToTexture=function(t,e,n=0){const i=Math.pow(2,-n),r=Math.floor(e.image.width*i),s=Math.floor(e.image.height*i);ft.setTexture2D(e,0),Dt.copyTexSubImage2D(Dt.TEXTURE_2D,n,0,0,t.x,t.y,r,s),dt.unbindTexture()},this.copyTextureToTexture=function(t,e,n,i=0){const r=e.image.width,s=e.image.height,a=Pt.convert(n.format),o=Pt.convert(n.type);ft.setTexture2D(n,0),Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,n.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,n.unpackAlignment),e.isDataTexture?Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,r,s,a,o,e.image.data):e.isCompressedTexture?Dt.compressedTexSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,e.mipmaps[0].width,e.mipmaps[0].height,a,e.mipmaps[0].data):Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,a,o,e.image),0===i&&n.generateMipmaps&&Dt.generateMipmap(Dt.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(t,e,n,i,r=0){if(S.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");const s=t.max.x-t.min.x+1,a=t.max.y-t.min.y+1,o=t.max.z-t.min.z+1,l=Pt.convert(i.format),c=Pt.convert(i.type);let h;if(i.isData3DTexture)ft.setTexture3D(i,0),h=Dt.TEXTURE_3D;else{if(!i.isDataArrayTexture&&!i.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ft.setTexture2DArray(i,0),h=Dt.TEXTURE_2D_ARRAY}Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,i.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,i.unpackAlignment);const u=Dt.getParameter(Dt.UNPACK_ROW_LENGTH),d=Dt.getParameter(Dt.UNPACK_IMAGE_HEIGHT),p=Dt.getParameter(Dt.UNPACK_SKIP_PIXELS),m=Dt.getParameter(Dt.UNPACK_SKIP_ROWS),f=Dt.getParameter(Dt.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[r]:n.image;Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,g.width),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,g.height),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,t.min.x),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,t.min.y),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,t.min.z),n.isDataTexture||n.isData3DTexture?Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g.data):n.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Dt.compressedTexSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,g.data)):Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g),Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,u),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,d),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,p),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,m),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,f),0===r&&i.generateMipmaps&&Dt.generateMipmap(h),dt.unbindTexture()},this.initTexture=function(t){t.isCubeTexture?ft.setTextureCube(t,0):t.isData3DTexture?ft.setTexture3D(t,0):t.isDataArrayTexture||t.isCompressedArrayTexture?ft.setTexture2DArray(t,0):ft.setTexture2D(t,0),dt.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,dt.reset(),It.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Vt?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===kt?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?Bt:Ft}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bt?Gt:Ht}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class eo extends to{}eo.prototype.isWebGL1Renderer=!0;class no{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ci(t),this.density=e}clone(){return new no(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class io{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ci(t),this.near=e,this.far=n}clone(){return new io(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ro extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return null!==this.fog&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),1!==this.backgroundIntensity&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class so{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=se()}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ao=new We;class oo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix4(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyNormalMatrix(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.transformDirection(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ue(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ue(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ue(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ue(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return new Mi(new this.array.constructor(t),this.itemSize,this.normalized)}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lo extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let co;const ho=new We,uo=new We,po=new We,mo=new me,fo=new me,go=new Mn,_o=new We,vo=new We,xo=new We,yo=new me,Mo=new me,So=new me;class bo extends jn{constructor(t=new lo){if(super(),this.isSprite=!0,this.type="Sprite",void 0===co){co=new Ii;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new so(t,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new oo(e,3,0,!1)),co.setAttribute("uv",new oo(e,2,3,!1))}this.geometry=co,this.material=t,this.center=new me(.5,.5)}raycast(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),go.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&uo.multiplyScalar(-po.z);const n=this.material.rotation;let i,r;0!==n&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;To(_o.set(-.5,-.5,0),po,s,uo,i,r),To(vo.set(.5,-.5,0),po,s,uo,i,r),To(xo.set(.5,.5,0),po,s,uo,i,r),yo.set(0,0),Mo.set(1,0),So.set(1,1);let a=t.ray.intersectTriangle(_o,vo,xo,!1,ho);if(null===a&&(To(vo.set(-.5,.5,0),po,s,uo,i,r),Mo.set(0,1),a=t.ray.intersectTriangle(_o,xo,vo,!1,ho),null===a))return;const o=t.ray.origin.distanceTo(ho);o<t.near||o>t.far||e.push({distance:o,point:ho.clone(),uv:ri.getInterpolation(ho,_o,vo,xo,yo,Mo,So,new me),face:null,object:this})}copy(t,e){return super.copy(t,e),void 0!==t.center&&this.center.copy(t.center),this.material=t.material,this}}function To(t,e,n,i,r,s){mo.subVectors(t,n).addScalar(.5).multiply(i),void 0!==r?(fo.x=s*mo.x-r*mo.y,fo.y=r*mo.x+s*mo.y):fo.copy(mo),t.copy(e),t.x+=fo.x,t.y+=fo.y,t.applyMatrix4(go)}const Eo=new We,wo=new We;class Ao extends jn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let t=0,n=e.length;t<n;t++){const n=e[t];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let i=e[n].distance;if(e[n].object.visible&&(i-=i*e[n].hysteresis),t<i)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Eo.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(Eo);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Eo.setFromMatrixPosition(t.matrixWorld),wo.setFromMatrixPosition(this.matrixWorld);const n=Eo.distanceTo(wo)/t.zoom;let i,r;for(e[0].object.visible=!0,i=1,r=e.length;i<r;i++){let t=e[i].distance;if(e[i].object.visible&&(t-=t*e[i].hysteresis),!(n>=t))break;e[i-1].object.visible=!1,e[i].object.visible=!0}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);!1===this.autoUpdate&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let t=0,i=n.length;t<i;t++){const i=n[t];e.object.levels.push({object:i.object.uuid,distance:i.distance,hysteresis:i.hysteresis})}return e}}const Ro=new We,Co=new Be,Lo=new Be,Po=new We,Io=new Mn,Uo=new We,Do=new dn,No=new Mn,Oo=new yn;class Fo extends Ji{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=y,this.bindMatrix=new Mn,this.bindMatrixInverse=new Mn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;null===this.boundingBox&&(this.boundingBox=new qe),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){const t=this.geometry;null===this.boundingSphere&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingSphere.expandByPoint(Uo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;void 0!==n&&(null===this.boundingSphere&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),!1!==t.ray.intersectsSphere(Do)&&(No.copy(i).invert(),Oo.copy(t.ray).applyMatrix4(No),null!==this.boundingBox&&!1===Oo.intersectsBox(this.boundingBox)||this._computeIntersections(t,e,Oo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===y?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Co.fromBufferAttribute(i.attributes.skinIndex,t),Lo.fromBufferAttribute(i.attributes.skinWeight,t),Ro.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let t=0;t<4;t++){const i=Lo.getComponent(t);if(0!==i){const r=Co.getComponent(t);Io.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Po.copy(Ro).applyMatrix4(Io),i)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Bo extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zo extends Fe{constructor(t=null,e=1,n=1,i,r,s,a,o,l=1003,c=1003,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Go=new Mn,Ho=new Mn;class Vo{constructor(t=[],e=[]){this.uuid=se(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),0===e.length)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,e=this.bones.length;t<e;t++)this.boneInverses.push(new Mn)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const e=new Mn;this.bones[t]&&e.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&e.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let i=0,r=t.length;i<r;i++){const r=t[i]?t[i].matrixWorld:Ho;Go.multiplyMatrices(r,e[i]),Go.toArray(n,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new Vo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(4*this.bones.length);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new zo(e,t,t,j,H);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const i=t.bones[n];let r=e[i];void 0===r&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new Bo),this.bones.push(r),this.boneInverses.push((new Mn).fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const r=e[i];t.bones.push(r.uuid);const s=n[i];t.boneInverses.push(s.toArray())}return t}}class ko extends Mi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wo=new Mn,Xo=new Mn,jo=[],qo=new qe,Yo=new Mn,Zo=new Ji,Jo=new dn;class Ko extends Ji{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<n;t++)this.setMatrixAt(t,Yo)}computeBoundingBox(){const t=this.geometry,e=this.count;null===this.boundingBox&&(this.boundingBox=new qe),null===t.boundingBox&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),qo.copy(t.boundingBox).applyMatrix4(Wo),this.boundingBox.union(qo)}computeBoundingSphere(){const t=this.geometry,e=this.count;null===this.boundingSphere&&(this.boundingSphere=new dn),null===t.boundingSphere&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Jo.copy(t.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),null!==t.instanceColor&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,void 0!==Zo.material&&(null===this.boundingSphere&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),!1!==t.ray.intersectsSphere(Jo)))for(let r=0;r<i;r++){this.getMatrixAt(r,Wo),Xo.multiplyMatrices(n,Wo),Zo.matrixWorld=Xo,Zo.raycast(t,jo);for(let t=0,n=jo.length;t<n;t++){const n=jo[t];n.instanceId=r,n.object=this,e.push(n)}jo.length=0}}setColorAt(t,e){null===this.instanceColor&&(this.instanceColor=new ko(new Float32Array(3*this.instanceMatrix.count),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}function $o(t,e){return t.z-e.z}function Qo(t,e){return e.z-t.z}class tl{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e){const n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});const r=n[this.index];i.push(r),this.index++,r.start=t.start,r.count=t.count,r.z=e}reset(){this.list.length=0,this.index=0}}const el="batchId",nl=new Mn,il=new Mn,rl=new Mn,sl=new Mn,al=new gr,ol=new qe,ll=new dn,cl=new We,hl=new tl,ul=new Ji,dl=[];function pl(t,e,n=0){const i=e.itemSize;if(t.isInterleavedBufferAttribute||t.array.constructor!==e.array.constructor){const r=t.count;for(let s=0;s<r;s++)for(let r=0;r<i;r++)e.setComponent(s+n,r,t.getComponent(s,r))}else e.array.set(t.array,n*i);e.needsUpdate=!0}class ml extends Ji{get maxGeometryCount(){return this._maxGeometryCount}constructor(t,e,n=2*e,i){super(new Ii,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let t=Math.sqrt(4*this._maxGeometryCount);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new zo(e,t,t,j,H);this._matricesTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,r=this._maxIndexCount;if(!1===this._geometryInitialized){for(const i in t.attributes){const r=t.getAttribute(i),{array:s,itemSize:a,normalized:o}=r,l=new s.constructor(n*a),c=new r.constructor(l,a,o);c.setUsage(r.usage),e.setAttribute(i,c)}if(null!==t.getIndex()){const t=n>65536?new Uint32Array(r):new Uint16Array(r);e.setIndex(new Mi(t,1))}const s=i>65536?new Uint32Array(n):new Uint16Array(n);e.setAttribute(el,new Mi(s,1)),this._geometryInitialized=!0}}_validateGeometry(t){if(t.getAttribute(el))throw new Error(`BatchedMesh: Geometry cannot use attribute "${el}"`);const e=this.geometry;if(Boolean(t.getIndex())!==Boolean(e.getIndex()))throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(n===el)continue;if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this._geometryCount,e=this.boundingBox,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingBoxAt(i,ol).applyMatrix4(nl),e.union(ol))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this._geometryCount,e=this.boundingSphere,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingSphereAt(i,ll).applyMatrix4(nl),e.union(ll))}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let r=null;const s=this._reservedRanges,a=this._drawRanges,o=this._bounds;0!==this._geometryCount&&(r=s[s.length-1]),i.vertexCount=-1===e?t.getAttribute("position").count:e,i.vertexStart=null===r?0:r.vertexStart+r.vertexCount;const l=t.getIndex(),c=null!==l;if(c&&(i.indexCount=-1===n?l.count:n,i.indexStart=null===r?0:r.indexStart+r.indexCount),-1!==i.indexStart&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const h=this._visibility,u=this._active,d=this._matricesTexture,p=this._matricesTexture.image.data;h.push(!0),u.push(!0);const m=this._geometryCount;this._geometryCount++,rl.toArray(p,16*m),d.needsUpdate=!0,s.push(i),a.push({start:c?i.indexStart:i.vertexStart,count:-1}),o.push({boxInitialized:!1,box:new qe,sphereInitialized:!1,sphere:new dn});const f=this.geometry.getAttribute(el);for(let t=0;t<i.vertexCount;t++)f.setX(i.vertexStart+t,m);return f.needsUpdate=!0,this.setGeometryAt(m,t),m}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=null!==n.getIndex(),r=n.getIndex(),s=e.getIndex(),a=this._reservedRanges[t];if(i&&s.count>a.indexCount||e.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const o=a.vertexStart,l=a.vertexCount;for(const t in n.attributes){if(t===el)continue;const i=e.getAttribute(t),r=n.getAttribute(t);pl(i,r,o);const s=i.itemSize;for(let t=i.count,e=l;t<e;t++){const e=o+t;for(let t=0;t<s;t++)r.setComponent(e,t,0)}r.needsUpdate=!0}if(i){const t=a.indexStart;for(let e=0;e<s.count;e++)r.setX(t+e,o+s.getX(e));for(let e=s.count,n=a.indexCount;e<n;e++)r.setX(t+e,o);r.needsUpdate=!0}const c=this._bounds[t];null!==e.boundingBox?(c.box.copy(e.boundingBox),c.boxInitialized=!0):c.boxInitialized=!1,null!==e.boundingSphere?(c.sphere.copy(e.boundingSphere),c.sphereInitialized=!0):c.sphereInitialized=!1;const h=this._drawRanges[t],u=e.getAttribute("position");return h.count=i?s.count:u.count,this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._active;return t>=e.length||!1===e[t]||(e[t]=!1,this._visibilityChanged=!0),this}getBoundingBoxAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.box,r=this.geometry;if(!1===n.boxInitialized){i.makeEmpty();const e=r.index,s=r.attributes.position,a=this._drawRanges[t];for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),i.expandByPoint(cl.fromBufferAttribute(s,n))}n.boxInitialized=!0}return e.copy(i),e}getBoundingSphereAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.sphere,r=this.geometry;if(!1===n.sphereInitialized){i.makeEmpty(),this.getBoundingBoxAt(t,ol),ol.getCenter(i.center);const e=r.index,s=r.attributes.position,a=this._drawRanges[t];let o=0;for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),cl.fromBufferAttribute(s,n),o=Math.max(o,i.center.distanceToSquared(cl))}i.radius=Math.sqrt(o),n.sphereInitialized=!0}return e.copy(i),e}setMatrixAt(t,e){const n=this._active,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]||(e.toArray(r,16*t),i.needsUpdate=!0),this}getMatrixAt(t,e){const n=this._active,i=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]?null:e.fromArray(i,16*t)}setVisibleAt(t,e){const n=this._visibility,i=this._active;return t>=this._geometryCount||!1===i[t]||n[t]===e||(n[t]=e,this._visibilityChanged=!0),this}getVisibleAt(t){const e=this._visibility,n=this._active;return!(t>=this._geometryCount||!1===n[t])&&e[t]}raycast(t,e){const n=this._visibility,i=this._active,r=this._drawRanges,s=this._geometryCount,a=this.matrixWorld,o=this.geometry;ul.material=this.material,ul.geometry.index=o.index,ul.geometry.attributes=o.attributes,null===ul.geometry.boundingBox&&(ul.geometry.boundingBox=new qe),null===ul.geometry.boundingSphere&&(ul.geometry.boundingSphere=new dn);for(let o=0;o<s;o++){if(!n[o]||!i[o])continue;const s=r[o];ul.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(o,ul.matrixWorld).premultiply(a),this.getBoundingBoxAt(o,ul.geometry.boundingBox),this.getBoundingSphereAt(o,ul.geometry.boundingSphere),ul.raycast(t,dl);for(let t=0,n=dl.length;t<n;t++){const n=dl[t];n.object=this,n.batchId=o,e.push(n)}dl.length=0}ul.material=null,ul.geometry.index=null,ul.geometry.attributes={},ul.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=null!==t.boundingBox?t.boundingBox.clone():null,this.boundingSphere=null!==t.boundingSphere?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map((t=>({...t}))),this._reservedRanges=t._reservedRanges.map((t=>({...t}))),this._visibility=t._visibility.slice(),this._active=t._active.slice(),this._bounds=t._bounds.map((t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()}))),this._maxGeometryCount=t._maxGeometryCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const s=i.getIndex(),a=null===s?1:s.array.BYTES_PER_ELEMENT,o=this._visibility,l=this._multiDrawStarts,c=this._multiDrawCounts,h=this._drawRanges,u=this.perObjectFrustumCulled;u&&(sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),al.setFromProjectionMatrix(sl,t.isWebGPURenderer?Qt:$t));let d=0;if(this.sortObjects){il.copy(this.matrixWorld).invert(),cl.setFromMatrixPosition(n.matrixWorld).applyMatrix4(il);for(let t=0,e=o.length;t<e;t++)if(o[t]){this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl);let e=!1;if(u&&(e=!al.intersectsSphere(ll)),!e){const e=cl.distanceTo(ll.center);hl.push(h[t],e)}}const t=hl.list,e=this.customSort;null===e?t.sort(r.transparent?Qo:$o):e.call(this,t,n);for(let e=0,n=t.length;e<n;e++){const n=t[e];l[d]=n.start*a,c[d]=n.count,d++}hl.reset()}else for(let t=0,e=o.length;t<e;t++)if(o[t]){let e=!1;if(u&&(this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl),e=!al.intersectsSphere(ll)),!e){const e=h[t];l[d]=e.start*a,c[d]=e.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,s){this.onBeforeRender(t,null,i,r,s)}}class fl extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ci(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gl=new We,_l=new We,vl=new Mn,xl=new yn,yl=new dn;class Ml extends jn{constructor(t=new Ii,e=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[0];for(let t=1,i=e.count;t<i;t++)gl.fromBufferAttribute(e,t-1),_l.fromBufferAttribute(e,t),n[t]=n[t-1],n[t]+=gl.distanceTo(_l);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,!1===t.ray.intersectsSphere(yl))return;vl.copy(i).invert(),xl.copy(t.ray).applyMatrix4(vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=new We,c=new We,h=new We,u=new We,d=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(null!==p){for(let n=Math.max(0,s.start),i=Math.min(p.count,s.start+s.count)-1;n<i;n+=d){const i=p.getX(n),r=p.getX(n+1);l.fromBufferAttribute(m,i),c.fromBufferAttribute(m,r);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const s=t.ray.origin.distanceTo(u);s<t.near||s>t.far||e.push({distance:s,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}else{for(let n=Math.max(0,s.start),i=Math.min(m.count,s.start+s.count)-1;n<i;n+=d){l.fromBufferAttribute(m,n),c.fromBufferAttribute(m,n+1);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const i=t.ray.origin.distanceTo(u);i<t.near||i>t.far||e.push({distance:i,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}const Sl=new We,bl=new We;class Tl extends Ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[];for(let t=0,i=e.count;t<i;t+=2)Sl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,t+1),n[t]=0===t?0:n[t-1],n[t+1]=n[t]+Sl.distanceTo(bl);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class El extends Ml{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class wl extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Al=new Mn,Rl=new yn,Cl=new dn,Ll=new We;class Pl extends jn{constructor(t=new Ii,e=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,!1===t.ray.intersectsSphere(Cl))return;Al.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(Al);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,c=n.attributes.position;if(null!==l){for(let n=Math.max(0,s.start),r=Math.min(l.count,s.start+s.count);n<r;n++){const r=l.getX(n);Ll.fromBufferAttribute(c,r),Il(Ll,r,o,i,t,e,this)}}else{for(let n=Math.max(0,s.start),r=Math.min(c.count,s.start+s.count);n<r;n++)Ll.fromBufferAttribute(c,n),Il(Ll,n,o,i,t,e,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}function Il(t,e,n,i,r,s,a){const o=Rl.distanceSqToPoint(t);if(o<n){const n=new We;Rl.closestPointToPoint(t,n),n.applyMatrix4(i);const l=r.ray.origin.distanceTo(n);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:n,index:e,face:null,object:a})}}class Ul extends Fe{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Dl{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let s;s=e||t*n[r-1];let a,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(r-1);const c=n[i];return(i+(s-c)/(n[i+1]-c))/(r-1)}getTangent(t,e){const n=1e-4;let i=t-n,r=t+n;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new me:new We);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new We,i=[],r=[],s=[],a=new We,o=new Mn;for(let e=0;e<=t;e++){const n=e/t;i[e]=this.getTangentAt(n,new We)}r[0]=new We,s[0]=new We;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let e=1;e<=t;e++){if(r[e]=r[e-1].clone(),s[e]=s[e-1].clone(),a.crossVectors(i[e-1],i[e]),a.length()>Number.EPSILON){a.normalize();const t=Math.acos(ae(i[e-1].dot(i[e]),-1,1));r[e].applyMatrix4(o.makeRotationAxis(a,t))}s[e].crossVectors(i[e],r[e])}if(!0===e){let e=Math.acos(ae(r[0].dot(r[t]),-1,1));e/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(e=-e);for(let n=1;n<=t;n++)r[n].applyMatrix4(o.makeRotationAxis(i[n],e*n)),s[n].crossVectors(i[n],r[n])}return{tangents:i,normals:r,binormals:s}}clone(){return(new this.constructor).copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Nl extends Dl{constructor(t=0,e=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e){const n=e||new me,i=2*Math.PI;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),!0!==this.aClockwise||s||(r===i?r=-i:r-=i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(0!==this.aRotation){const t=Math.cos(this.aRotation),e=Math.sin(this.aRotation),n=o-this.aX,i=l-this.aY;o=n*t-i*e+this.aX,l=n*e+i*t+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ol extends Nl{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let t=0,e=0,n=0,i=0;function r(r,s,a,o){t=r,e=a,n=-3*r+3*s-2*a-o,i=2*r-2*s+a+o}return{initCatmullRom:function(t,e,n,i,s){r(e,n,s*(n-t),s*(i-e))},initNonuniformCatmullRom:function(t,e,n,i,s,a,o){let l=(e-t)/s-(n-t)/(s+a)+(n-e)/a,c=(n-e)/a-(i-e)/(a+o)+(i-n)/o;l*=a,c*=a,r(e,n,l,c)},calc:function(r){const s=r*r;return t+e*r+n*s+i*(s*r)}}}const Bl=new We,zl=new Fl,Gl=new Fl,Hl=new Fl;class Vl extends Dl{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new We){const n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:0===c&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=i[(l-1)%r]:(Bl.subVectors(i[0],i[1]).add(i[0]),a=Bl);const h=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(Bl.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=Bl),"centripetal"===this.curveType||"chordal"===this.curveType){const t="chordal"===this.curveType?.5:.25;let e=Math.pow(a.distanceToSquared(h),t),n=Math.pow(h.distanceToSquared(u),t),i=Math.pow(u.distanceToSquared(o),t);n<1e-4&&(n=1),e<1e-4&&(e=n),i<1e-4&&(i=n),zl.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,e,n,i),Gl.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,e,n,i),Hl.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,e,n,i)}else"catmullrom"===this.curveType&&(zl.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),Gl.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),Hl.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return n.set(zl.calc(c),Gl.calc(c),Hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new We).fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(t,e,n,i,r){const s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function Wl(t,e,n,i){return function(t,e){const n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,i)}function Xl(t,e,n,i,r){return function(t,e){const n=1-t;return n*n*n*e}(t,e)+function(t,e){const n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,i)+function(t,e){return t*t*t*e}(t,r)}class jl extends Dl{constructor(t=new me,e=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ql extends Dl{constructor(t=new We,e=new We,n=new We,i=new We){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y),Xl(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yl extends Dl{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends Dl{constructor(t=new We,e=new We){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new We){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new We){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends Dl{constructor(t=new me,e=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends Dl{constructor(t=new We,e=new We,n=new We){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y),Wl(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends Dl{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){const n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[0===s?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(kl(a,o.x,l.x,c.x,h.x),kl(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new me).fromArray(n))}return this}}var Ql=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Vl,CubicBezierCurve:jl,CubicBezierCurve3:ql,EllipseCurve:Nl,LineCurve:Yl,LineCurve3:Zl,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Kl,SplineCurve:$l});class tc extends Dl{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=!0===t.isVector2?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const t=i[r]-n,s=this.curves[r],a=s.getLength(),o=0===a?0:1-t/a;return s.getPointAt(o,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s.isEllipseCurve?2*t:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let t=0;t<o.length;t++){const i=o[t];n&&n.equals(i)||(e.push(i),n=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push((new Ql[n.type]).fromJSON(n))}return this}}class ec extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new me,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yl(this.currentPoint.clone(),new me(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Jl(this.currentPoint.clone(),new me(t,e),new me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){const a=new jl(this.currentPoint.clone(),new me(t,e),new me(n,i),new me(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $l(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,r,s,a,o),this}absellipse(t,e,n,i,r,s,a,o){const l=new Nl(t,e,n,i,r,s,a,o);if(this.curves.length>0){const t=l.getPoint(0);t.equals(this.currentPoint)||this.lineTo(t.x,t.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nc extends Ii{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,2*Math.PI);const r=[],s=[],a=[],o=[],l=[],c=1/e,h=new We,u=new me,d=new We,p=new We,m=new We;let f=0,g=0;for(let e=0;e<=t.length-1;e++)switch(e){case 0:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,m.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:o.push(m.x,m.y,m.z);break;default:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),o.push(d.x,d.y,d.z),m.copy(p)}for(let r=0;r<=e;r++){const d=n+r*c*i,p=Math.sin(d),m=Math.cos(d);for(let n=0;n<=t.length-1;n++){h.x=t[n].x*p,h.y=t[n].y,h.z=t[n].x*m,s.push(h.x,h.y,h.z),u.x=r/e,u.y=n/(t.length-1),a.push(u.x,u.y);const i=o[3*n+0]*p,c=o[3*n+1],d=o[3*n+0]*m;l.push(i,c,d)}}for(let n=0;n<e;n++)for(let e=0;e<t.length-1;e++){const i=e+n*t.length,s=i,a=i+t.length,o=i+t.length+1,l=i+1;r.push(s,a,l),r.push(o,l,a)}this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("uv",new Ti(a,2)),this.setAttribute("normal",new Ti(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.points,t.segments,t.phiStart,t.phiLength)}}class ic extends nc{constructor(t=1,e=1,n=4,i=8){const r=new ec;r.absarc(0,-e/2,t,1.5*Math.PI,0),r.absarc(0,e/2,t,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ic(t.radius,t.length,t.capSegments,t.radialSegments)}}class rc extends Ii{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],s=[],a=[],o=[],l=new We,c=new me;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let r=0,h=3;r<=e;r++,h+=3){const u=n+r/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,o.push(c.x,c.y)}for(let t=1;t<=e;t++)r.push(t,t+1,0);this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("normal",new Ti(a,3)),this.setAttribute("uv",new Ti(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sc extends Ii{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[];let p=0;const m=[],f=n/2;let g=0;function _(n){const r=p,s=new me,m=new We;let _=0;const v=!0===n?t:e,x=!0===n?1:-1;for(let t=1;t<=i;t++)h.push(0,f*x,0),u.push(0,x,0),d.push(.5,.5),p++;const y=p;for(let t=0;t<=i;t++){const e=t/i*o+a,n=Math.cos(e),r=Math.sin(e);m.x=v*r,m.y=f*x,m.z=v*n,h.push(m.x,m.y,m.z),u.push(0,x,0),s.x=.5*n+.5,s.y=.5*r*x+.5,d.push(s.x,s.y),p++}for(let t=0;t<i;t++){const e=r+t,i=y+t;!0===n?c.push(i,i+1,e):c.push(i+1,i,e),_+=3}l.addGroup(g,_,!0===n?1:2),g+=_}!function(){const s=new We,_=new We;let v=0;const x=(e-t)/n;for(let l=0;l<=r;l++){const c=[],g=l/r,v=g*(e-t)+t;for(let t=0;t<=i;t++){const e=t/i,r=e*o+a,l=Math.sin(r),m=Math.cos(r);_.x=v*l,_.y=-g*n+f,_.z=v*m,h.push(_.x,_.y,_.z),s.set(l,x,m).normalize(),u.push(s.x,s.y,s.z),d.push(e,1-g),c.push(p++)}m.push(c)}for(let t=0;t<i;t++)for(let e=0;e<r;e++){const n=m[e][t],i=m[e+1][t],r=m[e+1][t+1],s=m[e][t+1];c.push(n,i,s),c.push(i,r,s),v+=6}l.addGroup(g,v,0),g+=v}(),!1===s&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ac extends sc{constructor(t=1,e=1,n=32,i=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new ac(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oc extends Ii{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],s=[];function a(t,e,n,i){const r=i+1,s=[];for(let i=0;i<=r;i++){s[i]=[];const a=t.clone().lerp(n,i/r),o=e.clone().lerp(n,i/r),l=r-i;for(let t=0;t<=l;t++)s[i][t]=0===t&&i===r?a:a.clone().lerp(o,t/l)}for(let t=0;t<r;t++)for(let e=0;e<2*(r-t)-1;e++){const n=Math.floor(e/2);e%2==0?(o(s[t][n+1]),o(s[t+1][n]),o(s[t][n])):(o(s[t][n+1]),o(s[t+1][n+1]),o(s[t+1][n]))}}function o(t){r.push(t.x,t.y,t.z)}function l(e,n){const i=3*e;n.x=t[i+0],n.y=t[i+1],n.z=t[i+2]}function c(t,e,n,i){i<0&&1===t.x&&(s[e]=t.x-1),0===n.x&&0===n.z&&(s[e]=i/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}!function(t){const n=new We,i=new We,r=new We;for(let s=0;s<e.length;s+=3)l(e[s+0],n),l(e[s+1],i),l(e[s+2],r),a(n,i,r,t)}(i),function(t){const e=new We;for(let n=0;n<r.length;n+=3)e.x=r[n+0],e.y=r[n+1],e.z=r[n+2],e.normalize().multiplyScalar(t),r[n+0]=e.x,r[n+1]=e.y,r[n+2]=e.z}(n),function(){const t=new We;for(let n=0;n<r.length;n+=3){t.x=r[n+0],t.y=r[n+1],t.z=r[n+2];const i=h(t)/2/Math.PI+.5,a=(e=t,Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))/Math.PI+.5);s.push(i,1-a)}var e;(function(){const t=new We,e=new We,n=new We,i=new We,a=new me,o=new me,l=new me;for(let u=0,d=0;u<r.length;u+=9,d+=6){t.set(r[u+0],r[u+1],r[u+2]),e.set(r[u+3],r[u+4],r[u+5]),n.set(r[u+6],r[u+7],r[u+8]),a.set(s[d+0],s[d+1]),o.set(s[d+2],s[d+3]),l.set(s[d+4],s[d+5]),i.copy(t).add(e).add(n).divideScalar(3);const p=h(i);c(a,d+0,t,p),c(o,d+2,e,p),c(l,d+4,n,p)}})(),function(){for(let t=0;t<s.length;t+=6){const e=s[t+0],n=s[t+2],i=s[t+4],r=Math.max(e,n,i),a=Math.min(e,n,i);r>.9&&a<.1&&(e<.2&&(s[t+0]+=1),n<.2&&(s[t+2]+=1),i<.2&&(s[t+4]+=1))}}()}(),this.setAttribute("position",new Ti(r,3)),this.setAttribute("normal",new Ti(r.slice(),3)),this.setAttribute("uv",new Ti(s,2)),0===i?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.vertices,t.indices,t.radius,t.details)}}class lc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lc(t.radius,t.detail)}}const cc=new We,hc=new We,uc=new We,dc=new ri;class pc extends Ii{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},null!==t){const n=4,i=Math.pow(10,n),r=Math.cos(ie*e),s=t.getIndex(),a=t.getAttribute("position"),o=s?s.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u={},d=[];for(let t=0;t<o;t+=3){s?(l[0]=s.getX(t),l[1]=s.getX(t+1),l[2]=s.getX(t+2)):(l[0]=t,l[1]=t+1,l[2]=t+2);const{a:e,b:n,c:o}=dc;if(e.fromBufferAttribute(a,l[0]),n.fromBufferAttribute(a,l[1]),o.fromBufferAttribute(a,l[2]),dc.getNormal(uc),h[0]=`${Math.round(e.x*i)},${Math.round(e.y*i)},${Math.round(e.z*i)}`,h[1]=`${Math.round(n.x*i)},${Math.round(n.y*i)},${Math.round(n.z*i)}`,h[2]=`${Math.round(o.x*i)},${Math.round(o.y*i)},${Math.round(o.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let t=0;t<3;t++){const e=(t+1)%3,n=h[t],i=h[e],s=dc[c[t]],a=dc[c[e]],o=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(uc.dot(u[p].normal)<=r&&(d.push(s.x,s.y,s.z),d.push(a.x,a.y,a.z)),u[p]=null):o in u||(u[o]={index0:l[t],index1:l[e],normal:uc.clone()})}}for(const t in u)if(u[t]){const{index0:e,index1:n}=u[t];cc.fromBufferAttribute(a,e),hc.fromBufferAttribute(a,n),d.push(cc.x,cc.y,cc.z),d.push(hc.x,hc.y,hc.z)}this.setAttribute("position",new Ti(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class mc extends ec{constructor(t){super(t),this.uuid=se(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push((new ec).fromJSON(n))}return this}}const fc=function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=gc(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=function(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=gc(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Ac(c));for(r.sort(bc),s=0;s<r.length;s++)n=Tc(r[s],n);return n}(t,e,s,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let e=n;e<r;e+=n)u=t[e],d=t[e+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=0!==p?32767/p:0}return vc(s,a,n,o,l,p,0),a};function gc(t,e,n,i,r){let s,a;if(r===function(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}(t,e,n,i)>0)for(s=e;s<n;s+=i)a=Fc(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=Fc(s,t[s],t[s+1],a);return a&&Pc(a,a.next)&&(Bc(a),a=a.next),a}function _c(t,e){if(!t)return t;e||(e=t);let n,i=t;do{if(n=!1,i.steiner||!Pc(i,i.next)&&0!==Lc(i.prev,i,i.next))i=i.next;else{if(Bc(i),i=e=i.prev,i===i.next)break;n=!0}}while(n||i!==e);return e}function vc(t,e,n,i,r,s,a){if(!t)return;!a&&s&&function(t,e,n,i){let r=t;do{0===r.z&&(r.z=wc(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,function(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,i);e++);for(l=c;o>0||l>0&&i;)0!==o&&(0===l||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1)}(r)}(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?yc(t,i,r,s):xc(t))e.push(o.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),Bc(t),t=l.next,c=l.next;else if((t=l)===c){a?1===a?vc(t=Mc(_c(t),e,n),e,n,i,r,s,2):2===a&&Sc(t,e,n,i,r,s):vc(_c(t),e,n,i,r,s,1);break}}function xc(t){const e=t.prev,n=t,i=t.next;if(Lc(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Rc(r,o,s,l,a,c,m.x,m.y)&&Lc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yc(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Lc(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,_=wc(p,m,e,n,i),v=wc(f,g,e,n,i);let x=t.prevZ,y=t.nextZ;for(;x&&x.z>=_&&y&&y.z<=v;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mc(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!Pc(r,s)&&Ic(r,i,i.next,s)&&Nc(r,s)&&Nc(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Bc(i),Bc(i.next),i=t=s),i=i.next}while(i!==t);return _c(i)}function Sc(t,e,n,i,r,s){let a=t;do{let t=a.next.next;for(;t!==a.prev;){if(a.i!==t.i&&Cc(a,t)){let o=Oc(a,t);return a=_c(a,a.next),o=_c(o,o.next),vc(a,e,n,i,r,s,0),void vc(o,e,n,i,r,s,0)}t=t.next}a=a.next}while(a!==t)}function bc(t,e){return t.x-e.x}function Tc(t,e){const n=function(t,e){let n,i=e,r=-1/0;const s=t.x,a=t.y;do{if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){const t=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(t<=s&&t>r&&(r=t,n=i.x<i.next.x?i:i.next,t===s))return n}i=i.next}while(i!==e);if(!n)return null;const o=n,l=n.x,c=n.y;let h,u=1/0;i=n;do{s>=i.x&&i.x>=l&&s!==i.x&&Rc(a<c?s:r,a,l,c,a<c?r:s,a,i.x,i.y)&&(h=Math.abs(a-i.y)/(s-i.x),Nc(i,t)&&(h<u||h===u&&(i.x>n.x||i.x===n.x&&Ec(n,i)))&&(n=i,u=h)),i=i.next}while(i!==o);return n}(t,e);if(!n)return e;const i=Oc(n,t);return _c(i,i.next),_c(n,n.next)}function Ec(t,e){return Lc(t.prev,t,e.prev)<0&&Lc(e.next,t,t.next)<0}function wc(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Ac(t){let e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function Rc(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Cc(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Ic(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&(Nc(t,e)&&Nc(e,t)&&function(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next}while(n!==t);return i}(t,e)&&(Lc(t.prev,t,e.prev)||Lc(t,e.prev,e))||Pc(t,e)&&Lc(t.prev,t,t.next)>0&&Lc(e.prev,e,e.next)>0)}function Lc(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Pc(t,e){return t.x===e.x&&t.y===e.y}function Ic(t,e,n,i){const r=Dc(Lc(t,e,n)),s=Dc(Lc(t,e,i)),a=Dc(Lc(n,i,t)),o=Dc(Lc(n,i,e));return r!==s&&a!==o||(!(0!==r||!Uc(t,n,e))||(!(0!==s||!Uc(t,i,e))||(!(0!==a||!Uc(n,t,i))||!(0!==o||!Uc(n,e,i)))))}function Uc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Dc(t){return t>0?1:t<0?-1:0}function Nc(t,e){return Lc(t.prev,t,t.next)<0?Lc(t,e,t.next)>=0&&Lc(t,t.prev,e)>=0:Lc(t,e,t.prev)<0||Lc(t,t.next,e)<0}function Oc(t,e){const n=new zc(t.i,t.x,t.y),i=new zc(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Fc(t,e,n,i){const r=new zc(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function zc(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Gc{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return.5*n}static isClockWise(t){return Gc.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Hc(t),Vc(n,t);let s=t.length;e.forEach(Hc);for(let t=0;t<e.length;t++)i.push(s),s+=e[t].length,Vc(n,e[t]);const a=fc(n,i);for(let t=0;t<a.length;t+=3)r.push(a.slice(t,t+3));return r}}function Hc(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Vc(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class kc extends Ii{constructor(t=new mc([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let e=0,n=t.length;e<n;e++){s(t[e])}function s(t){const s=[],a=void 0!==e.curveSegments?e.curveSegments:12,o=void 0!==e.steps?e.steps:1,l=void 0!==e.depth?e.depth:1;let c=void 0===e.bevelEnabled||e.bevelEnabled,h=void 0!==e.bevelThickness?e.bevelThickness:.2,u=void 0!==e.bevelSize?e.bevelSize:h-.1,d=void 0!==e.bevelOffset?e.bevelOffset:0,p=void 0!==e.bevelSegments?e.bevelSegments:3;const m=e.extrudePath,f=void 0!==e.UVGenerator?e.UVGenerator:Wc;let g,_,v,x,y,M=!1;m&&(g=m.getSpacedPoints(o),M=!0,c=!1,_=m.computeFrenetFrames(o,!1),v=new We,x=new We,y=new We),c||(p=0,h=0,u=0,d=0);const S=t.extractPoints(a);let b=S.shape;const T=S.holes;if(!Gc.isClockWise(b)){b=b.reverse();for(let t=0,e=T.length;t<e;t++){const e=T[t];Gc.isClockWise(e)&&(T[t]=e.reverse())}}const E=Gc.triangulateShape(b,T),w=b;for(let t=0,e=T.length;t<e;t++){const e=T[t];b=b.concat(e)}function A(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),t.clone().addScaledVector(e,n)}const R=b.length,C=E.length;function L(t,e,n){let i,r,s;const a=t.x-e.x,o=t.y-e.y,l=n.x-t.x,c=n.y-t.y,h=a*a+o*o,u=a*c-o*l;if(Math.abs(u)>Number.EPSILON){const u=Math.sqrt(h),d=Math.sqrt(l*l+c*c),p=e.x-o/u,m=e.y+a/u,f=((n.x-c/d-p)*c-(n.y+l/d-m)*l)/(a*c-o*l);i=p+a*f-t.x,r=m+o*f-t.y;const g=i*i+r*r;if(g<=2)return new me(i,r);s=Math.sqrt(g/2)}else{let t=!1;a>Number.EPSILON?l>Number.EPSILON&&(t=!0):a<-Number.EPSILON?l<-Number.EPSILON&&(t=!0):Math.sign(o)===Math.sign(c)&&(t=!0),t?(i=-o,r=a,s=Math.sqrt(h)):(i=a,r=o,s=Math.sqrt(h/2))}return new me(i/s,r/s)}const P=[];for(let t=0,e=w.length,n=e-1,i=t+1;t<e;t++,n++,i++)n===e&&(n=0),i===e&&(i=0),P[t]=L(w[t],w[n],w[i]);const I=[];let U,D=P.concat();for(let t=0,e=T.length;t<e;t++){const e=T[t];U=[];for(let t=0,n=e.length,i=n-1,r=t+1;t<n;t++,i++,r++)i===n&&(i=0),r===n&&(r=0),U[t]=L(e[t],e[i],e[r]);I.push(U),D=D.concat(U)}for(let t=0;t<p;t++){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,-n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);F(r.x,r.y,-n)}}}const N=u+d;for(let t=0;t<R;t++){const e=c?A(b[t],D[t],N):b[t];M?(x.copy(_.normals[0]).multiplyScalar(e.x),v.copy(_.binormals[0]).multiplyScalar(e.y),y.copy(g[0]).add(x).add(v),F(y.x,y.y,y.z)):F(e.x,e.y,0)}for(let t=1;t<=o;t++)for(let e=0;e<R;e++){const n=c?A(b[e],D[e],N):b[e];M?(x.copy(_.normals[t]).multiplyScalar(n.x),v.copy(_.binormals[t]).multiplyScalar(n.y),y.copy(g[t]).add(x).add(v),F(y.x,y.y,y.z)):F(n.x,n.y,l/o*t)}for(let t=p-1;t>=0;t--){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,l+n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);M?F(r.x,r.y+g[o-1].y,g[o-1].x+n):F(r.x,r.y,l+n)}}}function O(t,e){let n=t.length;for(;--n>=0;){const i=n;let r=n-1;r<0&&(r=t.length-1);for(let t=0,n=o+2*p;t<n;t++){const n=R*t,s=R*(t+1);z(e+i+n,e+r+n,e+r+s,e+i+s)}}}function F(t,e,n){s.push(t),s.push(e),s.push(n)}function B(t,e,r){G(t),G(e),G(r);const s=i.length/3,a=f.generateTopUV(n,i,s-3,s-2,s-1);H(a[0]),H(a[1]),H(a[2])}function z(t,e,r,s){G(t),G(e),G(s),G(e),G(r),G(s);const a=i.length/3,o=f.generateSideWallUV(n,i,a-6,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[3]),H(o[1]),H(o[2]),H(o[3])}function G(t){i.push(s[3*t+0]),i.push(s[3*t+1]),i.push(s[3*t+2])}function H(t){r.push(t.x),r.push(t.y)}!function(){const t=i.length/3;if(c){let t=0,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[2]+e,n[1]+e,n[0]+e)}t=o+2*p,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[0]+e,n[1]+e,n[2]+e)}}else{for(let t=0;t<C;t++){const e=E[t];B(e[2],e[1],e[0])}for(let t=0;t<C;t++){const e=E[t];B(e[0]+R*o,e[1]+R*o,e[2]+R*o)}}n.addGroup(t,i.length/3-t,0)}(),function(){const t=i.length/3;let e=0;O(w,e),e+=w.length;for(let t=0,n=T.length;t<n;t++){const n=T[t];O(n,e),e+=n.length}n.addGroup(t,i.length/3-t,1)}()}this.setAttribute("position",new Ti(i,3)),this.setAttribute("uv",new Ti(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e,n){if(n.shapes=[],Array.isArray(t))for(let e=0,i=t.length;e<i;e++){const i=t[e];n.shapes.push(i.uuid)}else n.shapes.push(t.uuid);n.options=Object.assign({},e),void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON());return n}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}const i=t.options.extrudePath;return void 0!==i&&(t.options.extrudePath=(new Ql[i.type]).fromJSON(i)),new kc(n,t.options)}}const Wc={generateTopUV:function(t,e,n,i,r){const s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new me(s,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],f=e[3*s],g=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-m),new me(f,1-_)]:[new me(o,1-l),new me(h,1-u),new me(p,1-m),new me(g,1-_)]}};class Xc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}class jc extends oc{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jc(t.radius,t.detail)}}class qc extends Ii{constructor(t=.5,e=1,n=32,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);const a=[],o=[],l=[],c=[];let h=t;const u=(e-t)/(i=Math.max(1,i)),d=new We,p=new me;for(let t=0;t<=i;t++){for(let t=0;t<=n;t++){const i=r+t/n*s;d.x=h*Math.cos(i),d.y=h*Math.sin(i),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let t=0;t<i;t++){const e=t*(n+1);for(let t=0;t<n;t++){const i=t+e,r=i,s=i+n+1,o=i+n+2,l=i+1;a.push(r,s,l),a.push(s,o,l)}}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yc extends Ii{constructor(t=new mc([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],s=[];let a=0,o=0;if(!1===Array.isArray(t))l(t);else for(let e=0;e<t.length;e++)l(t[e]),this.addGroup(a,o,e),a+=o,o=0;function l(t){const a=i.length/3,l=t.extractPoints(e);let c=l.shape;const h=l.holes;!1===Gc.isClockWise(c)&&(c=c.reverse());for(let t=0,e=h.length;t<e;t++){const e=h[t];!0===Gc.isClockWise(e)&&(h[t]=e.reverse())}const u=Gc.triangulateShape(c,h);for(let t=0,e=h.length;t<e;t++){const e=h[t];c=c.concat(e)}for(let t=0,e=c.length;t<e;t++){const e=c[t];i.push(e.x,e.y,0),r.push(0,0,1),s.push(e.x,e.y)}for(let t=0,e=u.length;t<e;t++){const e=u[t],i=e[0]+a,r=e[1]+a,s=e[2]+a;n.push(i,r,s),o+=3}}this.setIndex(n),this.setAttribute("position",new Ti(i,3)),this.setAttribute("normal",new Ti(r,3)),this.setAttribute("uv",new Ti(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}(this.parameters.shapes,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}return new Yc(n,t.curveSegments)}}class Zc extends Ii{constructor(t=1,e=32,n=16,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(s+a,Math.PI);let l=0;const c=[],h=new We,u=new We,d=[],p=[],m=[],f=[];for(let d=0;d<=n;d++){const g=[],_=d/n;let v=0;0===d&&0===s?v=.5/e:d===n&&o===Math.PI&&(v=-.5/e);for(let n=0;n<=e;n++){const o=n/e;h.x=-t*Math.cos(i+o*r)*Math.sin(s+_*a),h.y=t*Math.cos(s+_*a),h.z=t*Math.sin(i+o*r)*Math.sin(s+_*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(o+v,1-_),g.push(l++)}c.push(g)}for(let t=0;t<n;t++)for(let i=0;i<e;i++){const e=c[t][i+1],r=c[t][i],a=c[t+1][i],l=c[t+1][i+1];(0!==t||s>0)&&d.push(e,r,l),(t!==n-1||o<Math.PI)&&d.push(r,a,l)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jc extends oc{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jc(t.radius,t.detail)}}class Kc extends Ii{constructor(t=1,e=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new We,h=new We,u=new We;for(let s=0;s<=n;s++)for(let d=0;d<=i;d++){const p=d/i*r,m=s/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(p),h.y=(t+e*Math.cos(m))*Math.sin(p),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(d/i),l.push(s/n)}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*t+e-1,r=(i+1)*(t-1)+e-1,a=(i+1)*(t-1)+e,o=(i+1)*t+e;s.push(n,r,o),s.push(r,a,o)}this.setIndex(s),this.setAttribute("position",new Ti(a,3)),this.setAttribute("normal",new Ti(o,3)),this.setAttribute("uv",new Ti(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $c extends Ii{constructor(t=1,e=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new We,u=new We,d=new We,p=new We,m=new We,f=new We,g=new We;for(let a=0;a<=n;++a){const v=a/n*r*Math.PI*2;_(v,r,s,t,d),_(v+.01,r,s,t,p),f.subVectors(p,d),g.addVectors(p,d),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let t=0;t<=i;++t){const r=t/i*Math.PI*2,s=-e*Math.cos(r),p=e*Math.sin(r);h.x=d.x+(s*g.x+p*m.x),h.y=d.y+(s*g.y+p*m.y),h.z=d.z+(s*g.z+p*m.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(a/n),c.push(t/i)}}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,o=(i+1)*(t-1)+e;a.push(n,r,o),a.push(r,s,o)}function _(t,e,n,i,r){const s=Math.cos(t),a=Math.sin(t),o=n/e*t,l=Math.cos(o);r.x=i*(2+l)*.5*s,r.y=i*(2+l)*a*.5,r.z=i*Math.sin(o)*.5}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Qc extends Ii{constructor(t=new Kl(new We(-1,-1,0),new We(-1,1,0),new We(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new We,o=new We,l=new me;let c=new We;const h=[],u=[],d=[],p=[];function m(r){c=t.getPointAt(r/e,c);const l=s.normals[r],d=s.binormals[r];for(let t=0;t<=i;t++){const e=t/i*Math.PI*2,r=Math.sin(e),s=-Math.cos(e);o.x=s*l.x+r*d.x,o.y=s*l.y+r*d.y,o.z=s*l.z+r*d.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}!function(){for(let t=0;t<e;t++)m(t);m(!1===r?e:0),function(){for(let t=0;t<=e;t++)for(let n=0;n<=i;n++)l.x=t/e,l.y=n/i,d.push(l.x,l.y)}(),function(){for(let t=1;t<=e;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,a=(i+1)*(t-1)+e;p.push(n,r,a),p.push(r,s,a)}}()}(),this.setIndex(p),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qc((new Ql[t.path.type]).fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class th extends Ii{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},null!==t){const e=[],n=new Set,i=new We,r=new We;if(null!==t.index){const s=t.attributes.position,a=t.index;let o=t.groups;0===o.length&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let t=0,l=o.length;t<l;++t){const l=o[t],c=l.start;for(let t=c,o=c+l.count;t<o;t+=3)for(let o=0;o<3;o++){const l=a.getX(t+o),c=a.getX(t+(o+1)%3);i.fromBufferAttribute(s,l),r.fromBufferAttribute(s,c),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const s=t.attributes.position;for(let t=0,a=s.count/3;t<a;t++)for(let a=0;a<3;a++){const o=3*t+a,l=3*t+(a+1)%3;i.fromBufferAttribute(s,o),r.fromBufferAttribute(s,l),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ti(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function eh(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return!0!==n.has(i)&&!0!==n.has(r)&&(n.add(i),n.add(r),!0)}var nh=Object.freeze({__proto__:null,BoxGeometry:$i,CapsuleGeometry:ic,CircleGeometry:rc,ConeGeometry:ac,CylinderGeometry:sc,DodecahedronGeometry:lc,EdgesGeometry:pc,ExtrudeGeometry:kc,IcosahedronGeometry:Xc,LatheGeometry:nc,OctahedronGeometry:jc,PlaneGeometry:xr,PolyhedronGeometry:oc,RingGeometry:qc,ShapeGeometry:Yc,SphereGeometry:Zc,TetrahedronGeometry:Jc,TorusGeometry:Kc,TorusKnotGeometry:$c,TubeGeometry:Qc,WireframeGeometry:th});class ih extends di{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ci(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class rh extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sh extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ci(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ah extends sh{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ci(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ci(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ci(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class oh extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ci(16777215),this.specular=new ci(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lh extends di{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ci(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class ch extends di{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class hh extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uh extends di{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ci(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dh extends fl{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function ph(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)}function mh(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function fh(t){const e=t.length,n=new Array(e);for(let t=0;t!==e;++t)n[t]=t;return n.sort((function(e,n){return t[e]-t[n]})),n}function gh(t,e,n){const i=t.length,r=new t.constructor(i);for(let s=0,a=0;a!==i;++s){const i=n[s]*e;for(let n=0;n!==e;++n)r[a++]=t[i+n]}return r}function _h(t,e,n,i){let r=1,s=t[0];for(;void 0!==s&&void 0===s[i];)s=t[r++];if(void 0===s)return;let a=s[i];if(void 0!==a)if(Array.isArray(a))do{a=s[i],void 0!==a&&(e.push(s.time),n.push.apply(n,a)),s=t[r++]}while(void 0!==s);else if(void 0!==a.toArray)do{a=s[i],void 0!==a&&(e.push(s.time),a.toArray(n,n.length)),s=t[r++]}while(void 0!==s);else do{a=s[i],void 0!==a&&(e.push(s.time),n.push(a)),s=t[r++]}while(void 0!==s)}const vh={convertArray:ph,isTypedArray:mh,getKeyframeOrder:fh,sortedArray:gh,flattenJSON:_h,subclip:function(t,e,n,i,r=30){const s=t.clone();s.name=e;const a=[];for(let t=0;t<s.tracks.length;++t){const e=s.tracks[t],o=e.getValueSize(),l=[],c=[];for(let t=0;t<e.times.length;++t){const s=e.times[t]*r;if(!(s<n||s>=i)){l.push(e.times[t]);for(let n=0;n<o;++n)c.push(e.values[t*o+n])}}0!==l.length&&(e.times=ph(l,e.times.constructor),e.values=ph(c,e.values.constructor),a.push(e))}s.tracks=a;let o=1/0;for(let t=0;t<s.tracks.length;++t)o>s.tracks[t].times[0]&&(o=s.tracks[t].times[0]);for(let t=0;t<s.tracks.length;++t)s.tracks[t].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(t,e=0,n=t,i=30){i<=0&&(i=30);const r=n.tracks.length,s=e/i;for(let e=0;e<r;++e){const i=n.tracks[e],r=i.ValueTypeName;if("bool"===r||"string"===r)continue;const a=t.tracks.find((function(t){return t.name===i.name&&t.ValueTypeName===r}));if(void 0===a)continue;let o=0;const l=i.getValueSize();i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=l/3);let c=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);const u=i.times.length-1;let d;if(s<=i.times[0]){const t=o,e=l-o;d=i.values.slice(t,e)}else if(s>=i.times[u]){const t=u*l+o,e=t+l-o;d=i.values.slice(t,e)}else{const t=i.createInterpolant(),e=o,n=l-o;t.evaluate(s),d=t.resultBuffer.slice(e,n)}if("quaternion"===r){(new ke).fromArray(d).normalize().conjugate().toArray(d)}const p=a.times.length;for(let t=0;t<p;++t){const e=t*h+c;if("quaternion"===r)ke.multiplyQuaternionsFlat(a.values,e,d,0,a.values,e);else{const t=h-2*c;for(let n=0;n<t;++n)a.values[e+n]-=d[n]}}}return t.blendMode=Ot,t}};class xh{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let s;n:{i:if(!(t<i)){for(let s=n+2;;){if(void 0===i){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=e[++n],t<i)break e}s=e.length;break n}if(t>=r)break t;{const a=e[1];t<a&&(n=2,r=a);for(let s=n-2;;){if(void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=r,r=e[--n-1],t>=r)break e}s=n,n=0}}for(;n<s;){const i=n+s>>>1;t<e[i]?s=i:n=i+1}if(i=e[n],r=e[n-1],void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(void 0===i)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let t=0;t!==i;++t)e[t]=n[r+t];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yh extends xh{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:It,endingEnd:It}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,s=t+1,a=i[r],o=i[s];if(void 0===a)switch(this.getSettings_().endingStart){case Ut:r=t,a=2*e-n;break;case Dt:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(void 0===o)switch(this.getSettings_().endingEnd){case Ut:s=t,o=2*n-e;break;case Dt:s=1,o=n+i[1]-i[0];break;default:s=t-1,o=e}const l=.5*(n-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,_=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,v=(-1-d)*f+(1.5+d)*m+.5*p,x=d*f-d*m;for(let t=0;t!==a;++t)r[t]=g*s[c+t]+_*s[l+t]+v*s[o+t]+x*s[h+t];return r}}class Mh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let t=0;t!==a;++t)r[t]=s[l+t]*h+s[o+t]*c;return r}}class Sh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class bh{constructor(t,e,n,i){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ph(e,this.TimeBufferType),this.values=ph(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ph(t.times,Array),values:ph(t.values,Array)};const e=t.getInterpolation();e!==t.DefaultInterpolation&&(n.interpolation=e)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ct:e=this.InterpolantFactoryMethodDiscrete;break;case Lt:e=this.InterpolantFactoryMethodLinear;break;case Pt:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){const e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(e);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ct;case this.InterpolantFactoryMethodLinear:return Lt;case this.InterpolantFactoryMethodSmooth:return Pt}}getValueSize(){return this.values.length/this.times.length}shift(t){if(0!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(1!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;-1!==s&&n[s]>e;)--s;if(++s,0!==r||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const t=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*t,s*t)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;0===r&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let e=0;e!==r;e++){const i=n[e];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,e,i),t=!1;break}if(null!==s&&s>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,e,i,s),t=!1;break}s=i}if(void 0!==i&&mh(i))for(let e=0,n=i.length;e!==n;++e){const n=i[e];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,e,n),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pt,r=t.length-1;let s=1;for(let a=1;a<r;++a){let r=!1;const o=t[a];if(o!==t[a+1]&&(1!==a||o!==t[0]))if(i)r=!0;else{const t=a*n,i=t-n,s=t+n;for(let a=0;a!==n;++a){const n=e[t+a];if(n!==e[i+a]||n!==e[s+a]){r=!0;break}}}if(r){if(a!==s){t[s]=t[a];const i=a*n,r=s*n;for(let t=0;t!==n;++t)e[r+t]=e[i+t]}++s}}if(r>0){t[s]=t[r];for(let t=r*n,i=s*n,a=0;a!==n;++a)e[i+a]=e[t+a];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}bh.prototype.TimeBufferType=Float32Array,bh.prototype.ValueBufferType=Float32Array,bh.prototype.DefaultInterpolation=Lt;class Th extends bh{}Th.prototype.ValueTypeName="bool",Th.prototype.ValueBufferType=Array,Th.prototype.DefaultInterpolation=Ct,Th.prototype.InterpolantFactoryMethodLinear=void 0,Th.prototype.InterpolantFactoryMethodSmooth=void 0;class Eh extends bh{}Eh.prototype.ValueTypeName="color";class wh extends bh{}wh.prototype.ValueTypeName="number";class Ah extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e);let l=t*a;for(let t=l+a;l!==t;l+=4)ke.slerpFlat(r,0,s,l-a,s,l,o);return r}}class Rh extends bh{InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}}Rh.prototype.ValueTypeName="quaternion",Rh.prototype.DefaultInterpolation=Lt,Rh.prototype.InterpolantFactoryMethodSmooth=void 0;class Ch extends bh{}Ch.prototype.ValueTypeName="string",Ch.prototype.ValueBufferType=Array,Ch.prototype.DefaultInterpolation=Ct,Ch.prototype.InterpolantFactoryMethodLinear=void 0,Ch.prototype.InterpolantFactoryMethodSmooth=void 0;class Lh extends bh{}Lh.prototype.ValueTypeName="vector";class Ph{constructor(t,e=-1,n,i=2500){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=se(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let t=0,r=n.length;t!==r;++t)e.push(Ih(n[t]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let t=0,i=n.length;t!==i;++t)e.push(bh.toJSON(n[t]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,s=[];for(let t=0;t<r;t++){let a=[],o=[];a.push((t+r-1)%r,t,(t+1)%r),o.push(0,1,0);const l=fh(a);a=gh(a,1,l),o=gh(o,1,l),i||0!==a[0]||(a.push(r),o.push(o[0])),s.push(new wh(".morphTargetInfluences["+e[t].name+"]",a,o).scale(1/n))}return new this(t,-1,s)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const e=t;n=e.geometry&&e.geometry.animations||e.animations}for(let t=0;t<n.length;t++)if(n[t].name===e)return n[t];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let e=0,n=t.length;e<n;e++){const n=t[e],s=n.name.match(r);if(s&&s.length>1){const t=s[1];let e=i[t];e||(i[t]=e=[]),e.push(n)}}const s=[];for(const t in i)s.push(this.CreateFromMorphTargetSequence(t,i[t],e,n));return s}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(t,e,n,i,r){if(0!==n.length){const s=[],a=[];_h(n,s,a,i),0!==s.length&&r.push(new t(e,s,a))}},i=[],r=t.name||"default",s=t.fps||30,a=t.blendMode;let o=t.length||-1;const l=t.hierarchy||[];for(let t=0;t<l.length;t++){const r=l[t].keys;if(r&&0!==r.length)if(r[0].morphTargets){const t={};let e;for(e=0;e<r.length;e++)if(r[e].morphTargets)for(let n=0;n<r[e].morphTargets.length;n++)t[r[e].morphTargets[n]]=-1;for(const n in t){const t=[],s=[];for(let i=0;i!==r[e].morphTargets.length;++i){const i=r[e];t.push(i.time),s.push(i.morphTarget===n?1:0)}i.push(new wh(".morphTargetInfluence["+n+"]",t,s))}o=t.length*s}else{const s=".bones["+e[t].name+"]";n(Lh,s+".position",r,"pos",i),n(Rh,s+".quaternion",r,"rot",i),n(Lh,s+".scale",r,"scl",i)}}if(0===i.length)return null;return new this(r,o,i,a)}resetDuration(){let t=0;for(let e=0,n=this.tracks.length;e!==n;++e){const n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ih(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wh;case"vector":case"vector2":case"vector3":case"vector4":return Lh;case"color":return Eh;case"quaternion":return Rh;case"bool":case"boolean":return Th;case"string":return Ch}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type);if(void 0===t.times){const e=[],n=[];_h(t.keys,e,n,"value"),t.times=e,t.values=n}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}const Uh={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Dh{constructor(t,e,n){const i=this;let r,s=!1,a=0,o=0;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===s&&void 0!==i.onStart&&i.onStart(t,a,o),s=!0},this.itemEnd=function(t){a++,void 0!==i.onProgress&&i.onProgress(t,a,o),a===o&&(s=!1,void 0!==i.onLoad&&i.onLoad())},this.itemError=function(t){void 0!==i.onError&&i.onError(t)},this.resolveURL=function(t){return r?r(t):t},this.setURLModifier=function(t){return r=t,this},this.addHandler=function(t,e){return l.push(t,e),this},this.removeHandler=function(t){const e=l.indexOf(t);return-1!==e&&l.splice(e,2),this},this.getHandler=function(t){for(let e=0,n=l.length;e<n;e+=2){const n=l[e],i=l[e+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null}}}const Nh=new Dh;class Oh{constructor(t){this.manager=void 0!==t?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise((function(i,r){n.load(t,i,e,r)}))}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fh={};class Bh extends Error{constructor(t,e){super(t),this.response=e}}class zh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Uh.get(t);if(void 0!==r)return this.manager.itemStart(t),setTimeout((()=>{e&&e(r),this.manager.itemEnd(t)}),0),r;if(void 0!==Fh[t])return void Fh[t].push({onLoad:e,onProgress:n,onError:i});Fh[t]=[],Fh[t].push({onLoad:e,onProgress:n,onError:i});const s=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(s).then((e=>{if(200===e.status||0===e.status){if(0===e.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),"undefined"==typeof ReadableStream||void 0===e.body||void 0===e.body.getReader)return e;const n=Fh[t],i=e.body.getReader(),r=e.headers.get("Content-Length")||e.headers.get("X-File-Size"),s=r?parseInt(r):0,a=0!==s;let o=0;const l=new ReadableStream({start(t){!function e(){i.read().then((({done:i,value:r})=>{if(i)t.close();else{o+=r.byteLength;const i=new ProgressEvent("progress",{lengthComputable:a,loaded:o,total:s});for(let t=0,e=n.length;t<e;t++){const e=n[t];e.onProgress&&e.onProgress(i)}t.enqueue(r),e()}}))}()}});return new Response(l)}throw new Bh(`fetch for "${e.url}" responded with ${e.status}: ${e.statusText}`,e)})).then((t=>{switch(o){case"arraybuffer":return t.arrayBuffer();case"blob":return t.blob();case"document":return t.text().then((t=>(new DOMParser).parseFromString(t,a)));case"json":return t.json();default:if(void 0===a)return t.text();{const e=/charset="?([^;"\s]*)"?/i.exec(a),n=e&&e[1]?e[1].toLowerCase():void 0,i=new TextDecoder(n);return t.arrayBuffer().then((t=>i.decode(t)))}}})).then((e=>{Uh.add(t,e);const n=Fh[t];delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onLoad&&i.onLoad(e)}})).catch((e=>{const n=Fh[t];if(void 0===n)throw this.manager.itemError(t),e;delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}this.manager.itemError(t)})).finally((()=>{this.manager.itemEnd(t)})),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Gh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a=ye("img");function o(){c(),Uh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(e){c(),i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),"data:"!==t.slice(0,5)&&void 0!==this.crossOrigin&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Hh extends jn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ci(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),e}}class Vh extends Hh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ci(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kh=new Mn,Wh=new We,Xh=new We;class jh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return(new this.constructor).copy(this)}toJSON(){const t={};return 0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qh extends jh{constructor(){super(new sr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=2*re*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;n===e.fov&&i===e.aspect&&r===e.far||(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Yh extends Hh{constructor(t,e,n=0,i=Math.PI/3,r=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zh=new Mn,Jh=new We,Kh=new We;class $h extends jh{constructor(){super(new sr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new We(1,0,0),new We(-1,0,0),new We(0,0,1),new We(0,0,-1),new We(0,1,0),new We(0,-1,0)],this._cubeUps=[new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,0,1),new We(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jh.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jh),Kh.copy(n.position),Kh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kh),n.updateMatrixWorld(),i.makeTranslation(-Jh.x,-Jh.y,-Jh.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}}class Qh extends Hh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $h}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tu extends jh{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends Hh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nu extends Hh{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class iu extends Hh{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class ru{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new We)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],n*i*1.092548),e.addScaledVector(s[5],i*r*1.092548),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],n*r*1.092548),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],1.023328*i),e.addScaledVector(s[2],1.023328*r),e.addScaledVector(s[3],1.023328*n),e.addScaledVector(s[4],.858086*n*i),e.addScaledVector(s[5],.858086*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],.858086*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return(new this.constructor).copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+3*i);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+3*i);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}class su extends Hh{constructor(t=new ru,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class au extends Oh{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=this.textures;function n(t){return void 0===e[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),e[t]}const i=au.createMaterialFromType(t.type);if(void 0!==t.uuid&&(i.uuid=t.uuid),void 0!==t.name&&(i.name=t.name),void 0!==t.color&&void 0!==i.color&&i.color.setHex(t.color),void 0!==t.roughness&&(i.roughness=t.roughness),void 0!==t.metalness&&(i.metalness=t.metalness),void 0!==t.sheen&&(i.sheen=t.sheen),void 0!==t.sheenColor&&(i.sheenColor=(new ci).setHex(t.sheenColor)),void 0!==t.sheenRoughness&&(i.sheenRoughness=t.sheenRoughness),void 0!==t.emissive&&void 0!==i.emissive&&i.emissive.setHex(t.emissive),void 0!==t.specular&&void 0!==i.specular&&i.specular.setHex(t.specular),void 0!==t.specularIntensity&&(i.specularIntensity=t.specularIntensity),void 0!==t.specularColor&&void 0!==i.specularColor&&i.specularColor.setHex(t.specularColor),void 0!==t.shininess&&(i.shininess=t.shininess),void 0!==t.clearcoat&&(i.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(i.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.iridescence&&(i.iridescence=t.iridescence),void 0!==t.iridescenceIOR&&(i.iridescenceIOR=t.iridescenceIOR),void 0!==t.iridescenceThicknessRange&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),void 0!==t.transmission&&(i.transmission=t.transmission),void 0!==t.thickness&&(i.thickness=t.thickness),void 0!==t.attenuationDistance&&(i.attenuationDistance=t.attenuationDistance),void 0!==t.attenuationColor&&void 0!==i.attenuationColor&&i.attenuationColor.setHex(t.attenuationColor),void 0!==t.anisotropy&&(i.anisotropy=t.anisotropy),void 0!==t.anisotropyRotation&&(i.anisotropyRotation=t.anisotropyRotation),void 0!==t.fog&&(i.fog=t.fog),void 0!==t.flatShading&&(i.flatShading=t.flatShading),void 0!==t.blending&&(i.blending=t.blending),void 0!==t.combine&&(i.combine=t.combine),void 0!==t.side&&(i.side=t.side),void 0!==t.shadowSide&&(i.shadowSide=t.shadowSide),void 0!==t.opacity&&(i.opacity=t.opacity),void 0!==t.transparent&&(i.transparent=t.transparent),void 0!==t.alphaTest&&(i.alphaTest=t.alphaTest),void 0!==t.alphaHash&&(i.alphaHash=t.alphaHash),void 0!==t.depthFunc&&(i.depthFunc=t.depthFunc),void 0!==t.depthTest&&(i.depthTest=t.depthTest),void 0!==t.depthWrite&&(i.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(i.colorWrite=t.colorWrite),void 0!==t.blendSrc&&(i.blendSrc=t.blendSrc),void 0!==t.blendDst&&(i.blendDst=t.blendDst),void 0!==t.blendEquation&&(i.blendEquation=t.blendEquation),void 0!==t.blendSrcAlpha&&(i.blendSrcAlpha=t.blendSrcAlpha),void 0!==t.blendDstAlpha&&(i.blendDstAlpha=t.blendDstAlpha),void 0!==t.blendEquationAlpha&&(i.blendEquationAlpha=t.blendEquationAlpha),void 0!==t.blendColor&&void 0!==i.blendColor&&i.blendColor.setHex(t.blendColor),void 0!==t.blendAlpha&&(i.blendAlpha=t.blendAlpha),void 0!==t.stencilWriteMask&&(i.stencilWriteMask=t.stencilWriteMask),void 0!==t.stencilFunc&&(i.stencilFunc=t.stencilFunc),void 0!==t.stencilRef&&(i.stencilRef=t.stencilRef),void 0!==t.stencilFuncMask&&(i.stencilFuncMask=t.stencilFuncMask),void 0!==t.stencilFail&&(i.stencilFail=t.stencilFail),void 0!==t.stencilZFail&&(i.stencilZFail=t.stencilZFail),void 0!==t.stencilZPass&&(i.stencilZPass=t.stencilZPass),void 0!==t.stencilWrite&&(i.stencilWrite=t.stencilWrite),void 0!==t.wireframe&&(i.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(i.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(i.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(i.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(i.rotation=t.rotation),void 0!==t.linewidth&&(i.linewidth=t.linewidth),void 0!==t.dashSize&&(i.dashSize=t.dashSize),void 0!==t.gapSize&&(i.gapSize=t.gapSize),void 0!==t.scale&&(i.scale=t.scale),void 0!==t.polygonOffset&&(i.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(i.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(i.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.dithering&&(i.dithering=t.dithering),void 0!==t.alphaToCoverage&&(i.alphaToCoverage=t.alphaToCoverage),void 0!==t.premultipliedAlpha&&(i.premultipliedAlpha=t.premultipliedAlpha),void 0!==t.forceSinglePass&&(i.forceSinglePass=t.forceSinglePass),void 0!==t.visible&&(i.visible=t.visible),void 0!==t.toneMapped&&(i.toneMapped=t.toneMapped),void 0!==t.userData&&(i.userData=t.userData),void 0!==t.vertexColors&&("number"==typeof t.vertexColors?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),void 0!==t.uniforms)for(const e in t.uniforms){const r=t.uniforms[e];switch(i.uniforms[e]={},r.type){case"t":i.uniforms[e].value=n(r.value);break;case"c":i.uniforms[e].value=(new ci).setHex(r.value);break;case"v2":i.uniforms[e].value=(new me).fromArray(r.value);break;case"v3":i.uniforms[e].value=(new We).fromArray(r.value);break;case"v4":i.uniforms[e].value=(new Be).fromArray(r.value);break;case"m3":i.uniforms[e].value=(new fe).fromArray(r.value);break;case"m4":i.uniforms[e].value=(new Mn).fromArray(r.value);break;default:i.uniforms[e].value=r.value}}if(void 0!==t.defines&&(i.defines=t.defines),void 0!==t.vertexShader&&(i.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(i.fragmentShader=t.fragmentShader),void 0!==t.glslVersion&&(i.glslVersion=t.glslVersion),void 0!==t.extensions)for(const e in t.extensions)i.extensions[e]=t.extensions[e];if(void 0!==t.lights&&(i.lights=t.lights),void 0!==t.clipping&&(i.clipping=t.clipping),void 0!==t.size&&(i.size=t.size),void 0!==t.sizeAttenuation&&(i.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(i.map=n(t.map)),void 0!==t.matcap&&(i.matcap=n(t.matcap)),void 0!==t.alphaMap&&(i.alphaMap=n(t.alphaMap)),void 0!==t.bumpMap&&(i.bumpMap=n(t.bumpMap)),void 0!==t.bumpScale&&(i.bumpScale=t.bumpScale),void 0!==t.normalMap&&(i.normalMap=n(t.normalMap)),void 0!==t.normalMapType&&(i.normalMapType=t.normalMapType),void 0!==t.normalScale){let e=t.normalScale;!1===Array.isArray(e)&&(e=[e,e]),i.normalScale=(new me).fromArray(e)}return void 0!==t.displacementMap&&(i.displacementMap=n(t.displacementMap)),void 0!==t.displacementScale&&(i.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(i.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(i.roughnessMap=n(t.roughnessMap)),void 0!==t.metalnessMap&&(i.metalnessMap=n(t.metalnessMap)),void 0!==t.emissiveMap&&(i.emissiveMap=n(t.emissiveMap)),void 0!==t.emissiveIntensity&&(i.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(i.specularMap=n(t.specularMap)),void 0!==t.specularIntensityMap&&(i.specularIntensityMap=n(t.specularIntensityMap)),void 0!==t.specularColorMap&&(i.specularColorMap=n(t.specularColorMap)),void 0!==t.envMap&&(i.envMap=n(t.envMap)),void 0!==t.envMapIntensity&&(i.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(i.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(i.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(i.lightMap=n(t.lightMap)),void 0!==t.lightMapIntensity&&(i.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(i.aoMap=n(t.aoMap)),void 0!==t.aoMapIntensity&&(i.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(i.gradientMap=n(t.gradientMap)),void 0!==t.clearcoatMap&&(i.clearcoatMap=n(t.clearcoatMap)),void 0!==t.clearcoatRoughnessMap&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),void 0!==t.clearcoatNormalMap&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(i.clearcoatNormalScale=(new me).fromArray(t.clearcoatNormalScale)),void 0!==t.iridescenceMap&&(i.iridescenceMap=n(t.iridescenceMap)),void 0!==t.iridescenceThicknessMap&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),void 0!==t.transmissionMap&&(i.transmissionMap=n(t.transmissionMap)),void 0!==t.thicknessMap&&(i.thicknessMap=n(t.thicknessMap)),void 0!==t.anisotropyMap&&(i.anisotropyMap=n(t.anisotropyMap)),void 0!==t.sheenColorMap&&(i.sheenColorMap=n(t.sheenColorMap)),void 0!==t.sheenRoughnessMap&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){return new{ShadowMaterial:ih,SpriteMaterial:lo,RawShaderMaterial:rh,ShaderMaterial:ir,PointsMaterial:wl,MeshPhysicalMaterial:ah,MeshStandardMaterial:sh,MeshPhongMaterial:oh,MeshToonMaterial:lh,MeshNormalMaterial:ch,MeshLambertMaterial:hh,MeshDepthMaterial:Ha,MeshDistanceMaterial:Va,MeshBasicMaterial:pi,MeshMatcapMaterial:uh,LineDashedMaterial:dh,LineBasicMaterial:fl,Material:di}[t]}}class ou{static decodeText(t){if("undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return-1===e?"./":t.slice(0,e+1)}static resolveURL(t,e){return"string"!=typeof t||""===t?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class lu extends Ii{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cu extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e={},n={};function i(t,i){if(void 0!==e[i])return e[i];const r=t.interleavedBuffers[i],s=function(t,e){if(void 0!==n[e])return n[e];const i=t.arrayBuffers,r=i[e],s=new Uint32Array(r).buffer;return n[e]=s,s}(t,r.buffer),a=xe(r.type,s),o=new so(a,r.stride);return o.uuid=r.uuid,e[i]=o,o}const r=t.isInstancedBufferGeometry?new lu:new Ii,s=t.data.index;if(void 0!==s){const t=xe(s.type,s.array);r.setIndex(new Mi(t,1))}const a=t.data.attributes;for(const e in a){const n=a[e];let s;if(n.isInterleavedBufferAttribute){const e=i(t.data,n.data);s=new oo(e,n.itemSize,n.offset,n.normalized)}else{const t=xe(n.type,n.array);s=new(n.isInstancedBufferAttribute?ko:Mi)(t,n.itemSize,n.normalized)}void 0!==n.name&&(s.name=n.name),void 0!==n.usage&&s.setUsage(n.usage),r.setAttribute(e,s)}const o=t.data.morphAttributes;if(o)for(const e in o){const n=o[e],s=[];for(let e=0,r=n.length;e<r;e++){const r=n[e];let a;if(r.isInterleavedBufferAttribute){const e=i(t.data,r.data);a=new oo(e,r.itemSize,r.offset,r.normalized)}else{const t=xe(r.type,r.array);a=new Mi(t,r.itemSize,r.normalized)}void 0!==r.name&&(a.name=r.name),s.push(a)}r.morphAttributes[e]=s}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const l=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==l)for(let t=0,e=l.length;t!==e;++t){const e=l[t];r.addGroup(e.start,e.count,e.materialIndex)}const c=t.data.boundingSphere;if(void 0!==c){const t=new We;void 0!==c.center&&t.fromArray(c.center),r.boundingSphere=new dn(t,c.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}const hu={UVMapping:S,CubeReflectionMapping:b,CubeRefractionMapping:T,EquirectangularReflectionMapping:E,EquirectangularRefractionMapping:w,CubeUVReflectionMapping:A},uu={RepeatWrapping:R,ClampToEdgeWrapping:C,MirroredRepeatWrapping:L},du={NearestFilter:P,NearestMipmapNearestFilter:I,NearestMipmapLinearFilter:U,LinearFilter:D,LinearMipmapNearestFilter:N,LinearMipmapLinearFilter:O};let pu;class mu{static getContext(){return void 0===pu&&(pu=new(window.AudioContext||window.webkitAudioContext)),pu}static setContext(t){pu=t}}const fu=new Mn,gu=new Mn,_u=new Mn;class vu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=xu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function xu(){return("undefined"==typeof performance?Date:performance).now()}const yu=new We,Mu=new ke,Su=new We,bu=new We;class Tu extends jn{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(!0===this.isPlaying)return void console.warn("THREE.Audio: Audio is already playing.");if(!1===this.hasPlaybackControl)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,!0===this.loop&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(!1!==this.hasPlaybackControl)return this._progress=0,null!==this.source&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(!1!==this._connected){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),!0===this._connected?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,void 0!==this.source.detune)return!0===this.isPlaying&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const Eu=new We,wu=new ke,Au=new We,Ru=new We;class Cu{constructor(t,e,n){let i,r,s;switch(this.binding=t,this.valueSize=n,e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let s=this.cumulativeWeight;if(0===s){for(let t=0;t!==i;++t)n[r+t]=n[t];s=e}else{s+=e;const t=e/s;this._mixBufferRegion(n,r,0,t,i)}this.cumulativeWeight=s}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;0===this.cumulativeWeightAdditive&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const t=e*this._origIndex;this._mixBufferRegion(n,i,t,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let t=e,r=e+e;t!==r;++t)if(n[t]!==n[t+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let t=n,r=i;t!==r;++t)e[t]=e[i+t%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let i=0;i!==r;++i)t[e+i]=t[n+i]}_slerp(t,e,n,i){ke.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const s=this._workIndex*r;ke.multiplyQuaternionsFlat(t,s,t,e,t,n),ke.slerpFlat(t,e,t,e,t,s,i)}_lerp(t,e,n,i,r){const s=1-i;for(let a=0;a!==r;++a){const r=e+a;t[r]=t[r]*s+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let s=0;s!==r;++s){const r=e+s;t[r]=t[r]+t[n+s]*i}}}const Lu="\\[\\]\\.:\\/",Pu=new RegExp("["+Lu+"]","g"),Iu="[^"+Lu+"]",Uu="[^"+Lu.replace("\\.","")+"]",Du=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Iu)+/(WCOD+)?/.source.replace("WCOD",Uu)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu)+"$"),Nu=["material","materials","bones","map"];class Ou{constructor(t,e,n){this.path=e,this.parsedPath=n||Ou.parseTrackName(e),this.node=Ou.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ou.Composite(t,e,n):new Ou(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pu,"")}static parseTrackName(t){const e=Du.exec(t);if(null===e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){const t=n.nodeName.substring(i+1);-1!==Nu.indexOf(t)&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=t)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(void 0===e||""===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){const n=function(t){for(let i=0;i<t.length;i++){const r=t[i];if(r.name===e||r.uuid===e)return r;const s=n(r.children);if(s)return s}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ou.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let i=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let e=0;e<t.length;e++)if(t[e].name===i){i=e;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==i){if(void 0===t[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[i]}}const s=t[i];if(void 0===s){const n=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?a=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(void 0!==r){if("morphTargetInfluences"===i){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==t.morphTargetDictionary[r]&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else void 0!==s.fromArray&&void 0!==s.toArray?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ou.Composite=class{constructor(t,e,n){const i=n||Ou.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];void 0!==i&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ou.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ou.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ou.prototype.GetterByBindingType=[Ou.prototype._getValue_direct,Ou.prototype._getValue_array,Ou.prototype._getValue_arrayElement,Ou.prototype._getValue_toArray],Ou.prototype.SetterByBindingTypeAndVersioning=[[Ou.prototype._setValue_direct,Ou.prototype._setValue_direct_setNeedsUpdate,Ou.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_array,Ou.prototype._setValue_array_setNeedsUpdate,Ou.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_arrayElement,Ou.prototype._setValue_arrayElement_setNeedsUpdate,Ou.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_fromArray,Ou.prototype._setValue_fromArray_setNeedsUpdate,Ou.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fu{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,s=r.length,a=new Array(s),o={endingStart:It,endingEnd:It};for(let t=0;t!==s;++t){const e=r[t].createInterpolant(null);a[t]=e,e.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const n=this._clip.duration,i=t._clip.duration,r=i/n,s=n/i;t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,s=this.timeScale;let a=this._timeScaleInterpolant;null===a&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,o[1]=r+n,l[0]=t/s,l[1]=e/s,this}stopWarping(){const t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled)return void this._updateWeight(t);const r=this._startTime;if(null!==r){const i=(t-r)*n;i<0||0===n?e=0:(this._startTime=null,e=n*i)}e*=this._updateTimeScale(t);const s=this._updateTime(e),a=this._updateWeight(t);if(a>0){const t=this._interpolants,e=this._propertyBindings;if(this.blendMode===Ot)for(let n=0,i=t.length;n!==i;++n)t[n].evaluate(s),e[n].accumulateAdditive(a);else for(let n=0,r=t.length;n!==r;++n)t[n].evaluate(s),e[n].accumulate(i,a)}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(null!==n){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),0===i&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(null!==n){e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const s=2202===n;if(0===t)return-1===r?i:s&&1==(1&r)?e-i:i;if(2200===n){-1===r&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else{if(!(i<0)){this.time=i;break t}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===r&&(t>=0?(r=0,this._setEndings(!0,0===this.repetitions,s)):this._setEndings(0===this.repetitions,!0,s)),i>=e||i<0){const n=Math.floor(i/e);i-=e*n,r+=Math.abs(n);const a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===a){const e=t<0;this._setEndings(e,!e,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:n})}}else this.time=i;if(s&&1==(1&r))return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ut,i.endingEnd=Ut):(i.endingStart=t?this.zeroSlopeAtStart?Ut:It:Dt,i.endingEnd=e?this.zeroSlopeAtEnd?Ut:It:Dt)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let s=this._weightInterpolant;null===s&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,o=s.sampleValues;return a[0]=r,o[0]=e,a[1]=r+t,o[1]=n,this}}const Bu=new Float32Array(1);class zu{constructor(t){this.value=t}clone(){return new zu(void 0===this.value.clone?this.value:this.value.clone())}}let Gu=0;function Hu(t,e){return t.distance-e.distance}function Vu(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),!0===i){const i=t.children;for(let t=0,r=i.length;t<r;t++)Vu(i[t],e,n,!0)}}const ku=new me;const Wu=new We,Xu=new We;const ju=new We;const qu=new We,Yu=new Mn,Zu=new Mn;function Ju(t){const e=[];!0===t.isBone&&e.push(t);for(let n=0;n<t.children.length;n++)e.push.apply(e,Ju(t.children[n]));return e}const Ku=new We,$u=new ci,Qu=new ci;const td=new We,ed=new We,nd=new We;const id=new We,rd=new rr;function sd(t,e,n,i,r,s,a){id.set(r,s,a).unproject(i);const o=e[t];if(void 0!==o){const t=n.getAttribute("position");for(let e=0,n=o.length;e<n;e++)t.setXYZ(o[e],id.x,id.y,id.z)}}const ad=new qe;const od=new We;let ld,cd;"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e}})),"undefined"!=typeof window&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e),t.ACESFilmicToneMapping=_,t.AddEquation=o,t.AddOperation=d,t.AdditiveAnimationBlendMode=Ot,t.AdditiveBlending=2,t.AgXToneMapping=x,t.AlphaFormat=1021,t.AlwaysCompare=519,t.AlwaysDepth=1,t.AlwaysStencilFunc=519,t.AmbientLight=nu,t.AnimationAction=Fu,t.AnimationClip=Ph,t.AnimationLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=Ph.parse(t[n]);e.push(i)}return e}},t.AnimationMixer=class extends te{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,s=t._propertyBindings,a=t._interpolants,o=n.uuid,l=this._bindingsByRootAndName;let c=l[o];void 0===c&&(c={},l[o]=c);for(let t=0;t!==r;++t){const r=i[t],l=r.name;let h=c[l];if(void 0!==h)++h.referenceCount,s[t]=h;else{if(h=s[t],void 0!==h){null===h._cacheIndex&&(++h.referenceCount,this._addInactiveBinding(h,o,l));continue}const i=e&&e._propertyBindings[t].binding.parsedPath;h=new Cu(Ou.create(n,l,i),r.ValueTypeName,r.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,o,l),s[t]=h}a[t].resultBuffer=h.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){const e=(t._localRoot||this._root).uuid,n=t._clip.uuid,i=this._actionsByClip[n];this._bindAction(t,i&&i.knownActions[0]),this._addInactiveAction(t,n,e)}const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==n.useCount++&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.useCount&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return null!==e&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let s=r[e];if(void 0===s)s={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=s;else{const e=s.knownActions;t._byClipCacheIndex=e.length,e.push(t)}t._cacheIndex=i.length,i.push(t),s.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,s=this._actionsByClip,a=s[r],o=a.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;delete a.actionByRoot[(t._localRoot||this._root).uuid],0===o.length&&delete s[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.referenceCount&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let s=i[e];void 0===s&&(s={},i[e]=s),s[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,a=s[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete a[r],0===Object.keys(a).length&&delete s[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return void 0===n&&(n=new Mh(new Float32Array(2),new Float32Array(2),1,Bu),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let s="string"==typeof t?Ph.findByName(i,t):t;const a=null!==s?s.uuid:t,o=this._actionsByClip[a];let l=null;if(void 0===n&&(n=null!==s?s.blendMode:Nt),void 0!==o){const t=o.actionByRoot[r];if(void 0!==t&&t.blendMode===n)return t;l=o.knownActions[0],null===s&&(s=l._clip)}if(null===s)return null;const c=new Fu(this,s,e,n);return this._bindAction(c,l),this._addInactiveAction(c,a,r),c}existingAction(t,e){const n=e||this._root,i=n.uuid,r="string"==typeof t?Ph.findByName(n,t):t,s=r?r.uuid:t,a=this._actionsByClip[s];return void 0!==a&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),s=this._accuIndex^=1;for(let a=0;a!==n;++a){e[a]._update(i,t,r,s)}const a=this._bindings,o=this._nActiveBindings;for(let t=0;t!==o;++t)a[t].apply(s);return this}setTime(t){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(void 0!==r){const t=r.knownActions;for(let n=0,i=t.length;n!==i;++n){const i=t[n];this._deactivateAction(i);const r=i._cacheIndex,s=e[e.length-1];i._cacheIndex=null,i._byClipCacheIndex=null,s._cacheIndex=r,e[r]=s,e.pop(),this._removeInactiveBindingsForAction(i)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const t in n){const i=n[t].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}const i=this._bindingsByRootAndName[e];if(void 0!==i)for(const t in i){const e=i[t];e.restoreOriginalState(),this._removeInactiveBinding(e)}}uncacheAction(t,e){const n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}},t.AnimationObjectGroup=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=se(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let e=0,n=arguments.length;e!==n;++e)t[arguments[e].uuid]=e;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length;let a,o=t.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){const h=arguments[c],u=h.uuid;let d=e[u];if(void 0===d){d=o++,e[u]=d,t.push(h);for(let t=0,e=s;t!==e;++t)r[t].push(new Ou(h,n[t],i[t]))}else if(d<l){a=t[d];const o=--l,c=t[o];e[c.uuid]=d,t[d]=c,e[u]=o,t[o]=h;for(let t=0,e=s;t!==e;++t){const e=r[t],s=e[o];let a=e[d];e[d]=s,void 0===a&&(a=new Ou(h,n[t],i[t])),e[o]=a}}else t[d]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const a=arguments[s],o=a.uuid,l=e[o];if(void 0!==l&&l>=r){const s=r++,c=t[s];e[c.uuid]=l,t[l]=c,e[o]=s,t[s]=a;for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[s],r=e[l];e[l]=i,e[s]=r}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,s=t.length;for(let a=0,o=arguments.length;a!==o;++a){const o=arguments[a].uuid,l=e[o];if(void 0!==l)if(delete e[o],l<r){const a=--r,o=t[a],c=--s,h=t[c];e[o.uuid]=l,t[l]=o,e[h.uuid]=a,t[a]=h,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[a],r=e[c];e[l]=i,e[a]=r,e.pop()}}else{const r=--s,a=t[r];r>0&&(e[a.uuid]=l),t[l]=a,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t];e[l]=e[r],e.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(void 0!==i)return r[i];const s=this._paths,a=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);i=r.length,n[t]=i,s.push(t),a.push(e),r.push(h);for(let n=c,i=o.length;n!==i;++n){const i=o[n];h[n]=new Ou(i,t,e)}return h}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){const i=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length-1,o=s[a];e[t[a]]=n,s[n]=o,s.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},t.AnimationUtils=vh,t.ArcCurve=Ol,t.ArrayCamera=qa,t.ArrowHelper=class extends jn{constructor(t=new We(0,0,1),e=new We(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",void 0===ld&&(ld=new Ii,ld.setAttribute("position",new Ti([0,0,0,0,1,0],3)),cd=new sc(0,.5,1,5,1),cd.translate(0,-.5,0)),this.position.copy(e),this.line=new Ml(ld,new fl({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ji(cd,new pi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,s)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{od.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(od,e)}}setLength(t,e=.2*t,n=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},t.AttachedBindMode=y,t.Audio=Tu,t.AudioAnalyser=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},t.AudioContext=mu,t.AudioListener=class extends jn{constructor(){super(),this.type="AudioListener",this.context=mu.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new vu}getInput(){return this.gain}removeFilter(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(yu,Mu,Su),bu.set(0,0,-1).applyQuaternion(Mu),e.positionX){const t=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(yu.x,t),e.positionY.linearRampToValueAtTime(yu.y,t),e.positionZ.linearRampToValueAtTime(yu.z,t),e.forwardX.linearRampToValueAtTime(bu.x,t),e.forwardY.linearRampToValueAtTime(bu.y,t),e.forwardZ.linearRampToValueAtTime(bu.z,t),e.upX.linearRampToValueAtTime(n.x,t),e.upY.linearRampToValueAtTime(n.y,t),e.upZ.linearRampToValueAtTime(n.z,t)}else e.setPosition(yu.x,yu.y,yu.z),e.setOrientation(bu.x,bu.y,bu.z,n.x,n.y,n.z)}},t.AudioLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);function a(e){i?i(e):console.error(e),r.manager.itemError(t)}s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(t){try{const n=t.slice(0);mu.getContext().decodeAudioData(n,(function(t){e(t)})).catch(a)}catch(t){a(t)}}),n,i)}},t.AxesHelper=class extends Tl{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new Ii;n.setAttribute("position",new Ti(e,3)),n.setAttribute("color",new Ti([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));super(n,new fl({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(t,e,n){const i=new ci,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BackSide=a,t.BasicDepthPacking=3200,t.BasicShadowMap=0,t.BatchedMesh=ml,t.Bone=Bo,t.BooleanKeyframeTrack=Th,t.Box2=class{constructor(t=new me(1/0,1/0),e=new me(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ku.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ku).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},t.Box3=qe,t.Box3Helper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Ii;i.setIndex(new Mi(n,1)),i.setAttribute("position",new Ti([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new fl({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BoxGeometry=$i,t.BoxHelper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ii;r.setIndex(new Mi(n,1)),r.setAttribute("position",new Mi(i,3)),super(r,new fl({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&ad.setFromObject(this.object),ad.isEmpty())return;const e=ad.min,n=ad.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BufferAttribute=Mi,t.BufferGeometry=Ii,t.BufferGeometryLoader=cu,t.ByteType=1010,t.Cache=Uh,t.Camera=rr,t.CameraHelper=class extends Tl{constructor(t){const e=new Ii,n=new fl({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={};function a(t,e){o(t),o(e)}function o(t){i.push(0,0,0),r.push(0,0,0),void 0===s[t]&&(s[t]=[]),s[t].push(i.length/3-1)}a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4"),e.setAttribute("position",new Ti(i,3)),e.setAttribute("color",new Ti(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update();const l=new ci(16755200),c=new ci(16711680),h=new ci(43775),u=new ci(16777215),d=new ci(3355443);this.setColors(l,c,h,u,d)}setColors(t,e,n,i,r){const s=this.geometry.getAttribute("color");s.setXYZ(0,t.r,t.g,t.b),s.setXYZ(1,t.r,t.g,t.b),s.setXYZ(2,t.r,t.g,t.b),s.setXYZ(3,t.r,t.g,t.b),s.setXYZ(4,t.r,t.g,t.b),s.setXYZ(5,t.r,t.g,t.b),s.setXYZ(6,t.r,t.g,t.b),s.setXYZ(7,t.r,t.g,t.b),s.setXYZ(8,t.r,t.g,t.b),s.setXYZ(9,t.r,t.g,t.b),s.setXYZ(10,t.r,t.g,t.b),s.setXYZ(11,t.r,t.g,t.b),s.setXYZ(12,t.r,t.g,t.b),s.setXYZ(13,t.r,t.g,t.b),s.setXYZ(14,t.r,t.g,t.b),s.setXYZ(15,t.r,t.g,t.b),s.setXYZ(16,t.r,t.g,t.b),s.setXYZ(17,t.r,t.g,t.b),s.setXYZ(18,t.r,t.g,t.b),s.setXYZ(19,t.r,t.g,t.b),s.setXYZ(20,t.r,t.g,t.b),s.setXYZ(21,t.r,t.g,t.b),s.setXYZ(22,t.r,t.g,t.b),s.setXYZ(23,t.r,t.g,t.b),s.setXYZ(24,e.r,e.g,e.b),s.setXYZ(25,e.r,e.g,e.b),s.setXYZ(26,e.r,e.g,e.b),s.setXYZ(27,e.r,e.g,e.b),s.setXYZ(28,e.r,e.g,e.b),s.setXYZ(29,e.r,e.g,e.b),s.setXYZ(30,e.r,e.g,e.b),s.setXYZ(31,e.r,e.g,e.b),s.setXYZ(32,n.r,n.g,n.b),s.setXYZ(33,n.r,n.g,n.b),s.setXYZ(34,n.r,n.g,n.b),s.setXYZ(35,n.r,n.g,n.b),s.setXYZ(36,n.r,n.g,n.b),s.setXYZ(37,n.r,n.g,n.b),s.setXYZ(38,i.r,i.g,i.b),s.setXYZ(39,i.r,i.g,i.b),s.setXYZ(40,r.r,r.g,r.b),s.setXYZ(41,r.r,r.g,r.b),s.setXYZ(42,r.r,r.g,r.b),s.setXYZ(43,r.r,r.g,r.b),s.setXYZ(44,r.r,r.g,r.b),s.setXYZ(45,r.r,r.g,r.b),s.setXYZ(46,r.r,r.g,r.b),s.setXYZ(47,r.r,r.g,r.b),s.setXYZ(48,r.r,r.g,r.b),s.setXYZ(49,r.r,r.g,r.b),s.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap;rd.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),sd("c",e,t,rd,0,0,-1),sd("t",e,t,rd,0,0,1),sd("n1",e,t,rd,-1,-1,-1),sd("n2",e,t,rd,1,-1,-1),sd("n3",e,t,rd,-1,1,-1),sd("n4",e,t,rd,1,1,-1),sd("f1",e,t,rd,-1,-1,1),sd("f2",e,t,rd,1,-1,1),sd("f3",e,t,rd,-1,1,1),sd("f4",e,t,rd,1,1,1),sd("u1",e,t,rd,.7,1.1,-1),sd("u2",e,t,rd,-.7,1.1,-1),sd("u3",e,t,rd,0,2,-1),sd("cf1",e,t,rd,-1,0,1),sd("cf2",e,t,rd,1,0,1),sd("cf3",e,t,rd,0,-1,1),sd("cf4",e,t,rd,0,1,1),sd("cn1",e,t,rd,-1,0,-1),sd("cn2",e,t,rd,1,0,-1),sd("cn3",e,t,rd,0,-1,-1),sd("cn4",e,t,rd,0,1,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},t.CanvasTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},t.CapsuleGeometry=ic,t.CatmullRomCurve3=Vl,t.CineonToneMapping=g,t.CircleGeometry=rc,t.ClampToEdgeWrapping=C,t.Clock=vu,t.Color=ci,t.ColorKeyframeTrack=Eh,t.ColorManagement=Re,t.CompressedArrayTexture=class extends Ul{constructor(t,e,n,i,r,s){super(t,e,n,r,s),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=C}},t.CompressedCubeTexture=class extends Ul{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,b),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},t.CompressedTexture=Ul,t.CompressedTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=[],a=new Ul,o=new zh(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials);let l=0;function c(c){o.load(t[c],(function(t){const n=r.parse(t,!0);s[c]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},l+=1,6===l&&(1===n.mipmapCount&&(a.minFilter=D),a.image=s,a.format=n.format,a.needsUpdate=!0,e&&e(a))}),n,i)}if(Array.isArray(t))for(let e=0,n=t.length;e<n;++e)c(e);else o.load(t,(function(t){const n=r.parse(t,!0);if(n.isCubemap){const t=n.mipmaps.length/n.mipmapCount;for(let e=0;e<t;e++){s[e]={mipmaps:[]};for(let t=0;t<n.mipmapCount;t++)s[e].mipmaps.push(n.mipmaps[e*n.mipmapCount+t]),s[e].format=n.format,s[e].width=n.width,s[e].height=n.height}a.image=s}else a.image.width=n.width,a.image.height=n.height,a.mipmaps=n.mipmaps;1===n.mipmapCount&&(a.minFilter=D),a.format=n.format,a.needsUpdate=!0,e&&e(a)}),n,i);return a}},t.ConeGeometry=ac,t.ConstantAlphaFactor=213,t.ConstantColorFactor=211,t.CubeCamera=or,t.CubeReflectionMapping=b,t.CubeRefractionMapping=T,t.CubeTexture=lr,t.CubeTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new lr;r.colorSpace=Gt;const s=new Gh(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function o(n){s.load(t[n],(function(t){r.images[n]=t,a++,6===a&&(r.needsUpdate=!0,e&&e(r))}),void 0,i)}for(let e=0;e<t.length;++e)o(e);return r}},t.CubeUVReflectionMapping=A,t.CubicBezierCurve=jl,t.CubicBezierCurve3=ql,t.CubicInterpolant=yh,t.CullFaceBack=1,t.CullFaceFront=2,t.CullFaceFrontBack=3,t.CullFaceNone=0,t.Curve=Dl,t.CurvePath=tc,t.CustomBlending=5,t.CustomToneMapping=v,t.CylinderGeometry=sc,t.Cylindrical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return(new this.constructor).copy(this)}},t.Data3DTexture=Ve,t.DataArrayTexture=He,t.DataTexture=zo,t.DataTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zo,a=new zh(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,(function(t){let n;try{n=r.parse(t)}catch(t){if(void 0===i)return void console.error(t);i(t)}void 0!==n.image?s.image=n.image:void 0!==n.data&&(s.image.width=n.width,s.image.height=n.height,s.image.data=n.data),s.wrapS=void 0!==n.wrapS?n.wrapS:C,s.wrapT=void 0!==n.wrapT?n.wrapT:C,s.magFilter=void 0!==n.magFilter?n.magFilter:D,s.minFilter=void 0!==n.minFilter?n.minFilter:D,s.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.colorSpace?s.colorSpace=n.colorSpace:void 0!==n.encoding&&(s.encoding=n.encoding),void 0!==n.flipY&&(s.flipY=n.flipY),void 0!==n.format&&(s.format=n.format),void 0!==n.type&&(s.type=n.type),void 0!==n.mipmaps&&(s.mipmaps=n.mipmaps,s.minFilter=O),1===n.mipmapCount&&(s.minFilter=D),void 0!==n.generateMipmaps&&(s.generateMipmaps=n.generateMipmaps),s.needsUpdate=!0,e&&e(s,n)}),n,i),s}},t.DataUtils=vi,t.DecrementStencilOp=7683,t.DecrementWrapStencilOp=34056,t.DefaultLoadingManager=Nh,t.DepthFormat=q,t.DepthStencilFormat=Y,t.DepthTexture=ns,t.DetachedBindMode=M,t.DirectionalLight=eu,t.DirectionalLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",void 0===e&&(e=1);let i=new Ii;i.setAttribute("position",new Ti([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new fl({fog:!1,toneMapped:!1});this.lightPlane=new Ml(i,r),this.add(this.lightPlane),i=new Ii,i.setAttribute("position",new Ti([0,0,0,0,0,1],3)),this.targetLine=new Ml(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),td.setFromMatrixPosition(this.light.matrixWorld),ed.setFromMatrixPosition(this.light.target.matrixWorld),nd.subVectors(ed,td),this.lightPlane.lookAt(ed),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ed),this.targetLine.scale.z=nd.length()}},t.DiscreteInterpolant=Sh,t.DisplayP3ColorSpace=Vt,t.DodecahedronGeometry=lc,t.DoubleSide=2,t.DstAlphaFactor=206,t.DstColorFactor=208,t.DynamicCopyUsage=35050,t.DynamicDrawUsage=35048,t.DynamicReadUsage=35049,t.EdgesGeometry=pc,t.EllipseCurve=Nl,t.EqualCompare=514,t.EqualDepth=4,t.EqualStencilFunc=514,t.EquirectangularReflectionMapping=E,t.EquirectangularRefractionMapping=w,t.Euler=Pn,t.EventDispatcher=te,t.ExtrudeGeometry=kc,t.FileLoader=zh,t.Float16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=_i(this.array[t*this.itemSize]);return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=gi(e),this}getY(t){let e=_i(this.array[t*this.itemSize+1]);return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=gi(e),this}getZ(t){let e=_i(this.array[t*this.itemSize+2]);return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=gi(e),this}getW(t){let e=_i(this.array[t*this.itemSize+3]);return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=gi(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this.array[t+3]=gi(r),this}},t.Float32BufferAttribute=Ti,t.Float64BufferAttribute=class extends Mi{constructor(t,e,n){super(new Float64Array(t),e,n)}},t.FloatType=H,t.Fog=io,t.FogExp2=no,t.FramebufferTexture=class extends Fe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=P,this.minFilter=P,this.generateMipmaps=!1,this.needsUpdate=!0}},t.FrontSide=s,t.Frustum=gr,t.GLBufferAttribute=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){!0===t&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},t.GLSL1="100",t.GLSL3=Jt,t.GreaterCompare=516,t.GreaterDepth=6,t.GreaterEqualCompare=518,t.GreaterEqualDepth=5,t.GreaterEqualStencilFunc=518,t.GreaterStencilFunc=516,t.GridHelper=class extends Tl{constructor(t=10,e=10,n=4473924,i=8947848){n=new ci(n),i=new ci(i);const r=e/2,s=t/e,a=t/2,o=[],l=[];for(let t=0,c=0,h=-a;t<=e;t++,h+=s){o.push(-a,0,h,a,0,h),o.push(h,0,-a,h,0,a);const e=t===r?n:i;e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3}const c=new Ii;c.setAttribute("position",new Ti(o,3)),c.setAttribute("color",new Ti(l,3));super(c,new fl({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.Group=Ya,t.HalfFloatType=V,t.HemisphereLight=Vh,t.HemisphereLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new jc(e);i.rotateY(.5*Math.PI),this.material=new pi({wireframe:!0,fog:!1,toneMapped:!1}),void 0===this.color&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new Mi(s,3)),this.add(new Ji(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");$u.copy(this.light.color),Qu.copy(this.light.groundColor);for(let t=0,n=e.count;t<n;t++){const i=t<n/2?$u:Qu;e.setXYZ(t,i.r,i.g,i.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Ku.setFromMatrixPosition(this.light.matrixWorld).negate())}},t.IcosahedronGeometry=Xc,t.ImageBitmapLoader=class extends Oh{constructor(t){super(t),this.isImageBitmapLoader=!0,"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),s.then?void s.then((n=>{e&&e(n),r.manager.itemEnd(t)})).catch((t=>{i&&i(t)})):(setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s);const a={};a.credentials="anonymous"===this.crossOrigin?"same-origin":"include",a.headers=this.requestHeader;const o=fetch(t,a).then((function(t){return t.blob()})).then((function(t){return createImageBitmap(t,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(n){return Uh.add(t,n),e&&e(n),r.manager.itemEnd(t),n})).catch((function(e){i&&i(e),Uh.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)}));Uh.add(t,o),r.manager.itemStart(t)}},t.ImageLoader=Gh,t.ImageUtils=Ie,t.IncrementStencilOp=7682,t.IncrementWrapStencilOp=34055,t.InstancedBufferAttribute=ko,t.InstancedBufferGeometry=lu,t.InstancedInterleavedBuffer=class extends so{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},t.InstancedMesh=Ko,t.Int16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int16Array(t),e,n)}},t.Int32BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int32Array(t),e,n)}},t.Int8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int8Array(t),e,n)}},t.IntType=z,t.InterleavedBuffer=so,t.InterleavedBufferAttribute=oo,t.Interpolant=xh,t.InterpolateDiscrete=Ct,t.InterpolateLinear=Lt,t.InterpolateSmooth=Pt,t.InvertStencilOp=5386,t.KeepStencilOp=Yt,t.KeyframeTrack=bh,t.LOD=Ao,t.LatheGeometry=nc,t.Layers=In,t.LessCompare=513,t.LessDepth=2,t.LessEqualCompare=515,t.LessEqualDepth=3,t.LessEqualStencilFunc=515,t.LessStencilFunc=513,t.Light=Hh,t.LightProbe=su,t.Line=Ml,t.Line3=class{constructor(t=new We,e=new We){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Wu.subVectors(t,this.start),Xu.subVectors(this.end,this.start);const n=Xu.dot(Xu);let i=Xu.dot(Wu)/n;return e&&(i=ae(i,0,1)),i}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return(new this.constructor).copy(this)}},t.LineBasicMaterial=fl,t.LineCurve=Yl,t.LineCurve3=Zl,t.LineDashedMaterial=dh,t.LineLoop=El,t.LineSegments=Tl,t.LinearDisplayP3ColorSpace=kt,t.LinearEncoding=Ft,t.LinearFilter=D,t.LinearInterpolant=Mh,t.LinearMipMapLinearFilter=1008,t.LinearMipMapNearestFilter=1007,t.LinearMipmapLinearFilter=O,t.LinearMipmapNearestFilter=N,t.LinearSRGBColorSpace=Ht,t.LinearToneMapping=m,t.LinearTransfer=Wt,t.Loader=Oh,t.LoaderUtils=ou,t.LoadingManager=Dh,t.LoopOnce=2200,t.LoopPingPong=2202,t.LoopRepeat=2201,t.LuminanceAlphaFormat=1025,t.LuminanceFormat=1024,t.MOUSE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t.Material=di,t.MaterialLoader=au,t.MathUtils=pe,t.Matrix3=fe,t.Matrix4=Mn,t.MaxEquation=104,t.Mesh=Ji,t.MeshBasicMaterial=pi,t.MeshDepthMaterial=Ha,t.MeshDistanceMaterial=Va,t.MeshLambertMaterial=hh,t.MeshMatcapMaterial=uh,t.MeshNormalMaterial=ch,t.MeshPhongMaterial=oh,t.MeshPhysicalMaterial=ah,t.MeshStandardMaterial=sh,t.MeshToonMaterial=lh,t.MinEquation=103,t.MirroredRepeatWrapping=L,t.MixOperation=u,t.MultiplyBlending=4,t.MultiplyOperation=h,t.NearestFilter=P,t.NearestMipMapLinearFilter=1005,t.NearestMipMapNearestFilter=1004,t.NearestMipmapLinearFilter=U,t.NearestMipmapNearestFilter=I,t.NeverCompare=512,t.NeverDepth=0,t.NeverStencilFunc=512,t.NoBlending=0,t.NoColorSpace=zt,t.NoToneMapping=p,t.NormalAnimationBlendMode=Nt,t.NormalBlending=1,t.NotEqualCompare=517,t.NotEqualDepth=7,t.NotEqualStencilFunc=517,t.NumberKeyframeTrack=wh,t.Object3D=jn,t.ObjectLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const a=new zh(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,(function(n){let s=null;try{s=JSON.parse(n)}catch(e){return void 0!==i&&i(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}const a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())return void 0!==i&&i(new Error("THREE.ObjectLoader: Can't load "+t)),void console.error("THREE.ObjectLoader: Can't load "+t);r.parse(s,e)}),n,i)}async loadAsync(t,e){const n=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;const i=new zh(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);const r=await i.loadAsync(t,e),s=JSON.parse(r),a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())throw new Error("THREE.ObjectLoader: Can't load "+t);return await this.parseAsync(s)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),s=this.parseImages(t.images,(function(){void 0!==e&&e(l)})),a=this.parseTextures(t.textures,s),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,o,a,n),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),void 0!==e){let t=!1;for(const e in s)if(s[e].data instanceof HTMLImageElement){t=!0;break}!1===t&&e(l)}return l}async parseAsync(t){const e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),s=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,s),o=this.parseObject(t.object,i,a,s,e),l=this.parseSkeletons(t.skeletons,o);return this.bindSkeletons(o,l),o}parseShapes(t){const e={};if(void 0!==t)for(let n=0,i=t.length;n<i;n++){const i=(new mc).fromJSON(t[n]);e[i.uuid]=i}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse((function(t){t.isBone&&(i[t.uuid]=t)})),void 0!==t)for(let e=0,r=t.length;e<r;e++){const r=(new Vo).fromJSON(t[e],i);n[r.uuid]=r}return n}parseGeometries(t,e){const n={};if(void 0!==t){const i=new cu;for(let r=0,s=t.length;r<s;r++){let s;const a=t[r];switch(a.type){case"BufferGeometry":case"InstancedBufferGeometry":s=i.parse(a);break;default:a.type in nh?s=nh[a.type].fromJSON(a,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${a.type}"`)}s.uuid=a.uuid,void 0!==a.name&&(s.name=a.name),void 0!==a.userData&&(s.userData=a.userData),n[a.uuid]=s}}return n}parseMaterials(t,e){const n={},i={};if(void 0!==t){const r=new au;r.setTextures(e);for(let e=0,s=t.length;e<s;e++){const s=t[e];void 0===n[s.uuid]&&(n[s.uuid]=r.parse(s)),i[s.uuid]=n[s.uuid]}}return i}parseAnimations(t){const e={};if(void 0!==t)for(let n=0;n<t.length;n++){const i=t[n],r=Ph.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function s(t){if("string"==typeof t){const e=t;return function(t){return n.manager.itemStart(t),r.load(t,(function(){n.manager.itemEnd(t)}),void 0,(function(){n.manager.itemError(t),n.manager.itemEnd(t)}))}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){const n=new Dh(e);r=new Gh(n),r.setCrossOrigin(this.crossOrigin);for(let e=0,n=t.length;e<n;e++){const n=t[e],r=n.url;if(Array.isArray(r)){const t=[];for(let e=0,n=r.length;e<n;e++){const n=s(r[e]);null!==n&&(n instanceof HTMLImageElement?t.push(n):t.push(new zo(n.data,n.width,n.height)))}i[n.uuid]=new De(t)}else{const t=s(n.url);i[n.uuid]=new De(t)}}}return i}async parseImagesAsync(t){const e=this,n={};let i;async function r(t){if("string"==typeof t){const n=t,r=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(n)?n:e.resourcePath+n;return await i.loadAsync(r)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){i=new Gh(this.manager),i.setCrossOrigin(this.crossOrigin);for(let e=0,i=t.length;e<i;e++){const i=t[e],s=i.url;if(Array.isArray(s)){const t=[];for(let e=0,n=s.length;e<n;e++){const n=s[e],i=await r(n);null!==i&&(i instanceof HTMLImageElement?t.push(i):t.push(new zo(i.data,i.width,i.height)))}n[i.uuid]=new De(t)}else{const t=await r(i.url);n[i.uuid]=new De(t)}}}return n}parseTextures(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}const i={};if(void 0!==t)for(let r=0,s=t.length;r<s;r++){const s=t[r];void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image);const a=e[s.image],o=a.data;let l;Array.isArray(o)?(l=new lr,6===o.length&&(l.needsUpdate=!0)):(l=o&&o.data?new zo:new Fe,o&&(l.needsUpdate=!0)),l.source=a,l.uuid=s.uuid,void 0!==s.name&&(l.name=s.name),void 0!==s.mapping&&(l.mapping=n(s.mapping,hu)),void 0!==s.channel&&(l.channel=s.channel),void 0!==s.offset&&l.offset.fromArray(s.offset),void 0!==s.repeat&&l.repeat.fromArray(s.repeat),void 0!==s.center&&l.center.fromArray(s.center),void 0!==s.rotation&&(l.rotation=s.rotation),void 0!==s.wrap&&(l.wrapS=n(s.wrap[0],uu),l.wrapT=n(s.wrap[1],uu)),void 0!==s.format&&(l.format=s.format),void 0!==s.internalFormat&&(l.internalFormat=s.internalFormat),void 0!==s.type&&(l.type=s.type),void 0!==s.colorSpace&&(l.colorSpace=s.colorSpace),void 0!==s.encoding&&(l.encoding=s.encoding),void 0!==s.minFilter&&(l.minFilter=n(s.minFilter,du)),void 0!==s.magFilter&&(l.magFilter=n(s.magFilter,du)),void 0!==s.anisotropy&&(l.anisotropy=s.anisotropy),void 0!==s.flipY&&(l.flipY=s.flipY),void 0!==s.generateMipmaps&&(l.generateMipmaps=s.generateMipmaps),void 0!==s.premultiplyAlpha&&(l.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(l.unpackAlignment=s.unpackAlignment),void 0!==s.compareFunction&&(l.compareFunction=s.compareFunction),void 0!==s.userData&&(l.userData=s.userData),i[s.uuid]=l}return i}parseObject(t,e,n,i,r){let s,a,o;function l(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function c(t){if(void 0!==t){if(Array.isArray(t)){const e=[];for(let i=0,r=t.length;i<r;i++){const r=t[i];void 0===n[r]&&console.warn("THREE.ObjectLoader: Undefined material",r),e.push(n[r])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}function h(t){return void 0===i[t]&&console.warn("THREE.ObjectLoader: Undefined texture",t),i[t]}switch(t.type){case"Scene":s=new ro,void 0!==t.background&&(Number.isInteger(t.background)?s.background=new ci(t.background):s.background=h(t.background)),void 0!==t.environment&&(s.environment=h(t.environment)),void 0!==t.fog&&("Fog"===t.fog.type?s.fog=new io(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(s.fog=new no(t.fog.color,t.fog.density)),""!==t.fog.name&&(s.fog.name=t.fog.name)),void 0!==t.backgroundBlurriness&&(s.backgroundBlurriness=t.backgroundBlurriness),void 0!==t.backgroundIntensity&&(s.backgroundIntensity=t.backgroundIntensity);break;case"PerspectiveCamera":s=new sr(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(s.focus=t.focus),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.filmGauge&&(s.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(s.filmOffset=t.filmOffset),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"OrthographicCamera":s=new Lr(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"AmbientLight":s=new nu(t.color,t.intensity);break;case"DirectionalLight":s=new eu(t.color,t.intensity);break;case"PointLight":s=new Qh(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":s=new iu(t.color,t.intensity,t.width,t.height);break;case"SpotLight":s=new Yh(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":s=new Vh(t.color,t.groundColor,t.intensity);break;case"LightProbe":s=(new su).fromJSON(t);break;case"SkinnedMesh":a=l(t.geometry),o=c(t.material),s=new Fo(a,o),void 0!==t.bindMode&&(s.bindMode=t.bindMode),void 0!==t.bindMatrix&&s.bindMatrix.fromArray(t.bindMatrix),void 0!==t.skeleton&&(s.skeleton=t.skeleton);break;case"Mesh":a=l(t.geometry),o=c(t.material),s=new Ji(a,o);break;case"InstancedMesh":a=l(t.geometry),o=c(t.material);const e=t.count,n=t.instanceMatrix,i=t.instanceColor;s=new Ko(a,o,e),s.instanceMatrix=new ko(new Float32Array(n.array),16),void 0!==i&&(s.instanceColor=new ko(new Float32Array(i.array),i.itemSize));break;case"BatchedMesh":a=l(t.geometry),o=c(t.material),s=new ml(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,o),s.geometry=a,s.perObjectFrustumCulled=t.perObjectFrustumCulled,s.sortObjects=t.sortObjects,s._drawRanges=t.drawRanges,s._reservedRanges=t.reservedRanges,s._visibility=t.visibility,s._active=t.active,s._bounds=t.bounds.map((t=>{const e=new qe;e.min.fromArray(t.boxMin),e.max.fromArray(t.boxMax);const n=new dn;return n.radius=t.sphereRadius,n.center.fromArray(t.sphereCenter),{boxInitialized:t.boxInitialized,box:e,sphereInitialized:t.sphereInitialized,sphere:n}})),s._maxGeometryCount=t.maxGeometryCount,s._maxVertexCount=t.maxVertexCount,s._maxIndexCount=t.maxIndexCount,s._geometryInitialized=t.geometryInitialized,s._geometryCount=t.geometryCount,s._matricesTexture=h(t.matricesTexture.uuid);break;case"LOD":s=new Ao;break;case"Line":s=new Ml(l(t.geometry),c(t.material));break;case"LineLoop":s=new El(l(t.geometry),c(t.material));break;case"LineSegments":s=new Tl(l(t.geometry),c(t.material));break;case"PointCloud":case"Points":s=new Pl(l(t.geometry),c(t.material));break;case"Sprite":s=new bo(c(t.material));break;case"Group":s=new Ya;break;case"Bone":s=new Bo;break;default:s=new jn}if(s.uuid=t.uuid,void 0!==t.name&&(s.name=t.name),void 0!==t.matrix?(s.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(s.matrixAutoUpdate=t.matrixAutoUpdate),s.matrixAutoUpdate&&s.matrix.decompose(s.position,s.quaternion,s.scale)):(void 0!==t.position&&s.position.fromArray(t.position),void 0!==t.rotation&&s.rotation.fromArray(t.rotation),void 0!==t.quaternion&&s.quaternion.fromArray(t.quaternion),void 0!==t.scale&&s.scale.fromArray(t.scale)),void 0!==t.up&&s.up.fromArray(t.up),void 0!==t.castShadow&&(s.castShadow=t.castShadow),void 0!==t.receiveShadow&&(s.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.bias&&(s.shadow.bias=t.shadow.bias),void 0!==t.shadow.normalBias&&(s.shadow.normalBias=t.shadow.normalBias),void 0!==t.shadow.radius&&(s.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&s.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(s.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(s.visible=t.visible),void 0!==t.frustumCulled&&(s.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(s.renderOrder=t.renderOrder),void 0!==t.userData&&(s.userData=t.userData),void 0!==t.layers&&(s.layers.mask=t.layers),void 0!==t.children){const a=t.children;for(let t=0;t<a.length;t++)s.add(this.parseObject(a[t],e,n,i,r))}if(void 0!==t.animations){const e=t.animations;for(let t=0;t<e.length;t++){const n=e[t];s.animations.push(r[n])}}if("LOD"===t.type){void 0!==t.autoUpdate&&(s.autoUpdate=t.autoUpdate);const e=t.levels;for(let t=0;t<e.length;t++){const n=e[t],i=s.getObjectByProperty("uuid",n.object);void 0!==i&&s.addLevel(i,n.distance,n.hysteresis)}}return s}bindSkeletons(t,e){0!==Object.keys(e).length&&t.traverse((function(t){if(!0===t.isSkinnedMesh&&void 0!==t.skeleton){const n=e[t.skeleton];void 0===n?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",t.skeleton):t.bind(n,t.bindMatrix)}}))}},t.ObjectSpaceNormalMap=1,t.OctahedronGeometry=jc,t.OneFactor=201,t.OneMinusConstantAlphaFactor=214,t.OneMinusConstantColorFactor=212,t.OneMinusDstAlphaFactor=207,t.OneMinusDstColorFactor=209,t.OneMinusSrcAlphaFactor=c,t.OneMinusSrcColorFactor=203,t.OrthographicCamera=Lr,t.P3Primaries=qt,t.PCFShadowMap=n,t.PCFSoftShadowMap=i,t.PMREMGenerator=Hr,t.Path=ec,t.PerspectiveCamera=sr,t.Plane=pr,t.PlaneGeometry=xr,t.PlaneHelper=class extends Ml{constructor(t,e=1,n=16776960){const i=n,r=new Ii;r.setAttribute("position",new Ti([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),r.computeBoundingSphere(),super(r,new fl({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const s=new Ii;s.setAttribute("position",new Ti([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),s.computeBoundingSphere(),this.add(new Ji(s,new pi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},t.PointLight=Qh,t.PointLightHelper=class extends Ji{constructor(t,e,n){super(new Zc(e,4,2),new pi({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},t.Points=Pl,t.PointsMaterial=wl,t.PolarGridHelper=class extends Tl{constructor(t=10,e=16,n=8,i=64,r=4473924,s=8947848){r=new ci(r),s=new ci(s);const a=[],o=[];if(e>1)for(let n=0;n<e;n++){const i=n/e*(2*Math.PI),l=Math.sin(i)*t,c=Math.cos(i)*t;a.push(0,0,0),a.push(l,0,c);const h=1&n?r:s;o.push(h.r,h.g,h.b),o.push(h.r,h.g,h.b)}for(let e=0;e<n;e++){const l=1&e?r:s,c=t-t/n*e;for(let t=0;t<i;t++){let e=t/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c;a.push(n,0,r),o.push(l.r,l.g,l.b),e=(t+1)/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c,a.push(n,0,r),o.push(l.r,l.g,l.b)}}const l=new Ii;l.setAttribute("position",new Ti(a,3)),l.setAttribute("color",new Ti(o,3));super(l,new fl({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.PolyhedronGeometry=oc,t.PositionalAudio=class extends Tu{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),!0===this.hasPlaybackControl&&!1===this.isPlaying)return;this.matrixWorld.decompose(Eu,wu,Au),Ru.set(0,0,1).applyQuaternion(wu);const e=this.panner;if(e.positionX){const t=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Eu.x,t),e.positionY.linearRampToValueAtTime(Eu.y,t),e.positionZ.linearRampToValueAtTime(Eu.z,t),e.orientationX.linearRampToValueAtTime(Ru.x,t),e.orientationY.linearRampToValueAtTime(Ru.y,t),e.orientationZ.linearRampToValueAtTime(Ru.z,t)}else e.setPosition(Eu.x,Eu.y,Eu.z),e.setOrientation(Ru.x,Ru.y,Ru.z)}},t.PropertyBinding=Ou,t.PropertyMixer=Cu,t.QuadraticBezierCurve=Jl,t.QuadraticBezierCurve3=Kl,t.Quaternion=ke,t.QuaternionKeyframeTrack=Rh,t.QuaternionLinearInterpolant=Ah,t.RED_GREEN_RGTC2_Format=At,t.RED_RGTC1_Format=36283,t.REVISION=e,t.RGBADepthPacking=3201,t.RGBAFormat=j,t.RGBAIntegerFormat=K,t.RGBA_ASTC_10x10_Format=yt,t.RGBA_ASTC_10x5_Format=_t,t.RGBA_ASTC_10x6_Format=vt,t.RGBA_ASTC_10x8_Format=xt,t.RGBA_ASTC_12x10_Format=Mt,t.RGBA_ASTC_12x12_Format=St,t.RGBA_ASTC_4x4_Format=ct,t.RGBA_ASTC_5x4_Format=ht,t.RGBA_ASTC_5x5_Format=ut,t.RGBA_ASTC_6x5_Format=dt,t.RGBA_ASTC_6x6_Format=pt,t.RGBA_ASTC_8x5_Format=mt,t.RGBA_ASTC_8x6_Format=ft,t.RGBA_ASTC_8x8_Format=gt,t.RGBA_BPTC_Format=bt,t.RGBA_ETC2_EAC_Format=lt,t.RGBA_PVRTC_2BPPV1_Format=st,t.RGBA_PVRTC_4BPPV1_Format=rt,t.RGBA_S3TC_DXT1_Format=Q,t.RGBA_S3TC_DXT3_Format=tt,t.RGBA_S3TC_DXT5_Format=et,t.RGB_BPTC_SIGNED_Format=Tt,t.RGB_BPTC_UNSIGNED_Format=Et,t.RGB_ETC1_Format=at,t.RGB_ETC2_Format=ot,t.RGB_PVRTC_2BPPV1_Format=it,t.RGB_PVRTC_4BPPV1_Format=nt,t.RGB_S3TC_DXT1_Format=$,t.RGFormat=1030,t.RGIntegerFormat=J,t.RawShaderMaterial=rh,t.Ray=yn,t.Raycaster=class{constructor(t,e,n=0,i=1/0){this.ray=new yn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new In,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort(Hu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Vu(t[i],this,n,e);return n.sort(Hu),n}},t.Rec709Primaries=jt,t.RectAreaLight=iu,t.RedFormat=1028,t.RedIntegerFormat=Z,t.ReinhardToneMapping=f,t.RenderTarget=ze,t.RepeatWrapping=R,t.ReplaceStencilOp=7681,t.ReverseSubtractEquation=102,t.RingGeometry=qc,t.SIGNED_RED_GREEN_RGTC2_Format=Rt,t.SIGNED_RED_RGTC1_Format=wt,t.SRGBColorSpace=Gt,t.SRGBTransfer=Xt,t.Scene=ro,t.ShaderChunk=yr,t.ShaderLib=Sr,t.ShaderMaterial=ir,t.ShadowMaterial=ih,t.Shape=mc,t.ShapeGeometry=Yc,t.ShapePath=class{constructor(){this.type="ShapePath",this.color=new ci,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new ec,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(t,e){const n=e.length;let i=!1;for(let r=n-1,s=0;s<n;r=s++){let n=e[r],a=e[s],o=a.x-n.x,l=a.y-n.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(n=e[s],o=-o,a=e[r],l=-l),t.y<n.y||t.y>a.y)continue;if(t.y===n.y){if(t.x===n.x)return!0}else{const e=l*(t.x-n.x)-o*(t.y-n.y);if(0===e)return!0;if(e<0)continue;i=!i}}else{if(t.y!==n.y)continue;if(a.x<=t.x&&t.x<=n.x||n.x<=t.x&&t.x<=a.x)return!0}}return i}const n=Gc.isClockWise,i=this.subPaths;if(0===i.length)return[];let r,s,a;const o=[];if(1===i.length)return s=i[0],a=new mc,a.curves=s.curves,o.push(a),o;let l=!n(i[0].getPoints());l=t?!l:l;const c=[],h=[];let u,d,p=[],m=0;h[m]=void 0,p[m]=[];for(let e=0,a=i.length;e<a;e++)s=i[e],u=s.getPoints(),r=n(u),r=t?!r:r,r?(!l&&h[m]&&m++,h[m]={s:new mc,p:u},h[m].s.curves=s.curves,l&&m++,p[m]=[]):p[m].push({h:s,p:u[0]});if(!h[0])return function(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n],r=new mc;r.curves=i.curves,e.push(r)}return e}(i);if(h.length>1){let t=!1,n=0;for(let t=0,e=h.length;t<e;t++)c[t]=[];for(let i=0,r=h.length;i<r;i++){const r=p[i];for(let s=0;s<r.length;s++){const a=r[s];let o=!0;for(let r=0;r<h.length;r++)e(a.p,h[r].p)&&(i!==r&&n++,o?(o=!1,c[r].push(a)):t=!0);o&&c[i].push(a)}}n>0&&!1===t&&(p=c)}for(let t=0,e=h.length;t<e;t++){a=h[t].s,o.push(a),d=p[t];for(let t=0,e=d.length;t<e;t++)a.holes.push(d[t].h)}return o}},t.ShapeUtils=Gc,t.ShortType=1011,t.Skeleton=Vo,t.SkeletonHelper=class extends Tl{constructor(t){const e=Ju(t),n=new Ii,i=[],r=[],s=new ci(0,0,1),a=new ci(0,1,0);for(let t=0;t<e.length;t++){const n=e[t];n.parent&&n.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Ti(i,3)),n.setAttribute("color",new Ti(r,3));super(n,new fl({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");Zu.copy(this.root.matrixWorld).invert();for(let t=0,n=0;t<e.length;t++){const r=e[t];r.parent&&r.parent.isBone&&(Yu.multiplyMatrices(Zu,r.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n,qu.x,qu.y,qu.z),Yu.multiplyMatrices(Zu,r.parent.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n+1,qu.x,qu.y,qu.z),n+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}},t.SkinnedMesh=Fo,t.Source=De,t.Sphere=dn,t.SphereGeometry=Zc,t.Spherical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){const t=1e-6;return this.phi=Math.max(t,Math.min(Math.PI-t,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return(new this.constructor).copy(this)}},t.SphericalHarmonics3=ru,t.SplineCurve=$l,t.SpotLight=Yh,t.SpotLightHelper=class extends jn{constructor(t,e){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const n=new Ii,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let t=0,e=1,n=32;t<n;t++,e++){const r=t/n*Math.PI*2,s=e/n*Math.PI*2;i.push(Math.cos(r),Math.sin(r),1,Math.cos(s),Math.sin(s),1)}n.setAttribute("position",new Ti(i,3));const r=new fl({fog:!1,toneMapped:!1});this.cone=new Tl(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),ju.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ju),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},t.Sprite=bo,t.SpriteMaterial=lo,t.SrcAlphaFactor=l,t.SrcAlphaSaturateFactor=210,t.SrcColorFactor=202,t.StaticCopyUsage=35046,t.StaticDrawUsage=Zt,t.StaticReadUsage=35045,t.StereoCamera=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new sr,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new sr,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,_u.copy(t.projectionMatrix);const n=e.eyeSep/2,i=n*e.near/e.focus,r=e.near*Math.tan(ie*e.fov*.5)/e.zoom;let s,a;gu.elements[12]=-n,fu.elements[12]=n,s=-r*e.aspect+i,a=r*e.aspect+i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraL.projectionMatrix.copy(_u),s=-r*e.aspect-i,a=r*e.aspect-i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraR.projectionMatrix.copy(_u)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(gu),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(fu)}},t.StreamCopyUsage=35042,t.StreamDrawUsage=35040,t.StreamReadUsage=35041,t.StringKeyframeTrack=Ch,t.SubtractEquation=101,t.SubtractiveBlending=3,t.TOUCH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},t.TangentSpaceNormalMap=0,t.TetrahedronGeometry=Jc,t.Texture=Fe,t.TextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new Fe,s=new Gh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,(function(t){r.image=t,r.needsUpdate=!0,void 0!==e&&e(r)}),n,i),r}},t.TorusGeometry=Kc,t.TorusKnotGeometry=$c,t.Triangle=ri,t.TriangleFanDrawMode=2,t.TriangleStripDrawMode=1,t.TrianglesDrawMode=0,t.TubeGeometry=Qc,t.TwoPassDoubleSide=2,t.UVMapping=S,t.Uint16BufferAttribute=Si,t.Uint32BufferAttribute=bi,t.Uint8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8Array(t),e,n)}},t.Uint8ClampedBufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},t.Uniform=zu,t.UniformsGroup=class extends te{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.usage=Zt,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return-1!==e&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let t=0,n=e.length;t<n;t++){const n=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0;t<n.length;t++)this.uniforms.push(n[t].clone())}return this}clone(){return(new this.constructor).copy(this)}},t.UniformsLib=Mr,t.UniformsUtils=nr,t.UnsignedByteType=F,t.UnsignedInt248Type=X,t.UnsignedIntType=G,t.UnsignedShort4444Type=k,t.UnsignedShort5551Type=W,t.UnsignedShortType=B,t.VSMShadowMap=r,t.Vector2=me,t.Vector3=We,t.Vector4=Be,t.VectorKeyframeTrack=Lh,t.VideoTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isVideoTexture=!0,this.minFilter=void 0!==s?s:D,this.magFilter=void 0!==r?r:D,this.generateMipmaps=!1;const c=this;"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback((function e(){c.needsUpdate=!0,t.requestVideoFrameCallback(e)}))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;!1==="requestVideoFrameCallback"in t&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},t.WebGL1Renderer=eo,t.WebGL3DRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ve(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLArrayRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new He(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLCoordinateSystem=$t,t.WebGLCubeRenderTarget=cr,t.WebGLMultipleRenderTargets=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLMultipleRenderTargets=!0;const r=this.texture;this.texture=[];for(let t=0;t<n;t++)this.texture[t]=r.clone(),this.texture[t].isRenderTargetTexture=!0}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=t,this.texture[i].image.height=e,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}copy(t){this.dispose(),this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.texture.length=0;for(let e=0,n=t.texture.length;e<n;e++)this.texture[e]=t.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}},t.WebGLRenderTarget=Ge,t.WebGLRenderer=to,t.WebGLUtils=ja,t.WebGPUCoordinateSystem=Qt,t.WireframeGeometry=th,t.WrapAroundEnding=Dt,t.ZeroCurvatureEnding=It,t.ZeroFactor=200,t.ZeroSlopeEnding=Ut,t.ZeroStencilOp=0,t._SRGBAFormat=Kt,t.createCanvasElement=Me,t.sRGBEncoding=Bt}));

;

/* audio.js */
/* 退潮之后 · 声音
 * Local ambience and score, with offline foley cues from media/sounds.js.
 * World units are metres; yaw = 0 faces -Z and positive yaw turns left.
 */
(() => {
  'use strict';
  const pi2 = Math.PI * 2, sin = Math.sin;
  const rand = (a,b) => a + Math.random() * (b-a);
  const limit = (v,a,b) => Math.min(b,Math.max(a,v));
  const places = {pump:[-18.3,-6.02], power:[-5,9.67], river:[0,-30], crane:[7,-7], cart:[-17.9,-17.19], relay:[11.3,1.55], pipes:[19.77,-11.83], lock:[16,-13], lathe:[-16,2.01]};
  const view = {x:0,z:0,yaw:0,area:'gate',power:false,drained:false,crane:false};
  // Rain exposure, roof resonance, river exposure, room reflection level.
  const rooms = {
    gate:    [.79,.72,.42,.12], hall:   [.40,1.0,.24,.24],
    pump:    [.32,.63,.38,.25], shop:   [.29,.83,.22,.20],
    office:  [.37,.35,.24,.08], dock:   [.97,.51,.86,.16],
    archive: [.22,.27,.17,.11], tunnel: [.13,.12,.40,.34],
    out:     [1.0,.06,1.0,.055]
  };
  const profile = () => rooms[view.area] || rooms.hall;
  const side = name => {
    const [x,z] = places[name], dx=x-view.x, dz=z-view.z;
    return .83*(dx*Math.cos(view.yaw)-dz*sin(view.yaw))/Math.max(1,Math.hypot(dx,dz));
  };
  const falloff = (name,range) => {
    const [x,z] = places[name];
    return 1/(1+((x-view.x)**2+(z-view.z)**2)/(range*range));
  };
  let ctx, output, master, weather, music, wet, noise, beds, deadlines, lastUpdate=-1;
  let paused=false, silent=false, stopped=false, suspendTimer=0, busy=false;
  let calls={}, stepSide=1, cutscene=0, live=new Set();
  const vol = (level,out) => {
    const g=ctx.createGain();
    g.gain.value=level;
    if(out) g.connect(out);
    return g;
  };
  const pan = (value,out) => {
    if(!ctx.createStereoPanner) return vol(1,out);
    const p=ctx.createStereoPanner();
    p.pan.value=limit(value,-1,1);
    p.connect(out);
    return p;
  };
  const filter = (type,freq,q,out) => {
    const f=ctx.createBiquadFilter();
    f.type=type;
    f.frequency.value=freq;
    f.Q.value=q;
    f.connect(out);
    return f;
  };
  const smooth=(param,value,t=.1)=>{
    if(param) param.setTargetAtTime(value,ctx.currentTime,t);
  };
  // Fill an extra length at the end, folding it into the start of the loop.
  function texture(seconds,channels,render){
    const sr=24000, len=Math.floor(seconds*sr), overlap=2400;
    const buffer=ctx.createBuffer(channels,len,sr);
    for(let c=0;c<channels;c++) {
      const a=new Float32Array(len+overlap);
      render(a,sr,c);
      for(let i=0;i<overlap;i++){
        const w=i/overlap;
        a[i]=a[i]*w+a[i+len]*(1-w);
      }
      buffer.getChannelData(c).set(a.subarray(0,len));
    }
    return buffer;
  }
  // Each drop rings the tin roof with two damped, slightly detuned modes.
  function tin(a,sr){
    for(let n=0;n<1020;n++){
      const k=Math.floor(rand(0,a.length-1320));
      const f=rand(700,3630)*pi2/sr, r=f*rand(1.41,1.96);
      let amp=rand(.03,.21)*Math.random()**2, d=rand(.981,.996);
      for(let j=0;amp>.0002;j++){
        a[k+j]+=amp*(sin(f*j)+.69*sin(r*j)+.35*(Math.random()-.5));
        amp*=d;
      }
    }
  }
  function gusts(a,sr,c){
    let wind=0,dust=0,wave=0;
    for(let i=0;i<a.length;i++){
      const r=Math.random()*2-1;
      wind+=.029*(r-wind);
      dust+=.59*(r-dust);
      wave+=.013*(wind-wave);
      a[i]=(.76+.085*sin((i/sr)*2.8+c))*(.39*dust+1.35*wind-1.1*wave);
    }
  }
  function river(a,sr){
    let low=0,high=0,dc=0;
    for(let i=0;i<a.length;i++){
      const r=Math.random()*2-1;
      low+=.048*(r-low);
      high+=.13*(r-high);
      dc+=.012*(low-dc);
      a[i]=(low-dc+.32*high)*(.84+.18*sin(i*1.44/sr)+.10*sin(i*3.65/sr));
    }
  }
  function mains(a,sr){
    let hiss=0;
    for(let i=0;i<a.length;i++){
      hiss+=.25*(Math.random()-.5-hiss);
      const t=i*pi2/sr;
      const p=50*t+.049*sin(2.5*t);
      a[i]=.29*sin(p)+(.28+.04*sin(8.5*t))*sin(2*p)+.13*sin(3*p)+.035*sin(9*p)+.27*hiss;
    }
  }
  function impeller(a,sr){
    let grit=0,rumble=0;
    for(let i=0;i<a.length;i++){
      const t=i*pi2/sr;
      const p=23*t+.14*sin(.5*t);
      grit+=.29*(Math.random()-.5-grit);
      rumble+=.032*(grit-rumble);
      a[i]=(.65+.2*sin(2*t))*(.31*sin(3*p)+.24*sin(5*p)+.12*sin(11*p)+2.1*rumble)
          +(.43+.25*sin(p))*grit;
    }
  }
  function bed(name,buffer,cutoff,spatial){
    const src=ctx.createBufferSource();
    src.buffer=buffer;
    src.loop=true;
    const level=vol(0,weather), p=spatial ? pan(0,level) : level;
    const lp=filter('lowpass',cutoff,.63,p);
    src.connect(lp);
    src.start();
    beds[name]={src, gain:level.gain, freq:lp.frequency, pan:p.pan};
  }
  // Short early returns from catwalk and walls, then a dark diffuse tail.
  function roomIR(){
    const sr=ctx.sampleRate, frames=Math.ceil(.94*sr);
    const buf=ctx.createBuffer(2,frames,sr);
    for(let c=0;c<2;c++){
      const a=buf.getChannelData(c);
      let tail=0;
      for(let i=Math.ceil(.039*sr);i<frames;i++){
        tail+=.39*(Math.random()*2-1-tail);
        a[i]=tail*Math.exp(-6.2*i/sr)*(.074*Math.sqrt(48000/sr));
      }
      for(let [t,v] of [[.023,.41],[.039,-.28],[.071,.23],[.12,.17],[.183,-.09]]){
        a[Math.floor((t+rand(-.003,.003))*sr)]+=v;
      }
    }
    return buf;
  }
  function initialize(){
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-13;
    limiter.knee.value=9;
    limiter.ratio.value=5;
    limiter.attack.value=.004;
    limiter.release.value=.23;
    limiter.connect(ctx.destination);
    output=vol(0,filter('highpass',33,.7,limiter));
    master=vol(1,output);
    weather=vol(1,master);
    music=vol(1,master);
    wet=vol(.15);
    try {
      const verb=ctx.createConvolver();
      verb.normalize=false;
      verb.buffer=roomIR();
      wet.connect(verb);
      verb.connect(master);
    } catch (_) { /* Low-resource WebViews can continue dry. */ }
    noise=texture(3.6,1,a=>{for(let i=0;i<a.length;i++) a[i]=Math.random()*2-1;});
    beds={};
    bed('rain',texture(6.62,2,gusts),5100,false);
    bed('river',texture(5.72,1,river),1040,true);
    bed('roof',texture(8.68,2,tin),5700,false);
    bed('power',texture(2,1,mains),950,true);
    bed('pump',texture(2,1,impeller),1180,true);
    reset();
  }
  function schedule(src,t,life){
    live.add(src);
    src.onended=()=>{ live.delete(src); src.disconnect(); };
    src.start(t);
    src.stop(t+life+.012);
  }
  // Cue submix. Use a separate room send so the low-frequency beds remain clean.
  function spot(x=0,gain=1,dest=master,echo=1) {
    const g=vol(gain,dest);
    if(echo) g.connect(vol(echo,wet));
    return pan(x,g);
  }
  function envelope(out,t,duration,volume,attack,hold){
    const g=vol(0,out);
    const start=t+Math.min(attack,duration*.56);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(volume,start);
    if(hold>0) g.gain.linearRampToValueAtTime(volume,start+Math.min(hold,duration*.96-(start-t)));
    g.gain.exponentialRampToValueAtTime(.000025,t+duration);
    return g;
  }
  function tone(out,t,hz,duration,amp,end=hz,attack=.002,hold=0,type='sine'){
    const src=ctx.createOscillator();
    src.type=type;
    src.frequency.setValueAtTime(hz,t);
    if(hz!==end) src.frequency.exponentialRampToValueAtTime(end,t+duration);
    src.connect(envelope(out,t,duration,amp,attack,hold));
    schedule(src,t,duration);
  }
  function air(out,t,hz,duration,amp,q=.8,attack=.003,hold=0,end=hz){
    const src=ctx.createBufferSource();
    src.buffer=noise;
    src.loop=true;
    src.playbackRate.value=rand(.82,1.12);
    const f=filter('bandpass',hz,q,envelope(out,t,duration,amp,attack,hold));
    if(end!==hz) {
      f.frequency.setValueAtTime(hz,t);
      f.frequency.exponentialRampToValueAtTime(end,t+duration);
    }
    src.connect(f);
    schedule(src,t,duration);
  }
  function metal(out,t,f,v,d=.46){
    air(out,t,3650,.046,v*.82,.55,.001);
    tone(out,t,f,d,v);
    tone(out,t,f*2.19,d*.62,v*.45);
    tone(out,t,f*3.68,d*.32,v*.19);
    tone(out,t,f*.51,d*.31,v*.35);
  }
  function thump(out,t,v,hz=136){
    tone(out,t,hz,.24,v,hz*.42,.006);
    air(out,t,346,.19,v*2.1,.64);
    air(out,t,1530,.075,v*.79,.5);
  }
  function bolt(out,t,v){
    air(out,t,1830,.09,v,.72,.002,0,3820);
    tone(out,t,508,.062,v*.39,253);
    metal(out,t+.056,rand(440,511),v*.36,.14);
  }
  function chime(out,t,f,v,len=1.4){
    tone(out,t,f,len,v,f*.999,.012);
    tone(out,t,f*2.003,len*.72,v*.43,f*2,.008);
    tone(out,t,f*4.16,len*.31,v*.12,f*4.16,.003);
    air(out,t,1500,.085,v*.37);
  }
  function thunder(t,v){
    const a=rand(-.85,.85);
    const boom=spot(a,v);
    air(boom,t,465,.6,.12,.74,.028,0,123);
    air(boom,t+.07,121,3.1,.59,.76,.1,.15,73);
    tone(boom,t+.06,69,1.8,.064,42,.15);
    for(let i=0;i<4;i++){
      const o=spot(a-i*.34*a,v*(1-.14*i));
      const s=t+.27+i*.61+rand(.02,.38);
      air(o,s,rand(86,182),3.22,.52,1.02,rand(.08,.32),0,58);
      air(o,s+.07,294,1.97,.066,.71,.09);
    }
  }
  function horn(t){
    const o=spot(side('river'),.37+profile()[2]*.51,master,1.8);
    const f=rand(104.1,108.6);
    for(let [k,a] of [[1,.051],[1.497,.032],[2,.024],[2.006,.014],[3,.007],[4.52,.009]]){
      tone(o,t+rand(0,.05),k*f,3.85,a,k*f*.977,.24,.91);
    }
    air(o,t,255,3.44,.05,1.88,.27,.54);
  }
  function splash(t,drip){
    let o=spot(rand(-.85,.85),drip ? .36:.58);
    if(!drip) {
      metal(o,t,rand(247,312),.049,.47);
      metal(o,t+.16,472,.026,.28);
      air(o,t+.36,726,.6,.079,.51,.025);
      t+=.41;
    }
    const f=rand(467,910);
    air(o,t,2800,.088,.058);
    tone(o,t,f,.093,.042,f*2.7,.003);
    tone(o,t+.046,f*1.47,.131,.015,f*3.1,.004);
  }
  // D, A, E, F. The same four intervals return in the exit cue.
  function underscore(t){
    const d=[73.42,87.31,65.41,73.42][Math.floor(rand(0,4))];
    const o=spot(rand(-.22,.22),.85,music,1.6);
    tone(o,t,d,15,.023,d*.993,3.8,1.55);
    tone(o,t,d*1.006,14,.018,d*1.014,4.7,.85);
    tone(o,t+1,d*1.5,13,.018,d*1.49,4.7,.92);
    tone(o,t+2,d*3.002,9,.006,d*2.99,3.1);
    if(rand(0,1)<.65){
      const q=spot(rand(-.72,.72),1,music,2.2);
      chime(q,t+5.43,293.66,.019,4.8);
      chime(q,t+6.57,rand(0,1)<.5 ? 440:349.23,.011,3.8);
    }
  }
  function finalCue(t){
    cutscene=t+12;
    const o=spot(0,1,music,1.45);
    for(let [s,f] of [[0,73.42],[0,110],[3.32,87.31],[3.52,130.81],[6.66,98],[6.69,146.83]]){
      tone(o,t+s,f,6.22,.048,f,.85,.48);
      tone(o,t+s,f*2.004,4.97,.014,f*2,1.09,.21);
    }
    [[0,293.66],[.76,440],[2.23,659.25],[3.43,349.23],[4.1,440],[5.48,523.25],[6.78,293.66],[7.91,440],[9.1,587.33]]
      .forEach(([s,f])=>chime(o,t+s,f,.054,3.78));
    horn(t+8.23);
  }
  function step(t,zone){
    stepSide*=-1;
    const o=spot(.105*stepSide,.8), f=rand(87,124);
    const watery=['dock','out','gate','pump','tunnel'].includes(zone);
    const iron=['shop','tunnel','dock'].includes(zone);
    thump(o,t,rand(.065,.091),f);
    air(o,t+.061,rand(690,1120),.18,.089,1.03,.022,0,400);
    if(iron) metal(o,t+.011,rand(192,217),.016,.23);
    if(watery) {
      air(o,t+.005,2200,.16,.037,.62,.011);
      air(o,t+.092,3120,.1,.016,.72,.015);
    }
  }
  function play(name,detail){
    if(!ctx || silent || paused || stopped || ctx.state==='closed' || document.hidden) return;
    const t=ctx.currentTime+.006;
    const gap={step:.158,tap:.038,click:.028,paper:.08,ending:2,thunder:2,scare:1.2};
    if(t-(calls[name]??-99)<(gap[name]||.012)) return;
    calls[name]=t;
    if(name==='knock'&&sample(['pipe_low','pipe_mid','pipe_high'][detail-1],{group:'notes',gain:.42,echo:.66}))return;
    if(name==='step') return step(t,detail||view.area);
    if(name==='ending') return finalCue(t);
    if(name==='thunder') {
      deadlines.thunder=t+rand(26,53);
      return thunder(t,.82);
    }
    const o=spot(0,1);
    switch(name) {
      case 'tap':
        tone(o,t,651,.046,.032,394);
        air(o,t,3180,.042,.047);
        break;
      case 'click':
        bolt(o,t,.12);
        break;
      case 'pick':
        air(o,t,950,.23,.085,1,.022,0,2100);
        metal(o,t+.054,685,.052,.24);
        chime(o,t+.109,880,.029,.37);
        break;
      case 'door':
        bolt(o,t,.156);
        air(o,t+.09,238,.95,.29,.72,.084,.19,99);
        tone(o,t+.13,262,.74,.034,167,.053,.06,'triangle');
        tone(o,t+.22,520,.52,.016,385,.047);
        thump(o,t+.82,.146,111);
        metal(o,t+.85,252,.034);
        break;
      case 'paper':
        for(let i=0;i<4;i++) air(o,t+rand(.031,.06)*i,rand(1950,4650),rand(.087,.22),rand(.027,.069),.89,.014,0,1200);
        air(o,t+.08,617,.22,.096,.8,.023,0,1230);
        break;
      case 'fail':
        tone(o,t,155,.24,.082,142,.007,.035,'triangle');
        tone(o,t+.112,120,.41,.092,101,.01,.021,'triangle');
        air(o,t,392,.19,.084);
        break;
      case 'solve':
        bolt(o,t,.12);
        chime(o,t+.056,293.66,.093,1.12);
        chime(o,t+.164,440,.075,1.24);
        chime(o,t+.296,659.25,.049,1.56);
        break;
      case 'power':
        thump(o,t,.16);
        bolt(o,t+.047,.17);
        for(let s of [.15,.33,.49]) {
          air(o,t+s,3030,.14,.094,.62);
          tone(o,t+s,100,.14,.054,104,.005,.036,'triangle');
        }
        tone(o,t+.42,45,2.63,.112,102,.32,.23,'triangle');
        air(o,t+.42,164,2.74,.29,.94,.33,.15,604);
        break;
      case 'pump':
        metal(o,t,314,.095);
        thump(o,t+.21,.14,132);
        tone(o,t+.23,53,3.17,.092,165,.37,.31,'triangle');
        air(o,t+.36,184,4.08,.36,.83,.47,1.24,820);
        air(o,t+.84,1682,4.64,.106,.92,.74,.82,599);
        for(let i=0;i<7;i++) splash(t+.8+rand(0,2.5),true);
        break;
      case 'crane': {
        const m=spot(side('crane'),.96);
        thump(m,t,.13);
        air(m,t+.05,290,3.29,.37,.82,.19,1.46,436);
        tone(m,t+.09,125,3.04,.075,207,.21,1.44,'triangle');
        tone(m,t+.29,507,2.84,.015,758,.3,1.09);
        for(let i=0;i<8;i++) metal(m,t+.25+i*.272,rand(183,218),.029,.21);
        thump(m,t+2.56,.16,93);
        metal(m,t+2.59,266,.069,.91);
        break;
      }
      case 'radio':
        bolt(o,t,.074);
        air(o,t+.065,2270,1.44,.133,2.2,.02,.56,1240);
        for(let i=0;i<6;i++) air(o,t+.09+rand(0,.69),rand(1120,3480),.079,.075,.82);
        tone(o,t+.16,1728,.46,.015,642,.03);
        tone(o,t+.49,866,.34,.022,876,.027,.06);
        break;
      case 'scare': {
        const a=spot(rand(0,1)<.5?-.73:.73,.97,master,1.73);
        metal(a,t,181,.104,1.23);
        thump(a,t,.144,108);
        tone(a,t+.021,63,2.52,.099,38,.04);
        tone(a,t+.041,339,2.06,.023,331,.13);
        tone(a,t+.052,347,2.01,.023,366,.13);
        air(a,t+.013,716,1.23,.111,.71,.037,0,106);
        break;
      }
      case 'knock': {
        const f=[293.66,440,659.25][limit(Math.round(+detail||1),1,3)-1];
        metal(o,t,f,.133,.52);
        tone(o,t,f*1.008,.31,.032);
        air(o,t,1450,.052,.064);
        break;
      }
    }
  }

  // PCM embedded in a local script avoids cross-origin fetch restrictions on file://.
  // A shared clock keeps hardware transients and their corresponding lamps in sync.
  const clips=window.TideWarm||new Map(), playing=new Map();
  let layer='';
  function clip(name){
    const data=window.TideBank?.[name];
    if(!ctx||!data)return;
    if(!clips.has(name)){
      const [rate,channels,raw]=data;
      const bytes=atob(raw),frames=Math.floor(bytes.length/(2*channels));
      const audio=ctx.createBuffer(channels,frames,rate);
      for(let c=0;c<channels;c++){
        const arr=audio.getChannelData(c);
        for(let i=0,j=2*c;i<frames;i++,j+=2*channels){
          const v=bytes.charCodeAt(j)|(bytes.charCodeAt(j+1)<<8);
          arr[i]=(v>32767?v-65536:v)/32768;
        }
      }
      clips.set(name,audio);
    }
    return clips.get(name);
  }
  function sample(name,opts={}){
    if(!ctx||ctx.state==='closed'||paused||stopped||document.hidden)return false;
    const b=clip(name);
    if(!b)return false;
    const {at,delay=0,gain=.40,echo=.52,balance=0,rate=1,fade=0,group='scene',loop=false}=opts;
    const src=ctx.createBufferSource();
    src.buffer=b;src.loop=loop;
    const start=ctx.currentTime+.006+delay;
    const base=vol(gain,output), send=vol(echo,wet);
    if(echo)base.connect(send);
    const p=pan(at?side(at):balance,base);
    const envelope=vol(1,p);
    src.connect(envelope);
    src.playbackRate.setValueAtTime(rate,start);
    if(opts.toRate)src.playbackRate.linearRampToValueAtTime(opts.toRate,start+(opts.ramp||.38));
    if(fade){
      envelope.gain.setValueAtTime(.00002,start);
      envelope.gain.linearRampToValueAtTime(1,start+fade);
    }
    src.start(start);
    if(opts.life){
      const end=start+opts.life;
      envelope.gain.setValueAtTime(1,end-Math.min(opts.life/2,.24));
      envelope.gain.linearRampToValueAtTime(0,end);
      src.stop(end+.035);
    }
    const cue={at,gain,p,base,group,envelope};
    playing.set(src,cue);
    src.onended=()=>{playing.delete(src);src.disconnect();base.disconnect();send.disconnect()};
    return true;
  }
  function endSamples(group,release=.035){
    if(!ctx)return;
    const now=ctx.currentTime;
    for(const [src,entry] of playing){
      if(group&&group!==entry.group)continue;
      const g=entry.envelope.gain;
      g.cancelScheduledValues(now);
      g.setTargetAtTime(0,now,Math.max(.003,release*.25));
      try{src.stop(now+release+.008)}catch{}
    }
  }
  // Keep machine beds out of the calibration puzzle, and lower rain during dialogue.
  function focus(key=''){
    layer=key;
    if(!ctx||!master)return;
    smooth(master.gain,({movie:0,quiet:.07,voice:.13,listen:.32,gear:.76,bell:.44,cut:.74})[key]??1,.105);
    smooth(music.gain,key?0:1,.18);
    if(key==='gear'||key==='listen'){
      for(const src of live)try{src.stop(ctx.currentTime+.012)}catch{}
    }
    if(key==='gear'){
      for(const k of ['power','pump','river'])smooth(beds[k].gain,0,.17);
    }
    if(key==='listen'||key==='gear'||key==='bell'){
      deadlines.thunder=ctx.currentTime+12;
      deadlines.clatter=ctx.currentTime+22;
    }
  }
  function reset(){
    endSamples();
    focus();

    for(const src of live) { try { src.stop(); } catch (_) {} }
    live.clear();
    cutscene=0;
    calls={};
    lastUpdate=-1;
    const t=ctx?.currentTime||0;
    deadlines={horn:t+rand(11,19),thunder:t+rand(6,12),drip:t+rand(2,7),
      clatter:t+rand(17,30),score:t+rand(2,3)};
  }
  function update(x,z,yaw,zone,flags={}){
    if(!ctx || !beds || paused || stopped || silent || document.hidden) return;
    const t=ctx.currentTime;
    if(t-lastUpdate<.085) return;
    lastUpdate=t;
    view.x=Number.isFinite(x)?x:0;
    view.z=Number.isFinite(z)?z:0;
    view.yaw=Number.isFinite(yaw)?yaw:0;
    view.area=zone;
    view.power=!!flags?.power;
    view.drained=!!flags?.drained;
    view.crane=!!flags?.crane;
    const [open,roof,water,refl]=profile();
    const duck=t<cutscene;
    smooth(weather.gain,duck?.58:1,.49);
    smooth(wet.gain,zone==='pump'&&view.drained?refl+.13:refl,.72);
    smooth(beds.rain.gain,(.061+open*.134)*(.95+.049*sin(t*.57)),.47);
    smooth(beds.rain.freq,1050+open*6180,.41);
    smooth(beds.roof.gain,(.12+roof*.48)*(.89+.097*sin(t*.82)),.39);
    smooth(beds.roof.freq,1610+roof*5800,.43);
    smooth(beds.river.gain,water*.11+falloff('river',14)*.11,.41);
    smooth(beds.river.pan,side('river')*.56,.16);
    for(let key of ['pump','power']){
      const p=key==='pump', nearness=falloff(key,p?7:8);
      const g=p ? (view.drained?.49:.91) : .65;
      const gain=(.105*nearness+.007)*g;
      smooth(beds[key].gain,view.power?gain:0,.47);
      smooth(beds[key].freq,232+1554*nearness,.38);
      smooth(beds[key].pan,side(key),.12);
    }
    smooth(beds.pump.src.playbackRate,view.drained?.75:1,.66);
    for(const {at,gain,p,base} of playing.values())if(at){
      smooth(p.pan,side(at),.13);
      smooth(base.gain,gain*(.63+.37*falloff(at,9)),.18);
    }
    if(duck || layer || ctx.state!=='running') return;
    if(t>deadlines.score){underscore(t);deadlines.score=t+rand(22,42);}
    if(t>deadlines.horn){horn(t);deadlines.horn=t+rand(49,95);}
    if(t>deadlines.thunder){thunder(t,.27+open*.47);deadlines.thunder=t+rand(31,69);}
    if(t>deadlines.drip){
      if(roof>.4||zone==='tunnel') splash(t,true);
      deadlines.drip=t+rand(3.5,12);
    }
    if(t>deadlines.clatter){
      if(!['archive','office'].includes(zone)) splash(t,false);
      deadlines.clatter=t+rand(33,67);
    }
  }
  function wake(){
    if(!ctx||paused||stopped||document.hidden||ctx.state==='running'||ctx.state==='closed') return;
    try{ctx.resume()?.catch(()=>{});}catch(_){}
  }
  function route(){
    clearTimeout(suspendTimer);
    if(!ctx||!master||ctx.state==='closed') return;
    stopped=paused||document.hidden;
    smooth(output.gain,stopped||silent?0:.89,.024);
    if(stopped){
      suspendTimer=setTimeout(()=>{
        if(!stopped||!ctx) return;
        try {ctx.suspend()?.catch(()=>{});} catch(_){}
      },105);
    } else wake();
  }
  // Call from a button / pointer handler. No autoplay request is made at load.
  function start(){
    if(busy) return;
    busy=true;
    try {
      paused=false;
      stopped=false;
      if(!ctx || ctx.state==='closed'){
        const AC=window.AudioContext || window.webkitAudioContext;
        if(!AC) return;
        ctx=new AC();
        wake();
        // Unlock older iOS WebViews inside the originating touch callback.
        const b=ctx.createBufferSource();
        b.buffer=ctx.createBuffer(1,1,ctx.sampleRate);
        b.connect(ctx.destination);
        b.start();
        initialize();
      }
      route();
    } catch(err) {
      try {ctx?.close()?.catch(()=>{});} catch(_){}
      ctx=null;
      console.warn('声音暂时不可用',err);
    } finally { busy=false; }
  }
  function mute(flag){silent=!!flag;route();}
  function pause(flag=true){paused=!!flag;route();}
  function sources(map={}){
    for(const name in places){
      const a=map[name];
      if(Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1])) places[name]=a.slice(0,2);
    }
  }
  document.addEventListener('visibilitychange',route);
  for(const name of ['pointerdown','touchend','keydown']) window.addEventListener(name,wake,{passive:true});
  window.Sfx={start,update,play,mute,pause,sources,reset,sample,endSamples,focus,clock:()=>ctx?.state==='running'?ctx.currentTime:null};
})();

;

/* captions.js */
/* 起点、终点、说话者、文字。单位为成片秒数，以实际媒体时钟为准。 */
window.TideCaptions={
  opening:[
    [5.36,6.99,"父亲","小满？是爸。"],
    [7.8,9.42,"小满","爸！你在哪儿啊？"],
    [9.58,10.72,"小满","我找了你一天了！"],
    [10.94,12.57,"父亲","小满，去趟厂里，"],
    [12.63,14.09,"父亲","替爸把下班卡打了。"],
    [15.05,17.12,"小满","可厂里说，你昨晚就打过卡了呀！"],
    [17.55,18.6,"父亲","听爸说。"],
    [18.67,20.98,"父亲","打完卡，底下的小抽屉会弹开。"],
    [21.01,22.99,"父亲","里头那张纸，你一定要收好！"],
    [23.12,25.29,"小满","爸，你先告诉我，你在哪儿啊？"],
    [26.69,28.4,"小满","爸？爸！"]
  ],
  memory:[
    [0.94,3.65,'小满','小时候，隔两条巷子，'],
    [3.86,5.62,'小满','我就知道是他回来了。']
  ],
  radio:[
    [0.58,3.72,'调度录音','泵站靠岸这一面塌了，船靠不过来。'],
    [4.13,6.46,'调度录音','陆师傅还在照看那十一个人。'],
    [6.76,8.34,'调度录音','有一个烧得厉害……'],
    [8.72,11.82,'调度录音','喂？工厂那边，谁能听见？'],
    [12.70,15.67,'调度录音','如果是小满，把门口那盏灯打开。']
  ],
  pipe:[
    [0.91,1.66,"父亲","小满？"],
    [1.81,3.11,"父亲","我听出来了。"],
    [3.33,6.21,"父亲","你小时候，也总把最后一拍敲重。"],
    [6.38,7.81,"小满","爸！你别动……"],
    [7.9,8.94,"小满","我去开灯。"]
  ],
  reunion:[
    [1.1,1.94,"救援队","收到灯号！"],
    [3.31,4.08,"父亲","先接他！"],
    [4.11,5.22,"父亲","他还发着烧！"],
    [12.5,14.63,"电台","十一名临时工，全部获救。"],
    [15.09,16.94,"电台","第十二名，陆守川。"],
    [17.49,18.32,"小满","爸！"],
    [20.78,21.59,"父亲","小满！"],
    [24.12,24.97,"小满","爸！"],
    [25.22,26.45,"小满","你伤哪儿了？"],
    [26.48,27.63,"小满","你说话呀！"],
    [27.88,28.84,"父亲","爸没事儿。"],
    [29.34,30.61,"父亲","你咋湿成这样？"],
    [30.65,32.17,"父亲","冻坏了吧？啊？"],
    [33.96,34.89,"小满","我以为……"],
    [34.94,36.58,"小满","我找不着你了。"],
    [36.78,38.32,"父亲","爸在，爸在。"],
    [43.6,45.04,"小满","爸，走吧。"],
    [45.39,46.98,"小满","我替你打过下班卡了。"],
    [47.54,48.84,"父亲","哎，回家。"],
    [49.25,50.28,"父亲","来，来，来。"]
  ]
};
window.TideLockAt=8.655;

;

/* epilogues.js */
/* 离港后的未重逢分支。纸卡由原作的实物检视模型渲染。 */
(()=>{
  'use strict';
  const clamp=x=>Math.max(0,Math.min(1,x));
  function ramp(a,b,x){let f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
  // Receding skiffs on a dark reach of the river, viewed from the far embankment.
  function drawRiver(canvas){
    const w=canvas.width=1280,h=canvas.height=720,sky=canvas.getContext('2d');
    const base=document.createElement('canvas');base.width=w;base.height=h;
    const b=base.getContext('2d');
    let seed=17531;
    function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
    const col=b.createLinearGradient(0,0,0,h);
    for(const [p,c] of [[0,'#07151e'],[.31,'#284149'],[.476,'#3e595c'],[.485,'#344b51'],[.58,'#20363d'],[.88,'#091a23'],[1,'#040d15']])col.addColorStop(p,c);
    b.fillStyle=col;b.fillRect(0,0,w,h);
    for(let i=0;i<130;i++){
      const x=rand()*w,k=rand(),y=323-34*k;
      b.fillStyle='rgba(14,38,46,'+(.026+.11*k)+')';
      b.fillRect(x,y,rand()*75,348-y);
      if(k>.93)b.fillRect(x,y-32,6,32);
    }
    for(let i=0;i<10000;i++){
      const r=rand(),y=349+374*r**2,x=rand()*w;
      b.fillStyle=i%2?'rgba(97,153,160,'+(.032*rand())+')':'rgba(0,16,27,'+(.15*rand())+')';
      b.fillRect(x,y,(6+82*r)*rand(),.55+1.46*r*rand());
    }
    const shade=b.createRadialGradient(650,345,100,630,370,738);
    shade.addColorStop(0,'#13282300');shade.addColorStop(1,'#010406d0');
    b.fillStyle=shade;b.fillRect(0,0,w,h);
    const ribbons=Array.from({length:31},()=>[rand()*1740-250,rand()*168+238,rand()*470+130,rand()*39+18,rand()*9+3]);
    return t=>{
      sky.drawImage(base,0,0);
      for(const [x,y,a,d,v] of ribbons){
        sky.save();sky.translate(x+v*t,y+Math.sin(t*.28+x)*3);sky.scale(a,d);
        const haze=sky.createRadialGradient(0,0,0,0,0,1);
        haze.addColorStop(0,'#9bb9ae11');haze.addColorStop(1,'#92b5ad00');
        sky.fillStyle=haze;sky.fillRect(-1,-1,2,2);sky.restore();
      }
      for(let j=0;j<2;j++){
        const dist=1/(1+.21*t),z=dist*(j?.63:1);
        const x=640+(j?250:-248)*z+Math.sin(t*.44)*4;
        const y=345+z*128+Math.sin(t*4+j)*1.35*z;
        sky.save();sky.translate(x,y);sky.scale(z,z);
        sky.globalAlpha=(.47+.46*z)*clamp((6.95-t)/3.2);
        sky.fillStyle='#041419';sky.beginPath();
        sky.moveTo(-43,-4);sky.lineTo(-52,-21);sky.lineTo(56,-21);sky.lineTo(39,-5);sky.closePath();sky.fill();
        sky.fillRect(-21,-37,43,16);sky.fillRect(-27,-40,53,4);sky.fillRect(-1,-57,2,19);
        sky.shadowBlur=14*z;sky.shadowColor='#ffa950';sky.fillStyle='#ffebad';
        sky.fillRect(-6,-34,12,9);
        sky.shadowBlur=0;const glow=sky.createRadialGradient(0,-29,0,0,-29,100);
        glow.addColorStop(0,'#fff3c8eb');glow.addColorStop(.08,'#ffb55491');glow.addColorStop(.24,'#ffb55445');glow.addColorStop(.56,'#ffc97a13');glow.addColorStop(1,'#ffc97a00');
        sky.fillStyle=glow;sky.fillRect(-100,-129,200,200);sky.shadowBlur=0;
        for(let i=0;i<102;i++){
          const d=i/102,u=2.88*i+2.85*t;
          sky.fillStyle='rgba(255,201,116,'+((1-d)*(.18+.14*Math.cos(2.16*u)))+')';
          sky.fillRect((13*d+4)*Math.sin(u)-7,1.96*i+Math.cos(i+t),11+9*Math.sin(u*.37),1.55);
          for(let side of [-1,1]){
            sky.fillStyle='rgba(126,163,164,'+((1-d)*(.1+.08*Math.cos(u)))+')';
            sky.fillRect((41+1.66*i)*side+Math.sin(3*u)*12,i+.4*Math.cos(6*u),side*(18+14*Math.sin(u)),1.62);
          }
        }
        sky.restore();
      }
    };
  }
  function alone(el){
    el.innerHTML='<img class="tide-card" src="'+TideAsset('card_render.png')+'" alt="盖着红色下班印章的陆守川考勤卡">';
    const card=el.firstElementChild;
    Sfx.sample('door_code',{group:'film',gain:.67,delay:3.43,balance:-.19,echo:.75});
    return t=>{
      card.style.opacity=ramp(0,.36,t)*(1-ramp(2.23,3.19,t));
      card.style.transform='scale('+(1+t*.009)+')';
    };
  }
  function ledger(el){
    el.innerHTML='<canvas class="tide-river" aria-label="雾中两处船灯渐远"></canvas>'+
      '<div class="tide-notice"><svg viewBox="0 0 800 428" role="img" aria-label="值班通告上的一人被划掉，改成十二">'+
      '<g stroke="#553316" fill="none" opacity=".54"><path d="M52 151H748 M52 157H748 M52 310H748 M52 371H748"/><path d="M328 157V310" stroke-width="2"/></g>'+
      '<g fill="#2e332e" text-anchor="middle" font-family="SimSun, serif"><text x="399" y="111" font-size="46" letter-spacing="9">江防值班通告</text>'+
      '<text x="191" y="252" font-size="39" letter-spacing="6">受困人数</text><text x="437" y="259" font-size="62">一人</text>'+
      '<text x="209" y="352" font-size="25" letter-spacing="4">临江机修总厂</text><text x="599" y="352" font-size="24" letter-spacing="4">七月十八日</text></g>'+
      '<g fill="none" stroke="#343127" stroke-linecap="round" stroke-width="5" opacity=".91">'+
      '<path d="M356 252Q411 235 525 230L365 243" pathLength="1"/>'+
      '<path d="M545 235Q569 233 613 227" pathLength="1"/><path d="M577 201L574 278" pathLength="1"/>'+
      '<path d="M647 216Q661 216 691 211" pathLength="1"/><path d="M632 261Q659 256 709 254" pathLength="1"/>'+
      '</g></svg></div>';
    const canvas=el.firstElementChild,paper=el.lastElementChild,river=drawRiver(canvas);
    const paths=[...paper.querySelectorAll('[pathLength]')];
    Sfx.sample('pencil',{group:'film',gain:.54,delay:.91,balance:.03,echo:.16});
    Sfx.sample('horn_near',{group:'film',gain:.49,delay:3.76,balance:-.39,echo:1.06});
    Sfx.sample('horn_far',{group:'film',gain:.40,delay:5.42,balance:.27,echo:1.75});
    return t=>{
      const reveal=ramp(3.36,4.47,t);
      paper.style.opacity=ramp(0,.46,t)*(1-reveal);
      paper.style.transform='rotate(-2.2deg) scale('+(1+.015*t)+')';
      paths.forEach((p,i)=>{
        const start=[.97,1.72,2.04,2.45,2.79][i];
        p.setAttribute('stroke-dasharray',clamp((t-start)/(i?.26:.46))+' 1');
      });
      if(reveal)river(t-3.36);
      canvas.style.opacity=reveal*(1-ramp(8.86,10.11,t));
    };
  }
  window.TideEpilogue={alone,ledger};
})();

;

/* recordings.js */
/* 视听片段。音视频沿用媒体播放时钟，手记重播与首次触发共用同一份字幕。 */
(()=>{
  'use strict';
  // All assets are verified and held locally before launch.
  window.TideAsset=name=>window.TideAssets[name];
  const info={
    opening:['十分钟前','1997 / 07 / 18　　22:06　　临江',36.5],
    memory:['父亲的二八车','小满的童年　／　家属院',9],
    radio:['调度录音','调度录音　／　江心泵站',16],
    pipe:['隔江的回音','档案库　／　传声管',9],
    alone:['独自过江','',6.32],
    ledger:['名册之外','',10.18],
    reunion:['十二盏灯','',51.0],
    gear:['调速器试车台','机修间　／　试车',3.68]
  };
  const stage=document.getElementById('stage');
  const name=id=>info[id][0];
  let current=null;
  function play(id,{replay=false,muted=false,done,toggleMute}){
    if(current)return;
    const [title,serial,estimate]=info[id],cues=window.TideCaptions[id]||[];
    const hasPoster=id==='opening'||id==='reunion';
    const isVideo=hasPoster||id==='memory'||id==='radio';
    const isEnding=!!window.TideEpilogue[id],isTest=id==='gear';
    const file=!isEnding&&!isTest;
    const dark=isVideo||isEnding;
    const el=document.createElement('section');
    el.className='tide-screen '+(dark?'tide-dark':replay?'tide-replay':'tide-live');
    el.dataset.id=id;
    el.setAttribute('role','dialog');el.setAttribute('aria-label',title);el.setAttribute('aria-modal','true');
    el.innerHTML='<div class="tide-frame"></div><div class="tide-shade"></div>'+
      '<div class="tide-top"><div class="tide-meta serial"></div><div class="tide-buttons">'+
      '<button class="tide-mute"></button>'+(file?'<button class="tide-pause">暂停</button>':'')+
      '<button class="tide-skip">'+(replay?'返回':'跳过')+'　▷</button></div></div>'+
      (replay&&!dark?'<div class="tide-record"><div class="tide-spools"><i></i><i></i></div><h2>'+title+'</h2></div>':'')+
      '<div class="tide-line" aria-live="polite"><b></b><span></span></div>'+
      '<button class="tide-resume" hidden>继续播放</button>'+
      '<div class="tide-meter"><div></div></div>';
    const blocked=[...stage.children].filter(b=>b.id!=='turn'&&!b.inert);
    blocked.forEach(b=>b.inert=true);
    stage.appendChild(el);
    const $=sel=>el.querySelector(sel);
    const frame=$('.tide-frame'),line=$('.tide-line'),meta=$('.tide-meta'),meter=$('.tide-meter div');
    const resume=$('.tide-resume'),pause=$('.tide-pause');
    const media=file?document.createElement(isVideo?'video':'audio'):null;
    let ended=false,raf,stamp=null,clock=null,rolling=0,locked=false,requested=false,loadingTimer=0;
    let lastLine,lastPaint=-1;
    function finish(reason='ended'){
      if(ended)return;
      ended=true;cancelAnimationFrame(raf);clearTimeout(loadingTimer);
      document.removeEventListener('visibilitychange',visibility);
      window.removeEventListener('keydown',keydown,true);
      if(media){
        media.onended=media.onerror=media.onwaiting=media.onplaying=null;
        media.pause();media.removeAttribute('src');media.load();
      }
      Sfx.endSamples('film');
      el.remove();blocked.forEach(b=>b.inert=false);current=null;
      Sfx.focus();
      done?.(reason);
    }
    function muteText(){
      const b=$('.tide-mute');
      b.textContent=muted?'开声音':'静音';
      b.setAttribute('aria-pressed',String(muted));
      if(media)media.muted=muted;
    }
    function watchdog(){
      clearTimeout(loadingTimer);
      if(!document.hidden)loadingTimer=setTimeout(()=>finish('unavailable'),30000);
    }
    function paused(text='继续播放'){
      if(ended||!media)return;
      clearTimeout(loadingTimer);media.pause();requested=false;
      pause.textContent='播放';resume.textContent=text;resume.hidden=false;el.classList.add('tide-paused');
    }
    function start(){
      if(ended||requested)return;
      requested=true;
      resume.hidden=true;pause.textContent='暂停';el.classList.remove('tide-paused');
      watchdog();
      try{
        media.play()?.catch(e=>{
          if(ended||!requested)return;
          if(e.name==='NotAllowedError'||e.name==='AbortError')paused('点按播放');
          else finish('unavailable');
        });
      }catch{finish('unavailable')}
    }
    function visibility(){
      if(document.hidden&&media&&requested)paused();
      stamp=null;clock=null;
    }
    function keydown(e){
      if(e.altKey||e.metaKey||e.ctrlKey)return;
      if(e.code==='Escape'||e.code==='Space'){
        e.stopImmediatePropagation();e.preventDefault();
        if(e.repeat)return;
        if(media&&e.code==='Space')requested?paused():start();else finish('skip');
      }
    }
    function renderLine(time){
      const cue=cues.find(c=>time>=c[0]&&time<c[1]);
      if(lastLine===cue)return;
      lastLine=cue;
      line.hidden=!cue;
      line.firstElementChild.textContent=cue?.[2]||'';
      line.lastElementChild.textContent=cue?.[3]||'';
    }
    function tick(now){
      if(ended)return;
      raf=requestAnimationFrame(tick);
      if(document.hidden)return;
      if(!media){
        const a=Sfx.clock();
        if(stamp!==null)rolling+=Math.max(0,a!==null&&clock!==null?a-clock:(now-stamp)*.001);
        clock=a;stamp=now;
      }
      const t=media?media.currentTime:rolling;
      const length=Number.isFinite(media?.duration)&&media.duration>0?media.duration:estimate;
      if(t>=length&&!media){finish();return}
      if(t===lastPaint)return;
      lastPaint=t;
      meter.style.transform='scaleX('+Math.min(1,t/length)+')';
      if(id==='opening')meta.textContent=t>=32.5?'1997 / 07 / 18　　22:16　　临江机修总厂':serial;
      if(id==='pipe'&&!locked&&t>=window.TideLockAt){
        locked=true;Sfx.sample('lock',{at:'lock',gain:.6,echo:.8});
      }
      if(isTest)meta.textContent=t<1.24?'机修间　／　试车':'调速器　／　运转稳定';
      renderLine(t);paint?.(t);
    }
    meta.textContent=serial;line.hidden=true;
    $('.tide-skip').onclick=()=>finish('skip');
    $('.tide-mute').onclick=()=>{muted=toggleMute();muteText()};
    muteText();
    current={finish};
    window.addEventListener('keydown',keydown,true);
    document.addEventListener('visibilitychange',visibility);
    Sfx.focus(dark?'movie':isTest?'gear':'voice');
    let paint;
    if(media){
      media.preload='auto';
      media.playsInline=true;
      media.setAttribute('playsinline','');media.setAttribute('webkit-playsinline','');
      if(id==='opening')media.poster=TideAsset(id+'.jpg');
      frame.appendChild(media);
      pause.onclick=()=>requested?paused():start();resume.onclick=start;
      media.onended=()=>finish();media.onerror=()=>finish('unavailable');
      media.onwaiting=()=>{if(requested)watchdog()};
      media.onplaying=()=>clearTimeout(loadingTimer);
      media.src=TideAsset(id+(isVideo?'.mp4':'.mp3'));
      start();
    }else if(isTest){
      Sfx.sample('gear_in',{group:'film',gain:.48,at:'lathe'});
      Sfx.sample('gear_idle',{group:'film',gain:.47,at:'lathe',delay:.21});
      Sfx.sample('gear_loop',{group:'film',gain:.41,at:'lathe',delay:1.13,rate:.84,toRate:1,ramp:.33,fade:.1,life:2.48,loop:true});
      const tag=document.querySelector('.mx-gear .mx-status');
      if(tag)tag.textContent='齿轮空转，等待咬合……';
      const wheels=[...document.querySelectorAll('.mx-rolling')];
      const rates=wheels.map(el=>Number.parseFloat(el.style.animationDuration)/.32);
      wheels.forEach(el=>el.style.animation='none');
      paint=t=>{
        if(tag&&t>1.24&&tag.dataset.engaged!=='yes'){
          tag.textContent='咬合完成，转速稳定。';tag.dataset.engaged='yes'
        }
        if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
        const secs=Math.max(0,t-1.13);
        const driven=24*(secs-.16*Math.min(.165,secs));
        const loose=Math.min(1,Math.max(0,t-.21));
        wheels.forEach((el,i)=>{
          const turns=(driven+(i===0?12*loose:0))/rates[i];
          el.style.transform='rotate('+(turns*(i%2?-360:360))+'deg)';
        });
      };
    }else paint=window.TideEpilogue[id](frame);
    raf=requestAnimationFrame(tick);
  }
  window.TideScenes={play,name,get active(){return !!current}};
})();

;

/* render.js */
/* 退潮之后 · 离线渲染器。网格在场景构建后按空间分片，地面使用镜像相机和潮湿度贴图。 */
function makeWorld(canvas){
const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(65,1,.048,133),renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
const V=T.Vector3,PI=Math.PI;
renderer.setClearColor(0x314e60);renderer.autoClear=true;
scene.fog=new T.FogExp2(0x274457,.036);scene.add(new T.AmbientLight(0xdbebff,1.22));
const sun=new T.DirectionalLight(0xffddae,1.05);sun.position.set(-7,11,4);scene.add(sun);
let seed=391;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const palette={iron:['545859',0,.62],steel:['788988',0,.7],chrome:['b2bcb7',0,1],dark:['293337',0,.5],rust:['955334',0,.28],brass:['bc853f',0,.7],copper:['995533',0,.6],red:['ad3924',0,.4],green:['416251',0,.43],teal:['286267',0,.45],blue:['345264',0,.3],yellow:['da8d2c',0,.32],ivory:['c9baa0',0,.07],rubber:['252829'],black:['171e22'],wood:['8e5a35',6],light:['ffe4a3',8],glow:['93fff4',8],glass:['44738a',7],stripe:['ffae33',5],paper:['d8cda8'],wall:['b5afa1',3],skirt:['366157',3],concrete:['757976',1],brick:['8e4c39',2],shutter:['626763',10],floor:['697275',4],water:['326076',9],roof:['293841',10],rglass:['dc7342',7],signal:['ff4416',8],white:['f8fdfb',8],tile:['8faca3',11]};
const lut={};function mat(m){if(m?.isMaterial)return m;if(!lut[m]){let [color,k=0,b=0]=palette[m]||['777777'];let mt=new T.MeshLambertMaterial({color:parseInt(color,16)});mt.userData={kind:k,metal:b};lut[m]=mt}return lut[m]}
const cube=new T.BoxGeometry(),cache={};
function mesh(g,geo,m,x,y,z){let a=new T.Mesh(geo,mat(m));a.position.set(x,y,z);(g||scene).add(a);return a}
function box(g,x,y,z,w,h,d,m,rx=0,ry=0,rz=0){let a=mesh(g,cube,m,x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,ry,rz);return a}
function cyl(g,x,y,z,r,h,m,axis='y',n=16){let a=mesh(g,cache[n]??=new T.CylinderGeometry(1,1,1,n),m,x,y,z);a.scale.set(r,h,r);if(axis==='z')a.rotation.x=PI/2;if(axis==='x')a.rotation.z=PI/2;return a}
function pipe(g,pts,r,m){let first;for(let i=1;i<pts.length;i++){let s=new V(...pts[i-1]),e=new V(...pts[i]),v=e.sub(s),p=s.addScaledVector(v,.5);let a=cyl(g,p.x,p.y,p.z,r,v.length()+r*.3,m,'y',10);a.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());first=first||a}return first}
function ring(g,x,y,z,r,t,m,axis='z'){let a=mesh(g,new T.TorusGeometry(r,t,7,24),m,x,y,z);if(axis==='y')a.rotation.x=PI/2;if(axis==='x')a.rotation.y=PI/2;return a}
function group(x=0,z=0,rot=0,y=0){let g=new T.Group();g.position.set(x,y,z);g.rotation.y=rot;scene.add(g);return g}
function surface(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function noise(){let N=512,buf=new Uint8Array(N*N*4),vals=new Float32Array(N*N);
for(let f=4;f<=N;f*=2){let q=Float32Array.from({length:f*f},()=>rand()-.5);for(let j=0;j<N;j++)for(let i=0;i<N;i++){
let x=i/N*f,y=j/N*f,a=x|0,b=y|0,u=x-a,v=y-b,c=(a+1)%f,d=(b+1)%f;
u*=u*(3-2*u);v*=v*(3-2*v);
vals[j*N+i]+=((q[b*f+a]*(1-u)+q[b*f+c]*u)*(1-v)+(q[d*f+a]*(1-u)+q[d*f+c]*u)*v)*Math.pow(4/f,.4)
}}
for(let i=0;i<N*N;i++){buf[i*4]=Math.max(0,Math.min(255,125+vals[i]*140));buf[i*4+1]=rand()*255;buf[i*4+2]=Math.max(0,Math.min(255,125+(vals[i]-vals[(i+3)%(N*N)])*640));buf[i*4+3]=255}
let t=new T.DataTexture(buf,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t}
let occ,ao=surface(1024,1024,c=>{occ=c;c.fillStyle='#fff';c.fillRect(0,0,1024,1024);c.translate(512,512);c.scale(16,-16)});ao.colorSpace=T.NoColorSpace;
function shadow(x,z,w,d,alpha=.72){occ.save();occ.translate(x,z);occ.scale(w*.78+.1,d*.78+.1);let grad=occ.createRadialGradient(0,0,.13,0,0,1);grad.addColorStop(0,'rgba(0,0,0,'+alpha+')');grad.addColorStop(.62,'rgba(0,0,0,'+alpha*.51+')');grad.addColorStop(1,'rgba(0,0,0,0)');occ.fillStyle=grad;occ.fillRect(-1,-1,2,2);occ.restore();ao.needsUpdate=true}
let rt=new T.WebGLRenderTarget(480,270,{depthBuffer:true}),mirror=new T.PerspectiveCamera();
let uniforms={noiseTex:{value:noise()},aoMap:{value:ao},reflection:{value:rt.texture},tick:{value:0},lamp:{value:1},flash:{value:0},power:{value:0},fwd:{value:new V()},eye:{value:new V()},hasMirror:{value:1},res:{value:new T.Vector2()}};
let vs=`
attribute vec3 tone; attribute vec2 prop; varying vec3 P,N,C; varying vec2 attr;
void main(){P=(modelMatrix*vec4(position,1.)).xyz; N=mat3(modelMatrix)*normal;C=tone;attr=prop;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
let fs=`varying vec3 P,N,C;varying vec2 attr; uniform sampler2D noiseTex,aoMap,reflection;
uniform float tick,lamp,flash,power,hasMirror;uniform vec3 fwd,eye;uniform vec2 res;
vec3 n,v,li,spec;float gloss;
void bulb(vec3 pos,vec3 col,float r){
 vec3 a=pos-P; float d=dot(a,a); vec3 b=a*inversesqrt(.001+d);
 float f=max(0.,1.-d/(r*r)); f=f*f*1.6/(1.+d*.052);
 li+=col*f*(.14+.86*max(0.,dot(b,n)));
 float g=max(dot(normalize(b+v),n),0.);spec+=col*f*pow(g,26.)*gloss;
}
float grooves(vec2 st,vec2 width){vec2 b=abs(fract(st)-.5);vec2 k=smoothstep(.5-width-fwidth(st)*.6,.5-width+fwidth(st)*.6,b);return max(k.x,k.y);}
void main(){
 n=normalize(N); v=normalize(eye-P);vec3 an=abs(n);
 vec2 uv=(an.y>.64)?P.xz:((an.x>an.z)?P.zy:P.xy);
 float k=attr.x; vec3 base=C;gloss=attr.y;
 vec3 tex=texture2D(noiseTex,uv*.24).rgb;
 float rough=texture2D(noiseTex,uv*1.11).r;
 float grime=texture2D(noiseTex,uv*vec2(.34,.048)).r;
 float grit=(tex.g-.5)*.12+(rough-.5)*.17+(tex.r-.5)*.31;
 float ao=1.;float wet=0.;
 if(k>1.5&&k<2.5){
   vec2 b=uv*vec2(2.42,6.7);b.x+=mod(floor(b.y),2.)*.5;
   float v0=texture2D(noiseTex,(floor(b)+.5)/512.).g;
   base*=.73+.43*v0;base=mix(base,vec3(.41,.37,.32),grooves(b,vec2(.023,.054))*.75);
 }else if(k>2.5&&k<3.5){
   float loss=grime*.6+rough*.25+tex.b*.15;
   base=mix(base,vec3(.36,.28,.22),smoothstep(.71,.8,loss));base*=.66+grime*.54;
 }else if(k>4.5&&k<5.5){base*=mix(.18,1.,smoothstep(.48,.52,fract((uv.x+uv.y*.78)*2.55)));}
 else if(k>5.5&&k<6.5){base*=.48+texture2D(noiseTex,uv*vec2(.28,5.)).r;}
 else if(k>9.5&&k<10.5){base*=.79+.18*sin(uv.y*63.)+.055*sin(uv.y*126.);}
 else if(k>10.5){base*=1.-grooves(uv*3.4,vec2(.025))*.48;}
 if(k<.5)base=mix(base,vec3(.39,.22,.12),smoothstep(.69,.91,tex.r*.65+rough*.35)*.62);
 base*=1.+grit*1.4;
 li=vec3(.19,.247,.29)*(.87+.31*n.y)+vec3(.03,.06,.08)*n.z;spec=vec3(0.);
 float outside=smoothstep(12.,19.,-P.z);
 li+=vec3(.085,.18,.27)*outside+vec3(.12,.16,.18)*power;
 vec3 amber=vec3(1.48,.76,.31),ice=vec3(.32,.88,1.13),soda=vec3(.85,1.,.74);
 float row=P.z>0.?7.:-7.,side=sign(P.x)*16.;
 bulb(vec3(-2.35,3.05,16.4),amber,7.);
 bulb(vec3(3.3,2.55,19.),ice*.77,6.);
 bulb(vec3(-2.,4.,8.2),amber*(.68+.58*power),9.7);
 bulb(vec3(4.,4.35,-5.),ice*(.76+.42*power),11.);
 bulb(vec3(-6.4,3.25,-8.),amber*(.63+power*.6),8.8);
 bulb(vec3(1.,5.,-12.2),ice*.8,7.);
 if(abs(P.x)>6.5){
 bulb(vec3(side,3.38,row),P.x*P.z<0.?amber:ice,8.8);
 bulb(vec3(side-sign(P.x)*4.2,2.65,row),P.x*P.z<0.?ice:amber,6.);
 bulb(vec3(side+sign(P.x)*3.9,2.87,row-2.6),soda*(.55+.45*power),6.);
 }
 if(P.z< -10.){
 bulb(vec3(-15.8,2.65,-19.),ice,8.);
 bulb(vec3(16.,2.65,-19.),amber,7.);
 bulb(vec3(-4.,3.3,-18.4),amber,8.);
 bulb(vec3(7.1,3.2,-21.1),amber*.65,6.);
 }
 float dist=distance(P,eye);
 float beam=smoothstep(.79,.962,dot(-v,fwd))*(.40+.62*smoothstep(.94,.998,dot(-v,fwd)));
 float l=(lamp*(beam*1.52+.12)+.16)*(.17+.83*max(0.,dot(v,n)))/(1.+dist*dist*.093);
 li+=vec3(1.,.936,.751)*l;
 li+=vec3(.5,.66,.98)*flash*(.23+outside+.24*max(n.y,0.));
 ao*=.68+.32*smoothstep(.0,.68,P.y);
 if(P.y<.45)ao*=mix(texture2D(aoMap,P.xz/64.+.5).r,1.,smoothstep(.035,.45,P.y));
 vec3 col=base*li*ao+spec*.31;
 if(k>6.5&&k<7.5){
  vec2 st=uv*vec2(6.,.53);float r=texture2D(noiseTex,vec2(floor(st.x)/52.,.27)).r;
  float streak=texture2D(noiseTex,vec2(st.x*.89,st.y*.28+tick*(.32+r)*.164)).r;
  col=base*(.60+tex.r*.49+grime*.43+flash)+spec*.2+vec3(.18,.225,.27)*smoothstep(.705,.822,streak);
 }
 if(k>7.5&&k<8.5)col=C*(1.03+grit*.3);
 #ifdef WET
 vec2 q=P.xz;float water=step(8.,k);
 vec2 ripple=texture2D(noiseTex,q*.202+tick*vec2(.013,-.032)).rb-.5;
 ripple+=texture2D(noiseTex,q*.303+tick*vec2(-.025,.045)).rb-.5;
 float pool=smoothstep(.41,.67,tex.r*.8+rough*.2);
 wet=mix(.065+pool*.53,.72,water);
 vec2 screen=gl_FragCoord.xy/res;screen.y=1.-screen.y;
 vec2 bump=mix((tex.rb-.5)*.022,ripple*.048,water);
 vec3 mir=texture2D(reflection,screen+bump*vec2(.42,1.)).rgb;
 vec3 pseudo=spec*.6+vec3(.09,.19,.245);
 mir=mix(pseudo,mir,hasMirror);
 if(water<.5){ col*=1.-.48*grooves(uv/2.45,vec2(.0035)); col+=spec*.068; }
 else{col=vec3(.028,.11,.136)+ripple.y*.06+spec*.2;}
 col=mix(col,mir*vec3(.88,.96,1.04),wet*(.95-.38*an.y*abs(v.y))*(.27+.73*ao));
 #endif
 vec3 fog=vec3(.174,.285,.35)+flash*vec3(.21,.28,.38);
 float f=1.-exp(-.018*dist-.00067*dist*dist);
 col=mix(col,fog,f);
 gl_FragColor=vec4(max(col,vec3(.0)),1.);
}`;
const shader=new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms}),wetShader=new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms,defines:{WET:1}});
let wetList=[],glows=[],rain,air;
function batch(g,split=false){
 g.updateMatrixWorld(true);let inv=g.matrixWorld.clone().invert(),groups={},remove=[],m4=new T.Matrix4(),nm=new T.Matrix3(),p=new V(),c=new T.Color();
 g.traverse(o=>{
 if(!o.isMesh||o.userData.single||Array.isArray(o.material)||o.material.map||o.material.transparent||o.material.isShaderMaterial)return;
 let a=o.geometry.attributes;if(!a.position||!a.normal)return;
 let wet=[4,9].includes(o.material.userData.kind);
 let key=(wet?'w':'d')+(split?Math.round(o.matrixWorld.elements[12]/11)+':'+Math.round(o.matrixWorld.elements[14]/11):'');
 let part=groups[key]??={arr:[],ct:0,ix:0,wet};part.arr.push(o);part.ct+=a.position.count;part.ix+=o.geometry.index?.count||a.position.count;remove.push(o);
 });
 for(let {arr,ct,ix,wet} of Object.values(groups)){
 let geom=new T.BufferGeometry(),pos=new Float32Array(ct*3),nor=new Float32Array(ct*3),tone=new Uint8Array(ct*3),prop=new Float32Array(ct*2),idx=ct>65535?new Uint32Array(ix):new Uint16Array(ix);
 let z=0,h=0;
 for(let o of arr){
 let geo=o.geometry,a=geo.attributes,mt=o.material;m4.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m4);
 c.copy(mt.color||mat('iron').color).convertLinearToSRGB();let tint=.96+rand()*.08;
 let b=mt.userData.metal??mt.metalness??.26,k=mt.userData.kind||0;
 for(let i=0;i<a.position.count;i++){let j=z+i;p.fromBufferAttribute(a.position,i).applyMatrix4(m4).toArray(pos,3*j);p.fromBufferAttribute(a.normal,i).applyNormalMatrix(nm).toArray(nor,3*j);
 tone[3*j]=Math.min(255,c.r*255*tint);tone[3*j+1]=Math.min(255,c.g*255*tint);tone[3*j+2]=Math.min(255,c.b*255*tint);prop[2*j]=k;prop[2*j+1]=b}
 let cnt=geo.index?.count||a.position.count;for(let i=0;i<cnt;i++)idx[h++]=z+(geo.index?geo.index.array[i]:i);z+=a.position.count;
 }
 for(let [n,v,l,normalized] of [['position',pos,3],['normal',nor,3],['tone',tone,3,true],['prop',prop,2]])geom.setAttribute(n,new T.BufferAttribute(v,l,!!normalized));
 geom.setIndex(new T.BufferAttribute(idx,1));let merged=new T.Mesh(geom,wet?wetShader:shader);g.add(merged);if(wet)wetList.push(merged);
 }
 for(let m of remove)m.removeFromParent();
}
const glowTex=surface(128,128,(c,w,h)=>{let f=c.createRadialGradient(64,64,0,64,64,64);[1,.42,.16,.074,.024,0].forEach((a,i)=>f.addColorStop([0,.085,.21,.4,.68,1][i],'rgba(255,255,255,'+a+')'));c.fillStyle=f;c.fillRect(0,0,128,128)});
function glow(x,y,z,color=0xffad52,size=2,intensity=.6){let s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color,depthWrite:false,transparent:true,blending:T.AdditiveBlending,opacity:intensity,fog:false}));s.position.set(x,y,z);s.scale.setScalar(size);scene.add(s);glows.push(s);return s}
function atmosphere(){
 const points=[],tails=[];for(let i=0;i<2900;i++){let x=rand()*53-26,z=-13.24-rand()*28,y=rand()*14;
 if(z>-24.1&&Math.abs(x) >8.48)continue;
 points.push(x,y,z,x+.034,y,z+.002);tails.push(0,.24+rand()*.23)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('tail',new T.Float32BufferAttribute(tails,1));
 rain=new T.LineSegments(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms,vertexShader:`attribute float tail;uniform float tick;void main(){vec3 p=position;float h=mod(p.y-tick*9.,14.)+tail;p.x+=h*.10;p.y=h;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(.59,.77,.84,.29);}`}));scene.add(rain);
 let airPos=[];for(let i=0;i<1400;i++)airPos.push(rand()*44-22,rand()*5,rand()*36-13);let bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(airPos,3));air=new T.Points(bg,new T.PointsMaterial({color:0xffe2b0,transparent:true,opacity:.26,size:.018,depthWrite:false}));scene.add(air);
}
let high=true,frame=0,prevPose='',lastT=0;
function resize(q=high){high=q;let w=innerWidth,h=innerHeight,pr=Math.min(devicePixelRatio||1,(high?1550:920)/Math.max(w,h),high?1.65:1.1);
 renderer.setPixelRatio(pr);renderer.setSize(w,h,false);renderer.getDrawingBufferSize(uniforms.res.value);
 camera.aspect=w/h;camera.fov=Math.max(55,Math.min(84,108/Math.max(1.15,camera.aspect)));camera.updateProjectionMatrix();rt.setSize(Math.round(w*pr*(high?.45:.31)),Math.round(h*pr*(high?.45:.31)));prevPose='';
}
function draw(t,f,flash=0){
 uniforms.tick.value=t;uniforms.lamp.value=f.light===false?0:1;uniforms.power.value=f.power?1:0;uniforms.flash.value=flash;camera.getWorldDirection(uniforms.fwd.value);uniforms.eye.value.copy(camera.position);
 if(air){air.position.set(Math.sin(t*.14),Math.sin(t*.38)*.23,Math.sin(t*.24)*.5)}
 camera.updateMatrixWorld();let sig=[camera.position.x,camera.position.z,camera.rotation.x,camera.rotation.y].join('/');
 if(t-lastT>.5||sig!==prevPose||frame<3||flash>.16){
 mirror.copy(camera);mirror.position.y*=-1;mirror.rotation.set(-camera.rotation.x,camera.rotation.y,0,'YXZ');
 wetList.forEach(m=>m.visible=false);renderer.setRenderTarget(rt);renderer.render(scene,mirror);renderer.setRenderTarget(null);wetList.forEach(m=>m.visible=true);prevPose=sig;lastT=t}
 renderer.render(scene,camera);frame++;
}
resize();
return {THREE:T,scene,renderer,camera,group,mat,mesh,pipe,box,cyl,ring,batch,glow,rand,shadow,surface,resize,draw,atmosphere,uniforms};
}

;

/* machines.js */
/* 退潮之后 | 车间设备
 * Metres. All foundations are on Y=0 and service faces look towards +Z.
 * One printed atlas is shared by all gauges, notices, louvres and badges.
 */
window.installMachines = function installMachines(kit) {
  const { THREE: T, scene, mat, box: b, cyl: c, pipe: p, ring } = kit;
  const tau = Math.PI * 2, q = Math.PI / 2, sides = [-1, 1];
  const parts = new Map(), cuts = new Map();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const a = canvas.getContext('2d');
  const ivory = '#e0d6af', charcoal = '#182121', gold = '#e4ad39', ink = '#272821';
  const stroke = (x,y,u,v,color,w=2) => {
    a.beginPath(); a.moveTo(x,y); a.lineTo(u,v); a.strokeStyle=color; a.lineWidth=w; a.stroke();
  };
  function text(s,x,y,h,color=ivory,limit=250) {
    a.fillStyle=color; a.textBaseline='middle'; a.textAlign='center';
    a.font='bold '+h+'px "Microsoft YaHei","PingFang SC",sans-serif';
    a.fillText(s,x,y,limit);
  }
  function fill(x,y,w,h,color) { a.fillStyle=color; a.fillRect(x,y,w,h); }
  function patch(id,x,y,w,h,draw) {
    cuts.set(id,[x,y,w,h]);
    a.save(); a.translate(x,y); a.beginPath(); a.rect(0,0,w,h); a.clip();
    draw(w,h); a.restore();
  }
  ['MPa','V'].forEach((s,i)=>patch(s,i*128,0,128,128,()=>{
    a.fillStyle=charcoal; a.fillRect(0,0,128,128);
    a.beginPath(); a.arc(64,64,61,0,tau); a.fillStyle=ivory; a.fill();
    for(let k=0;k<=30;k++){
      const ang=2.25+4.92*k/30, x=Math.cos(ang), y=Math.sin(ang), r=k%5?46:39;
      stroke(64+53*x,64+53*y,64+r*x,64+r*y,k>24?'#a32512':ink,k%5?1:3);
    }
    text(s,64,87,16,ink);
    stroke(58,74,i?90:43,25,'#a32316',4);
    a.beginPath(); a.arc(64,64,6,0,tau); a.fillStyle=charcoal; a.fill();
    stroke(23,25,41,17,'#ffffff73',3);
  }));
  patch('high',256,0,128,128,()=>{
    fill(0,0,128,128,'#b7b18c');
    a.beginPath(); a.moveTo(64,8); a.lineTo(114,95); a.lineTo(14,95); a.closePath();
    a.fillStyle=gold; a.fill(); a.strokeStyle=ink; a.lineWidth=6; a.stroke();
    a.fillStyle=ink; a.fill(new Path2D('M62 32 H75 L62 54 H78 L56 84 L61 63 H51 Z'));
    text('当 心 触 电',64,112,17,ink);
  });
  patch('top',384,0,128,128,()=>{
    for(const x of [38,90]){
      a.beginPath(); a.moveTo(x,6); a.lineTo(x+20,32); a.lineTo(x-20,32); a.closePath();
      a.fillStyle=ivory; a.fill(); fill(x-7,31,14,47,ivory);
    }
    fill(8,80,112,6,ivory); text('向 上',64,107,31);
  });
  patch('data',512,0,256,128,()=>{
    fill(0,0,256,128,'#171e1f'); a.strokeStyle=ivory; a.lineWidth=2; a.strokeRect(5,5,246,118);
    text('机 械 设 备 铭 牌',128,22,18);
    for(let k=0;k<4;k++) {
      stroke(6,37+k*20,250,37+k*20,ivory,1);
      text(['型号','功率','等级','出厂编号'][k],38,48+k*20,12);
      text(['Y 180 L','22 kW','B 级','□ □ □ □ □'][k],157,48+k*20,12);
    }
    stroke(72,37,72,117,ivory,1);
  });
  patch('speed',768,0,256,128,()=>{
    fill(0,0,256,128,'#b9b69b');
    text('主 轴 变 速 表',128,18,19,ink);
    for(let i=0;i<6;i++){
      for(let j=0;j<3;j++)text(String([28,45,56,71,90,112][i]*(j===2?10:j===1?4:1)),26+i*41,47+28*j,13,ink);
      stroke(6+i*41,33,6+i*41,118,ink,1);
    }
    for(let k=0;k<4;k++)stroke(6,33+k*28,251,33+k*28,ink,1);
  });
  patch('screen',0,128,256,256,()=>{
    fill(0,0,256,256,'#191e1c');
    for(let i=2;i<256;i+=8) {
      stroke(i,0,i,256,'#5d6358',2);
      stroke(0,i,256,i,'#505447',3);
      stroke(0,i+2,256,i+2,'#2d3028',1);
    }
    for(let i=0;i<=256;i+=64)stroke(i,0,i,256,'#676657',4);
  });
  patch('vent',256,128,256,128,()=>{
    fill(0,0,256,128,'#364846');
    for(let j=0;j<6;j++){
      fill(10,5+j*20,236,15,'#101a1b'); fill(10,5+j*20,236,9,'#51615a'); fill(10,5+j*20,236,2,'#899078');
    }
  });
  patch('warn',256,256,256,128,()=>{
    fill(0,0,256,128,'#9e3927'); fill(5,53,246,70,ivory);
    text('警    告',128,29,32); text('严禁靠近',128,88,44,ink);
  });
  patch('dry',512,128,256,128,()=>{ text('防  潮',128,62,64); stroke(20,108,236,108,ivory,6); });
  patch('rail',512,256,512,128,()=>text('安 全 生 产',256,64,97,ivory,490));
  patch('load',768,128,256,128,()=>{
    fill(0,0,256,128,'#a23824'); text('5 t',128,65,106);
    a.strokeStyle=ivory; a.lineWidth=5; a.strokeRect(6,6,244,116);
  });
  [
    ['pump','循 环 水 泵','CIRCULATING PUMP'],
    ['gen','备用发电机组','DIESEL GENERATOR'],
    ['lathe','普通车床','CENTRE LATHE'],
    ['press','机械压力机','MECHANICAL PRESS']
  ].forEach(([id,cn,en],i)=>patch(id,256*i,384,256,128,()=>{
    fill(0,0,256,128,'#152b32');
    a.strokeStyle='#aeac92'; a.lineWidth=3; a.strokeRect(5,5,246,118);
    text(cn,128,48,36,ivory,229); text(en,128,93,16,'#b8b6a2',225);
    for(const x of [14,242])for(const y of [14,114])fill(x-2,y-2,4,4,'#918268');
  }));
  // Use a half-height canvas to keep the atlas small on mobile devices.
  const sheet = document.createElement('canvas'); sheet.width=1024; sheet.height=512;
  const ctx=sheet.getContext('2d'); ctx.drawImage(canvas,0,0);
  let seed=751;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  ctx.globalCompositeOperation='source-atop';
  for(let j=0;j<4500;j++){
    ctx.fillStyle=rand()<0.8?'#211b143d':'#cbbe9852'; ctx.fillRect(rand()*1024,rand()*512,rand()*5,rand()*2);
  }
  canvas.width=canvas.height=1;
  const atlas = new T.CanvasTexture(sheet); atlas.colorSpace=T.SRGBColorSpace; atlas.anisotropy=2;
  const printMat = new T.MeshLambertMaterial({map:atlas, alphaTest:0.38, color:0xefebda});
  function label(g,id,x,y,z,w,h,ry=0,rx=0){
    const key='print-'+id;
    if(!parts.has(key)){
      const geo=new T.PlaneGeometry(1,1);
      const [u,v,W,H]=cuts.get(id), uv=geo.attributes.uv;
      for(let i=0;i<uv.count;i++){
        uv.setXY(i,(u+1.5+uv.getX(i)*(W-3))/1024,1-(v+1.5+(1-uv.getY(i))*(H-3))/512);
      }
      parts.set(key,geo);
    }
    const mesh=new T.Mesh(parts.get(key),printMat);
    mesh.position.set(x,y,z); mesh.rotation.set(rx,ry,0); mesh.scale.set(w,h,1); g.add(mesh);
  }
  function base(id,x,z,ry){
    const g=new T.Group(); g.name=id; g.position.set(x,0,z); g.rotation.y=ry;
    scene.add(g); return g;
  }
  // Sand-cast housings have radiused corners and a short machined bevel.
  function cast(g,x,y,z,w,h,d,m,r=.04){
    r=Math.min(w*.45,h*.45,r);
    const key=[w,h,d,r].join('|');
    if(!parts.has(key)){
      const k=Math.min(.014,d*.12,r*.4), X=w/2-k, Y=h/2-k, s=new T.Shape();
      s.moveTo(-X+r,-Y); s.lineTo(X-r,-Y); s.quadraticCurveTo(X,-Y,X,-Y+r);
      s.lineTo(X,Y-r); s.quadraticCurveTo(X,Y,X-r,Y); s.lineTo(-X+r,Y); s.quadraticCurveTo(-X,Y,-X,Y-r);
      s.lineTo(-X,-Y+r); s.quadraticCurveTo(-X,-Y,-X+r,-Y);
      const geo=new T.ExtrudeGeometry(s,{steps:1,depth:d-2*k,bevelEnabled:true,bevelThickness:k,bevelSize:k,bevelSegments:1,curveSegments:3});
      geo.translate(0,0,k-d/2); parts.set(key,geo);
    }
    const mesh=new T.Mesh(parts.get(key),mat(m)); mesh.position.set(x,y,z); g.add(mesh); return mesh;
  }
  function studs(g,x,y,z,r,n,size=.029,m='steel',axis='z'){
    for(let i=0;i<n;i++){
      const A=(i+.5)*tau/n;
      c(g,x+(axis==='x'?0:r*Math.cos(A)),y+r*Math.sin(A),z+(axis==='x'?r*Math.cos(A):0),size,size*.93,m,axis,6);
    }
  }
  function dial(g,x,y,z,r=.093,id='MPa'){
    c(g,x,y,z,r,.068,'brass','z',18);
    c(g,x,y,z+.034,r*.87,.014,'dark','z',18);
    label(g,id,x,y,z+.043,r*1.69,r*1.69);
  }
  function wheel(g,x,y,z,r,m='red',grip=false){
    const t=Math.min(.033,r*.116);
    ring(g,x,y,z,r,t,m,'z');
    for(let k=0;k<3;k++)b(g,x,y,z,r*2,t*1.04,t*1.1,m,0,0,k*Math.PI/3+.21);
    c(g,x,y,z,2.15*t,3.5*t,m,'z',12); c(g,x,y,z+1.9*t,1.4*t,t,'steel','z',6);
    if(grip)c(g,x+.965*r,y+.21*r,z+.058,1.3*t,.124,'rubber','z',8);
  }
  function feet(g,x,z,width=.27,depth=.26){
    for(const sx of sides)for(const sz of sides){
      b(g,sx*x,.057,sz*z,width,.114,depth,'dark');
      c(g,sx*(x+.32*width),.13,sz*z,.031,.046,'steel','y',6);
    }
  }
  function lever(g,x,y,z,h,angle,m='black'){
    const dx=-Math.sin(angle)*h,dy=Math.cos(angle)*h;
    c(g,x,y,z,.045,.078,'steel','z',10);
    b(g,x+dx*.5,y+dy*.5,z+.04,.025,h,.025,'chrome',0,0,angle);
    c(g,x+dx,y+dy,z+.04,.044,.08,m,'z',10);
  }
  function lathe(x,z,rot=0){
    const g=base('Centre lathe',x,z,rot);
    feet(g,1.33,.375,.39,.33);
    for(const s of sides){
      const x=s*1.27;
      cast(g,x,.431,0,.69,.69,.92,'green',.045);
      b(g,x,.141,0,.8,.116,1,'iron');
      cast(g,x,.43,.465,.534,.492,.039,'dark',.03);
      cast(g,x,.43,.486,.508,.467,.041,'green',.026);
      label(g,'vent',x,.355,.509,.38,.172);
      c(g,x+.17,.58,.526,.025,.056,'brass','z',8);
    }
    // Chip pan, splash shield, guideways, feed rod and lead screw.
    b(g,0,.746,0,3.51,.071,1.23,'green');
    b(g,0,.79,.601,3.53,.087,.035,'iron');
    b(g,0,1,-.589,3.51,.495,.056,'green');
    for(const s of sides) b(g,1.734*s,.795,0,.04,.09,1.19,'green');
    cast(g,0,.899,-.035,3.31,.223,.547,'green');
    for(const s of sides){
      const zz=s*.182-.037;
      b(g,0,1.016,zz,3.28,.054,.108,'steel');
      b(g,0,1.056,zz,3.27,.031,.07,'chrome');
      cast(g,s*1.557,.891,.297,.119,.199,.21,'iron',.023);
    }
    for(const yy of [.838,.94])c(g,-.015,yy,.337,.026,3.14,'steel','x',12);
    // Headstock with speed selector controls and three-jaw chuck.
    cast(g,-1.221,1.265,-.04,.806,.611,.889,'green',.075);
    cast(g,-1.218,1.254,.408,.722,.499,.038,'iron',.045);
    label(g,'speed',-1.35,1.357,.43,.373,.183);
    label(g,'lathe',-1.019,1.389,.43,.22,.11);
    for(const i of [-1,0,1])lever(g,-1.22+i*.23,1.15,.46,.106,i===0?.55:-.97,i===-1?'red':'black');
    c(g,-1.644,1.286,-.03,.195,.083,'iron','x',20);
    c(g,-.792,1.311,-.03,.194,.076,'dark','x',24);
    c(g,-.68,1.311,-.03,.204,.16,'steel','x',24);
    c(g,-.595,1.311,-.03,.172,.023,'chrome','x',24);
    for(let i=0;i<3;i++){
      const ang=i*tau/3;
      b(g,-.561,1.311+Math.cos(ang)*.113,-.03+Math.sin(ang)*.113,.075,.12,.054,'dark',ang);
    }
    c(g,.115,1.311,-.03,.057,1.421,'chrome','x',16);
    c(g,.41,1.311,-.03,.086,.37,'brass','x',16);
    // Saddle, apron, tool and tailstock.
    cast(g,1.228,1.1,-.04,.52,.117,.514,'green');
    cast(g,1.193,1.216,-.03,.319,.254,.226,'green');
    c(g,1.173,1.311,-.03,.127,.475,'green','x');
    c(g,1.141,1.311,-.03,.062,.733,'steel','x');
    ring(g,1.526,1.311,-.03,.137,.017,'iron','x');
    b(g,1.526,1.311,-.03,.03,.272,.025,'steel');
    c(g,1.59,1.416,-.03,.022,.146,'black','x',8);
    lever(g,1.183,1.292,.132,.187,.675);
    const xx=.113;
    cast(g,xx,1.094,.074,.604,.094,.82,'iron');
    cast(g,xx,.966,.424,.643,.337,.18,'green');
    cast(g,xx,1.164,.077,.382,.075,.707,'steel');
    b(g,xx,1.239,.144,.247,.092,.26,'dark');
    b(g,xx,1.298,.144,.254,.033,.26,'steel');
    b(g,xx+.112,1.262,.079,.309,.031,.041,'chrome');
    for(const s of sides)for(const t of sides)c(g,xx+s*.081,1.343,.144+t*.087,.021,.059,'iron','y',6);
    c(g,xx,1.351,.144,.04,.08,'brass','y',8);
    b(g,xx+.121,1.373,.182,.281,.024,.027,'steel',0,-.29);
    wheel(g,xx-.14,.965,.565,.137,'iron',true);
    wheel(g,xx+.174,1.117,.54,.084,'chrome',true);
    lever(g,xx+.154,.887,.548,.099,-1.68,'red');
    // Enamel lamp on a two-part steel arm.
    p(g,[[-1.011,1.24,-.547],[-1.011,1.423,-.547],[-.68,1.722,-.422],[-.306,1.676,-.272]],.015,'iron');
    c(g,-.68,1.722,-.422,.033,.06,'brass','z',8);
    c(g,-.306,1.644,-.272,.061,.089,'green','y',12);
    c(g,-.306,1.603,-.272,.11,.049,'green','y',12);
    c(g,-.306,1.577,-.272,.091,.012,'light','y',12);
    return g;
  }

  function pump(x,z,rot=0){
    const g=base('Twin volute pump',x,z,rot);
    feet(g,1.611,.866,.43,.38);
    cast(g,0,.176,-.025,3.79,.154,2.034,'iron');
    // Common high delivery header, flanged clear of the motor envelope.
    c(g,0,2.022,-.067,.159,3.87,'teal','x',22);
    for(const s of sides) {
      const xx=.921*s;
      for(const X of [1.926,1.107,.976])c(g,X*s,2.022,-.067,.214,.069,'iron','x',18);
      c(g,s*1.964,2.022,-.067,.145,.019,'dark','x');
      b(g,xx,.333,-.178,1.319,.199,1.42,'dark');
      cast(g,xx,.497,.018,1.212,.248,.857,'teal');
      // Motor and cooling vents at the back.
      c(g,xx,.991,-.66,.45,.744,'iron','z',20);
      c(g,xx,.991,-.713,.464,.493,'teal','z',20);
      c(g,xx,.991,-1.026,.417,.071,'iron','z',20);
      c(g,xx,.991,-1.061,.343,.011,'dark','z',20);
      for(let j=-3;j<=3;j++)b(g,xx,.991+.082*j,-1.072,Math.sqrt(.43-.0269*j*j),.027,.02,'teal');
      // Twin mirrored cast housings. The risers leave tangentially.
      c(g,s*1.392,1.538,-.067,.183,.978,'teal','y',18);
      for(const y of [1.638,1.722])c(g,s*1.392,y,-.067,.245,.073,'iron','y',18);
      c(g,xx,.992,-.013,.684,.685,'teal','z',30);
      c(g,xx,.992,.324,.693,.111,'iron','z',30);
      c(g,xx,.992,.387,.651,.057,'teal','z',30);
      studs(g,xx,.992,.43,.597,12,.038);
      c(g,xx,.992,.441,.506,.082,'teal','z',24);
      c(g,xx,.992,.492,.414,.095,'teal','z',24);
      c(g,xx,.992,.591,.268,.223,'teal','z',24);
      for(let j=0;j<6;j++){
        const ang=j*tau/6;
        b(g,xx+.389*Math.cos(ang),.992+.389*Math.sin(ang),.487,.245,.049,.101,'teal',0,0,ang);
      }
      c(g,xx,.992,.72,.347,.084,'iron','z',24);
      c(g,xx,.992,.77,.338,.026,'steel','z',24);
      c(g,xx,.992,.818,.231,.104,'dark','z',24);
      studs(g,xx,.992,.781,.302,8,.028,'brass');
      p(g,[[xx,.992,.837],[xx,.992,.881],[xx,.882,.931],[xx,.302,.931]],.151,'rust');
      c(g,xx,.296,.931,.205,.069,'iron','y');
      c(g,xx,1.739,.123,.032,.254,'brass','y',10);
      dial(g,xx,1.825,.145,.142);
      p(g,[[s*1.55,1.108,.085],[s*1.789,1.108,.085],[s*1.789,.52,.085],[s*1.789,.52,-.689],[s*1.245,.52,-.689]],.033,'copper');
      cast(g,s*1.187,1.321,-.729,.385,.199,.36,'iron');
    }
    c(g,0,2.022,.13,.157,.436,'iron','z');
    c(g,0,2.022,.296,.2,.06,'brass','z');
    c(g,0,2.022,.462,.048,.25,'steel','z',8);
    wheel(g,0,2.022,.566,.281);
    p(g,[[0,1.889,-.069],[0,.408,-.069],[0,.408,.71]],.07,'rust');
    cast(g,0,1.461,.092,.611,.294,.093,'iron',.026);
    label(g,'pump',0,1.461,.141,.572,.267);
    return g;
  }
  function generator(x,z,rot=0){
    const g=base('Standby diesel',x,z,rot);
    feet(g,1.625,.752,.545,.423);
    for(const s of sides){
      b(g,0,.229,s*.746,3.971,.254,.245,'iron');
      b(g,0,.255,s*.869,3.751,.07,.012,'yellow');
      b(g,s*1.824,.229,0,.196,.252,1.4,'iron');
    }
    cast(g,0,.364,0,3.953,.101,1.793,'dark');
    cast(g,-.416,.713,-.057,1.888,.575,1.069,'iron');
    cast(g,-.432,1.158,-.073,1.865,.936,1.182,'green');
    cast(g,-.431,1.63,-.07,1.907,.179,1.177,'iron');
    for(let j=0;j<6;j++){
      const xx=-1.177+j*.294;
      cast(g,xx,1.746,-.071,.279,.191,1.133,'green',.058);
      c(g,xx,1.823,.296,.047,.094,'steel','y',6);
      p(g,[[xx,1.619,.493],[xx,1.619,.627],[xx,1.517,.722],[xx,1.184,.722]],.049,'rust');
      cast(g,xx,1.102,.529,.23,.538,.063,'teal',.058);
      c(g,xx,.885,.598,.039,.067,'brass','z',6);
      p(g,[[xx,1.689,-.549],[xx,1.689,-.764],[xx,1.566,-.875]],.057,'iron');
    }
    c(g,-.365,1.184,.722,.109,1.962,'rust','x',12);
    c(g,-.365,1.572,-.875,.119,2.042,'iron','x',12);
    p(g,[[.598,1.572,-.875],[.811,1.572,-.875],[.961,1.714,-.875],[.961,2.058,-.875],[.849,2.203,-.875],[-.199,2.203,-.875]],.084,'iron');
    c(g,-.337,2.203,-.875,.147,1.23,'steel','x',18);
    for(const X of [-.789,.129]){
      c(g,X,2.203,-.875,.158,.059,'dark','x');
      b(g,X,1.862,-.867,.063,.633,.077,'dark');
      b(g,X,1.776,-.67,.066,.099,.392,'dark');
    }
    c(g,-1.196,2.203,-.875,.088,.516,'dark','x');
    // Ribbed alternator bell housing and terminal box.
    b(g,1.195,.555,0,1.183,.297,1.093,'iron');
    c(g,1.131,1.084,0,.603,1.348,'teal','x',24);
    for(const X of [.569,1.644])c(g,X,1.084,0,.629,.094,'iron','x',24);
    for(let j=0;j<20;j++){
      const ang=j*tau/20;
      b(g,1.097,1.084+.617*Math.cos(ang),.617*Math.sin(ang),.948,.068,.046,'teal',ang);
    }
    c(g,1.813,1.084,0,.486,.129,'iron','x',24);
    c(g,1.882,1.084,0,.367,.017,'dark','x',24);
    studs(g,1.892,1.084,0,.417,10,.03,'steel','x');
    for(let j=-3;j<=3;j++)b(g,1.897,1.084+j*.09,0,.028,.031,Math.sqrt(.49-.031*j*j),'steel');
    cast(g,1.144,1.821,.09,1.094,.676,.744,'green');
    cast(g,1.144,1.876,.466,.962,.427,.055,'dark');
    for(let i=-1;i<=1;i++)dial(g,1.144+i*.269,1.949,.512,.103,i?'V':'MPa');
    for(let i=-2;i<=2;i++)c(g,1.144+i*.15,1.758,.505,.036,.051,['red','glow','green','black','red'][i+2],'z',10);
    label(g,'data',1.157,1.154,.66,.429,.214);
    b(g,1.157,1.154,.632,.473,.242,.043,'iron');
    p(g,[[1.558,1.58,.37],[1.808,1.398,.586],[1.808,.599,.586],[1.619,.394,.501]],.054,'rubber');
    // Radiator grille, twin oil filters and front fuel line.
    cast(g,-1.65,1.197,0,.534,1.656,1.654,'iron');
    label(g,'screen',-1.921,1.206,0,1.456,1.425,-q);
    label(g,'vent',-1.65,1.537,.831,.463,.273);
    label(g,'gen',-1.65,1.176,.831,.458,.216);
    label(g,'vent',-1.65,.823,.831,.463,.273);
    c(g,-1.686,2.066,.166,.107,.096,'brass','y');
    p(g,[[-1.635,1.851,.488],[-1.384,2.091,.488],[-1.128,2.091,.488],[-.879,1.839,.388]],.048,'rubber');
    c(g,-.719,.936,.697,.044,1.296,'copper','x',10);
    for(const xx of [-.348,-.061]) {
      c(g,xx,.722,.718,.107,.356,'ivory','y',14);
      c(g,xx,.889,.718,.12,.072,'red','y',14);
      c(g,xx,.722,.718,.108,.076,'yellow','y',14);
      c(g,xx,.931,.718,.034,.089,'steel','y',6);
    }
    lever(g,-1.193,.788,.66,.239,-.54,'red');
    return g;
  }

  function crane(x,z,rot=0){
    const g=base('Travelling bridge crane',x,z,rot);
    for(const s of sides){
      const zz=s*1.154;
      // Deep welded beams, stiffeners and handrails.
      b(g,0,6.907,zz,18.769,1.052,.46,'yellow');
      for(const y of [6.407,7.419])b(g,0,y,zz,18.908,.093,.57,'iron');
      for(let k=-6;k<=6;k++){
        if(Math.abs(k)>1)b(g,k*1.411,6.905,zz+s*.241,.067,.954,.078,'rust');
        b(g,k*1.411,7.829,zz+s*.176,.043,.748,.043,'yellow');
      }
      for(const y of [7.83,8.201])b(g,0,y,zz+s*.176,17.014,.043,.043,'yellow');
      label(g,'rail',0,6.896,s*1.39,3.51,.836,s===1?0:Math.PI);
      label(g,'load',s*4.918,6.918,s*1.39,1.123,.585,s===1?0:Math.PI);
      b(g,s*9.423,6.735,0,.789,.646,2.983,'yellow');
      for(const t of sides){
        c(g,s*9.411,6.589,t*1.079,.289,.636,'iron','x');
        c(g,s*9.411,6.589,t*1.079,.172,.768,'steel','x',12);
        b(g,s*9.42,6.739,t*1.498,.74,.48,.016,'stripe');
        b(g,s*4.213,6.287,t*1.156,.748,.138,.269,'dark');
        b(g,s*4.213,6.207,t*1.156,.659,.031,.207,'light');
      }
      b(g,6.989+s*.864,7.543,0,.378,.241,2.64,'yellow');
      c(g,6.989+s*.864,7.876,0,.316,1.862,'iron','z');
      for(const t of sides){
        c(g,6.989+s*.864,7.876,t*.831,.416,.11,'rust','z');
        c(g,6.989+s*.864,7.876,t*.921,.112,.129,'steel','z');
      }
    }
    // Crane cab with tilted upper window frame and toe board.
    b(g,-7.156,5.939,0,1.546,.805,1.648,'yellow');
    b(g,-7.156,5.256,0,1.528,1.064,1.612,'glass');
    b(g,-7.156,4.517,0,1.614,.541,1.71,'yellow');
    b(g,-7.156,4.216,0,1.739,.122,1.799,'iron');
    for(const s of sides){
      b(g,-7.156,5.558,s*.821,.067,1.597,.069,'iron');
      b(g,-7.156,4.527,s*.859,1.567,.181,.016,'stripe');
      for(const t of sides)b(g,-7.156+s*.757,5.541,t*.789,.093,1.597,.099,'iron');
    }
    label(g,'high',-7.956,4.51,0,.386,.386,-q);
    // Cable falls and spreader beam. Bind the box to this group for traversal.
    for(const s of sides)for(const t of sides){
      const xp=7+s*.563,zp=t*.668;
      c(g,xp,6.184,zp,.027,3.416,'steel','y',8);
      c(g,xp,4.488,zp,.191,.164,'iron','z',12);
      c(g,xp,4.488,zp,.094,.181,'brass','z',8);
      p(g,[[7+1.958*s,3.487,t*1.073],[7+s*.979,4.428,zp]],.035,'steel');
    }
    b(g,7,4.39,0,2.601,.32,1.176,'yellow');
    for(const s of sides)b(g,7,4.371,s*.598,2.538,.219,.026,'stripe');
    // Pressed steel shipping case. Keep the four projecting latches inside the clearance.
    cast(g,7,1.752,0,4.379,3.283,2.772,'teal',.106);
    for(const s of sides){
      for(const t of sides){
        b(g,7+t*2.142,1.76,s*1.381,.195,3.373,.182,'iron');
        b(g,7+t*1.02,1.754,s*1.407,1.985,2.97,.073,'dark');
        b(g,7+t*1.02,1.754,s*1.441,1.902,2.834,.04,'teal');
        for(let k=-2;k<=2;k++)b(g,7+t*1.02+k*.321,1.768,s*1.47,.103,2.45,.047,'iron');
        for(const y of [.209,3.309]){
          b(g,7+t*2.141,y,s*1.395,.216,.279,.207,'rust');
          c(g,7+t*2.141,y,s*1.499,.049,.018,'steel','z',6);
        }
        b(g,7+s*2.202,1.76,t*1.088,.082,2.993,.117,'iron');
        for(const y of [.479,3.034])b(g,7+s*2.207,y,t*1.302,.063,.213,.272,'steel');
      }
      for(const y of [.161,3.358]){
        b(g,7,y,s*1.391,4.398,.202,.197,'iron');
        b(g,7,y,s*1.495,4.021,.139,.008,'stripe');
        b(g,7+s*2.14,y,0,.199,.202,2.809,'iron');
        b(g,7+s*2.242,y,0,.012,.137,2.631,'stripe');
      }
      b(g,7+s*2.194,1.73,0,.046,2.768,1.969,'green');
      for(const k of [-1,0,1])b(g,7+s*2.223,1.741+k*.687,0,.048,.086,2.026,'iron');
      label(g,'dry',7+s*2.229,2.848,0,.959,.477,s*q);
      const rx=7+s*.313;
      c(g,rx,1.764,1.458,.039,2.942,'steel','y',10);
      for(const y of [.438,1.416,2.995])b(g,rx,y,1.454,.172,.092,.088,'rust');
      b(g,rx+s*.222,1.447,1.469,.472,.041,.058,'brass',0,0,s*.16);
      b(g,7+s*1.521,2.471,1.484,.571,.574,.031,'green');
      label(g,'top',7+s*1.521,2.471,1.501,.536,.536);
      b(g,7+s*1.129,1.193,-1.484,1.086,.573,.031,'iron');
      label(g,s===1?'warn':'dry',7+s*1.129,1.193,-1.501,1.039,.526,Math.PI);
    }
    return g;
  }

  function trolley(x,z,rot=0){
    const g=base('Workshop handcart',x,z,rot);
    for(const s of sides){
      b(g,0,.321,s*.461,1.67,.106,.061,'green');
      b(g,s*.783,.321,0,.112,.122,.917,'iron');
      for(const k of sides){
        const xx=k*.621,zz=s*.353;
        c(g,xx,.118,zz,.118,.081,'rubber','z',16);
        c(g,xx,.118,zz,.071,.096,'steel','z',14);
        c(g,xx,.118,zz,.025,.172,'iron','z',6);
        b(g,xx,.268,zz,.154,.062,.158,'iron');
        for(const t of sides)b(g,xx,.174,zz+t*.059,.062,.151,.02,'rust');
      }
    }
    for(let i=-3;i<=3;i++)b(g,0,.381,i*.128,1.596,.041,.123,'wood');
    p(g,[[-.776,.36,-.441],[-.861,.888,-.441],[-.861,.982,-.352],[-.861,.982,.352],[-.861,.888,.441],[-.776,.36,.441]],.029,'green');
    c(g,-.861,.982,0,.036,.559,'rubber','z',12);
    b(g,-.824,.668,0,.041,.073,.856,'green');
    for(const [xx,zz,h] of [[-.521,-.147,.405],[-.222,.159,.299]]){
      c(g,xx,.406+h/2,zz,.181,h,'iron','y',20);
      c(g,xx,.406+h,zz,.183,.037,'rust','y');
      c(g,xx,.426+h,zz-.082,.042,.038,'red','y',10);
      c(g,xx,.416+h/2,zz,.183,.135,'ivory','y',20);
      c(g,xx,.381+h/2,zz,.185,.033,'red','y',20);
    }
    for(let k=0;k<3;k++)ring(g,.36,.427+.051*k,.011,.263,.026,'rubber','y');
    p(g,[[.578,.534,.128],[.653,.429,-.083],[.673,.407,-.327]],.026,'rubber');
    c(g,.673,.414,-.338,.034,.089,'brass','z',8);
    return g;
  }
  function winch(x,z,rot=0){
    const g=base('Mooring winch',x,z,rot);
    feet(g,1.015,.554,.38,.351);
    cast(g,0,.179,0,2.482,.212,1.507,'iron');
    b(g,0,.185,.756,2.26,.099,.019,'stripe');
    c(g,-.069,.888,-.051,.377,1.104,'iron','x',24);
    for(let j=0;j<21;j++)c(g,-.555+j*.049,.888,-.051,.417,.043,'steel','x',22);
    for(const s of sides){
      const xx=s*.667-.067;
      c(g,s*.554-.067,.888,-.051,.565,.091,'rust','x',24);
      c(g,s*.613-.067,.888,-.051,.429,.039,'iron','x',22);
      c(g,xx,.888,-.051,.179,.387,'steel','x');
      cast(g,xx,.678,-.051,.159,.803,.528,'teal',.052);
      for(const t of sides)b(g,xx,.587,-.051+t*.305,.151,.686,.1,'teal',-t*.446);
      c(g,xx,.888,-.051,.258,.195,'teal','x',18);
      c(g,xx+s*.109,.888,-.051,.193,.058,'iron','x',18);
      studs(g,xx+s*.145,.888,-.051,.148,6,.03,'brass','x');
      b(g,s*.493,.419,.588,.119,.344,.221,'teal');
    }
    c(g,0,.496,.607,.076,1.218,'chrome','x');
    p(g,[[-.22,.797,.339],[-.22,.562,.62],[-.22,.396,.731]],.021,'steel');
    cast(g,-.986,.692,-.079,.411,.794,1.055,'green',.099);
    label(g,'vent',-.979,.826,.453,.311,.16);
    label(g,'data',-.979,.556,.453,.289,.148);
    c(g,-1.193,.887,-.051,.219,.057,'dark','x');
    b(g,.883,.464,-.069,.562,.351,.672,'iron');
    c(g,.943,.804,-.067,.394,.443,'green','x',22);
    for(let i=0;i<12;i++){
      const ang=i*tau/12;
      b(g,.95,.804+.398*Math.cos(ang),-.067+.398*Math.sin(ang),.349,.042,.032,'green',ang);
    }
    c(g,1.169,.804,-.067,.302,.097,'iron','x',18);
    b(g,.861,1.229,.234,.24,.136,.194,'teal');
    lever(g,.87,1.213,.362,.274,-.604,'red');
    return g;
  }

  function press(x,z,rot=0){
    const g=base('Mechanical punch press',x,z,rot);
    feet(g,.903,.779,.532,.489);
    cast(g,0,.231,0,2.422,.274,2.064,'iron');
    cast(g,0,.64,-.151,2.008,.746,1.641,'green',.107);
    cast(g,0,.629,.687,1.412,.497,.084,'iron',.034);
    label(g,'vent',0,.629,.734,.975,.379);
    cast(g,0,2.414,-.639,2.002,3.348,.693,'green',.106);
    // Guide posts, side shields and the fixed die bed.
    for(const s of sides){
      cast(g,s*.928,2.026,-.18,.298,2.711,1.469,'green',.076);
      b(g,s*1.038,1.987,.179,.118,2.491,.423,'iron');
      c(g,s*.731,1.82,.473,.072,1.759,'chrome','y',14);
      for(const y of [1.194,2.422])c(g,s*.731,y,.473,.115,.241,'iron','y',12);
      b(g,s*.96,1.823,.59,.173,1.836,.079,'iron');
      b(g,s*.96,1.825,.632,.153,1.672,.019,'stripe');
      for(const y of [1.363,2.269])c(g,s*.954,y,.655,.044,.056,'steel','z',6);
      cast(g,s*.988,1.084,.829,.403,.293,.311,'yellow');
      c(g,s*.988,1.145,.996,.068,.071,'red','z',12);
      c(g,s*.988,1.032,.994,.034,.06,'dark','z',12);
    }
    b(g,0,.994,-.027,1.889,.212,1.729,'iron');
    for(let i=-3;i<=3;i++)b(g,i*.208,1.119,.23,.186,.061,1.212,'steel');
    cast(g,0,1.196,.214,.789,.082,.608,'dark',.033);
    c(g,0,1.271,.214,.249,.095,'chrome','y',20);
    c(g,0,1.313,.214,.164,.032,'iron','y',18);
    cast(g,0,2.991,-.075,2.211,.87,1.719,'green',.143);
    c(g,0,2.379,.178,.321,.541,'iron','y',18);
    c(g,0,2.137,.178,.256,.321,'chrome','y',18);
    cast(g,0,2.023,.18,1.281,.343,1.067,'green',.047);
    b(g,0,1.889,.722,1.213,.098,.022,'stripe');
    c(g,0,1.784,.214,.226,.174,'steel','y',18);
    c(g,0,1.659,.214,.116,.132,'dark','y',18);
    // Upper drive wheel and eccentric shaft set into the casting.
    cast(g,0,3.691,-.131,2.02,.942,1.564,'green',.129);
    c(g,0,3.568,.46,.877,.389,'green','z',32);
    c(g,0,3.568,.699,.764,.151,'iron','z',32);
    c(g,0,3.568,.804,.671,.115,'dark','z',32);
    ring(g,0,3.568,.887,.61,.083,'teal','z');
    for(let k=0;k<4;k++)b(g,0,3.568,.889,.118,1.185,.097,'teal',0,0,k*Math.PI/4+.146);
    c(g,0,3.568,.924,.265,.138,'teal','z',20);
    c(g,0,3.568,.997,.179,.103,'steel','z',18);
    studs(g,0,3.568,1.056,.126,6,.031,'iron');
    b(g,0,2.729,.807,1.125,.242,.051,'iron');
    label(g,'press',0,2.729,.836,.678,.225);
    label(g,'warn',0,2.053,.72,.427,.173);
    label(g,'data',-.885,2.774,.794,.33,.164);
    dial(g,.895,2.795,.819,.139);
    for(const s of sides){
      c(g,s*1.099,3.53,-.185,.414,.173,'iron','x',20);
      c(g,s*1.181,3.53,-.185,.261,.099,'teal','x',16);
      studs(g,s*1.231,3.53,-.185,.191,8,.029,'steel','x');
      p(g,[[s*1.036,3.976,-.35],[s*1.171,3.976,-.35],[s*1.171,3.876,-.661],[s*1.171,1.352,-.661],[s*1.012,1.171,-.661]],.039,'copper');
      label(g,'high',s*1.081,2.226,-.291,.341,.341,s*q);
    }
    p(g,[[.877,.449,.551],[.877,.236,.8],[.679,.087,.963],[.372,.094,.952]],.035,'rubber');
    cast(g,.364,.128,.918,.293,.191,.287,'yellow');
    b(g,.364,.143,1.012,.207,.119,.107,'dark');
    return g;
  }
  function transformer(x,z,rot=0){
    const g=base('Main switchgear',x,z,rot);
    b(g,0,.104,0,2.596,.208,.985,'iron');
    b(g,0,2.183,0,2.593,.12,.962,'teal');
    for(const s of sides){
      b(g,0,.139,s*.495,2.457,.062,.008,'stripe');
      label(g,'vent',s*1.278,1.817,0,.617,.324,s*q);
      label(g,'vent',s*1.278,.59,0,.617,.324,s*q);
    }
    for(let k=-1;k<=1;k++){
      const xx=.852*k;
      cast(g,xx,1.163,-.034,.847,1.981,.868,'teal',.034);
      b(g,xx,1.155,.404,.806,1.925,.025,'dark');
      cast(g,xx,.924,.43,.763,1.418,.041,'green',.029);
      cast(g,xx,1.883,.43,.763,.454,.041,'green',.029);
      b(g,xx,1.923,.462,.552,.268,.029,'dark');
      for(const s of sides){
        dial(g,xx+s*.131,1.923,.481,.098,'V');
        b(g,xx-.372,1.016+s*.45,.459,.035,.111,.027,'iron');
        c(g,xx+s*.101,1.722,.472,.026,.031,s===1?'red':'glow','z',10);
      }
      label(g,'high',xx,1.368,.453,.337,.337);
      label(g,'vent',xx,.483,.453,.579,.273);
      b(g,xx,.987,.454,.341,.189,.025,'dark');
      c(g,xx,.987,.474,.082,.024,'ivory','z');
      b(g,xx,.989,.491,.037,.139,.039,'iron',0,0,k===0?.586:-.4);
      b(g,xx+.304,.928,.471,.047,.311,.043,'iron');
      c(g,xx+.304,1.028,.496,.025,.022,'chrome','z',8);
      label(g,'data',xx,.761,.453,.29,.146);
      label(g,'vent',xx,1.331,-.472,.597,.359,Math.PI);
      // Porcelain line bushings on the cable side.
      c(g,xx,2.344,-.058,.052,.252,'brass','y',10);
      for(let j=0;j<3;j++)c(g,xx,2.267+j*.061,-.058,.109-j*.009,.036,'ivory','y',12);
    }
    b(g,0,2.461,-.058,1.916,.042,.093,'copper');
    return g;
  }
  return {lathe,pump,generator,crane,trolley,winch,press,transformer};
};

;

/* props.js */
/* 退潮之后 — 生活器物、厂内仓储与渡船。所有尺寸以米为单位。 */
window.installProps = function installProps(kit) {
  'use strict';
  const {THREE:T,scene,mat,box,cyl,pipe,ring} = kit;
  const PI=Math.PI, H=PI/2, TAU=2*PI, sides=[-1,1];
  const vec = a => new T.Vector3(...a);
  let seed=731;
  function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  function place(name,x,z,rot=0,y=0) {
    const g=new T.Group();
    g.name=name; g.position.set(x,y,z); g.rotation.y=rot; scene.add(g);
    return g;
  }
  function mesh(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0) {
    const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);
    o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');
    g.add(o);return o;
  }
  // Multi-segment guards, thin wire lattice and spokes are one mesh per finish.
  function wires(g,segments,r,m,n=5) {
    const p=[],norm=[],uv=[],indices=[];
    for(const [a,b] of segments) {
      const A=vec(a),B=vec(b),dir=B.clone().sub(A).normalize();
      const u=new T.Vector3(Math.abs(dir.y)<.95?0:1,Math.abs(dir.y)<.95?1:0,0).cross(dir).normalize();
      const v=dir.clone().cross(u);
      const base=p.length/3;
      for(let i=0;i<=n;i++){
        const t=i*TAU/n,normal=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t));
        for(const e of [A,B]) {
          const q=e.clone().addScaledVector(normal,r);
          p.push(q.x,q.y,q.z);norm.push(normal.x,normal.y,normal.z);uv.push(i/n,e===A?0:1);
        }
        if(i<n){const k=base+2*i;indices.push(k,k+2,k+1,k+1,k+2,k+3);}
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);
    return mesh(g,geo,m);
  }
  function arc(g,x,y,z,r,t,a,s,m,axis='z',segments=18) {
    const geo=new T.TorusGeometry(r,t,6,segments,s);
    geo.rotateZ(a);
    if(axis==='y')geo.rotateX(-H);
    if(axis==='x')geo.rotateY(H);
    return mesh(g,geo,m,x,y,z);
  }
  function turn(g,x,y,z,profile,m,n=20) {
    return mesh(g,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n),m,x,y,z);
  }
  function strut(g,a,b,w,d,m) {
    const A=vec(a),B=vec(b),mid=A.clone().lerp(B,.5);
    const o=box(g,mid.x,mid.y,mid.z,w,A.distanceTo(B),d,m);
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());
    return o;
  }
  function roundRect(g,x,y,z,w,h,d,r,m,rx=0,ry=0,rz=0) {
    const s=new T.Shape(),a=w/2,b=h/2;
    s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);
    s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);
    s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);
    s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
    const geo=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:3});
    geo.translate(0,0,-d/2);return mesh(g,geo,m,x,y,z,rx,ry,rz);
  }

  // Shared lettering atlas. No external textures or fonts are needed.
  const slots=Object.create(null);
  let enamel=null;
  if(typeof document!=='undefined'){
    const canvas=document.createElement('canvas'),N=1024;canvas.width=canvas.height=N;
    const c=canvas.getContext('2d'),ink='#372e23',wine='#912f20';
    let ox=4,oy=4,row=0;
    function glyph(str,x,y,size,color=ink,weight=700){
      c.fillStyle=color;c.font=weight+' '+size+'px "SimSun", "Songti SC", serif';
      c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y);
    }
    function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
    function outline(x,y,w,h,col=ink,t=2){c.strokeStyle=col;c.lineWidth=t;c.strokeRect(x,y,w,h);}
    function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();}
    function plate(id,w,h,bg,fn) {
      if(ox+w+4>N){oy+=row+8;ox=4;row=0;}
      if(oy+h+4>N)throw new Error('Props atlas overflow');
      c.save();c.translate(ox,oy);
      fill(-4,-4,w+8,h+8,bg);fn();
      for(let i=0;i<w*h*.02;i++){
        fill(rng()*w,rng()*h,.5+rng()*2,1+rng()*2,rng()<.47?'rgba(52,27,9,.19)':'rgba(255,238,189,.13)');
      }
      c.restore();
      slots[id]=[ox/N,1-(oy+h)/N,w/N,h/N];ox+=w+8;row=Math.max(row,h);
    }
    plate('forms',260,330,'#cbbb95',()=>{
      glyph('车 间 领 料 单',130,32,26,wine);
      glyph('机 修 科　　    1997 年',130,62,14);
      outline(14,80,232,218,wine);
      for(const x of [38,138,177,209])fill(x,80,1.5,218,wine);
      for(let y=108;y<290;y+=27)fill(14,y,232,1.4,wine);
      for(let i=0;i<5;i++){
        glyph(i+1,26,122+i*27,12);
        glyph(['铜 管','轴 承','传动带','石 棉 垫','橡胶圈'][i],88,122+i*27,15);
        glyph([1,2,3,8,4][i],158,122+i*27,15);
      }
      c.translate(199,266);c.rotate(-.25);outline(-37,-17,74,34,wine,4);glyph('已 发',0,1,21,wine);
    });
    plate('dial',280,280,'#26271f',()=>{
      dot(140,140,138,'#a28a59');dot(140,140,132,'#2a281e');dot(140,140,127,'#c3b995');
      dot(140,140,122,'#695d49');
      for(let i=0;i<10;i++){
        const a=(.21+i*.51),x=140+96*Math.cos(a),y=140-96*Math.sin(a);
        dot(x,y,23,'#25201c');dot(x,y,19,'#d2c8a1');glyph((i+1)%10,x,y,29);
      }
      dot(140,140,65,'#221e17');dot(140,140,58,'#d8cdae');
      glyph('内　线',140,123,20,wine);fill(92,142,96,2,wine);glyph('总机  0',140,162,20);
      fill(201,157,62,11,'#ae9d72');
    });
    plate('driver',320,280,'#2a241c',()=>{
      dot(160,140,131,'#120f0b');dot(160,140,59,'#1b1b16');
      for(let i=0;i<320;i+=7)fill(i,0,2,280,'#584c3b');
      for(let i=0;i<280;i+=6)fill(0,i,320,2,'#8c795e');
      fill(117,225,86,38,'#2b2218');glyph('红 灯',160,244,25,'#ddc591');
    });
    for(let i=0;i<4;i++){
      const bg=['#baa172','#99835e','#c8ac77','#b4915e'][i];
      plate('file'+i,64,300,bg,()=>{
        outline(5,8,54,278,wine);outline(10,14,44,266,wine,1);
        for(const y of [58,220,252])fill(10,y,44,2,wine);
        glyph('档',32,35,29,wine);
        [...['设备检修','考勤登记','仓库台账','工作简报'][i]].forEach((s,j)=>glyph(s,32,88+j*34,26));
        glyph(1994+i,32,237,17);dot(32,266,7,'#523e2a');
      });
    }
    plate('scale',480,138,'#28281c',()=>{
      for(let i=0;i<84;i++){
        const x=30+i*5;
        fill(x,42,1,i%5===0?18:8,'#eee1c4');
        fill(x,99,1,i%5===0?15:7,'#a5c2b7');
      }
      for(let i=0;i<7;i++){
        glyph(54+i*18,47+63*i,25,24,'#d8c997');glyph(88+3*i,47+63*i,81,21,'#b6cdc0');
      }
      fill(22,65,432,2,'#bc9e69');fill(152,4,4,130,'#de4821');glyph('调频   ·   调幅',369,123,15,'#dbc691');
    });
    plate('shipping',290,170,'#bfaa7d',()=>{
      outline(5,5,280,160);
      for(const x of [38,80]){fill(x,47,8,58,ink);c.beginPath();c.moveTo(x-15,55);c.lineTo(x+4,26);c.lineTo(x+23,55);c.fill();}
      fill(22,112,84,7,ink);glyph('向 上',65,140,20);
      fill(124,5,3,160,ink);glyph('机  械',208,42,31);glyph('配  件',208,85,31);
      fill(127,111,157,2,ink);glyph('防 潮',208,138,27,wine);
    });
    plate('oil',230,128,'#bfb693',()=>{
      outline(5,5,220,118,'#3e4434',4);glyph('工 业 用 油',115,37,31);
      fill(6,62,218,5,'#3e4434');glyph('32  号',115,95,37,wine);
    });
    plate('fan',128,128,'#2d473d',()=>{
      dot(64,64,62,'#c8b380');dot(64,64,57,'#234440');
      glyph('长 风',64,66,35,'#dbc997');
    });
    plate('boat',462,100,'#c2bea5',()=>{
      outline(6,6,450,88,'#1e3432',4);glyph('江 运  ·  12',231,52,70,'#192e2c');
    });
    for(let i=0;i<3;i++)plate('locker'+i,170,74,i===1?'#a9a077':'#c6bfa5',()=>{
      outline(5,5,160,64,'#252e2a',3);
      glyph('机修 '+(25+i),85,40,34,'#33342c');dot(14,37,4,ink);dot(156,37,4,ink);
    });
    plate('mug',160,68,'#d5cdae',()=>glyph('劳动光荣',80,36,32,wine));
    plate('book',176,220,'#a09560',()=>{
      outline(9,8,158,205,'#493f29',2);
      glyph('钳　工',88,64,34);glyph('手　册',88,111,34);glyph('上　册',88,177,19);
    });
    const atlas=new T.CanvasTexture(canvas);
    atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4;
    enamel=new T.MeshLambertMaterial({color:0xf3efe4,map:atlas});
  }
  function print(g,id,x,y,z,w,h,rx=0,ry=0,rz=0) {
    if(!enamel)return;
    const geo=new T.PlaneGeometry(w,h),t=geo.attributes.uv,[a,b,c,d]=slots[id];
    for(let i=0;i<t.count;i++)t.setXY(i,a+c*t.getX(i),b+d*t.getY(i));
    mesh(g,geo,enamel,x,y,z,rx,ry,rz);
  }
  // The main renderer batches untextured parts. Keep all atlas labels on
  // each object in one extra draw even when a cabinet has dozens of files.
  function finish(g) {
    if(!enamel)return g;
    const labels=g.children.filter(o=>o.material===enamel);
    if(labels.length<2)return g;
    const pos=[],norm=[],uv=[],idx=[];
    for(const label of labels){
      label.updateMatrix();
      const t=label.geometry;
      t.applyMatrix4(label.matrix);
      const base=pos.length/3;
      for(const i of t.index.array)idx.push(base+i);
      pos.push(...t.attributes.position.array);norm.push(...t.attributes.normal.array);uv.push(...t.attributes.uv.array);
      g.remove(label);t.dispose();
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);mesh(g,geo,enamel);
    return g;
  }
  function drawerPull(g,x,y,z,w=.16,m='brass') {
    for(const s of sides)box(g,x+s*w*.46,y,z+.016,.023,.03,.042,m);
    box(g,x,y,z+.036,w,.024,.018,m);
  }

  function desk(x,z,r,y) {
    const g=place('木制双柜办公桌',x,z,r,y);
    box(g,0,.795,0,2.4,.05,1,'wood');
    box(g,0,.753,0,2.35,.035,.97,'dark');
    box(g,0,.5,-.424,2.26,.45,.063,'wood');
    for(const s of sides) {
      const k=.818*s;
      box(g,k,.095,0,.576,.19,.8,'dark');
      box(g,k,.438,0,.646,.63,.9,'wood');
      box(g,k,.437,.453,.61,.59,.018,'dark');
      for(let i=0;i<3;i++){
        const v=.246+i*.194,d=i===1&&s>0?.078:.022;
        box(g,k,v,.455+d/2,.58,.176,d,'wood');
        drawerPull(g,k,v+.009,.455+d,.19);
      }
    }
    box(g,0,.674,.414,.969,.108,.091,'wood');
    drawerPull(g,0,.673,.46,.19);
    cyl(g,.32,.679,.46,.02,.009,'brass','z');
    // Enamel kettle, folded wire handle and flared spout.
    const a=-.969,b=-.19;
    turn(g,a,.82,b,[[0,0],[.12,.004],[.143,.032],[.144,.166],[.13,.202],[.083,.216],[.083,.23],[0,.23]],'teal');
    ring(g,a,1.042,b,.084,.009,'dark','y');
    turn(g,a,1.046,b,[[.085,0],[.081,.01],[.052,.023],[0,.027]],'ivory');
    cyl(g,a,1.088,b,.025,.035,'black');
    arc(g,a,.98,b,.151,.009,0,PI,'iron');
    arc(g,a,.98,b,.151,.015,PI*.33,PI*.34,'rubber');
    const spout=new T.CylinderGeometry(.023,.052,.165,14);
    mesh(g,spout,'teal',a+.17,.954,b,0,0,-.81);
    mesh(g,new T.CylinderGeometry(.021,.021,.006,14),'black',a+.231,1.013,b,0,0,-.81);
    // Tea stain inside the cup.
    cyl(g,-.779,.884,.24,.062,.127,'ivory');
    cyl(g,-.779,.949,.24,.057,.004,'wood');
    ring(g,-.779,.949,.24,.06,.005,'blue','y');
    ring(g,-.848,.888,.24,.039,.008,'ivory','z');
    print(g,'mug',-.779,.89,.303,.08,.034);
    for(let i=0;i<4;i++) {
      const v=.82+.038*i,rr=[.12,-.03,.05,-.14][i];
      box(g,.937,v+.02,-.21,.303,.036,.369,'paper',0,rr);
      box(g,.937,v+.037,-.21,.31,.005,.373,['red','green','blue','wood'][i],0,rr);
    }
    print(g,'book',.937,.975,-.21,.301,.365,-H,-.14);
    box(g,.84,.825,.227,.256,.009,.332,'paper',0,.09);
    print(g,'forms',.858,.832,.229,.25,.315,-H,.19);
    wires(g,[[[1.047,.836,.302],[1.096,.836,.13]]],.007,'black',8);
    wires(g,[[[1.096,.836,.13],[1.105,.836,.104]]],.006,'brass',8);
    return g;
  }
  function locker(x,z,r,y) {
    const g=place('冲压钢板更衣柜',x,z,r,y);
    box(g,0,.081,0,1.74,.162,.529,'dark');
    box(g,0,1.091,0,1.8,1.97,.564,'green');
    box(g,0,1.082,.276,1.775,1.916,.022,'black');
    box(g,0,2.08,0,1.809,.038,.607,'iron');
    for(let i=0;i<3;i++){
      const a=.596*(i-1),color=i===2?'teal':'green';
      box(g,a,1.082,.285,.578,1.893,.03,color);
      for(const k of [.36,1.729])for(let j=0;j<5;j++){
        box(g,a,k+.046*j,.302,.345,.021,.006,'dark');
        box(g,a,k+.046*j+.013,.308,.35,.016,.02,color,-.28);
      }
      for(const k of [.316,1.09,1.854])cyl(g,a-.281,k,.303,.012,.083,'iron');
      box(g,a,1.533,.307,.275,.128,.017,'iron');
      print(g,'locker'+i,a,1.533,.317,.25,.105);
      box(g,a+.201,1.047,.31,.063,.204,.019,'iron');
      cyl(g,a+.201,1.085,.335,.017,.147,'steel');
      for(const v of [1.015,1.154])cyl(g,a+.201,v,.325,.012,.04,'steel','z');
      if(i===1) {
        ring(g,a+.203,.963,.336,.03,.007,'steel','z');box(g,a+.201,.926,.337,.078,.065,.042,'brass');
      }
    }
    return g;
  }
  function bench(x,z,r,y) {
    const g=place('木排凳',x,z,r,y);
    for(let i=-2;i<=2;i++)box(g,0,.44,i*.11,2.2,.046,.102,'wood');
    for(const a of [-.873,0,.873]){
      box(g,a,.392,0,.077,.058,.565,'iron');
      for(const s of sides){
        strut(g,[a,.034,s*.275],[a,.394,s*.179],.057,.053,'iron');
        box(g,a,.02,s*.275,.074,.04,.061,'rubber');
      }
      box(g,a,.184,0,.045,.039,.461,'iron');
    }
    box(g,0,.209,0,1.829,.053,.057,'iron');
    for(const a of [-.873,0,.873])for(let i=-2;i<=2;i++)cyl(g,a,.464,i*.11,.011,.004,'dark','y',6);
    return g;
  }

  function chair(x,z,r,y) {
    const g=place('木靠背椅',x,z,r,y);
    for(const s of sides) {
      const a=.202*s;
      strut(g,[a,.01,.217],[a,.428,.191],.046,.044,'wood');
      strut(g,[a,.014,-.22],[a,.432,-.19],.046,.046,'wood');
      strut(g,[a,.416,-.19],[a,.929,-.261],.045,.046,'wood');
      box(g,a,.365,0,.043,.092,.413,'wood');
      box(g,a,.166,0,.029,.032,.4,'wood');
      box(g,0,.376,.191*s,.415,.069,.045,'wood');
      box(g,0,.242,.203*s,.411,.029,.029,'wood');
    }
    for(let i=-2;i<=2;i++)box(g,.095*i,.441,0,.092,.038,.466,'wood');
    for(let i=-1;i<=1;i++)box(g,.087*i,.704,-.23,.057,.344,.023,'wood',-.14);
    box(g,0,.54,-.205,.421,.063,.032,'wood',-.14);
    box(g,0,.887,-.257,.477,.113,.054,'wood',-.14);
    return g;
  }

  function cabinet(x,z,r,y) {
    const g=place('双门档案柜',x,z,r,y);
    box(g,0,.075,0,1.708,.15,.52,'dark');
    box(g,0,1.016,-.266,1.8,1.9,.063,'green');
    for(const s of sides)box(g,.869*s,1.03,0,.062,1.88,.58,'green');
    for(const v of [.115,.721,1.135,1.546,1.973])box(g,0,v,0,1.8,.054,.604,'green');
    box(g,0,.415,.233,1.72,.54,.044,'black');
    for(const s of sides){
      box(g,.419*s,.416,.274,.826,.544,.04,'green');
      box(g,.114*s,.496,.311,.109,.147,.039,'iron');
      box(g,.114*s,.496,.333,.088,.12,.01,'dark');
      box(g,.114*s,.535,.342,.088,.027,.015,'steel');
    }
    for(let row=0;row<3;row++){
      const h=[.75,1.164,1.575][row];
      for(let i=0;i<18;i++){
        if((row===2&&i>12)||(row===1&&i<6)||(row===0&&i>9&&i<13))continue;
        const k=(i+row*3)%4;
        const a=-.777+i*.091,b=.061+.04*rng(),height=.302+.047*rng();
        const tilt=(row===2&&i===12)?-.23:(row===1&&i===6)?.16:0;
        box(g,a,h+height/2,b,.086,height,.333,k===2?'wood':'paper',0,0,tilt);
        print(g,'file'+k,a,h+height/2,b+.167,.083,height,0,0,tilt);
      }
    }
    for(let i=0;i<5;i++)box(g,-.574,1.195+i*.053,.028,.35,.05,.398,i===3?'blue':'paper',0,.08*Math.sin(2*i));
    return g;
  }

  function crate(x,z,r,y) {
    const g=place('木条货箱',x,z,r,y);
    box(g,0,.557,0,1.032,.956,1.032,'dark');
    const tacks=[];
    for(const s of sides){
      for(let j=0;j<6;j++) {
        const v=.174+.153*j;
        box(g,0,v,s*.526,1.065,.148,.027,'wood');
        box(g,s*.526,v,0,.027,.148,1.065,'wood');
      }
      for(const k of sides){
        box(g,.51*k,.554,s*.554,.112,1.014,.042,'wood');
        box(g,s*.554,.554,.482*k,.042,1.014,.106,'wood');
        for(const v of [.133,.992]) {
          tacks.push([[.507*k,v,s*.571],[.507*k,v,s*.58]]);
          tacks.push([[s*.571,v,.488*k],[s*.58,v,.488*k]]);
        }
      }
      for(const v of [.101,1.012]){
        box(g,0,v,s*.552,.917,.113,.042,'wood');
        box(g,s*.552,v,0,.042,.113,.869,'wood');
      }
      box(g,s*.553,.553,0,.04,1.099,.11,'wood',.794*s);
      box(g,0,.557,s*.55,.095,1.145,.036,'wood',0,0,-.854*s);
      box(g,0,.043,s*.404,1.124,.086,.144,'wood');
      box(g,0,1.077,s*.433,1.118,.046,.102,'wood');
      print(g,'shipping',-.207*s,.768,s*.544,.402,.225,0,s===1?0:PI);
    }
    // Nail heads.
    for(const [a,b] of tacks) {
      const axis=a[0]===b[0]?'z':'x';
      cyl(g,...b,.011,.007,'iron',axis,6);
    }
    for(let j=-3;j<=3;j++)box(g,j*.154,1.036,0,.148,.04,1.061,'wood');
    return g;
  }

  function barrels(x,z,r,y) {
    const g=place('旧油桶',x,z,r,y);
    const pos=[[-.398,-.339,'red'],[.39,-.299,'blue'],[-.056,.325,'teal']];
    for(let i=0;i<3;i++){
      const [a,b,m]=pos[i],phi=[-.68,.64,-.24][i];
      turn(g,a,0,b,[[0,0],[.326,0],[.34,.014],[.336,.035],[.336,.929],[.342,.943],[.33,.958],[.319,.937],[0,.937]],m,24);
      for(const h of [.025,.323,.642,.948])ring(g,a,h,b,.341,.013,h<.1||h>.9?'iron':m,'y');
      for(const h of [.373,.597])cyl(g,a,h,b,.338,.025,i===0?'yellow':'ivory','y',24);
      for(const s of sides) {
        const radius=s>0?.048:.028;
        cyl(g,a+s*.219,.95,b,radius,.03,'iron','y',10);
        cyl(g,a+s*.219,.968,b,radius*.7,.011,'steel','y',6);
      }
      if(enamel) {
        // Wrap the oil label around the drum instead of floating on a flat quad.
        const geo=new T.CylinderGeometry(.338,.338,.174,12,1,true,phi-.468,.936);
        const uv=geo.attributes.uv,[u,v,w,h]=slots.oil;
        for(let j=0;j<uv.count;j++)uv.setXY(j,u+uv.getX(j)*w,v+uv.getY(j)*h);
        mesh(g,geo,enamel,a,.482,b);
      }
    }
    return g;
  }

  function rack(x,z,r,y) {
    const g=place('机修备件架',x,z,r,y);
    for(const s of sides)for(const k of sides){
      box(g,1.462*s,1.2,.368*k,.064,2.4,.063,'iron');
      box(g,1.462*s,.027,.368*k,.081,.054,.08,'dark');
    }
    for(const s of sides)strut(g,[-1.44*s,.17,-.357],[1.44*s,2.28,-.357],.046,.022,'dark');
    for(const v of [.153,.846,1.574,2.339]){
      box(g,0,v-.042,0,2.958,.077,.757,'iron');
      box(g,0,v-.05,.378,2.915,.064,.031,'teal');
      box(g,0,v-.01,0,2.882,.02,.698,'wood');
    }
    // Safety box, tins and a wooden spool of copper wire.
    for(const a of [-.924,.073]){
      box(g,a,.432,-.014,.839,.548,.635,'wood');
      for(const s of sides)box(g,a+s*.288,.432,.01,.037,.558,.649,'iron');
      print(g,'shipping',a,.414,.307,.397,.236);
    }
    for(let i=0;i<3;i++)cyl(g,.935,.224+i*.134,.04,.271,.116,'iron','y',16);
    const q=-1.006;
    for(const s of sides){
      cyl(g,q+s*.257,1.145,0,.299,.046,'wood','x');
      cyl(g,q+s*.289,1.145,0,.071,.036,'dark','x');
    }
    cyl(g,q,1.145,0,.218,.482,'copper','x');
    for(let i=-5;i<=5;i++)ring(g,q+.042*i,1.145,0,.218,.008,'copper','x');
    for(let i=0;i<2;i++){
      const a=.729+.371*i;
      cyl(g,a,1.041,-.024,.166,.39,i?'red':'blue');
      cyl(g,a,1.243,-.024,.175,.023,'steel');
      cyl(g,a,1.046,-.024,.168,.126,'ivory');
      arc(g,a,1.16,-.024,.17,.005,0,PI,'steel');
    }
    box(g,-.084,1.025,0,.842,.36,.552,'red');
    box(g,-.084,1.187,0,.86,.051,.568,'dark');
    box(g,-.084,1.237,0,.832,.062,.543,'red');
    for(const s of sides)box(g,-.084+s*.283,1.176,.299,.072,.128,.032,'brass');
    pipe(g,[[-.228,1.25,0],[-.228,1.354,0],[.064,1.354,0],[.064,1.25,0]],.019,'dark');
    // Bundles on the top shelf, a ratchet wheel and old belt rolls.
    for(let i=0;i<3;i++){
      const a=-1.12+i*.408;
      box(g,a,1.814,-.021,.39,.477,.504,i===1?'wood':'paper');
      box(g,a,1.814,-.021,.05,.482,.509,'rust');
      box(g,a,1.841,-.021,.395,.035,.513,'wood');
    }
    for(let i=0;i<4;i++)ring(g,.988,1.629+i*.108,.036,.238,.057,'rubber','y');
    ring(g,.266,1.845,.14,.228,.046,'iron','z');
    cyl(g,.266,1.845,.141,.081,.146,'steel','z');
    for(let i=0;i<3;i++)box(g,.266,1.845,.14,.423,.046,.074,'iron',0,0,i*PI/3);
    return g;
  }

  function radio(x,z,r,y){
    const g=place('便携式调幅收音机',x,z,r,y);
    roundRect(g,0,.202,0,.649,.37,.207,.03,'wood');
    roundRect(g,0,.202,.103,.634,.357,.014,.02,'steel');
    roundRect(g,0,.202,.114,.612,.335,.011,.016,'black');
    for(const s of sides) {
      box(g,.239*s,.012,0,.071,.024,.14,'rubber');
      cyl(g,.326*s,.27,-.012,.034,.02,'chrome','x');
      box(g,.331*s,.391,-.012,.015,.244,.043,'iron');
    }
    box(g,0,.513,-.012,.673,.027,.038,'steel');
    roundRect(g,0,.51,-.012,.327,.043,.056,.015,'black');
    print(g,'driver',-.151,.203,.121,.282,.293);
    box(g,.146,.286,.124,.281,.114,.011,'brass');
    print(g,'scale',.146,.286,.131,.27,.105);
    for(const a of [.069,.226]){
      cyl(g,a,.128,.142,.053,.046,'dark','z',24);
      cyl(g,a,.128,.164,.049,.011,'chrome','z',24);
      cyl(g,a,.128,.171,.038,.006,'iron','z',24);
      box(g,a+.009,.154,.175,.004,.024,.004,'ivory',0,0,-.38);
    }
    for(let i=0;i<5;i++)box(g,.036+i*.055,.391,0,.046,i===0?.03:.042,.059,i?'ivory':'red');
    for(let i=0;i<4;i++)box(g,.064+i*.052,.207,.128,.046,.018,.029,i===2?'red':'ivory');
    cyl(g,-.238,.401,-.072,.018,.036,'chrome');
    wires(g,[[[-.238,.404,-.072],[-.009,.67,-.072]]],.005,'chrome',7);
    wires(g,[[[-.009,.67,-.072],[.187,.9,-.072]]],.003,'chrome',7);
    cyl(g,.187,.9,-.072,.007,.018,'iron');
    return g;
  }

  function fan(x,z,r,y){
    const g=place('长风台扇',x,z,r,y);
    roundRect(g,0,.025,0,.24,.235,.044,.045,'teal',-H);
    roundRect(g,0,.05,0,.214,.203,.027,.037,'ivory',-H);
    for(let i=0;i<4;i++)box(g,-.063+i*.042,.068,.067,.035,.015,.032,i===0?'red':'green',.13);
    cyl(g,0,.144,-.071,.039,.173,'teal');
    cyl(g,0,.236,-.071,.042,.041,'iron','x');
    box(g,0,.283,-.071,.063,.079,.054,'teal');
    cyl(g,0,.354,-.075,.073,.142,'green','z',24);
    cyl(g,0,.354,-.149,.065,.022,'dark','z');
    cyl(g,0,.429,-.103,.013,.029,'ivory');
    const blade=new T.Shape();
    blade.moveTo(.017,.009);blade.bezierCurveTo(.039,.089,.099,.118,.146,.087);
    blade.bezierCurveTo(.19,.047,.146,-.063,.103,-.047);blade.lineTo(.017,-.009);blade.closePath();
    const cage=[];
    for(let i=0;i<3;i++){
      const geom=new T.ExtrudeGeometry(blade,{depth:.005,bevelEnabled:false,curveSegments:7});
      geom.rotateX(.21);geom.rotateZ(i*TAU/3+.24);
      mesh(g,geom,'teal',0,.354,.039);
    }
    for(const a of [.006,.063])ring(g,0,.354,a,.188,.005,'steel','z');
    ring(g,0,.354,.086,.125,.0034,'chrome','z');
    for(let i=0;i<26;i++){
      const a=i*TAU/26,P=(radius,b)=>[Math.cos(a)*radius,.354+Math.sin(a)*radius,b];
      cage.push([P(.047,.109),P(.188,.063)],[P(.188,.063),P(.188,.006)],[P(.188,.006),P(.066,-.021)]);
    }
    wires(g,cage,.0019,'chrome',4);
    cyl(g,0,.354,.063,.027,.114,'dark','z');
    cyl(g,0,.354,.112,.059,.019,'ivory','z',24);
    if(enamel) {
      const geo=new T.CircleGeometry(.055,24),[a,b,w,h]=slots.fan,uv=geo.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,a+w*uv.getX(i),b+h*uv.getY(i));
      mesh(g,geo,enamel,0,.354,.1225);
    }
    return g;
  }

  function phone(x,z,r,y){
    const g=place('黑胶木拨号电话',x,z,r,y);
    roundRect(g,0,.018,0,.247,.258,.036,.039,'rubber',-H);
    roundRect(g,0,.052,-.003,.235,.251,.064,.037,'black',-H);
    roundRect(g,0,.085,-.008,.231,.243,.057,.036,'black',-H+.233);
    const disk=[0,.111,.031];
    const geo=new T.CylinderGeometry(.087,.089,.014,32);geo.rotateX(.233);
    mesh(g,geo,'iron',...disk);
    if(enamel) {
      const dial=new T.CircleGeometry(.086,32),[a,b,w,h]=slots.dial,uv=dial.attributes.uv;
      for(let i=0;i<uv.count;i++)uv.setXY(i,a+w*uv.getX(i),b+h*uv.getY(i));
      mesh(g,dial,enamel,0,.1185,.0328,-H+.233);
    }
    // Bakelite handset and coiled cord.
    for(const s of sides){
      for(const k of sides)box(g,s*.073,.157,-.078+.026*k,.021,.043,.018,'black');
      cyl(g,s*.129,.158,-.077,.046,.035,'black');
      cyl(g,s*.129,.139,-.077,.044,.011,'iron');
      cyl(g,s*.129,.181,-.077,.039,.025,'black');
    }
    roundRect(g,0,.198,-.077,.297,.046,.058,.021,'black');
    const spring=[];
    for(let i=0;i<=100;i++){
      const a=i*TAU/8;spring.push([-.171+.008*Math.cos(a),.014+.008*Math.sin(a),-.109+i*.0018]);
    }
    const pieces=[];
    for(let i=1;i<spring.length;i++)pieces.push([spring[i-1],spring[i]]);
    wires(g,pieces,.0028,'rubber',4);
    pipe(g,[[-.14,.163,-.086],[-.181,.141,-.145],[-.195,.038,-.154],spring[0]],.004,'rubber');
    pipe(g,[spring[100],[-.149,.014,.088],[-.099,.031,.049]],.004,'rubber');
    return g;
  }

  function bike(x,z,r,y) {
    const g=place('二八大杠',x,z,r,y);
    const spokes=[],accessories=[];
    for(const s of sides){
      const a=s*.565;
      ring(g,a,.358,0,.331,.027,'rubber','z');
      ring(g,a,.358,0,.305,.012,'chrome','z');
      arc(g,a,.358,0,.376,.016,s<0?.18:-.028,s<0?3.23:2.76,'black','z',30);
      cyl(g,a,.358,0,.033,.152,'iron','z');
      cyl(g,a,.358,0,.017,.184,'chrome','z',6);
      for(let i=0;i<28;i++){
        const angle=i*TAU/28,q=angle+(i%2?.48:-.48);
        spokes.push([[a+.03*Math.cos(q),.358+.03*Math.sin(q),i%2?.033:-.033],
          [a+.302*Math.cos(angle),.358+.302*Math.sin(angle),0]]);
      }
      const rear=[-.565,.358,.056*s],front=[.565,.358,.057*s];
      wires(g,[[rear,[-.163,.838,.015*s]],[rear,[-.038,.319,.045*s]],[front,[.508,.411,.052*s]],[[.508,.411,.052*s],[.386,.762,.021*s]]],.012,'black',7);
      accessories.push([rear,[-.765,.775,.073*s]],[rear,[-.45,.775,.073*s]],[front,[.716,.795,.099*s]]);
      box(g,-.602,.783,.086*s,.512,.019,.016,'steel');
      box(g,.218,1.035,s*.246,.036,.036,.116,'rubber');
      pipe(g,[[.347,1.014,0],[.354,1.034,s*.147],[.318,1.037,s*.222],[.225,1.035,s*.222]],.013,'chrome');
      cyl(g,-.034,.319,.053*s,.026,.079,'steel','z');
      strut(g,[-.034,.319,.09*s],[-.034+.061*s,.319+.15*s,.09*s],.021,.023,'chrome');
      box(g,-.034+.061*s,.319+.15*s,.129*s,.085,.024,.094,'rubber');
    }
    wires(g,spokes,.0028,'steel',4);
    wires(g,accessories,.006,'iron');
    for(let i=0;i<5;i++)box(g,-.845+i*.121,.78,0,.022,.014,.175,'steel');
    wires(g,[[[-.197,.938,0],[-.034,.319,0]],[[-.16,.813,0],[.368,.823,0]],
      [[-.034,.319,0],[.389,.736,0]],[[.35,.914,0],[.392,.717,0]]],.021,'black',9);
    wires(g,[[[.352,.904,0],[.317,1.021,0]],[[-.173,.877,0],[-.195,.963,0]]],.015,'chrome',9);
    roundRect(g,-.217,.971,0,.184,.185,.052,.042,'wood',-H);
    roundRect(g,-.11,.967,0,.152,.077,.046,.022,'wood',-H);
    ring(g,-.034,.319,.066,.106,.011,'iron','z');
    for(let i=0;i<3;i++)box(g,-.034,.319,.066,.204,.009,.011,'iron',0,0,i*PI/3);
    box(g,-.294,.334,.076,.575,.107,.025,'black',0,0,-.074);
    arc(g,-.034,.319,.076,.109,.014,-H,PI,'dark');
    wires(g,[[[-.433,.341,.068],[-.562,.009,.229]]],.009,'iron');
    box(g,-.855,.731,0,.033,.051,.092,'red');
    // Tapered wire basket and headlamp.
    const basket=[];
    const basketPoint=(a,t,b)=>[.68+a*(.132+.04*t),.794+t*.232,b*(.136+.058*t)];
    for(const s of sides) {
      for(let i=-5;i<=5;i++){
        basket.push([basketPoint(i/5,0,s),basketPoint(i/5,1,s)],[basketPoint(s,0,i/5),basketPoint(s,1,i/5)]);
      }
      for(let j=0;j<=5;j++)basket.push([basketPoint(-1,j/5,s),basketPoint(1,j/5,s)],
        [basketPoint(s,j/5,-1),basketPoint(s,j/5,1)]);
    }
    wires(g,basket,.0034,'dark',4);
    box(g,.68,.793,0,.274,.014,.286,'iron');
    cyl(g,.855,.785,0,.054,.114,'iron','x');
    cyl(g,.909,.785,0,.058,.016,'chrome','x');
    cyl(g,.921,.785,0,.049,.011,'ivory','x');
    return g;
  }

  function boat(x,z,r,y) {
    const g=place('江运小渡船',x,z,r,y);
    // Chine stations measured along the keel. Different flare, rocker and sheer
    // for every section; pointed bow and a blunt transom.
    const stations=[
      [-3.45,.899,.19],[-3.17,1.163,.085],[-2.6,1.266,.026],[-1.5,1.298,0],
      [0,1.295,0],[1.03,1.263,.015],[1.89,1.147,.083],[2.68,.803,.202],[3.25,.387,.33],[3.6,.025,.436]
    ];
    function hull(level,beam,flare=0) {
      return stations.map(([a,b,d])=>[a*(1+flare),level+d,b*beam]);
    }
    function strip(a,b,m,face) {
      const p=[],uv=[],idx=[];
      for(let i=0;i<a.length;i++){
        p.push(...a[i],...b[i]);uv.push(i*.33,0,i*.33,1);
        if(i<a.length-1){
          const n=i*2;
          if(face>0)idx.push(n,n+2,n+1,n+1,n+2,n+3);
          else idx.push(n,n+1,n+2,n+1,n+3,n+2);
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);geo.computeVertexNormals();mesh(g,geo,m);
    }
    const rope=[];
    for(const s of sides){
      const bottom=hull(-.505,s*.39,-.13),chine=hull(-.206,s*.781,-.07);
      const water=hull(.082,s*.914,-.029),rail=hull(.503,s*.99,-.002),gun=hull(.674,s);
      strip(bottom,chine,'rust',s);strip(chine,water,'red',s);strip(water,rail,'teal',s);
      strip(rail,gun,'ivory',s);
      strip(hull(.449,s*.992,-.002),hull(.529,s*.998,-.002),'rubber',s);
      strip(hull(.675,s*.942),gun,'iron',-s);
      strip(hull(.37,s*.932),hull(.675,s*.942),'teal',-s);
      for(let i=0;i<gun.length-1;i++)rope.push([gun[i],gun[i+1]]);
      for(const j of [0,1,2,6,7,8,9]){
        const [a,h,b]=gun[j];rope.push([[a,h,b],[a,h+.459,b]]);
        if(j===2||j===9)continue;
        const [A,H,B]=gun[j+1];rope.push([[a,h+.459,b],[A,H+.459,B]]);
      }
      for(const a of [-2.4,1.13]){
        ring(g,a,.36,1.294*s,.231,.059,'rubber','z');
        rope.push([[a,.584,1.294*s],[a-.225,.736,1.197*s]],[[a,.584,1.294*s],[a+.158,.736,1.197*s]]);
      }
      box(g,-2.511,.621,.739*s,.867,.18,.29,'wood');
      box(g,-2.511,.503,.739*s,.66,.245,.205,'iron');
    }
    strip(hull(.391,.937),hull(.391,-.937),'wood',1);
    for(const i of [0,stations.length-1]){
      const section=[[-.505,.39,-.13],[-.206,.781,-.07],[.082,.914,-.029],[.503,.99,-.002],[.674,1,0]];
      strip(section.map(([h,b,f])=>hull(h,b,f)[i]),section.map(([h,b,f])=>hull(h,-b,f)[i]),'teal',i===0?1:-1);
    }
    // Raised wheelhouse with laminated windows, sliding doors and a brass whistle.
    box(g,-.108,.779,0,2.865,.812,1.877,'teal');
    box(g,-.108,1.241,0,2.832,.206,1.854,'ivory');
    box(g,-.108,1.746,0,2.748,.834,1.739,'glass');
    for(const s of sides){
      for(const a of [-1.489,-.63,.216,1.263])box(g,a,1.735,.883*s,.1,.826,.112,'ivory');
      for(const b of [-.398,.398])box(g,1.277*s-.11,1.732,b,.243,.815,.067,'ivory');
      box(g,-1.046,1.206,.957*s,.812,1.607,.06,'ivory');
      box(g,-1.046,1.695,.996*s,.653,.547,.035,'dark');
      box(g,-1.046,1.695,1.021*s,.605,.498,.021,'glass');
      box(g,-.736,1.145,1.011*s,.046,.221,.047,'steel');
      box(g,.46,.903,.953*s,1.252,.334,.03,'ivory');
      print(g,'boat',.46,.903,.97*s,1.23,.296,0,s===1?0:PI);
      box(g,-.108,2.151,.997*s,3.136,.092,.078,'green');
      box(g,-.108,1.324,.92*s,2.882,.07,.072,'wood');
    }
    box(g,-.108,2.153,0,3.178,.136,2.052,'ivory');
    box(g,-.108,2.233,0,3.213,.037,2.092,'teal');
    cyl(g,-1.867,1.497,-.529,.104,2.247,'iron');
    cyl(g,-1.867,2.486,-.529,.129,.245,'dark');
    cyl(g,-1.867,2.644,-.529,.175,.051,'iron');
    cyl(g,-.025,2.822,0,.043,1.169,'ivory');
    cyl(g,-.025,3.236,0,.032,1.226,'ivory','z');
    cyl(g,-.025,3.44,0,.076,.16,'light');
    cyl(g,-.025,3.533,0,.095,.043,'dark');
    cyl(g,.944,2.349,0,.055,.226,'iron');
    cyl(g,.954,2.509,0,.143,.324,'steel','x');
    cyl(g,1.116,2.509,0,.133,.02,'light','x');
    for(const s of sides){
      rope.push([[-.025,3.316,.024*s],[-.769,2.267,.924*s]]);
      box(g,-.025,3.299,.557*s,.159,.127,.103,s===1?'red':'green');
      ring(g,-1.609,1.489,.42*s,.266,.071,'red','x');
      for(let i=0;i<4;i++)arc(g,-1.609,1.489,.42*s,.266,.074,i*H-.141,.284,'ivory','x',4);
    }
    wires(g,rope,.023,'iron',7);
    return g;
  }
  const props={desk,locker,rack,crate,barrels,bench,radio,fan,chair,cabinet,phone,bike,boat};
  for(const [id,model] of Object.entries(props))props[id]=(x,z,rot=0,y=0)=>finish(model(x,z,rot,y));
  return props;
};

;

/* factory.js */
/* 空间坐标以米计。北端为江，南端为门房。所有门和可移动物体复用同一个状态源。 */
function buildFactory(kit){
const {THREE:T,scene,box,cyl,ring,pipe,group,shadow,surface,rand,glow,mat,batch}=kit,H=Math.PI/2,P=Math.PI;
const machines=installMachines(kit),props=installProps(kit),walls=[],blocks=[],spots=[],motions=[];
const world=group(),furniture={};function block(x,z,w,d,wall=false,active=()=>true){
 let a={x,z,w,d,active};blocks.push(a);if(wall)walls.push(a);else shadow(x,z,w,d);return a}
function obj(name,x,z,rot=0,y=0){let sz={desk:[2.4,1],bench:[2.22,.62],locker:[1.82,.7],crate:[1.15,1.15],barrels:[1.6,1.5],rack:[3,.82],cabinet:[1.8,.66],bike:[2,.61],lathe:[3.65,1.6],press:[2.6,2.3],pump:[4.2,2.3],winch:[2.6,1.6],generator:[4.18,2.27],trolley:[1.8,1.14],transformer:[2.65,1],chair:[.65,.65]}[name];let g=(props[name]||machines[name])(x,z,rot,y);if(sz){let [w,d]=Math.abs(Math.sin(rot))>.5?sz.reverse():sz;block(x,z,w,d)}let room=zone(x,z);(furniture[room]??=group()).add(g);return g}
function spot(id,title,x,y,z,r=2.65,show=()=>true){spots.push({id,title,x,y,z,r,show,v:new T.Vector3(x,y,z)})}
function label(g,msg,x,y,z,w,h,rot=0,bg='#193a3e',fg='#f6eac1',border=true){
 let W=Math.min(1024,Math.max(128,Math.ceil(w*240))),A=Math.round(W*h/w);
 let map=surface(W,A,(c,u,v)=>{
 if(bg){c.fillStyle=bg;c.fillRect(0,0,u,v)}
 c.fillStyle=c.strokeStyle=fg;
 if(border){let q=v*.052;c.lineWidth=q*.34;c.strokeRect(q,q,u-q*2,v-q*2);for(let j of [.03,.97])for(let k of [.15,.85]){c.beginPath();c.arc(j*u,k*v,q*.33,0,P*2);c.fill()}}
 c.font='bold '+Math.round(Math.min(v*.64,u/(msg.length+.5)))+'px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(msg,u*.5,v*.526,u*.92);
 if(bg){c.fillStyle='rgba(44,27,14,.19)';for(let i=0;i<W*2;i++)c.fillRect(rand()*u,rand()*v,rand()*3,rand()*2)}
 });
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:!bg,alphaTest:.2,color:0xe7dfcc}));m.position.set(x,y,z);m.rotation.y=rot;g.add(m);return m
}
function wall(x,z,len,a=0,h=5.4,base='wall',coat='skirt'){
 let g=group(x,z,a);world.add(g);box(g,0,h/2,0,len,h,.26,base);box(g,0,.81,0,len,1.62,.286,coat);box(g,0,1.63,0,len,.052,.31,'ivory');box(g,0,.09,0,len,.18,.335,'dark');
 block(x,z,a?.31:len,a?len:.31,true);
 for(let e of [-1,1])shadow(x+e*(a?.01:len*.25),z+e*(a?len*.25:.01),a?.52:len*.93,a?len*.93:.52,.57);
 return g
}
function lamps(x,y,z,ceiling,cool=false){
 cyl(world,x,(y+ceiling)/2,z,.018,Math.abs(ceiling-y),'black','y',6);cyl(world,x,y+.12,z,.102,.25,'dark');
 let m=new T.Mesh(new T.CylinderGeometry(.095,.352,.183,18),mat('green'));world.add(m);m.position.set(x,y,z);cyl(world,x,y-.105,z,.34,.034,'iron');
 cyl(world,x,y-.14,z,.295,.045,cool?'glow':'light');glow(x,y-.22,z,cool?0x8cdcff:0xff9d42,2.3,.61);
 let cone=new T.Mesh(new T.CylinderGeometry(.24,Math.min(2.44,y*.53),y-.33,21,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{hue:{value:new T.Vector3(...(cool?[.36,.69,1.]:[1.,.64,.27]))}},vertexShader:`varying float q,fac;void main(){vec4 p=modelViewMatrix*vec4(position,1.);fac=abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));q=uv.y;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 hue;varying float q,fac;void main(){gl_FragColor=vec4(hue,.079*pow(q,2.1)*smoothstep(.01,.72,fac));}`}));
 cone.position.set(x,y*.5-.06,z);scene.add(cone)
}
function windows(g,x,y,z,w,h,n=6,m=4,warm=false){
 box(g,x,y,z,w,h,.04,warm?'rglass':'glass');
 for(let i=0;i<=n;i++)box(g,x-w/2+w*i/n,y,z+.055,i%3===0?.072:.032,h+.07,.095,'dark');
 for(let i=0;i<=m;i++)box(g,x,y-h/2+h*i/m,z+.05,w+.09,.046,.095,'dark');
 box(g,x,y-h/2-.045,z+.12,w+.32,.134,.33,'concrete');
 for(let i=0;i<n*m*.1;i++){let a=~~(rand()*n),b=~~(rand()*m);box(g,x-w/2+w*(a+.5)/n,y-h/2+h*(b+.5)/m,z+.029,w/n-.035,h/m-.035,.016,rand()>.54?'dark':'blue')}
}
function opening(x,z,a,name,lock,span=3.5,h=5.4,hdoor=3.35){
 let g=group(x,z,a);world.add(g);
 box(g,0,hdoor+(h-hdoor)/2,0,span,h-hdoor,.29,'brick');box(g,0,hdoor-.12,0,span+.39,.28,.51,'iron');
 for(let e of [-1,1]){
 box(g,e*(span/2-.08),hdoor/2,0,.18,hdoor,.46,'dark');box(g,e*(span/2-.08),.72,0,.2,1.44,.49,'stripe');
 box(g,0,hdoor-.08,e*.26,1.3,.094,.09,'light');label(g,name,0,hdoor+.362,e*.16,Math.min(span-.12,3.34),.53,e>0?0:P,lock?'#743d29':'#194849')
 }
 box(g,0,.01,0,span,.02,.29,'iron');
 if(lock){
 let gate=group(x,z,a);box(gate,0,hdoor/2,0,span-.26,hdoor,.19,'shutter');
 for(let i=0;i<=10;i++)box(gate,0,i*hdoor/10,0,span-.26,.033,.214,'iron');
 box(gate,0,.42,0,span-.29,.22,.235,'stripe');box(gate,0,1.53,0,.43,.24,.32,'dark');
 batch(gate);let bl=block(x,z,a?.28:span,a?span:.28,true,()=>gate.position.y<2);
 motions.push(f=>{gate.userData.target=f[lock]?hdoor:0},);gate.userData.moving=true;motionObjs.push(gate);
 }
}
const motionObjs=[];
function floor(x,z,w,d,y=0){box(world,x,y-.091,z,w,.18,d,'floor')}
function sill(x,z,w,d,h){box(world,x,h,z,w,.03,d,'yellow')}
function panel(x,z,rot,id,name,style='green',height=1.18){
 let g=group(x,z,rot);world.add(g);box(g,0,.07,0,1.32,.14,.72,'iron');box(g,0,height*.47,0,1.19,height*.9,.59,style);
 box(g,0,height,.045,1.32,.45,.68,'iron');box(g,0,height+.064,.355,1.24,.57,.084,'dark');
 for(let j=0;j<3;j++){let xx=j*.35-.35;cyl(g,xx,height+.127,.425,.122,.07,'steel','z');cyl(g,xx,height+.127,.469,.103,.015,'ivory','z');box(g,xx,height+.127,.481,.016,.173,.012,'black',0,0,j*.71-.7);cyl(g,xx,height-.07,.441,.044,.084,j===0?'signal':j===1?'brass':'glow','z',10)}
 label(g,name,0,height-.45,.302,.97,.213,0,'#232d2f');for(let j=-1;j<2;j++)box(g,0,height-.73+j*.06,.307,.7,.027,.02,'black');
 block(x,z,rot===H||rot===-H?.78:1.35,rot===H||rot===-H?1.35:.78);
 spot(id,name,x+Math.sin(rot)*.5,height+.16,z+Math.cos(rot)*.5);
}
function paper(x,z,y=.84,rot=0,red=false){let g=group(x,z,rot,y);world.add(g);box(g,0,0,0,.5,.035,.37,red?'red':'paper');box(g,0,.023,0,.37,.008,.26,'paper');for(let i=0;i<5;i++)box(g,0,.031,i*.038-.067,.30,.003,.008,'dark');box(g,.124,.034,.071,.061,.003,.043,'red')}
function rail(x,z,len,rot=0){let g=group(x,z,rot);world.add(g);for(let y of [.4,1.04])cyl(g,0,y,0,.044,len,'yellow','x',8);for(let i=0;i<=len/2;i++)cyl(g,-len/2+i*2,.53,0,.043,1.06,'yellow','y',8);block(x,z,rot?.12:len,rot?len:.12)}
function pickup(x,y,z,key,build){let g=group(x,z,0,y);build(g);batch(g);motions.push(f=>g.visible=!f[key]);return g}
function stencil(x,y,z,s,rot=0,w=2,h=.41){label(world,s,x,y,z,w,h,rot,null,'#e7ce9e',false)}
function poster(x,y,z,a=0){let g=group(x,z,a,y);world.add(g);let m=surface(280,375,(c,w,h)=>{
 c.fillStyle='#b5aa85';c.fillRect(0,0,w,h);c.fillStyle='#9e3924';c.fillRect(10,10,w-20,h-20);c.fillStyle='#e7d3a2';c.font='bold 40px serif';c.fillText('安全生产',57,65);
 for(let i=0;i<30;i++){c.save();c.translate(140,215);c.rotate(.21*i);c.beginPath();c.moveTo(0,0);c.lineTo(-7,118);c.lineTo(6,118);c.fill();c.restore()}
 c.fillStyle='#263c3c';c.fillRect(19,220,242,85);for(let i=0;i<4;i++)c.fillRect(40+i*25,198-14*i,15,77+i*14);c.fillStyle='#ddbd80';for(let i=0;i<9;i++)c.fillRect(i*26+28,239,14,22);c.font='bold 23px serif';c.fillText('每个班都平安回家',44,340)
 });let s=new T.Mesh(new T.PlaneGeometry(.99,1.37),new T.MeshLambertMaterial({map:m}));g.add(s)}
// 门房，打卡机和值班台
floor(0,17.5,12,9);wall(0,22,12,0,4.4);wall(-6,17.5,9,H,4.4);wall(6,17.5,9,H,4.4);
box(world,0,4.4,17.5,12,.21,9,'roof');wall(-6,13,8,0,8.9,'brick');wall(6,13,8,0,8.9,'brick');opening(0,13,0,'总 装 车 间','gate',4,8.9);
windows(world,-3.95,2.38,13.166,3.1,1.87);poster(4.55,1.99,13.18);
let gm=group(-5.82,18,H);world.add(gm);windows(gm,0,2.07,0,5.15,2.8,9,5);
obj('desk',-3.61,14.42);obj('fan',-4.36,14.42,.15,.82);paper(-3.51,14.47,.85,.15);spot('notice','值班通知',-3.51,.92,14.50);
obj('bench',-5.3,18.2,H);obj('locker',5.47,15.03,-H);obj('bike',4.72,19.6,-H);
spot('bike','父亲的二八车',4.72,1.04,19.57);obj('barrels',-4.6,20.78);
obj('rack',2.21,21.41,P);stencil(0,2.6,21.81,'防　汛　值　守',P,3);
let clk=group(2.97,13.34);world.add(clk);box(clk,0,1.54,.02,.826,1.28,.33,'teal');cyl(clk,0,1.72,.219,.31,.092,'brass','z',32);cyl(clk,0,1.72,.27,.274,.018,'paper','z',32);
for(let i=0;i<12;i++)box(clk,Math.sin(i*P/6)*.232,1.72+Math.cos(i*P/6)*.232,.283,.018,.065,.011,'dark',0,0,-i*P/6);
box(clk,.07,1.76,.29,.19,.02,.012,'dark',0,0,.54);box(clk,-.07,1.686,.291,.152,.029,.013,'dark',0,0,.53);
box(clk,0,1.17,.262,.56,.164,.143,'black');box(clk,0,1.13,.329,.32,.22,.014,'paper');label(clk,'考 勤',0,2.34,.034,1,.34,0,'#763e29');
spot('clock','考勤钟',2.97,1.62,13.65);lamps(-2.35,3.05,16.4,4.36);lamps(3.3,2.71,19.,4.32,true);
for(let x of [-4.98,-4.62,4.72])cyl(world,x,3.94,17.5,.095,9,'rust','z');
// 总装跨，桁架、检修走道、卷扬与配电
floor(0,0,20,26);box(world,0,9,0,20,.24,26,'roof');
for(let side of [-1,1]){
 let a=side<0?H:-H;
 for(let z of [7,-7]){
  for(let dz of [-4,4])wall(10*side,z+dz,4.5,H,8.94,'brick');
  opening(10*side,z,a,z>0?(side<0?'01　机 修 间':'02　调 度 室'):(side<0?'03　水 泵 房':'04　档 案 库'),null,3.5,8.94);
 }
 for(let z of [-9,-3,3,9]){
  let w=group(side*9.798,z,a);world.add(w);windows(w,0,7.42,0,5.68,2.2,9,4,side===1&&z>0);
 }
 for(let z of [-12,-3,3,12]){
  for(let x of [8.9,9.36])box(world,x*side,3.21,z,.118,6.42,.52,'dark');
  box(world,9.13*side,3.2,z,.51,6.4,.17,'rust');
  box(world,9.13*side,.46,z,.75,.92,.73,'stripe');block(9.13*side,z,.84,.82)
 }
 box(world,9.2*side,6.08,0,.74,.32,25.98,'iron');
 for(let k=0;k<3;k++){
 let x=side*(8.92-k*.35);cyl(world,x,5.18+k*.24,0,.121,25.94,['green','rust','iron'][k],'z',12);
 for(let z=-12;z<13;z+=4)cyl(world,x,5.18+k*.24,z,.151,.13,'steel','z',12)
 }
 sill(side*2.24,0,.088,25.9,.008);for(let z=-12;z<13;z+=2)sill(side*2.49,z,.20,.057,.013);
 for(let x of [3.32,3.69])box(world,side*x,.021,.4,.081,.04,24,'steel');
 for(let k of [4.86,8.85])box(world,side*k,.017,0,.061,.035,24,'dark');
}
for(let z=-12;z<=12;z+=6){
 box(world,0,8.38,z,20,.13,.146,'iron');box(world,0,8.89,z,20,.136,.16,'dark');
 for(let x=-9.5;x<10;x+=1)box(world,x,8.63,z,1.14,.061,.08,'rust',0,0,x%2<1&&x>0?.48:Math.sin(x*3.14)*.48);
}
for(let x of [-2,3])for(let z of [-10,0,10])lamps(x,5.7,z,8.96,x>0);
lamps(-5,3.86,8,8.9);lamps(-6.4,3.75,-8,8.9);
for(let z of [4.8,-4.8]){
 box(world,0,5.57,z,5.56,.94,.09,'red');
 for(let i of [-1,1]){label(world,z>0?'时　间　就　是　效　益':'平　安　归　来',0,5.57,z+i*.06,5.52,.9,i>0?0:P,'#972d20','#ffdf93');cyl(world,i*2.38,7.44,z,.019,2.98,'iron')}
}
obj('generator',-5.55,9.85,P);panel(-3.02,9.48,H,'power','备用发电机');obj('transformer',-8.62,10.37,H);
obj('trolley',5.9,9.1,.21);obj('barrels',7.55,11.42);obj('press',-6.63,.57,H);obj('barrels',-8,3.97);
obj('winch',-6.87,-10.56,.22);obj('crate',-4.79,-11.18);obj('crate',-6.95,-3.29);
obj('transformer',7.51,1.42,-H);panel(5.86,-.43,-H,'crane','桥吊操纵台','yellow');stencil(-6.6,2.68,12.82,'备 用 机 组',P,3);
const crane=machines.crane(0,-7);batch(crane);
block(7,-7,5.87,3.57,true,()=>crane.position.z>-9.4);
block(7,-10.76,4.87,3.57,true,()=>crane.position.z<=-9.4);
block(10,-7,.48,3.6,true,()=>crane.position.z> -9.4);
spot('freight','堵门的吊箱',4.01,1.72,-7,3.1,f=>!f.crane);
wall(-6,-13,8,0,8.94,'brick');wall(6,-13,8,0,8.94,'brick');opening(0,-13,0,'北 门　·　货 运 栈 桥','dock',4,8.94);
stencil(-5.5,2.32,-12.83,'← 泵房　　码头 ↑',0,3.36,.61);
spot('dockDoor','北门卷闸',0,1.42,-12.72,2.6,f=>!f.dock);
// 两侧跨
for(let side of [-1,1]){
 let x=16*side;wall(x,13,12,0,5.2,'brick');wall(x,0,12,0,5.2,'brick');
 for(let z of [-7,7]){
 floor(x,z*.93,12,13);box(world,x,5.2,z*.93,12,.23,13,'roof');
 wall(side*22,z*.93,13,H,5.19,z*side>0?'wall':'tile');
 let a=group(side*21.82,z,side<0?H:-H);world.add(a);windows(a,0,3.12,0,7.9,2.62,12,4,side>0&&z<0);
 for(let i of [-1,1]){
 box(world,x,4.84,z+i*3.2,12,.26,.19,'dark');
 cyl(world,x+i*4.24,4.46,z*.93,.137,12.96,'rust','z',12);
 cyl(world,x+i*4.58,4.46,z*.93,.083,12.96,'green','z',12)}
 lamps(x,3.38,z,5.1,side*z>0);lamps(x-side*4,2.85,z,5.1,side*z<0);
 lamps(x+side*3.9,2.91,z-2.5,5.1,true);
 }
 wall(x-4,-13,4.5);wall(x+4,-13,4.5)
}
// 机修间
obj('lathe',-16,2.01);spot('gear','调速器试车台',-15.86,1.22,2.86);
obj('rack',-19.52,.79);obj('press',-20.12,5.4,H);obj('trolley',-13.02,3.43);
obj('desk',-16.1,11.88,P);obj('fan',-16.86,11.76,P,.82);obj('locker',-11.78,12.37,P);obj('rack',-21.28,10.03,H);
obj('crate',-19.12,11.5);poster(-12.21,2.08,.185);
paper(-15.71,11.86,.857,-.295);spot('shopnote','师傅的速写',-15.56,1.07,11.63);
pickup(-16.44,.89,11.58,'cog',g=>{ring(g,0,0,0,.142,.043,'brass','y');for(let i=0;i<12;i++){let a=i*P/6;box(g,.19*Math.sin(a),0,.19*Math.cos(a),.055,.065,.058,'brass',0,a)}});
spot('cog','十二齿小轮',-16.52,.953,11.41,2.65,f=>!f.cog);
stencil(-15.81,2.64,.181,'机 修 一 班',0,3.1,.6);
// 调度室
obj('desk',16.62,3.63,.07);obj('chair',16.65,2.4,.09);obj('phone',17.24,3.61,0,.82);paper(16.32,3.68,.844,.12,true);spot('ledger','调度日志',16.25,1.02,3.9);
obj('cabinet',12.23,.64);obj('cabinet',14.25,.64);obj('locker',20.54,1.13);obj('bench',11.02,10.54,H);
obj('desk',18.38,11.62,P);obj('radio',18.46,11.58,P,.82);obj('chair',20.25,10.84,-1.1);
spot('radio','厂内调度电台',18.43,1.15,11.26);
obj('cabinet',15.87,12.43,P);poster(11.12,1.87,.173);
let board=group(16.72,.221);world.add(board);box(board,0,2.09,0,2.86,1.74,.052,'wood');box(board,0,2.09,.041,2.72,1.6,.033,'green');label(board,'七 月 · 汛 期 出 勤',0,2.53,.07,2.05,.32,0,null,'#e8dfaa',false);
for(let i=0;i<14;i++)box(board,(i-6.5)*.18,1.862,.08,.009,.82,.014,'ivory');for(let i=0;i<4;i++)box(board,0,1.46+i*.265,.08,2.35,.011,.014,'ivory');
spot('rota','被抹去的出勤表',16.72,2.02,.37,2.87);
obj('bike',20.9,6.18,-H);
// 水泵间
obj('pump',-18.3,-6.02,H);obj('pump',-17.68,-2.34,P);panel(-13.36,-8.34,0,'pump','联动排水阀','teal');
obj('barrels',-20.44,-10.8);obj('rack',-21.31,-3,H);
for(let i=0;i<3;i++){
 let x=-19.76+i*.59;pipe(world,[[x,.14,-12.4],[x,3.68,-12.4],[x,3.68,-6.73],[x,1.37,-6.73]],.193,['rust','iron','green'][i]);
 ring(world,x,2.07,-12.08,.235,.032,'red');cyl(world,x,2.07,-12.28,.06,.47,'brass','z');
 for(let z=-12;z<-6.9;z+=1.93)cyl(world,x,3.68,z,.228,.132,'steel','z')
}
stencil(-13.35,2.42,-12.809,'← 北 涵 洞',0,2.47,.47);opening(-16,-13,0,'检 修 涵 洞','drained');
spot('flood','水淹的涵洞',-16,1.27,-12.8,2.8,f=>!f.drained);
let flood=group(-16,-11.47);box(flood,0,.08,0,3.39,.14,2.88,'water');batch(flood);
let waterHeight=0;
// 档案库
for(let i=0;i<4;i++)obj('cabinet',12.19+2.22*i,-.711,P);for(let z of [-9.54,-3.21])obj('rack',21.25,z,-H);
obj('desk',16.63,-6.33);obj('chair',16.4,-7.61,P);obj('fan',17.35,-6.27,.51,.82);paper(16.43,-6.11,.83,.15,true);
spot('list','牛皮纸工时袋',16.41,1.01,-5.94);
panel(12.32,-11.71,0,'dock','北门启闭机','red');
let pipes=group(19.77,-12.33);world.add(pipes);
for(let i=-1;i<2;i++){let h=1.53-i*.39;pipe(pipes,[[i*.51,.045,.0],[i*.51,h,.0],[i*.51,h,.354]],.106,'copper');ring(pipes,i*.51,h,.41,.146,.032,'brass');cyl(pipes,i*.51,h,.37,.122,.069,'black','z')}
box(pipes,0,.42,0,1.57,.79,.25,'teal');label(pipes,'江 心 台 ・ 传 声',0,.45,.143,1.36,.33);block(19.77,-12.32,1.71,.69);spot('echo','三根传声管',19.77,1.5,-11.83);
opening(16,-13,0,'江防信号楼','echo');
// 两翼尽端与江面 
for(let s of [-1,1]){
 floor(16*s,-18.5,12,11);wall(22*s,-18.5,11,H,4.6,'brick');wall(10*s,-18.5,11,H,4.6,'brick');
 box(world,16*s,4.61,-18.5,12,.22,11,'roof');lamps(16*s,2.9,-19,4.56,s<0);
 for(let i=0;i<3;i++){let x=16*s-4.7+i*.61;
 cyl(world,x,3.64,-18.5,.205,11,'rust','z',12);for(let j=-23;j< -13;j+=2.6)cyl(world,x,3.64,j,.233,.155,'dark','z',12)}
}
wall(-16,-24,12,0,4.6,'brick');windows(world,-16,2.36,-23.798,7.7,2.44,12,4);
obj('crate',-19.87,-21.8,.2);obj('barrels',-20.76,-19.13);obj('rack',-10.73,-16.94,-H);obj('desk',-13.65,-22.64);
paper(-13.23,-22.52,.845);spot('chart','雾航图残页',-13.15,1.02,-22.43);
obj('trolley',-17.87,-17.41,.16);
pickup(-17.9,.8,-17.36,'remote',g=>{box(g,0,0,0,.27,.47,.16,'yellow');for(let i of [-1,1])cyl(g,0,.09*i,.096,.051,.044,i<0?'red':'black','z');pipe(g,[[0,.21,0],[0,.51,0],[-.4,.56,0],[-.53,-.32,.08]],.03,'black')});
spot('remote','落水的桥吊手柄',-17.9,.94,-17.19,2.8,f=>!f.remote);
box(world,-16,.007,-19,2.89,.015,8.64,'water');
for(let i=0;i<12;i++)box(world,-21.81,.17+i*.17,-16,.08,.025,i%5===0?.59:.27,'ivory');
label(world,'洪　峰',-21.81,2.33,-16,1.15,.34,H,'#9a472a');
rail(16,-23.92,12);panel(16,-21.59,P-P,'beacon','江心应答灯','yellow');obj('desk',19.86,-17.88,-H);paper(19.79,-17.88,.847,1.38);spot('lightnote','应答灯译码卡',19.53,.984,-17.88);obj('transformer',12.36,-15.3,H);
let lamp=glow(16,2.41,-22.6,0xff9946,5,1),reply=glow(14.8,2.84,-35.5,0xffcf86,6,1.04);
motions.push(f=>{let t=kit.uniforms.tick.value;lamp.visible=!!f.beacon;lamp.material.opacity=.45+.44*Math.sin(t*5);reply.visible=!!f.beacon&&Math.sin(t*3.76)>-.16});
cyl(world,16,1.07,-22.76,.233,2.14,'iron');cyl(world,16,2.16,-22.76,.49,.766,'yellow','z');cyl(world,16,2.16,-23.17,.45,.064,'light','z');ring(world,16,2.16,-23.22,.48,.054,'iron');
// 北门栈桥
floor(0,-18.5,20,11);obj('winch',-5.24,-19.6,.4);obj('barrels',-8.33,-15.76);obj('crate',6.34,-17.45);obj('crate',7.68,-17.5);
obj('bike',8.77,-20.63,-H);rail(-6,-23.84,8);rail(6,-23.84,8);block(0,-24,21,.19,true);
obj('boat',0,-25.55,0,-.45);spot('boat','江运十二号 · 驾驶台',0,1.17,-23.72,3.3);
for(let x of [-4,7.15]){
 let z=x<0?-18.4:-21.1;lamps(x,3.48,z,4.03);cyl(world,x+.75,2.02,z,.074,4.05,'iron');cyl(world,x+.39,4,z,.074,.87,'iron','x');block(x+.75,z,.15,.15)
}
box(world,0,-.478,-45,170,.09,50,'water');
for(let i=0;i<29;i++){let x=i*3.46-49,h=rand()*5.2+1.84,z=rand()*-15-42;box(world,x,h*.5-1,z,3.4,h,4,'blue');
 if(i%4===0){cyl(world,x,6,z,1.15,16,'brick','y',14);cyl(world,x,12.43,z,1.19,1.15,'red');glow(x,14.1,z,0xff3922,2,.66)}
 for(let j=0;j<5;j++)if(rand()>.41)box(world,x-1.17+j*.56,h*.6,z+2.06,.32,.32,.11,'light')
}
for(let x of [-24,-11,11,24]){
 let g=group(x,-38);world.add(g);for(let j of [-1,1]){box(g,j*1.57,3,0,.25,8,.42,'dark',0,0,j*.23);box(g,j*.524,9,0,.18,5.2,.42,'dark')}
 box(g,0,6.71,0,5.82,.93,2,'yellow');box(g,2.6,7.66,0,2.12,1.04,1.79,'dark');box(g,-3.22,9.72,0,11,.42,.43,'dark',0,0,-.45);
 pipe(g,[[2.51,8.,0],[0,12.7,0],[-8.1,12.1,0],[-8.1,4.1,0]],.045,'iron');
 glow(x+2.64,7.78,-36.88,0xff9e55,1.67,.75)
}
let sky=new T.Mesh(new T.SphereGeometry(92,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:kit.uniforms,vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v;uniform float tick,flash;uniform sampler2D noiseTex;void main(){vec3 n=normalize(v);vec2 u=n.xz/(max(n.y,.0)+.13);float m=texture2D(noiseTex,u*.22+tick*.003).r;gl_FragColor=vec4(mix(vec3(.205,.345,.418),vec3(.028,.081,.125),smoothstep(.0,.52,n.y))*(.7+.4*m)+flash*vec3(.51,.79,.88),1.);}`}));sky.renderOrder=-9;scene.add(sky);
// 遗留物，纸张、检修痕迹和配套线索
spot('gateDoor','被卡住的卷闸',0,1.57,13.23,2.6,f=>!f.gate);
spot('poster','褪色的标语画',4.55,1.99,13.18);
spot('suit','半开的衣柜',5.11,1.35,15.12);
paper(5.9,9.08,.46,-.16);spot('toolbox','工具车领料联',5.87,.82,9.23);
obj('crate',-12.23,-3.08);paper(-12.21,-3.16,1.13,.28);spot('helmet','水泵值班簿',-12.22,1.18,-3.09);
obj('crate',-5,-21.65);cyl(world,-5.02,1.224,-21.51,.109,.214,'ivory');ring(world,-4.908,1.24,-21.51,.069,.015,'iron');spot('ferry','搪瓷杯',-5,1.31,-21.51);
let bell=group(3.56,20.97,P);world.add(bell);box(bell,0,1.53,-.45,.395,.54,.24,'teal');cyl(bell,0,1.68,-.21,.185,.17,'red','z');ring(bell,0,1.68,-.116,.164,.016,'brass');spot('bell','老式电铃',3.56,1.69,21.09);
for(let [x,z,a] of [[-3.74,16.33,.08],[1.25,5,.42],[-2.7,-5.45,-.46],[13.36,3.44,.89],[15.92,-5.39,.69],[-16.55,9.1,-.56],[-14,-20,.21],[5.68,6.75,-.25]]){
 for(let i=0;i<5;i++){let u=x+rand()*1.26,v=z+rand()*1.4;box(world,u,.012+i*.001,v,.215,.001,.306,rand()<.7?'paper':'ivory',0,a+rand()*2);
 for(let j=0;j<4;j++)box(world,u-.024,.0128+i*.001,v+.019*j-.054,.08,.001,.004,'steel',0,a*.2)}
}
for(let [x,z,l] of [[-7,1.9,6],[7,5.5,7.2],[-16.8,2.35,4.4],[-19.61,-5,5.4],[5.61,-18.48,5]]){
 let path=[];for(let i=0;i<24;i++)path.push([x+1.45*Math.sin(i*.36)+.11*Math.sin(i),.035,z+i*l/24]);pipe(world,path,.03,'rubber');
 for(let i=0;i<3;i++)ring(world,x+1.33,.055+i*.041,z+l,.57-i*.032,.024,'rubber','y')
}
for(let side of [-1,1]){
 for(let z of [3.79,-4.48,-9.48,8.62]){
 let st=group(side*9.16,z,side<0?H:-H);world.add(st);
 box(st,0,2.29,0,.37,.51,.17,'green');cyl(st,0,2.33,.14,.078,.115,'signal','z');
 pipe(st,[[0,2.6,.04],[0,4.39,.04],[1.42,4.39,.04]],.018,'dark')
 }}
batch(world,true);for(let g of Object.values(furniture))batch(g,true);kit.atmosphere();
function sync(f,dt,instant=false){
 waterHeight=instant?(f.drained?-.22:0):Math.max(-.22,waterHeight-(f.drained?dt*.085:0));flood.position.y=waterHeight;
 const c=kit.camera.position,here=zone(c.x,c.z);
 for(let [room,g] of Object.entries(furniture)){
 g.visible=room===here || here==='hall'&&(room!=='tunnel'&&room!=='out'&&(room!=='dock'||f.dock)&&(room!=='gate'||f.gate)&&(room!=='archive'||f.crane))||
 room==='hall'&&(here!=='gate'||f.gate)||(['shop','pump','office','archive'].includes(here)&&['shop','pump','office','archive'].includes(room)&&Math.sign(c.z)===(['shop','office'].includes(room)?1:-1))||
 ((here==='tunnel'||here==='pump')&&(room==='tunnel'||room==='pump')&&f.drained)||
 ((here==='out'||here==='archive')&&(room==='out'||room==='archive')&&f.echo)||
 (here==='gate'&&f.gate&&room==='dock'&&f.dock)||(here==='dock'&&room==='gate'&&f.gate);
 }
 motions.forEach(m=>m(f));for(let g of motionObjs){let d=g.userData.target-g.position.y;g.position.y+=instant?d:Math.sign(d)*Math.min(dt*2,Math.abs(d))}
 let target=f.crane?-10.76:-7;crane.position.z+=(target-crane.position.z)*(instant?1:Math.min(dt*1.47,1));
 if(instant||Math.abs(target-crane.position.z)>.001)window.Sfx?.sources({crane:[7,crane.position.z]});
}
function free(x,z,r=.345){
 if(Math.abs(x)>21.62||z< -23.65||z>21.64)return false;
 if(z>13&&Math.abs(x)>5.66)return false;
 for(let b of blocks)if(Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r&&b.active())return false;
 return true
}
function clear(x,z,u,v){
 let dx=u-x,dz=v-z;
 for(let b of walls){if(!b.active())continue;
 let xa=(b.x-b.w*.5-x)/(dx||1e-7),xb=(b.x+b.w*.5-x)/(dx||1e-7),za=(b.z-b.d*.5-z)/(dz||1e-7),zb=(b.z+b.d*.5-z)/(dz||1e-7);
 if(Math.max(0,Math.min(xa,xb),Math.min(za,zb))<Math.min(.985,Math.max(xa,xb),Math.max(za,zb)))return false}
 return true
}
function zone(x,z){if(z>13)return 'gate';if(z< -13)return x< -10?'tunnel':x>10?'out':'dock';if(x< -10)return z>0?'shop':'pump';if(x>10)return z>0?'office':'archive';return 'hall'}
return {blocks,walls,spots,free,clear,sync,zone};
}

;

/* mechanics.js */
/* 退潮之后 | 机电操作台 */
(function mechanics(){
  'use strict';
  // Each panel owns its listeners. Closing the scene removes the entire control assembly.
  const seq = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const polar = (r,a) => `${(r*Math.cos(a)).toFixed(2)} ${(r*Math.sin(a)).toFixed(2)}`;
  const key = (action,text,cls='',desc='') =>
    `<button type="button" class="mx-button ${cls}" data-mx="${action}"${desc ? ` aria-label="${desc}"`:''}>${text}</button>`;
  function consolePanel(root,done,type,title,serial,guide,body,actions){
    const panel=document.createElement('section');
    panel.className='mx-console mx-'+type;
    panel.innerHTML=`
      <header class="mx-head"><span class="mx-model">${serial}</span><strong>${title}</strong><span class="mx-guide">${guide}</span></header>
      <div class="mx-body">${body}</div>
      <footer class="mx-foot"><span class="mx-status" role="status" aria-live="polite"></span><div class="mx-tools">${key('reset','复位')}${actions}</div></footer>
      <i class="mx-screw"></i><i class="mx-screw"></i><i class="mx-screw"></i><i class="mx-screw"></i>`;
    root.replaceChildren(panel);
    const find=selector=>panel.querySelector(selector);
    const status=find('.mx-status');
    let finished=false;
    const sound=name=>window.Sfx?.play?.(name);
    function show(text,mode=''){
      status.textContent=text;
      status.dataset.state=mode;
      if(mode==='error') sound('fail');
    }
    function finish(){
      if(finished) return;
      finished=true;
      done();
    }
    function listen(fn){
      panel.addEventListener('click',event=>{
        const target=event.target.closest('[data-mx]');
        if(!target || finished || !panel.contains(target)) return;
        if(type==='beacon'&&['short','long'].includes(target.dataset.mx)){
          window.Sfx?.endSamples('bulb');
          window.Sfx?.sample('bell_'+target.dataset.mx,{gain:.3,group:'bulb',echo:.3});
        }else sound('click');
        fn(target.dataset.mx);
      });
      panel.addEventListener('keydown',event=>{
        if(event.target.getAttribute('role')==='button' && ['Enter',' '].includes(event.key)){
          event.preventDefault();
          event.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
        }
      });
    }
    return {panel,find,show,finish,listen};
  }

  // One common module, 5 drawing units. Adjacent pitch circles meet at the pitch point.
  // All wheels have even tooth counts, so alternating half a pitch aligns their teeth.
  function wheel(n,i,x){
    const r=n*2.5, t=2*Math.PI/n;
    const outline='M'+seq(n,k=>{
      const a=(k+(i%2)*.5)*t;
      return [[r-5.6,-.38],[r,-.25],[r+4.8,-.135],[r+4.8,.135],[r,.25],[r-5.6,.38]]
        .map(([R,p])=>polar(R,a+t*p)).join(' ')+' ';
    })+'Z';
    const alloy=i?'steel':'brass';
    const hub=18.4, holes=Math.round(n/3);
    const attrs=i?`data-mx="slot${i}" role="button" tabindex="0" aria-label="${['','前轴','中轴','输出轴'][i]} ${n} 齿"`:'';
    return `<g transform="translate(${x} 75)">
      <g class="mx-rolling" style="animation-duration:${n*.32}s;animation-direction:${i%2?'reverse':'normal'}">
        <path d="${outline}" fill="url(#mx-${alloy})" stroke="#100f0d" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="${outline}" fill="none" stroke="#fff9e3" stroke-opacity=".55" stroke-width=".9"/>
        <circle r="${r-7.4}" fill="none" stroke="#211d16" stroke-width="1.5"/>
        <circle r="${r-8.7}" fill="none" stroke="#fce4bb" stroke-opacity=".65"/>
        ${n>=16?seq(holes,j=>`<g transform="rotate(${360*j/holes})">
          <circle cy="${(r+9)/2}" r="${(r-28)*.32}" fill="#101817" stroke="#332c24" stroke-width="1.1"/>
          <path d="M-1 ${r-8}V${r+1}" stroke="#fffbd9" opacity=".32" stroke-width="1.9"/>
        </g>`):''}
        <circle r="${hub+2.1}" stroke="#25221e" stroke-width="2.3" fill="none"/>
        <circle r="${hub+1}" stroke="#e9dbbf" stroke-width="1.3" fill="none"/>
      </g>
      <circle class="mx-hub" r="${hub}" fill="${i?'#172524':'#593d22'}" stroke="#0a1110" stroke-width="1.6"/>
      <text y="6.9" fill="${i?'#fff5d5':'#ffcf7a'}" font-family="Consolas,monospace" font-size="21" font-weight="700" text-anchor="middle">${n}</text>
      <circle r="${r}" fill="transparent" ${attrs}/>
    </g>`;
  }
  function gear(root,done){
    const {panel,find,show,finish,listen}=consolePanel(root,done,'gear','变速箱','C · 16',
      '点两枚齿轮对调，主动轮固定。转速单位为转/分。',
      `<div class="mx-gearbox">
        <svg viewBox="0 0 382 150" class="mx-chain" aria-label="齿轮上的数字表示齿数">
          <defs>
            <linearGradient id="mx-steel" x1="0" y1=".1" x2=".65" y2="1">
              <stop stop-color="#756d5e"/><stop offset=".18" stop-color="#d9d5bc"/><stop offset=".28" stop-color="#958f7e"/><stop offset=".61" stop-color="#736f61"/><stop offset=".78" stop-color="#cec8af"/><stop offset=".96" stop-color="#605a4b"/>
            </linearGradient>
            <linearGradient id="mx-brass" x1="0" y1="0" x2="1" y2=".9">
              <stop stop-color="#8a5b2e"/><stop offset=".22" stop-color="#ebc47a"/><stop offset=".59" stop-color="#94602c"/><stop offset=".86" stop-color="#e5ac5e"/><stop offset="1" stop-color="#7a491e"/>
            </linearGradient>
          </defs>
          <g class="mx-gears"></g>
        </svg>
      </div>
      <div class="mx-speed">
        <div class="mx-rpm mx-rpm-head"><span>轴位</span><span>齿数</span><span>转速</span><span>目标</span></div>
        <div class="mx-rpm-list"></div>
      </div>`,
      key('test','试车','mx-primary'));
    let teeth, selected;
    const rpm=i=>1440/teeth[i];
    const required=[0,0,60,80];
    const correct=()=>rpm(2)===60&&rpm(3)===80;
    function mark(){
      panel.querySelectorAll('[data-mx^="slot"]').forEach(el=>{
        const on=el.dataset.mx===`slot${selected}`;
        el.setAttribute('aria-pressed',String(on));
        if(el.tagName==='circle') el.parentNode.classList.toggle('mx-selected',on);
      });
      if(selected) show('已选 '+teeth[selected]+' 齿，再点一枚对调。');
      else if(correct()) show('两轴达标，可以试车。','ok');
      else show('每轮的齿数 × 转速都相等。');
    }
    function render(){
      let x=16;
      find('.mx-gears').innerHTML=teeth.map((n,i)=>{
        const g=wheel(n,i,x+n*2.5);
        x+=5*n;
        return g;
      }).join('');
      find('.mx-rpm-list').innerHTML=teeth.map((n,i)=>{
        const inner=`<span>${['主动','前轴','中轴','输出'][i]}</span><span>${n}</span><span>${rpm(i)}</span><span>${required[i]||'—'}</span>`;
        const state=required[i]===rpm(i)?' mx-met':'';
        return i?key('slot'+i,inner,'mx-rpm'+state):`<div class="mx-rpm">${inner}</div>`;
      }).join('');
      mark();
    }
    function reset(){ teeth=[16,24,18,12];selected=null;render(); }
    listen(action=>{
      if(action==='reset') return reset();
      if(action==='test'){
        if(correct()) return finish();
        const axle=rpm(2)!==60?2:3;
        return show(`${axle===2?'中轴':'输出轴'}转速偏${rpm(axle)>required[axle]?'高，换大齿轮。':'低，换小齿轮。'}`,'error');
      }
      const index=Number(action.slice(4));
      if(selected===null || index===selected){
        selected=selected===index?null:index;
        mark();
      }else{
        [teeth[selected],teeth[index]]=[teeth[index],teeth[selected]];
        selected=null;render();
      }
    });
    reset();
  }

  function dial(i,target){
    const stops=seq(25,j=>{
      const a=10*j-120;
      return `<g transform="rotate(${a})"><path d="M0 -51V${j%2?-47:-42}" stroke="#342f25" stroke-width="${j%2?1.2:2.2}"/>
        ${j%4?'':`<text transform="translate(0 -34) rotate(${-a})" y="4" text-anchor="middle" font-size="12" font-family="Arial,sans-serif" font-weight="bold" fill="#201d16">${j/2}</text>`}</g>`;
    });
    return `<svg viewBox="-65 -65 130 130" class="mx-dial" aria-hidden="true">
      <defs>
        <linearGradient id="mx-ring-${i}" x1=".1" x2=".3" y1="0" y2="1">
          <stop stop-color="#e9e1bf"/><stop offset=".11" stop-color="#878278"/><stop offset=".5" stop-color="#45433c"/><stop offset=".9" stop-color="#1b211e"/><stop offset="1" stop-color="#918670"/>
        </linearGradient>
        <radialGradient id="mx-scale-${i}" cx=".5" cy=".58" r=".54">
          <stop stop-color="#fff9d3"/><stop offset=".79" stop-color="#d6cda8"/><stop offset=".95" stop-color="#a39776"/><stop offset="1" stop-color="#817b64"/>
        </radialGradient>
      </defs>
      <circle r="63" fill="url(#mx-ring-${i})" stroke="#141b19" stroke-width="2"/>
      <circle r="56" fill="url(#mx-scale-${i})" stroke="#191f1c" stroke-width="4"/>
      ${stops}
      <path d="M0 -41L-6 -54H6Z" transform="rotate(${target*20-120})" fill="#008174" stroke="#263b2d" stroke-width="1.1"/>
      <text x="0" y="36" text-anchor="middle" font-size="14" font-family="sans-serif" fill="#504d3f" font-weight="700">${'甲乙丙'[i]}</text>
      <g class="mx-hand">
        <path d="M-2.2 16 L-.7 -48 L2.2 16Z" fill="#69311b" transform="translate(2.5 2.5)" opacity=".53"/>
        <path d="M-3 16 L-.55 -49 H.55L3 16Z" fill="#d74f17" stroke="#8b3316" stroke-width="1"/>
      </g>
      <circle r="6.1" fill="#222521" stroke="#5b5037" stroke-width="1"/>
      <circle r="3.3" fill="#ceb17a"/><path d="M-2 -2L2 2" stroke="#554328" stroke-width="1.8"/>
      <path d="M-51 1 A51 51 0 0 1 49 -13 C18 -24 -22 -23 -51 1" fill="#fff" opacity=".14"/>
    </svg>`;
  }
  function pump(root,done){
    const goals=[9,4,8];
    const {panel,show,finish,listen}=consolePanel(root,done,'pump','联动泵组','P · 03',
      '每调一档，本表变 2 格，联动表同向变 1 格。',
      seq(3,i=>`<div class="mx-station">
        <div class="mx-meter">${dial(i,goals[i])}
          <div class="mx-calib"><span>${'甲乙丙'[i]}表</span><strong class="mx-reading"></strong><small>目标 ${goals[i]}</small></div>
        </div>
        <div class="mx-valve">
          ${key('dn'+i,'−','mx-round','降低'+'甲乙丙'[i]+'阀')}
          <div class="mx-step"><span></span><div>${seq(4,()=>'<i></i>')}</div></div>
          ${key('up'+i,'+','mx-round','升高'+'甲乙丙'[i]+'阀')}
        </div>
      </div>`),
      key('test','排水','mx-primary'));
    let setting,success;
    function render(){
      // [2A+B, 2B+C, 2C+A], determinant 9. No gauge ever leaves its 0..12 dial.
      const values=setting.map((v,i)=>2*v+setting[(i+1)%3]);
      panel.querySelectorAll('.mx-station').forEach((col,i)=>{
        col.querySelector('.mx-hand').style.transform=`rotate(${20*values[i]-120}deg)`;
        col.querySelector('.mx-reading').textContent=String(values[i]).padStart(2,'0');
        col.querySelector('.mx-step span').textContent=`${'甲乙丙'[i]}阀 ${setting[i]} 档`;
        col.querySelectorAll('.mx-step i').forEach((el,k)=>el.classList.toggle('mx-lit',k<setting[i]));
        col.classList.toggle('mx-met',values[i]===goals[i]);
        col.querySelector('[data-mx^="up"]').disabled=setting[i]===4;
        col.querySelector('[data-mx^="dn"]').disabled=setting[i]===0;
      });
      success=values.every((v,i)=>v===goals[i]);
      if(success) show('三表对准绿标，可以排水。','ok');
      else show('甲带丙  ·  乙带甲  ·  丙带乙');
    }
    function reset(){ setting=[1,3,0]; render(); }
    listen(action=>{
      if(action==='reset') return reset();
      if(action==='test') return success?finish():show('三表未对准绿标。','error');
      const index=Number(action[2]);
      const value=setting[index]+(action.startsWith('up')?1:-1);
      if(value>=0&&value<=4){setting[index]=value;render();}
    });
    reset();
  }

  function crane(root,done){
    const rows=['...#.....','.....##.#','.#.##....','....#..#.','.........','..#.....#'];
    const goal=[7,4], start=[1,1];
    const dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
    const x=n=>n*46+23,y=n=>n*36+18;
    const arrows=Object.keys(dirs).map((direction,i)=>key(direction,`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L23 14H16V22H8V14H1Z"/></svg>`,'mx-arrow mx-'+direction,['向上','向下','向左','向右'][i])).join('');
    const {find,show,listen,finish}=consolePanel(root,done,'crane','桥吊横移','Q · 09',
      '吊箱滑到挡块或边界才停。请停进绿框。',
      `<div class="mx-crt"><svg viewBox="0 0 414 216" class="mx-tracks" aria-label="吊箱轨迹图">
        <defs>
          <pattern id="mx-grid" patternUnits="userSpaceOnUse" width="46" height="36">
            <rect width="46" height="36" fill="#112621" stroke="#457767" stroke-width="1.3"/>
            <circle r="2.5" fill="#689d83"/>
          </pattern>
          <pattern id="mx-hatch" patternUnits="userSpaceOnUse" width="11" height="11" patternTransform="rotate(42)">
            <rect width="11" height="11" fill="#1a2822"/><rect width="5" height="11" fill="#92876a"/>
          </pattern>
          <linearGradient id="mx-box" x1=".25" x2=".6" y1="0" y2="1">
            <stop stop-color="#ffe396"/><stop offset=".23" stop-color="#ffb142"/><stop offset="1" stop-color="#ba6826"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="414" height="216" fill="url(#mx-grid)" stroke="#7dab96" stroke-width="1.5"/>
        ${rows.map((row,j)=>seq(row.length,i=>row[i]==='#'?`<rect x="${x(i)-20}" y="${y(j)-15}" width="40" height="30" rx="2" stroke="#b4ab90" stroke-width="2" fill="url(#mx-hatch)"/>`:'')).join('')}
        <g transform="translate(${x(goal[0])} ${y(goal[1])})">
          <rect x="-20" y="-15" width="40" height="30" rx="2" fill="#2a7053" stroke="#71ffc4" stroke-width="3"/>
          <path d="M-12 0H12 M0 -10V10" stroke="#c5ffe1" stroke-width="3"/>
        </g>
        <path class="mx-route" stroke="#f7d57c" stroke-width="2.6" fill="none" stroke-dasharray="7 4.5" opacity=".8"/>
        <g class="mx-trolley">
          <rect x="-19" y="-14" width="38" height="28" rx="2" stroke="#ffebae" stroke-width="2" fill="url(#mx-box)"/>
          <path d="M-12 -9L12 9 M12 -9L-12 9 M-14 -10H14V10H-14Z" stroke="#754122" stroke-width="3" fill="none"/>
        </g>
      </svg></div>
      <div class="mx-remote"><div class="mx-pad">${arrows}<span class="mx-padcap"></span></div></div>`,
      key('undo','撤回'));
    let route;
    function render(){
      const [i,j]=route[route.length-1];
      find('.mx-trolley').style.transform=`translate(${x(i)}px,${y(j)}px)`;
      find('.mx-route').setAttribute('d','M'+route.slice(-6).map(([u,v])=>`${x(u)},${y(v)}`).join(' L'));
      find('[data-mx=undo]').disabled=route.length===1;
      show(`第 ${String(route.length-1).padStart(2,'0')} 步　斜纹为挡块`);
    }
    function reset(){route=[start];render();}
    listen(action=>{
      if(action==='reset') return reset();
      if(action==='undo'){if(route.length>1) route.pop();return render();}
      const [dx,dy]=dirs[action];
      const [sx,sy]=route[route.length-1];
      let i=sx,j=sy;
      while(rows[j+dy]?.[i+dx]==='.'){i+=dx;j+=dy;}
      if(sx===i && sy===j) return show('此方向已到限位。','error');
      route.push([i,j]);
      render();
      if(i===goal[0] && j===goal[1]) finish();
    });
    reset();
  }

  function beacon(root,done){
    const {panel,find,show,finish,listen}=consolePanel(root,done,'beacon','江岸信号台','X · 07',
      '按次序录入七位闪光，无需控制时长。',
      `<div class="mx-bank">${seq(7,i=>`<div class="mx-cell"><span class="mx-bulb"></span><span class="mx-index">0${i+1}</span></div>`)}</div>
      <div class="mx-keys">${key('short','<span></span>短闪','mx-morse')}${key('long','<span></span>长闪','mx-morse mx-long')}</div>`,
      key('undo','撤回')+key('test','发报','mx-primary'));
    let code='';
    function render(){
      panel.querySelectorAll('.mx-bulb').forEach((lamp,i)=>{
        lamp.dataset.pulse=code[i]||'';
        lamp.setAttribute('aria-label',code[i]?(code[i]==='.'?'短':'长'):'未录入');
      });
      find('[data-mx=undo]').disabled=!code;
      find('[data-mx=short]').disabled=find('[data-mx=long]').disabled=code.length===7;
      if(code.length===7) show('已录满，请核对发报。');
      else show(`信号记录　${code.length} / 7`);
    }
    listen(action=>{
      if(action==='reset') code='';
      else if(action==='undo') code=code.slice(0,-1);
      else if(action==='test'){
        if(code.length<7) return show(`还缺 ${7-code.length} 位信号。`,'error');
        if(code==='.--.-..') return finish();
        return show('无应答，请核对次序。','error');
      }else if(code.length<7) code+=action==='short'?'.':'-';
      render();
    });
    render();
  }
  window.Mechanisms={gear,pump,crane,beacon};
})();


;

/* instruments.js */
/* 退潮之后 | 传达室打卡钟 · 内河渡船航路台 */
(function instruments(){
  'use strict';
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const pad=n=>String(n).padStart(2,'0');
  function key(id,label,title=label,extra=''){
    return '<button class="ins-key '+extra+'" type="button" data-ins="'+id+'" aria-label="'+title+'">'+label+'</button>';
  }
  function place(root,kind,markup,done){
    const panel=document.createElement('section');
    panel.className='ins-panel ins-'+kind;
    panel.innerHTML=markup+times(4,i=>'<i class="ins-nut ins-nut'+i+'"></i>');
    root.replaceChildren(panel);
    const find=selector=>panel.querySelector(selector);
    const button=id=>find('[data-ins="'+id+'"]');
    const play=name=>window.Sfx?.play?.(name);
    let completed=false;
    function listen(fn) {
      panel.addEventListener('click',event=>{
        const hit=event.target.closest('button[data-ins]');
        if(!hit || !panel.contains(hit) || completed)return;
        fn(hit.dataset.ins);
      });
    }
    function finish() {
      if(completed)return;
      completed=true; done();
    }
    function status(message,error=false) {
      const line=find('.ins-message');
      line.textContent=message; line.classList.toggle('ins-err',error);
      if(error)play('fail');
    }
    function shake(element) {
      if(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
      element.animate?.([{transform:'translateY(0)'},{transform:'translateY(5px)'},{transform:'translateY(-2px)'},{transform:'translateY(0)'}],{duration:240,easing:'ease-in-out'});
    }
    return {find,button,play,listen,finish,status,shake};
  }
  function dialFace(){
    return `<svg class="ins-dial" viewBox="-150 -150 300 300" aria-hidden="true">
      <defs>
        <linearGradient id="ins-brass" x1="0" y1="0" x2="0.5" y2="1">
          <stop stop-color="#ffe7ae"/><stop offset=".22" stop-color="#b5955d"/><stop offset=".51" stop-color="#846139"/><stop offset=".8" stop-color="#463822"/><stop offset="1" stop-color="#c1a66b"/>
        </linearGradient>
        <radialGradient id="ins-enamel" cy=".56" r=".55">
          <stop stop-color="#e6dabc"/><stop offset=".72" stop-color="#d6c9a6"/><stop offset=".88" stop-color="#c4b792"/><stop offset="1" stop-color="#7e775e"/>
        </radialGradient>
        <linearGradient id="ins-crystal" x2=".24" y2="1">
          <stop stop-color="#fff9da" stop-opacity=".25"/><stop offset=".78" stop-color="#fff9da" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <circle r="149" fill="#202422" stroke="#789285" stroke-width="2"/>
      <circle r="145" fill="url(#ins-brass)"/>
      <circle r="140" fill="#151d1a" stroke="#352f20" stroke-width="2"/>
      <circle r="132" fill="url(#ins-enamel)" stroke="#ad9261" stroke-width="3"/>
      <circle r="128" fill="none" stroke="#514a38" stroke-width=".8"/>
      <circle r="106" fill="none" stroke="#645b42" stroke-width="1"/>
      <g stroke="#29322e">
        ${times(60,i=>`<path transform="rotate(${i*6})" d="M0 -125 V-${i%5?117:109}" stroke-width="${i%5?1.8:5}"/>`)}
      </g>
      <g text-anchor="middle" font-size="31" font-weight="700" font-family="Georgia,serif" fill="#27302b">
        ${times(12,i=>`<text x="${Math.sin(i*Math.PI/6)*87}" y="${10-Math.cos(i*Math.PI/6)*87}">${i||12}</text>`)}
      </g>
      <g fill="#514f3e" text-anchor="middle" font-family="serif">
        <text x="0" y="-33" font-size="12" letter-spacing="3">石 英</text>
        <text x="0" y="49" font-size="11" letter-spacing="2">电 子 考 勤</text>
        <path d="M-22 56H22" stroke="#635c46" stroke-width=".7"/>
      </g>
      <path fill="#202c2a" class="ins-hour" d="M-5 18L-6 -54L0 -76L6 -54L5 18Z"/>
      <path fill="#8f291e" class="ins-minute" d="M-2 27L-3 -88L0 -114L3 -88L2 27Z"/>
      <circle r="10" fill="#272721"/><circle r="7" fill="url(#ins-brass)"/><path d="M-3 3L3 -3" stroke="#3e3021" stroke-width="2"/>
      <path d="M-130 0A130 130 0 0 1 123 -42Q15 -50 -130 46Z" fill="url(#ins-crystal)"/>
      <path d="M-95 -100A138 138 0 0 1 89 -105" stroke="#eedba4" stroke-width="2" opacity=".55" fill="none"/>
    </svg>`;
  }
  function clock(root,done){
    const dialKnob=(id,caption,step)=>`
      <div class="ins-step">
        ${key(id+'-minus','−',caption+'调慢'+step,'ins-minus')}
        <span>${caption}</span>
        ${key(id+'-plus','+',caption+'调快'+step,'ins-plus')}
      </div>`;
    const ui=place(root,'clock',`
      <div class="ins-clockwork">
        <div class="ins-face">${dialFace()}</div>
        <div class="ins-controls">
          <div class="ins-feed">
            <div class="ins-card">
              <div class="ins-card-title">陆守川　夜班</div><div class="ins-card-id">下班印<i></i></div>
              <div class="ins-clock-time"><output class="ins-hours"></output><span>:</span><output class="ins-minutes"></output></div>
              <span class="ins-stamp">厂办</span>
            </div>
            <i class="ins-slot"></i>
          </div>
          <div class="ins-adjusters">${dialKnob('hour','时','一小时')}${dialKnob('minute','分','五分钟')}</div>
          <div role="group" aria-label="班次拨杆" class="ins-toggle">
            ${key('shift-in','上班')}${key('shift-out','下班')}<i aria-hidden="true"></i>
          </div>
        </div>
        <button type="button" data-ins="punch" class="ins-punch" aria-label="压杆打卡">
          <span class="ins-rail"><i></i></span>
          <span class="ins-knob"></span><span class="ins-press-label">打卡</span>
        </button>
      </div>
      <div class="ins-clock-msg"><span></span><span role="status" class="ins-message" aria-live="polite"></span></div>`,done);
    let hr=8,min=10,out=false,firstLook=true;
    function render(){
      ui.find('.ins-hour').setAttribute('transform','rotate('+(hr*30+min/2)+')');
      ui.find('.ins-minute').setAttribute('transform','rotate('+(min*6)+')');
      ui.find('.ins-hours').textContent=pad(hr||12);
      ui.find('.ins-minutes').textContent=pad(min);
      ui.find('.ins-toggle').classList.toggle('ins-switched',out);
      ui.button('shift-in').setAttribute('aria-pressed',String(!out));
      ui.button('shift-out').setAttribute('aria-pressed',String(out));
      ui.status(firstLook?'下班栏是空的。门卫明明说，他亲眼看见爸打了卡……':'按交班通知调好时间和班次，再压下红柄。');firstLook=false;
    }
    ui.listen(action=>{
      if(action==='punch'){
        if(hr===11&&min===45&&out){
          ui.play('click'); ui.finish();
        } else {
          ui.shake(ui.find('.ins-card'));
          ui.status('卡片被退回。再核对一下值班通知上的时刻和班次。',true);
        }
        return;
      }
      switch(action){
        case 'hour-minus':hr=(hr+11)%12;break;
        case 'hour-plus':hr=(hr+1)%12;break;
        case 'minute-minus':min=(min+55)%60;break;
        case 'minute-plus':min=(min+5)%60;break;
        case 'shift-in':out=false;break;
        case 'shift-out':out=true;break;
      }
      ui.play('click'); render();
    });
    render();
  }

  // Coordinates use the same chart space for the soundings, buoys and plotted track.
  const stations=[
    ['north','北桥',177,45],['shoal','沙洲',332,214],['kiln','老窑',463,250],
    ['west','西堤',91,172],['red','红灯',460,101],['tower','水塔',211,140]
  ];
  function riverChart(){
    const coast=[
      'M-20 -20H329L285 1L241 8L220 25L196 19L152 36L137 55L123 59L121 80L102 96L85 127L54 154L52 173L16 197L-15 203Z',
      'M307 -15L352 14L383 49L408 50L423 59L456 37L480 28L501 -14Z',
      'M617 81L578 120L551 163L513 192L505 224L480 239L482 261L444 278L417 269L394 261L355 267L321 278L285 297L235 287L192 303L158 295L131 309L108 346L630 346Z',
      'M-20 244L4 245L24 265L26 290L62 306L85 336L-20 354Z',
      'M229 85L255 87L299 107L319 110L333 130L361 148L355 158L329 162L311 151L281 144L251 118L233 111Z'
    ].map(d=>'<path d="'+d+'"/>').join('');
    return `<svg class="ins-chart" viewBox="0 0 600 330" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="ins-sea"><stop stop-color="#265269"/><stop offset="1" stop-color="#132f3e"/></radialGradient>
        <pattern id="ins-grid" width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M0 46V0H46" fill="none" stroke="#a7d9d4" stroke-width=".85"/>
          <path d="M23 20V26 M20 23H26" stroke="#c6e3d5" stroke-width=".7"/>
        </pattern>
        <pattern id="ins-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(31)">
          <path d="M0 0V8" stroke="#b9c8b0" stroke-width="3" opacity=".45"/>
        </pattern>
        <pattern id="ins-ticks" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0H5" stroke="#d9ca93" stroke-width="8"/>
        </pattern>
        <g id="ins-coast">${coast}</g>
      </defs>
      <rect width="600" height="330" fill="url(#ins-sea)"/>
      <use href="#ins-coast" fill="none" stroke="#a5d1bb" stroke-width="43" stroke-dasharray="1 5" opacity=".25"/>
      <use href="#ins-coast" fill="none" stroke="#7dada5" stroke-width="27" opacity=".28"/>
      <use href="#ins-coast" fill="#516b68" stroke="#bbcfb7" stroke-width="1.6"/>
      <use href="#ins-coast" fill="url(#ins-hatch)"/>
      <g stroke="#dddfb8" opacity=".54" fill="none">
        <path d="M-1 183L39 163L56 125L98 75L112 47L141 29L159 3 M100 0L132 32"/>
        <path d="M256 328L316 309L348 281L388 280L439 300L506 277L520 236L612 169M505 300L572 238L606 228"/>
        <path d="M203 79Q263 77 319 103T371 164 Q327 180 268 137L205 87Z" stroke-dasharray="4 6"/>
      </g>
      <g fill="none" stroke="#dec99e" stroke-width="2.6" opacity=".72">
        <path d="M5 251L47 266 M9 245L48 259 M30 257L44 227 M54 242L64 218 M46 237L79 253"/>
        <path d="M123 47L220 8 M124 41L219 2 M62 116L88 130 M53 133L79 148"/>
        <path d="M239 91L237 111L257 119L266 102ZM235 99L258 107M242 89L257 114" stroke-width="2"/>
      </g>
      <rect width="600" height="330" fill="url(#ins-grid)" opacity=".33"/>
      <g fill="#a5ccce" font-family="Georgia,serif" opacity=".67" font-size="12" font-style="italic">
        ${[[94,106,'3.1'],[160,149,'8.4'],[189,230,'6.5'],[240,268,'5.2'],[268,198,'8.9'],[390,199,'6.6'],[473,190,'7.7'],[530,103,'9.2'],[560,68,'6.8'],[364,90,'3.4'],[285,56,'5.6'],[412,129,'7.2'],[92,280,'6.8']].map(([x,y,v])=>'<text x="'+x+'" y="'+y+'">'+v+'</text>').join('')}
      </g>
      <g transform="translate(55 60)" fill="none" stroke="#eae1bd">
        <circle r="27"/><circle r="22" stroke-dasharray="1 5"/>
        <path d="M0 -35V35 M-35 0H35M-16 -16L16 16M16 -16L-16 16" opacity=".7"/>
        <path d="M0 -30L7 0L0 26L-7 0Z" fill="#153443"/>
        <path d="M0 -30L7 0L0 6Z" fill="#ead096"/>
        <text x="0" y="-39" fill="#eee1ae" stroke="none" text-anchor="middle" font-size="15" font-family="serif">N</text>
      </g>
      <g fill="#ded3aa" font-size="14" font-family="serif">
        <text x="372" y="313" letter-spacing="5">内河航标图</text>
        <path d="M486 306H575" fill="none" stroke="#182f38" stroke-width="7"/>
        <path d="M486 306H575" fill="none" stroke="#e2d29d" stroke-width="5" stroke-dasharray="18 18"/>
      </g>
      <g fill="#193541" stroke="#e3d4aa" stroke-width="2.2">
        <rect x="35" y="274" width="11" height="11"/>
        <path d="M539 43V15L562 21L539 29" fill="#f5d79a"/>
      </g>
      <polyline class="ins-wake" fill="none" stroke="#112326" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline class="ins-course" fill="none" stroke="#ffce75" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="ins-approach" fill="none" stroke="#ffce75" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M0 4H600M0 324H600" stroke="url(#ins-ticks)" stroke-width="7"/>
    </svg>`;
  }
  function pilot(root,done){
    const markers=stations.map(([id,name,x,y],index)=>
      `<button type="button" data-ins="${id}" class="ins-buoy" aria-label="${pad(index+1)} ${name}" style="left:${x/6}%;top:${y/3.3}%">
        <span class="ins-lamp"></span><span class="ins-place"><b>${pad(index+1)}</b>${name}</span>
      </button>`).join('');
    const ui=place(root,'pilot',`
      <div class="ins-chart-box">
        ${riverChart()}
        <span class="ins-origin">厂埠</span><span class="ins-estuary">江口</span>
        ${markers}
      </div>
      <div class="ins-track">
        <div class="ins-course-log">
          <div class="ins-log-title">雾航记录单</div>
          <ol>${times(4,i=>'<li><b>'+(i+1)+'</b><span></span></li>')}</ol>
        </div>
        <span class="ins-message" role="status" aria-live="polite"></span>
        <div class="ins-actions">${key('undo','撤销')}${key('clear','清空')}</div>
        ${key('depart','出港','确认航路，出港','ins-depart')}
      </div>`,done);
    const route=[];
    const findStation=id=>stations.find(s=>s[0]===id);
    function update(){
      const coords=['40.5,279.5',...route.map(id=>findStation(id).slice(2).join(','))].join(' ');
      ui.find('.ins-course').setAttribute('points',coords);
      ui.find('.ins-wake').setAttribute('points',coords);
      ui.find('.ins-approach').setAttribute('d',route.length===4?'M'+findStation(route[3]).slice(2).join(' ')+'L539 43':'');
      for(const [id] of stations){
        const rank=route.indexOf(id);
        ui.button(id).setAttribute('aria-pressed',String(rank>=0));
        ui.button(id).querySelector('.ins-lamp').textContent=rank>=0?rank+1:'';
      }
      for(let i=0;i<4;i++){
        ui.find('.ins-course-log li:nth-child('+(i+1)+') span').textContent=route[i]?findStation(route[i])[1]:'';
      }
      ui.status(route.length===4?'航路待确认':'按顺序标记 · '+route.length+'/4');
    }
    ui.listen(id=>{
      if(id==='depart'){
        if(route.length<4)return ui.status('请先标满四处航标',true);
        if(route.join(',')!=='west,tower,shoal,red'){
          ui.shake(ui.find('.ins-course-log')); return ui.status('偏离航道，重新核对',true);
        }
        ui.play('click'); ui.finish(); return;
      }
      if(id==='undo') route.pop();
      else if(id==='clear') route.length=0;
      else if(route.includes(id))return ui.status('已标记过此处',true);
      else if(route.length===4)return ui.status('已满，请先撤销',true);
      else if(findStation(id))route.push(id);
      ui.play('click'); update();
    });
    update();
  }
  window.Instruments={clock,pilot};
})();

;

/* signal.js */
/* 退潮之后 · 厂内通信器材。两个面板各自持有状态，不占用全局输入。 */
(function () {
  'use strict';
  const TAU = 2 * Math.PI;
  const seq = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const tone = ['','低','中','高'];
  const play = (id,detail) => window.Sfx?.play?.(id,detail);
  const key = (cls,name,attrs='',label=name) =>
    '<button type="button" class="sg-key sg-'+cls+'" aria-label="'+label+'" '+attrs+'>'+name+'</button>';
  function panel(root,type,model,title,help,body,actions) {
    const el=document.createElement('section');
    el.className='sg-console sg-'+type;
    el.innerHTML=
      '<div class="sg-header"><span class="sg-stamp">'+model+'</span><b>'+title+'</b><span>'+help+'</span></div>'+
      '<div class="sg-body">'+body+'</div>'+
      '<div class="sg-bottom"><span class="sg-status" role="status" aria-live="polite"></span>'+actions+'</div>'+
      seq(4,i=>'<i class="sg-screw sg-s'+i+'"></i>');
    root.replaceChildren(el);
    const get=sel=>el.querySelector(sel);
    const status=get('.sg-status');
    function show(message,mode='idle') {
      status.textContent=message;
      status.dataset.mode=mode;
    }
    return {el,get,show,active:()=>el.isConnected && root.contains(el)};
  }
  function trace(freq,amp,angle) {
    let d='';
    for(let i=0;i<=400;i+=2){
      const y=100-Math.sin(TAU*(i*freq/400+angle/360))*amp*17;
      d+=(i?'L':'M')+i+','+y.toFixed(2);
    }
    return d;
  }
  const reference=Object.freeze([4,4,120]);
  function scope() {
    const ref=trace(...reference);
    const lines=seq(41,i=>'M'+i*10+' 0v200')+seq(21,i=>'M0 '+i*10+'h400');
    const majors=seq(11,i=>'M'+i*40+' 0v200')+seq(6,i=>'M0 '+i*40+'h400');
    const ticks=seq(81,i=>'M'+i*5+' 97v6')+seq(41,i=>'M197 '+i*5+'h6');
    return '<div class="sg-monitor"><div class="sg-glass">'+
      '<svg class="sg-scope" viewBox="0 0 400 200" preserveAspectRatio="none" role="img" aria-label="参考波与本机波形">'+
        '<path stroke="#397359" opacity=".28" d="'+lines+'"/>'+
        '<path stroke="#72c38d" opacity=".33" d="'+majors+'"/>'+
        '<path stroke="#a6d995" opacity=".56" d="M0 100h400M200 0v200'+ticks+'"/>'+
        '<path class="sg-halo" stroke="#61ff9f" d="'+ref+'"/>'+
        '<path class="sg-wave" stroke="#7fffb3" d="'+ref+'"/>'+
        '<path class="sg-halo sg-move" stroke="#ffb863"/>'+
        '<path class="sg-wave sg-move" stroke="#ffca7c" stroke-dasharray="7 3"/>'+
      '</svg><div class="sg-legend"><span>参考信号</span><span>本机信号</span></div></div></div>';
  }
  function radio(root,done) {
    const props=[
      {id:'freq',title:'频率',unit:'Hz',lo:1,hi:6,step:1,value:2},
      {id:'amp',title:'振幅',unit:'V',lo:1,hi:5,step:1,value:2},
      {id:'phase',title:'相位',unit:'°',lo:0,hi:330,step:30,value:0}
    ];
    function tuner(p){
      return '<div class="sg-slider sg-'+p.id+'">'+
        '<div class="sg-reading"><b>'+p.title+'</b><span class="sg-number"></span></div>'+
        key('minus','−','', '减小'+p.title)+
        '<div class="sg-collar"><div class="sg-knob" role="slider" tabindex="0" aria-label="'+p.title+
        '" aria-valuemin="'+p.lo+'" aria-valuemax="'+p.hi+'"><i></i></div></div>'+
        key('plus','+','', '增大'+p.title)+'</div>';
    }
    const {el,get,active,show}=panel(root,'radio','TJ–84','厂部调度台','将本机波形与参考信号调至重合',
      scope()+'<div class="sg-controls">'+props.map(tuner).join('')+'</div>',key('connect','接通'));
    let finished=false;
    const paths=el.querySelectorAll('.sg-move');
    const fault=()=>props.findIndex((p,i)=>p.value!==reference[i]);
    function update(){
      props.forEach((p,i)=>{
        const row=get('.sg-'+p.id);
        const k=row.querySelector('.sg-knob');
        const angle=i===2?p.value:-137+(p.value-p.lo)/(p.hi-p.lo)*274;
        const text=p.value+(i===2?'':' ')+p.unit;
        k.style.setProperty('--sg-angle',angle+'deg');
        k.setAttribute('aria-valuenow',String(p.value));
        k.setAttribute('aria-valuetext',text);
        row.querySelector('.sg-number').textContent=text;
        row.querySelector('.sg-minus').disabled=i!==2&&p.value===p.lo;
        row.querySelector('.sg-plus').disabled=i!==2&&p.value===p.hi;
      });
      const d=trace(...props.map(p=>p.value));
      paths.forEach(path=>path.setAttribute('d',d));
      const ok=fault()===-1;
      el.classList.toggle('sg-ready',ok);
      if(ok)show('波形重合，可以接通。','ok');
      else show('点按加减，或上下拖动旋钮。');
    }
    props.forEach((p,i)=>{
      const row=get('.sg-'+p.id),knob=row.querySelector('.sg-knob');
      function step(n){
        if(finished||!active())return;
        const raw=p.value+p.step*n;
        const value=i===2?((raw%360)+360)%360:Math.max(p.lo,Math.min(p.hi,raw));
        if(p.value===value)return;
        p.value=value;play('click');update();
      }
      row.querySelector('.sg-minus').onclick=()=>step(-1);
      row.querySelector('.sg-plus').onclick=()=>step(1);
      let drag=null;
      knob.onpointerdown=e=>{
        if(drag||finished||e.button!==0)return;
        e.preventDefault();e.stopPropagation();
        drag={id:e.pointerId,x:e.clientX,y:e.clientY,count:0,moved:false};
        knob.setPointerCapture?.(e.pointerId);
      };
      knob.onpointermove=e=>{
        if(!drag||e.pointerId!==drag.id)return;
        const dx=e.clientX-drag.x,dy=drag.y-e.clientY;
        const steps=Math.trunc((Math.abs(dx)>Math.abs(dy)?dx:dy)/13);
        if(Math.abs(dx)+Math.abs(dy)>6)drag.moved=true;
        if(steps!==drag.count){step(steps-drag.count);drag.count=steps;}
      };
      knob.onpointerup=e=>{
        if(!drag||e.pointerId!==drag.id)return;
        if(!drag.moved)step(i!==2&&p.value===p.hi?-1:1);
        drag=null;
      };
      knob.onpointercancel=knob.onlostpointercapture=()=>{drag=null;};
      knob.onkeydown=e=>{
        if(['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].includes(e.key)) {
          e.preventDefault();e.stopPropagation();
          step(e.key==='ArrowUp'||e.key==='ArrowRight'?1:-1);
        }
      };
    });
    get('.sg-connect').onclick=()=>{
      if(finished||!active())return;
      const wrong=fault();
      if(wrong!==-1){
        play('fail');
        show(['峰间距不同，先调频率。','峰高不同，再调振幅。','峰位错开了，调整相位。'][wrong],'error');
        return;
      }
      finished=true;play('click');show('信号接通。','ok');
      get('.sg-header span:last-child').textContent='波形锁定，正在接收远端来讯。';
      done();
    };
    update();
  }

  const rounds=[[1,3,2],[2,1,2,3],[3,2,1,1,3,2]];
  function pipeKey(n) {
    return '<button type="button" class="sg-pipe" data-tone="'+n+'" aria-label="敲击'+tone[n]+'音管">'+
      '<span class="sg-pipe-bed"><i class="sg-tube"><i class="sg-lip"></i><i class="sg-band"></i>'+
      '<i class="sg-rim"><i></i></i></i></span><span class="sg-pitch">'+tone[n]+'</span></button>';
  }
  function echo(root,done) {
    const {el,get,active,show}=panel(root,'echo','CS–76','档案库传声管','听清节奏，按原顺序敲响铜管',
      '<div class="sg-pipes">'+[1,2,3].map(pipeKey).join('')+'</div>'+
      '<div class="sg-terminal"><div class="sg-channel"><span class="sg-index"></span><b class="sg-mode"></b></div>'+
      '<div class="sg-note" aria-live="polite"></div><div class="sg-cells"></div></div>',key('listen','收听'));
    const pipes=[null,...el.querySelectorAll('.sg-pipe')],listen=get('.sg-listen');
    const mode=get('.sg-mode'),note=get('.sg-note'),cells=get('.sg-cells');
    let round=0,answer=[],state='idle',delay=null,lightTimer=null,closed=false;
    const observer=new MutationObserver(()=>{if(!active())close();});
    function close(){
      if(closed)return;
      closed=true;clearTimeout(delay);clearTimeout(lightTimer);observer.disconnect();
      window.Sfx?.stopKnocks?.();
    }
    if(root.isConnected)observer.observe(document.documentElement,{childList:true,subtree:true});
    function alive(){
      if(!active())close();
      return !closed;
    }
    function clearPipes(){
      for(let j=1;j<=3;j++)pipes[j].classList.remove('sg-lit');
    }
    function setState(next,title){
      state=next;mode.textContent=title;
      listen.disabled=next==='listen';
      for(let j=1;j<=3;j++)pipes[j].disabled=next!=='answer';
    }
    function draw(current=-1){
      cells.innerHTML=seq(rounds[round].length,j=>
        '<span class="'+(j===current?'sg-now':answer[j]?'sg-entered':'')+'">'+(tone[answer[j]]||'·')+'</span>');
    }
    function ready(){
      answer=[];setState('idle','待收听');draw();
      get('.sg-index').textContent='第 '+(round+1)+' / 3 轮';
      note.textContent='共 '+rounds[round].length+' 声';
      listen.textContent='收听';
      if(round===0)show('点击收听，注意亮起的铜管。');
      else show('回应正确，收听下一段。','ok');
    }
    function strike(n){
      clearTimeout(lightTimer);clearPipes();play('knock',n);
      note.textContent=tone[n]+' 音';pipes[n].classList.add('sg-lit');
      lightTimer=setTimeout(()=>{if(alive())clearPipes();},369);
    }
    function replay(){
      if(!alive()||state==='listen')return;
      answer=[];setState('listen','来讯');
      let j=0;
      function beat(){
        if(!alive())return;
        if(document.getElementById('qianLight')){delay=setTimeout(beat,160);return;}
        const notes=rounds[round];
        if(j>=notes.length){
          draw();setState('answer','请回敲');
          note.textContent='轮到你';listen.textContent='再听';
          show('按刚才的顺序敲管，随时可以再听。');
          return;
        }
        draw(j);strike(notes[j]);show('第 '+(j+1)+' 声，'+tone[notes[j]]+'音。');
        j++;delay=setTimeout(beat,580);
      }
      beat();
    }
    function hit(n){
      if(!alive()||state!=='answer')return;
      const expected=rounds[round],i=answer.length;
      if(round===rounds.length-1&&i===expected.length-1&&n===expected[i]){
        clearTimeout(lightTimer);clearPipes();pipes[n].classList.add('sg-lit');
        note.textContent=tone[n]+' 音';show('收到应答。','ok');
        setTimeout(clearPipes,369);
      }else strike(n);
      if(n!==expected[i]){
        answer=[];draw();mode.textContent='重试';
        show('第 '+(i+1)+' 声不对。本轮从头敲，或再听一次。','error');
        return;
      }
      answer.push(n);draw();mode.textContent='回敲中';
      if(answer.length===expected.length){
        round++;
        if(round===rounds.length){
          // The last strike and decay are already in the dialogue recording.
          setState('done','已接通');
          note.textContent='收到应答';get('.sg-header span:last-child').textContent='传声管里有了回音。';
          close();done();
        }
        else ready();
      } else show('已回应 '+answer.length+' / '+expected.length+' 声。');
    }
    listen.onclick=replay;
    for(let j=1;j<=3;j++)pipes[j].onclick=()=>hit(j);
    ready();
  }
  window.SignalBox={radio,echo};
})();

;

/* inspect.js */
/* 退潮之后 · 物证检视台
 * One shared transparent context. Hardware and printed documents are lazily built.
 */
(function(){
  'use strict';
  let engine=null;
  const pi=Math.PI, tau=2*pi, q=pi/2;
  function studio(T) {
    const scene=new T.Scene();
    const camera=new T.OrthographicCamera(-1,1,1,-1,.1,25);
    const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setClearColor(0x000000,0);
    camera.position.set(0,0,9);
    const canvas=renderer.domElement;
    canvas.style.cssText='position:relative;inset:auto;display:block;width:100%;height:100%;touch-action:none;user-select:none;cursor:grab;outline:none;-webkit-tap-highlight-color:transparent;';
    canvas.setAttribute('role','img');
    const V=T.Vector3;
    const pose=new T.Group();scene.add(pose);
    const cache=new Map(),materials={};
    let seed=19970819;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    function texture(w,h,draw,repeat=false){
      const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');
      draw(ctx,w,h);
      const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
      tex.anisotropy=2;
      if(repeat)tex.wrapS=tex.wrapT=T.RepeatWrapping;
      return tex;
    }
    function line(a,x,y,X,Y,c,w=2){
      a.strokeStyle=c;a.lineWidth=w;a.beginPath();a.moveTo(x,y);a.lineTo(X,Y);a.stroke();
    }
    // Soft boxes, a warm strip light and a narrow cool kicker reflected in the metal.
    const sky=texture(256,128,(a,w,h)=>{
      const g=a.createLinearGradient(0,0,0,h);
      ['#cedbe0','#4b666e','#273338','#c0ab82','#272723','#101918'].forEach((s,i)=>g.addColorStop(i/5,s));
      a.fillStyle=g;a.fillRect(0,0,w,h);
      for(const [x,y,width,height,color] of [[8,10,40,38,'#fff1c7'],[60,24,9,45,'#e4f9ff'],[92,21,30,40,'#a1b9cc'],[153,30,12,53,'#ffdb9e'],[190,12,56,18,'#edecdd'],[211,64,7,39,'#a9ddff']]){
        a.fillStyle=color;a.fillRect(x,y,width,height);
      }
    });
    sky.mapping=T.EquirectangularReflectionMapping;scene.environment=sky;
    function sun(x,y,z,color,strength){
      const light=new T.DirectionalLight(color,strength);
      light.position.set(x,y,z);scene.add(light);
    }
    sun(-3,5,4,0xffe0ab,2.47);
    sun(3,1,2,0xb8d8f8,.78);
    sun(1.6,1,-2.7,0xaddfff,3.26);
    sun(-3,-1,-2,0xffbb66,1.5);
    scene.add(new T.HemisphereLight(0xd3e4eb,0xd1b593,.54));
    const grit=texture(256,256,(a,w,h)=>{
      a.fillStyle='#e6e4dc';a.fillRect(0,0,w,h);
      for(let i=0;i<19000;i++){
        const x=rand()*w,y=rand()*h;
        a.fillStyle=rand()<.5?'#49382c40':'#fffadc55';a.fillRect(x,y,rand()*2+.3,.4+rand());
      }
      for(let i=0;i<180;i++){
        const x=rand()*w,y=rand()*h;
        line(a,x,y,x+rand()*16,y+rand()*5-2,rand()<.3?'#180f0a48':'#fffbce84',rand()*.85);
      }
      for(let k=0;k<28;k++){
        const x=rand()*w,y=rand()*h,r=rand()*17+1;
        const stain=a.createRadialGradient(x,y,.2,x,y,r);
        stain.addColorStop(0,'#5d371c3e');stain.addColorStop(1,'#62462200');
        a.fillStyle=stain;a.fillRect(x-r,y-r,2*r,2*r);
      }
    },true);
    function finish(name,color,metalness,roughness,wear=true){
      materials[name]=new T.MeshStandardMaterial({color,metalness,roughness,map:wear?grit:null,envMapIntensity:.81});
    }
    finish('brass',0xefad56,.82,.32);
    finish('gold',0xf6bf64,.85,.23,false);
    finish('bronze',0xb16c32,.8,.45);
    finish('black',0x302d27,.65,.35);
    finish('steel',0x8b9b9e,.83,.32);
    finish('polish',0xb6c4c2,.9,.19,false);
    finish('rubber',0x232425,.12,.68);
    finish('ebony',0x1e2221,.28,.41,false);
    finish('paint',0xfca325,.15,.38);
    finish('cherry',0xbd251d,.12,.32);
    finish('ivory',0xded8b8,.21,.53,false);
    finish('thread',0xd6b284,.04,.88);
    finish('kraft',0xc98e51,.02,.94);
    finish('edge',0x8f532e,.01,.88);
    finish('card',0xd8c494,.01,.92);
    function group(parent,x=0,y=0,z=0){
      const m=new T.Group();m.position.set(x,y,z);parent?.add(m);return m;
    }
    function add(parent,geo,mat,x=0,y=0,z=0){
      const mesh=new T.Mesh(geo,typeof mat==='string'?materials[mat]:mat);
      mesh.position.set(x,y,z);parent.add(mesh);return mesh;
    }
    function box(parent,x,y,z,w,h,d,mat){
      return add(parent,new T.BoxGeometry(w,h,d),mat,x,y,z);
    }
    function cylinder(parent,x,y,z,r,d,mat,axis='z',n=32,r2=r){
      const mesh=add(parent,new T.CylinderGeometry(r,r2,d,n),mat,x,y,z);
      mesh.rotation.set(axis==='z'?q:0,0,axis==='x'?-q:0);return mesh;
    }
    function ring(parent,x,y,z,r,t,mat,axis='z'){
      const mesh=add(parent,new T.TorusGeometry(r,t,7,52),mat,x,y,z);
      if(axis==='x')mesh.rotation.y=q;
      else if(axis==='y')mesh.rotation.x=q;
      return mesh;
    }
    function tube(parent,pts,r,mat,n=32){
      const curve=new T.CatmullRomCurve3(pts.map(x=>new V(...x)));
      return add(parent,new T.TubeGeometry(curve,n,r,9,false),mat);
    }
    function plate(parent,shape,x,y,z,d,mat,b=.008,n=7){
      const geo=new T.ExtrudeGeometry(shape,{depth:d-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:n});
      geo.translate(0,0,b-d*.5);return add(parent,geo,mat,x,y,z);
    }
    function rounded(parent,x,y,z,w,h,d,r,mat,b=.015){
      const a=new T.Shape(),X=w/2-b,Y=h/2-b;
      a.moveTo(-X+r,-Y);a.lineTo(X-r,-Y);a.quadraticCurveTo(X,-Y,X,-Y+r);a.lineTo(X,Y-r);
      a.quadraticCurveTo(X,Y,X-r,Y);a.lineTo(-X+r,Y);a.quadraticCurveTo(-X,Y,-X,Y-r);
      a.lineTo(-X,-Y+r);a.quadraticCurveTo(-X,-Y,-X+r,-Y);
      return plate(parent,a,x,y,z,d,mat,b);
    }
    function bolt(parent,x,y,z,r=.05,mat='steel',slot=.77){
      cylinder(parent,x,y,z,r,.034,mat,'z',18);
      box(parent,x,y,z+.0177,r*1.65,r*.25,.003,'black').rotation.z=slot;
    }
    function hole(shape,x,y,r){
      const inner=new T.Path();inner.absarc(x,y,r,0,tau,true);shape.holes.push(inner);
    }
    function drum(parent,z,r,h,inner,mat){
      const s=new T.Shape();s.absarc(0,0,r,0,tau,false);hole(s,0,0,inner);
      return plate(parent,s,0,0,z,h,mat,.007,24);
    }
    function cog(){
      const g=group(),s=new T.Shape();
      // Twelve relieved teeth and six bored lightening holes.
      const relief=[[-.5,.808],[-.37,.808],[-.32,.825],[-.274,.911],[-.169,1.006],[-.135,1.014],[.135,1.014],[.169,1.006],[.274,.911],[.32,.825],[.37,.808]];
      for(let i=0;i<12;i++){
        for(const [f,r] of relief){
          const ang=(i+f)*tau/12;
          if(!i&&f===-.5)s.moveTo(r*Math.cos(ang),r*Math.sin(ang));
          else s.lineTo(r*Math.cos(ang),r*Math.sin(ang));
        }
      }
      s.closePath();hole(s,0,0,.177);
      for(let i=0;i<6;i++){
        const a=tau*i/6+pi/12;hole(s,.49*Math.cos(a),.49*Math.sin(a),.112);
      }
      plate(g,s,0,0,0,.228,'brass',.011,10);
      for(const side of [-1,1]){
        const t=side*.116;
        ring(g,0,0,t,.734,.013,'gold');
        ring(g,0,0,t,.695,.006,'bronze');
        ring(g,0,0,t,.667,.004,'bronze');
        drum(g,side*.137,.303,.055,.177,'bronze');
        drum(g,side*.191,.258,.079,.177,'brass');
        ring(g,0,0,side*.232,.212,.006,'gold');
        for(let i=0;i<6;i++){
          const a=tau*i/6+pi/12;
          ring(g,.49*Math.cos(a),.49*Math.sin(a),t,.126,.008,'bronze');
        }
        cylinder(g,.437,-.253,t,.024,.009,'black','z',12);
      }
      return g;
    }
    function gear(){
      const g=group(),wheel=cog();
      wheel.rotation.y=q;wheel.position.x=.771;g.add(wheel);
      cylinder(g,0,0,0,.151,3.072,'polish','x',36);
      for(const x of [-1.42,-1.32,.381,.472,1.247,1.344]){
        ring(g,x,0,0,.147,.012,'black','x');
      }
      cylinder(g,-.899,0,0,.254,.805,'brass','x');
      cylinder(g,-.981,0,0,.265,.409,'steel','x');
      for(const x of [-1.287,-.737,-.491,1.089]){
        cylinder(g,x,0,0,.291,.099,'bronze','x');
        ring(g,x,0,0,.29,.009,'gold','x');
      }
      cylinder(g,1.206,0,0,.204,.17,'steel','x',6);
      cylinder(g,1.547,0,0,.11,.025,'black','x',24);
      cylinder(g,1.568,0,0,.067,.02,'steel','x',12);
      cylinder(g,-1.546,0,0,.082,.031,'black','x',12);
      for(const side of [-1,1]){
        const y=.74*side;
        add(g,new T.SphereGeometry(.227,24,16),'brass',-.132,y,0);
        cylinder(g,-.132,y,0,.114,.467,'bronze','z');
        for(const x of [-.637,.225])cylinder(g,x,.194*side,0,.081,.629,'bronze','z',18);
        for(const z of [-.271,.271]){
          for(const x of [-.637,.225]){
            const dy=side*.546,dx=-.132-x;
            const rod=rounded(g,(x-.132)/2,side*.467,z,Math.hypot(dx,dy)+.12,.121,.064,.05,'steel',.012);
            rod.rotation.z=Math.atan2(dy,dx);
            cylinder(g,x,.194*side,z*1.205,.084,.058,'brass','z',6);
          }
          cylinder(g,-.132,y,z*1.22,.103,.062,'polish','z',6);
          cylinder(g,-.132,y,z*1.36,.038,.028,'black','z',12);
        }
        cylinder(g,.228,.094*side,0,.172,.349,'steel','y',14);
      }
      return g;
    }
    function lettering(a,s,x,y,h,c,w,font='sans-serif'){
      a.font='bold '+h+'px '+font;a.textAlign='center';a.textBaseline='middle';a.fillStyle=c;a.fillText(s,x,y,w);
    }
    function decal(g,tex,x,y,z,w,h,back=false,lit=true){
      const m=lit?new T.MeshLambertMaterial({map:tex}):new T.MeshBasicMaterial({map:tex});
      const face=add(g,new T.PlaneGeometry(w,h),m,x,y,z);
      if(back)face.rotation.y=pi;
      return face;
    }
    function remote(){
      const g=group(),body=group(g,-.474,-.25,0);
      body.rotation.z=-.144;
      rounded(body,0,0,-.134,.94,2.282,.369,.132,'paint',.048);
      rounded(body,0,0,.035,.968,2.314,.049,.135,'rubber');
      rounded(body,0,0,.181,.946,2.308,.286,.133,'paint',.044);
      rounded(body,0,-.193,.327,.65,1.397,.047,.131,'ebony');
      for(const s of [-1,1])for(const t of [-1,1]){
        bolt(body,.326*s,.997*t,.334,.045,'polish',s*t*.695);
        bolt(body,.326*s,.997*t,-.332,.045,'black',s*.939);
      }
      for(const s of [-1,1]){
        for(let i=0;i<6;i++)box(body,s*.474,-.651+i*.176,.056,.04,.092,.317,'rubber');
      }
      cylinder(body,0,.751,.343,.285,.051,'bronze');
      cylinder(body,0,.751,.4,.233,.121,'ebony');
      cylinder(body,0,.751,.478,.187,.085,'cherry');
      cylinder(body,0,.751,.536,.286,.109,'cherry','z',36,.254);
      ring(body,0,.751,.592,.24,.009,'cherry');
      cylinder(body,0,.751,.591,.258,.024,'cherry','z',32,.281);
      const red=texture(256,256,(a,w,h)=>{
        a.fillStyle='#bf2f1b';a.fillRect(0,0,w,h);
        a.strokeStyle='#f8ce91';a.lineWidth=7;a.beginPath();a.arc(128,128,105,.11,tau-.11);a.stroke();
        lettering(a,'急停',128,128,68,'#f4dab0',176);
      });
      const stopMat=new T.MeshLambertMaterial({map:red});
      add(body,new T.CircleGeometry(.204,32),stopMat,0,.751,.606);
      for(const s of [-1,1]){
        const y=-.184+s*.321;
        cylinder(body,0,y,.38,.252,.079,'steel');
        cylinder(body,0,y,.432,.207,.116,'ebony');
        cylinder(body,0,y,.499,.181,.048,'rubber','z',28,.207);
        for(const x of [-1,1]){
          box(body,x*.059,y+.011*s,.526,.163,.041,.009,'ivory').rotation.z=-x*s*.81;
        }
      }
      const tag=texture(384,148,(a,w,h)=>{
        a.fillStyle='#183538';a.fillRect(0,0,w,h);a.strokeStyle='#e6d9b7';a.lineWidth=5;a.strokeRect(7,7,w-14,h-14);
        lettering(a,'桥 式 行 车',w*.5,h*.51,58,'#eadfbc',w-44);
      });
      decal(body,tag,0,-.771,.354,.475,.177);
      const back=texture(240,360,(a,w,h)=>{
        a.fillStyle='#332c23';a.fillRect(0,0,w,h);
        a.strokeStyle='#bfa37d';a.lineWidth=3;a.strokeRect(5,5,w-10,h-10);
        lettering(a,'控制按钮盒',120,46,29,'#e9d9b3',199);
        for(let i=0;i<5;i++){
          line(a,7,78+50*i,w-7,78+50*i,'#978261',2);
          lettering(a,['操作前检查','不准斜吊','注意限位','严禁超载','用后断电'][i],120,104+50*i,20,'#bcb290',207);
        }
      });
      decal(body,back,0,0,-.322,.589,.887,true);
      cylinder(body,0,1.227,0,.174,.164,'bronze','y',6);
      cylinder(body,0,1.42,0,.094,.319,'rubber','y',16,.147);
      for(let i=0;i<5;i++)cylinder(body,0,1.327+i*.06,0,.153-i*.009,.032,'black','y',16);
      tube(body,[[0,1.567,0],[.04,1.861,.02],[.342,2.027,.023],[.68,1.949,-.052],[1.168,1.531,-.19],[1.264,.909,-.18],[1.179,.295,.01],[1.188,.099,.017]],.075,'rubber',49);
      const plug=group(body,1.188,.138,.018);
      cylinder(plug,0,-.051,0,.102,.183,'ebony','y',12);
      cylinder(plug,0,-.262,0,.17,.279,'rubber','y',12);
      for(let i=0;i<4;i++)ring(plug,0,-.178-i*.059,0,.164,.015,'black','y');
      cylinder(plug,0,-.478,0,.152,.168,'steel','y',28);
      ring(plug,0,-.54,0,.146,.013,'polish','y');
      cylinder(plug,0,-.57,0,.128,.018,'black','y');
      for(let i=0;i<5;i++)cylinder(plug,Math.cos(i*tau/5)*.076,-.633,Math.sin(i*tau/5)*.076,.018,.12,'gold','y',10);
      return g;
    }
    // Oxidised paper stock and uneven stamp impressions. Text is drawn before ageing.
    const serif='"SimSun","Songti SC","Noto Serif CJK SC",serif';
    const ink='"KaiTi","STKaiti","FangSong","Kaiti SC",serif';
    function stock(kraft,draw){
      return texture(768,480,(a,w,h)=>{
        const base=a.createLinearGradient(0,0,w,h);
        base.addColorStop(0,kraft?'#b48148':'#d4bf93');base.addColorStop(.47,kraft?'#dbac72':'#efe0b7');base.addColorStop(1,kraft?'#bd8a52':'#d5c393');
        a.fillStyle=base;a.fillRect(0,0,w,h);
        for(let i=0;i<28;i++){
          const x=rand()*w,y=rand()*h,r=rand()*91+7;
          const stain=a.createRadialGradient(x,y,0,x,y,r);
          stain.addColorStop(0,'#6d291a26');stain.addColorStop(1,'#70471e00');
          a.fillStyle=stain;a.fillRect(x-r,y-r,2*r,2*r);
        }
        draw(a,w,h);
        for(let i=0;i<23000;i++){
          a.fillStyle=rand()<.6?'#2e1e1039':'#fff1b96a';
          a.fillRect(rand()*w,rand()*h,rand()*3,.28+rand()*1.15);
        }
        for(let i=0;i<7;i++){
          a.strokeStyle='rgba(104,58,21,'+(.115-i*.014)+')';a.lineWidth=2.5;a.strokeRect(2*i,2*i,w-4*i,h-4*i);
        }
      });
    }
    function stamp(a,x,y,w,h,caption,size,angle){
      a.save();a.translate(x,y);a.rotate(angle);
      const red='#a6291c';a.strokeStyle=red;a.lineWidth=6;
      a.strokeRect(-w/2,-h/2,w,h);a.lineWidth=2;a.strokeRect(-w/2+7,-h/2+7,w-14,h-14);
      lettering(a,caption,0,1,size,red,w-26);a.restore();
    }
    function card(){
      const g=group();
      const w=2.94,h=1.84,b=.009;
      box(g,0,0,0,w,h,b,'card');
      const front=stock(false,(a,w,h)=>{
        const blue='#304f50',dark='#223235',printed='#405752';
        lettering(a,'临江机修总厂',253,68,59,blue,398,serif);
        lettering(a,'职工考勤卡',602,70,40,printed,220,serif);
        line(a,46,120,w-46,120,blue,5);
        line(a,46,130,w-46,130,blue,2);
        lettering(a,'姓 名',134,214,40,printed,125,serif);
        lettering(a,'陆守川',361,205,84,dark,284,ink);
        line(a,60,268,w-60,268,printed,2);
        lettering(a,'七月十七日',609,190,33,printed,171,serif);lettering(a,'夜　班',609,234,31,printed,142,serif);
        for(let j=0;j<2;j++){
          const y=348+72*j;
          line(a,53,y,w-48,y,'#6f7a66',2);
        }
        line(a,181,268,181,420,'#6f7a66',2);
        lettering(a,'出 勤',116,309,29,printed,99,serif);
        lettering(a,'签 注',116,385,29,printed,99,serif);
        stamp(a,446,350,482,112,'23:45  下班',74,-.066);
        for(let i=0;i<2;i++)for(let j=0;j<12;j++){
          a.beginPath();a.arc(i?w-22:22,22+j*39.4,8,0,tau);a.fillStyle='#5f553e';a.fill();
        }
      });
      const back=stock(false,(a,w,h)=>{
        for(let j=0;j<6;j++)line(a,58,83+j*67,w-58,83+j*67,'#897e6457',2);
        a.save();a.translate(84,256);a.rotate(-.092);
        const chars='小满，等我回家';
        [...chars].forEach((s,i)=>{
          a.save();a.translate(i*87+40,Math.sin(i*2.07)*6);a.rotate(.08*Math.cos(i*1.58));
          lettering(a,s,0,0,91,'#273237',89,ink);a.restore();
        });
        a.restore();
        line(a,384,2,384,h,'#71533230',5);line(a,387,0,387,h,'#fff2ad61',3);
        for(let i=0;i<2;i++)for(let j=0;j<12;j++){
          a.beginPath();a.arc(i?w-22:22,22+j*39.4,8,0,tau);a.fillStyle='#5f553e';a.fill();
        }
      });
      decal(g,front,0,0,b*.56,w,h,false,false);decal(g,back,0,0,-b*.56,w,h,true,false);
      return g;
    }
    function list(){
      const g=group(),w=2.94,h=1.84;
      const cover=stock(true,(a,w,h)=>{
        const dark='#3b2b1d';
        a.strokeStyle='#6a4c34';a.lineWidth=3;a.strokeRect(32,30,w-64,h-60);
        lettering(a,'临江机修总厂',244,97,44,dark,342,serif);
        line(a,65,145,w-74,145,dark,4);line(a,65,156,w-74,156,dark,2);
        lettering(a,'职工工时档案',380,232,76,dark,550,serif);
        line(a,66,314,w-64,314,dark,3);
        lettering(a,'保管单位',156,369,34,dark,166,serif);
        lettering(a,'劳动工资科',387,368,41,dark,231,ink);
        stamp(a,624,350,175,106,'封 存',55,-.24);
      });
      const backing=stock(true,(a,w,h)=>{
        for(const side of [-1,1]){
          const x=side<0?0:w;
          line(a,x,0,384,325,'#69482766',5);
          line(a,x,h,384,174,'#69482766',4);
        }
        line(a,0,151,w,151,'#72452062',4);
      });
      rounded(g,0,0,0,w,h,.108,.039,'kraft',.016);
      decal(g,cover,0,0,.056,w-.018,h-.018,false,false);decal(g,backing,0,0,-.056,w-.018,h-.018,true,false);
      const flap=new T.Shape();
      flap.moveTo(-1.453,.897);flap.lineTo(1.453,.897);flap.lineTo(1.453,.57);
      flap.lineTo(1.118,.284);flap.lineTo(-1.118,.284);flap.lineTo(-1.453,.57);flap.closePath();
      plate(g,flap,0,0,-.079,.035,'kraft',.005,4);
      for(const y of [.425,-.273]){
        cylinder(g,0,y,-.102,.166,.045,'edge');
        cylinder(g,0,y,-.129,.154,.022,'kraft');
        ring(g,0,y,-.141,.064,.015,'bronze');
        cylinder(g,0,y,-.143,.042,.011,'black','z',14);
      }
      for(const i of [-1,1]){
        tube(g,[[.158*i,.43,-.119],[0,.595,-.113],[-.17*i,.41,-.108],[0,.068,-.159],[.171*i,-.268,-.119],[0,-.446,-.103],[-.168*i,-.257,-.119]],.018,'thread',42);
      }
      tube(g,[[.041,.113,-.149],[-.053,.113,-.186],[.009,.038,-.198],[.049,.136,-.146],[-.345,-.174,-.119],[-.306,-.298,-.105]],.019,'thread',26);
      tube(g,[[.027,.045,-.167],[.238,-.131,-.126],[.48,-.185,-.094]],.018,'thread',16);
      return g;
    }
    let stop=()=>{},sequence=0;
    const options={
      cog:[cog,'十二齿黄铜轮',.25,-.54,.06,1.007],
      gear:[gear,'调速器总成',.17,-.8,.15,1.12],
      remote:[remote,'桥吊手柄',.15,-.38,-.06,1.65],
      card:[card,'考勤卡',.012,-.095,.046,.94],
      list:[list,'工时档案袋',-.044,-.13,-.036,.94]
    };
    function prepare(id) {
      if(cache.has(id))return cache.get(id);
      const m=options[id][0]();
      const cent=new T.Box3().setFromObject(m,true).getCenter(new V());
      m.position.sub(cent);m.updateMatrixWorld(true);
      // Corner samples keep long shafts and plugs inside the viewport if rolled.
      const points=[];
      m.traverse(part=>{
        if(!part.isMesh)return;
        const geo=part.geometry;
        if(!geo.boundingBox)geo.computeBoundingBox();
        const {min,max}=geo.boundingBox;
        for(const x of [min.x,max.x])for(const y of [min.y,max.y])for(const z of [min.z,max.z]){
          points.push(new V(x,y,z).applyMatrix4(part.matrixWorld));
        }
      });
      const item={m,points};cache.set(id,item);return item;
    }
    function inspect(div,id,reverse=false){
      if(!Object.hasOwn(options,id))return;
      stop();
      const token=++sequence;
      const paper=id==='card'||id==='list';
      const [,name,pitch,yaw,roll,nominal]=options[id];
      const {m,points}=prepare(id);pose.clear();pose.add(m);
      pose.rotation.set(pitch,reverse?pi+yaw:yaw,roll,'XYZ');
      canvas.setAttribute('aria-label',name+'，拖动旋转'+(paper?'，轻点翻面':''));
      div.replaceChildren(canvas);
      const dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1));
      renderer.setPixelRatio(dpr);
      let w=0,h=0,frame=0,last=0,drag=null,turn=null,resume=performance.now()+(paper?3500:800),dirty=true;
      const v=new V(),dyaw=new T.Quaternion(),dpitch=new T.Quaternion();
      const yaxis=new V(0,1,0),xaxis=new V(1,0,0);
      const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      function down(e){
        if(drag||e.button!==0)return;
        e.stopPropagation();e.preventDefault();turn=null;
        drag={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0};
        try{canvas.setPointerCapture(e.pointerId)}catch{}
        canvas.style.cursor='grabbing';
      }
      function move(e){
        if(!drag||e.pointerId!==drag.id)return;
        e.stopPropagation();e.preventDefault();
        const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
        drag.distance+=Math.hypot(dx,dy);drag.x=e.clientX;drag.y=e.clientY;
        dyaw.setFromAxisAngle(yaxis,dx*pi/Math.max(84,w*.75));
        dpitch.setFromAxisAngle(xaxis,dy*pi/Math.max(72,h*.92));
        pose.quaternion.premultiply(dyaw).premultiply(dpitch).normalize();dirty=true;
      }
      function up(e) {
        if(!drag||e.pointerId!==drag.id)return;
        e.stopPropagation();
        const now=performance.now();
        if(paper && drag.distance<5 && e.type==='pointerup'){
          const front=v.set(0,0,1).applyQuaternion(pose.quaternion).z>0;
          window.Sfx?.sample(id==='list'?'paper_fold':'card',{gain:.37,group:'paper',echo:.2});
          turn={from:pose.quaternion.clone(),to:new T.Quaternion().setFromEuler(new T.Euler(0,front?pi:0,.022)),begin:now};
        }
        drag=null;resume=now+(paper?5000:2300);canvas.style.cursor='grab';
      }
      const events={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up};
      for(const [type,fn] of Object.entries(events))canvas.addEventListener(type,fn);
      function draw(now) {
        if(sequence!==token)return;
        if(!div.isConnected||canvas.parentNode!==div){cleanup();return}
        frame=requestAnimationFrame(draw);
        if(document.hidden||now-last<29&&!dirty&&!turn)return;
        const dt=last?Math.min(.066,(now-last)/1000):0;last=now;
        if(!div.clientWidth||!div.clientHeight)return;
        if(w!==div.clientWidth||h!==div.clientHeight){
          w=div.clientWidth;h=div.clientHeight;
          renderer.setSize(w,h,false);dirty=true;
        }
        if(turn){
          const f=reduced?1:Math.min(1,(now-turn.begin)/405);
          pose.quaternion.slerpQuaternions(turn.from,turn.to,f*f*(3-2*f));dirty=true;
          if(f===1)turn=null;
        } else if(!drag&&!reduced&&now>resume) {
          pose.quaternion.premultiply(dyaw.setFromAxisAngle(yaxis,dt*(paper?.157:.286)));dirty=true;
        }
        if(!dirty)return;dirty=false;
        let span=nominal;
        for(const pt of points){
          v.copy(pt).applyQuaternion(pose.quaternion);
          span=Math.max(span,Math.abs(v.x)*h/w,Math.abs(v.y));
        }
        // The full square of a round wheel overestimates the silhouette when tilted.
        if(id==='cog')span=Math.max(1.04,1.04*h/w);
        span*=1.094;
        camera.left=-(camera.right=span*w/h);camera.bottom=-(camera.top=span);
        camera.updateProjectionMatrix();renderer.render(scene,camera);
      }
      function cleanup(){
        if(sequence!==token)return;
        ++sequence;cancelAnimationFrame(frame);
        for(const [type,fn] of Object.entries(events))canvas.removeEventListener(type,fn);
        canvas.style.cursor='grab';stop=()=>{};pose.clear();
      }
      stop=cleanup;
      frame=requestAnimationFrame(draw);
      return cleanup;
    }
    return inspect;
  }
  window.inspect3D=function inspect3D(div,id,reverse=false){
    if(!engine)engine=studio(window.THREE);
    return engine(div,id,reverse);
  };
})();

;

/* story.js */
const ROOMS={gate:['00','传达室'],hall:['A','总装车间'],shop:['01','机修间'],office:['02','调度室'],pump:['03','水泵房'],archive:['04','档案库'],tunnel:['05','检修涵洞'],out:['06','江防信号楼'],dock:['07','北门栈桥']};
const DOCS={
 dispatchSlip:['下班卡与北门签出单','传达室 · 考勤钟下的抽屉','昨晚 23:45 的下班栏本来是空的。23:52，爸在北门签字出航。','陆小满　记'],
 suit:['口袋里的奖状','门房 · 工作服','外套里有张褪了色的小学奖状。上面写着我的名字。<br>「小时候，隔两条巷子，我就知道是他回来了。」','陆小满　记'],
 notice:['汛期交班通知','门房 · 油印件','七月十七日　夜班<br>江堤加固，正门封闭。滞留人员请由北门栈桥撤离。<br>考勤钟停走。补打夜班卡时，请将钟拨到<b>午夜零点前一刻</b>，拨杆推到<b>下班</b>，压卡放行。请取走下方抽屉内的存根。<br>临时工另册登记，切勿漏报。','临江机修总厂　保卫科'],
 bike:['后座上的红布条','门房 · 私人物品','父亲这辆车，左脚蹬子使劲一踩就响。小学六年，我每天都能在巷口听见他回来。<br>后座夹着半截红布。那是他给我做风筝时，剪剩下的料子。布上沾了江泥，还是湿的。<br>「小时候，隔两条巷子，我就知道是他回来了。」','陆小满　记'],
 shopnote:['调速器装配草图','机修间 · 工作桌','交给检修班的小师傅<br>最小的那枚齿轮先放在桌上，别弄丢。试车台上，轮子越大，转得越慢。每根轴的<b>齿数 × 每分钟转数</b>都一样。调好以后把总成送去总装车间南头，备用机组还等着用。<br>小满又打电话来催了。今晚可得早点走。','检修班　陆守川'],
 ledger:['调度日志 · 十七日','调度室 · 防汛值班簿','22 时 10 分　夜航航线临时变更，出厂后先沿<b>西堤</b>，见<b>水塔</b>再按涵洞水尺处的附图行船。<br>23 时 20 分　陆守川领走<b>十二件救生衣</b>。另一本名册上记着临时来卸货的师傅。<br><b>23 时 46 分</b>　厂部来电。让我把临时工那一页撕掉。<br>天亮补记　北门送来的签出单，门房那一联我锁进考勤钟底下了。已用电台告知陆师傅。','值班调度　方萍'],
 rota:['消失的一行','调度室 · 出勤黑板','黑板上只剩爸一个人的名字。把手电侧过来，底下那行擦掉的字又浮了出来。<br>「临时装卸　夜班　壹拾壹人」<br>十一位师傅，加上爸。十二个人。<br>边上写着临工工时袋的归档规矩。<b>先姓氏，再人数，最后是去向。</b>','抄录　七月十八日'],
 chart:['雾航图 · 下半幅','检修涵洞 · 水尺旁','过塔以后，不要去北桥。先贴<b>沙洲</b>南侧，再认准<b>红灯</b>出港。前半幅交调度室存留。<br>纸背多了行铅笔字。<br>「江心泵站旧呼号，<b>一短，两长</b>。小满小时候，每回我晚归，她都这样敲门。」','江运十二号　驾驶班'],
 toolbox:['后勤领料联','总装车间 · 工具车','领用人　陆守川<br>棉纱十二条，铁皮饭盒十二只，备用手柄一具。<br>备注　今夜试车，台架在西南角机修间。<b>桥吊手柄送去了泵房背后的涵洞检修</b>，退水后再取。','仓储科　存根'],
 helmet:['水泵值班簿','水泵房 · 机座旁','停电后，二号涵洞全部进水。先到总装车间恢复供电，再去<b>调度室把两道波形调到重合</b>，远动指示灯亮了，泵组才接受指令。<br>下面的字被水泡过。<br>「对面还有光。泵房里能听见敲铁管的声音。」','水工组　交接'],
 logbook:['背面的航次记录','档案库 · 红色工时袋','北门夜航签出单　第一联　／　调度存档<br>七月十七日　<b>23 时 52 分</b><br>目的地　<b>江心泵站</b>。领班　<b>陆守川</b>。<br>十七号小艇分两批运送临时工。折返时缆绳断了，十二号渡船仍在北门。<br>「有人把这张回执塞进工时袋。最底下夹着一张电话网图，档案柜旁有三根传声管。」','航运班　值班存根'],
 lightnote:['应答灯译码卡','江防信号楼 · 通信桌','江面有雾，必须把<b>接收台的旧呼号</b>放在求援信号前面，连发七拍。<br>泵站的旧呼号在检修涵洞那张雾航图背面。<br>人员受困的尾码为<b>短、长、短、短</b>。对岸若收到，回灯两次。','江防联络处'],
 ferry:['船工的搪瓷杯','北门栈桥 · 绞盘边','杯底刻着一个「方」字。里面还压着一颗白兔奶糖。<br>「小满，昨晚那十一个装卸工都是临时来帮忙的，没工号。有人把他们的名字从黑板上擦了。我把他们按过手印的工时袋藏在档案库，别让他们白等。」','方萍　留'],
 radioMsg:['调度录音 · 断续','调度室 · 接通以后','「……泵站靠岸这一面塌了，船靠不过来。陆师傅还在照看那十一个人。有一个烧得厉害……喂？工厂那边，谁能听见？」<br>电台里静了一会儿。<br>「如果是小满，把门口那盏灯打开。」','自动录音　节选'],
 echoMsg:['隔江的回音','档案库 · 传声管','最后一声落下去，管道里静了很久。<br>「小满？我听出来了。你小时候也总把最后一拍敲重。」<br>我把耳朵紧紧贴上冰凉的铜管。<br>「爸，你别动。我去开灯。」','陆小满　记']
};
const INVENTORY={
 card:['下班卡','背后是爸的字。「小满，等我回家。」那格原来是空的。昨晚十一点四十五的红印，是我刚刚替他补上的。'],
 cog:['十二齿小轮','从机修桌找到的黄铜轮。齿尖磨得很亮，可以装入同一间屋里的试车台。'],
 gear:['调速器总成','三根轴都已校准。总装车间南侧，柴油机旁的备用发电机正缺它。'],
 remote:['桥吊手柄','手柄上沾着江泥。总装车间东侧的黄色操纵台，插口正好相配。'],
 list:['工时档案袋','同样的签名，同样的 23:52。考勤钟里的第二联，和这张出航存根对上了。爸的手印下面，十一位师傅的名字，一个也不少。我要把这页纸交给搜救队。']
};

const ENDINGS=[
 ['独自过江','渡船撞上轮胎护舷的时候，雨停了。我把那张考勤卡递给接船的人。','他摊开值班表，问那十一个师傅都叫什么。我只知道爸的名字。','很久以后，每到雨夜，我还会听到门外一短两长的敲门声。'],
 ['名册之外','天亮前，我把带着十二个指印的工时袋交到了江防值班室。','搜救队长划掉了通告上的「一人」，重新写下十二。两艘搜救船一前一后驶进雾里。','父亲，我终于让他们知道你们都在那里。可这一次，换成我在岸上等。'],
 ["十二盏灯","天亮时，那十一个被擦掉的名字，和爸的名字一起写进了获救名册。","快到家了，爸在我手背上轻轻敲了三下。一短，两长。","我也敲了回去，故意把最后一拍敲得很重。"]
];

;

/* river.js */
/* 开场。远处信号灯和水面的应答同父亲回家的敲门声。 */
(()=>{
 const title=document.getElementById('title'),c=document.getElementById('riverWeather'),g=c.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let w,h,sx,sy,sw,sh,raf=0,last=0,dt=0,drops=[],rain=[],pointerAt=0;
 function resize(){
   w=innerWidth;h=innerHeight;
   // Water and phone remain within the safe area on ultrawide screens.
   sw=Math.max(w,h*1.52);sh=Math.max(h,sw*.515);
   sx=(w-sw)*.497;sy=(h-sh)*.46;
   for (const [key,size] of Object.entries({pw:sw,ph:sh,px:sx,py:sy})) title.style.setProperty('--'+key,size+'px');
   const scale=Math.min(1.5,window.devicePixelRatio||1,2100/w);
   c.width=Math.round(w*scale);c.height=Math.round(h*scale);g.setTransform(scale,0,0,scale,0,0);
   drops=[];rain=Array.from({length:Math.round(90*scale)},()=>[Math.random()*w,Math.random()*h,Math.random()]);
 }
 function pulse(sec){
   const t=sec%6.8;
   return Math.max(...[[0,.23],[.55,1.26],[1.61,2.32]].map(([a,b])=>Math.max(0,Math.min(1,(t-a)*13,(b-t)*7))));
 }
 function ring(x,y,r){if(y<sy+sh*.762&&x>sx+sw*.521&&x<sx+sw*.72)return;drops.push({x,y,r,t:0});if(drops.length>25)drops.shift()}
 function draw(t){
   raf=0;if(title.hidden||document.hidden||reduced.matches){g.clearRect(0,0,w,h);return}
   raf=requestAnimationFrame(draw);if(t-last<33)return;
   dt=Math.min(.083,(t-last)*.001);last=t;
   const at=t*.001,u=pulse(at),x=sx+sw*.824,y=sy+sh*.433,base=sy+sh*.632;
   g.clearRect(0,0,w,h);
   if(u>0){
     const r=sh*.064,grad=g.createRadialGradient(x,y,0,x,y,r);
     grad.addColorStop(0,'rgba(255,240,162,'+u+')');grad.addColorStop(.15,'rgba(255,93,23,'+.57*u+')');grad.addColorStop(1,'rgba(255,30,0,0)');
     g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
     for(let i=0;i<24;i++){
       const d=i/24;
       g.fillStyle='rgba(255,131,42,'+(u*(1-d)*.41*Math.abs(Math.sin(i*16+at*3)))+')';
       g.fillRect(x+(Math.sin(i*33+at*1.8)*.012-.006)*d*w-1.5,base+d*sh*.26,3+sw*.017*d,sh*.0028);
     }
   }
   g.strokeStyle='#d2edfa';g.lineWidth=1;
   for(const p of rain){
     const len=h*(.008+.027*p[2]);p[1]+=dt*h*(.44+1.6*p[2]);p[0]-=.2*dt*h;
     if(p[1]>h+len){p[1]=-len;p[0]=Math.random()*w*1.18}
     g.globalAlpha=.025+p[2]*.1;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+len*.19,p[1]-len);g.stroke()
   }
   if(Math.random()<dt*8.5)ring(Math.random()*w,base+Math.random()*(h-base),w*(.01+Math.random()*.035));
   if((at%3.62)<dt)ring(sx+sw*.58,sy+sh*.771,sh*.32);
   for(const p of drops){
     p.t+=dt*.74;const r=p.r*Math.pow(p.t,.74);
     g.globalAlpha=.46*Math.pow(1-p.t,2);g.beginPath();g.ellipse(p.x,p.y,r,r*.108,0,0,Math.PI*2);g.stroke();
     if(p.t>.18){g.globalAlpha*=.7;g.beginPath();g.ellipse(p.x,p.y,r*.72,r*.074,0,0,Math.PI*2);g.stroke()}
   }
   g.globalAlpha=1;drops=drops.filter(p=>p.t<.9)
 }
 function wake(){if(!raf&&!title.hidden&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(draw)}
 title.addEventListener('pointermove',e=>{if(e.clientY>sy+.65*sh&&e.timeStamp-pointerAt>245){ring(e.clientX,e.clientY,h*.105);pointerAt=e.timeStamp}});
 addEventListener('resize',resize);document.addEventListener('visibilitychange',wake);
 new MutationObserver(wake).observe(title,{attributes:true,attributeFilter:['hidden']});
 reduced.addEventListener?.('change',wake);resize();wake()
})();

;

/* questions.js */
/* 离线语文题库。grade 为年级，answer 对应 choices 从 0 开始的下标。 */
window.TideQuestions = [
  {"grade":1,"q":"“山”怎么读？","choices":["shǎn","sān","shān"],"answer":2,"why":"山坡的“山”读第一声，开头是 sh。"},
  {"grade":1,"q":"“水”怎么读？","choices":["shuǐ","shuì","suǐ"],"answer":0,"why":"喝水的“水”读第三声，睡觉的“睡”才读 shuì。"},
  {"grade":1,"q":"“月”怎么读？","choices":["yún","yuán","yuè"],"answer":2,"why":"月亮的“月”读 yuè，读时声音往下落。"},
  {"grade":1,"q":"“风”怎么读？","choices":["fèng","fēng","fēn"],"answer":1,"why":"风筝的“风”读第一声，韵母是 eng。"},
  {"grade":1,"q":"“下雨”的“雨”怎么读？","choices":["yú","yǔ","yù"],"answer":1,"why":"雨点的“雨”读第三声，小鱼的“鱼”读第二声。"},
  {"grade":1,"q":"哪个字读 mǎ？","choices":["马","妈","米"],"answer":0,"why":"一匹马的“马”读第三声。妈妈的“妈”读第一声。"},
  {"grade":1,"q":"哪个字读 rì？","choices":["田","目","日"],"answer":2,"why":"日出啦，太阳出来啦。“日”读 rì。"},
  {"grade":1,"q":"哪个字读 huā？","choices":["话","花","画"],"answer":1,"why":"花朵的“花”读第一声，画和话都读第四声。"},
  {"grade":1,"q":"哪个字读 míng？","choices":["鸟","明","门"],"answer":1,"why":"日和月合成“明”，读 míng。"},
  {"grade":1,"q":"哪个音节读第二声？","choices":["hé","hē","hè"],"answer":0,"why":"第二声的调号像上坡，声音往上扬。"},
  {"grade":1,"q":"“一”加一笔，能写成哪个字？","choices":["土","十","三"],"answer":1,"why":"在一横中间加一竖，就写成了“十”。"},
  {"grade":1,"q":"“口”里加一横，变成哪个字？","choices":["日","田","目"],"answer":0,"why":"“口”里加一横是“日”，加两横是“目”。"},
  {"grade":1,"q":"“木”右上方加一点，变成哪个字？","choices":["米","本","术"],"answer":2,"why":"“术”比“木”多一点，点在右上方。"},
  {"grade":1,"q":"两个“木”左右排，是什么字？","choices":["林","森","休"],"answer":0,"why":"一个木，两木林，三个木才是森。"},
  {"grade":1,"q":"哪个字有三点水？","choices":["江","雨","工"],"answer":0,"why":"“江”的左边有三滴水，右边是“工”。"},
  {"grade":1,"q":"哪个字有口字旁？","choices":["跑","拍","吃"],"answer":2,"why":"吃饭要用嘴，所以“吃”的左边是“口”。"},
  {"grade":1,"q":"“人”字有几笔？","choices":["一笔","三笔","两笔"],"answer":2,"why":"先写一撇，再写一捺，合起来两笔。"},
  {"grade":1,"q":"“山”的第一笔是什么？","choices":["撇","竖","横"],"answer":1,"why":"写“山”先从中间高高的一竖开始。"},
  {"grade":1,"q":"“上”的反义词是哪个字？","choices":["下","高","中"],"answer":0,"why":"抬头向上看，低头向下看。上下方向相反。"},
  {"grade":1,"q":"“开”的反义词是哪个字？","choices":["灯","关","门"],"answer":1,"why":"开门和关门，两个动作正好相反。"},
  {"grade":1,"q":"“长长的尾巴”中，“长”的反义词是？","choices":["细","白","短"],"answer":2,"why":"比一比长度，长的反面是短。"},
  {"grade":1,"q":"“小手很热”，“热”的反义词是？","choices":["红","冷","大"],"answer":1,"why":"冬天手冷，烤一烤就热了。"},
  {"grade":1,"q":"哪个词说的是时间？","choices":["月亮","晚上","星星"],"answer":1,"why":"晚上是一天中的一段时间。月亮和星星在天上。"},
  {"grade":1,"q":"一（　）鱼在水里游。","choices":["条","座","本"],"answer":0,"why":"鱼的身体长长的，数鱼常用“条”。"},
  {"grade":1,"q":"我有一（　）书。","choices":["朵","只","本"],"answer":2,"why":"一本书，两本书，数书用“本”。"},
  {"grade":1,"q":"江上有一（　）小船。","choices":["艘","棵","头"],"answer":0,"why":"“艘”读 sōu。数船可以说一艘、两艘。"},
  {"grade":1,"q":"奶奶种了一（　）小树。","choices":["颗","张","棵"],"answer":2,"why":"数树木用木字旁的“棵”，数星星用“颗”。"},
  {"grade":1,"q":"桌上有一（　）台灯。","choices":["盏","所","匹"],"answer":0,"why":"量词“盏”读 zhǎn，一盏灯照亮书桌。"},
  {"grade":1,"q":"小鸟在天上（　）。","choices":["飞","写","游"],"answer":0,"why":"小鸟张开翅膀，就能在天上飞。"},
  {"grade":1,"q":"下雨啦，出门要（　）伞。","choices":["戴","穿","打"],"answer":2,"why":"下雨时可以打伞，也可以穿雨衣、戴雨帽。"},
  {"grade":1,"q":"小猫怎么叫？","choices":["喵喵","汪汪","咩咩"],"answer":0,"why":"小猫喵喵叫，小狗汪汪叫，小羊咩咩叫。"},
  {"grade":1,"q":"哪一个是颜色？","choices":["天空","蓝色","大海"],"answer":1,"why":"天空和大海都可能是蓝色的。"},
  {"grade":1,"q":"哪一个是水果？","choices":["小米","白菜","苹果"],"answer":2,"why":"苹果长在果树上，可以洗干净后吃。"},
  {"grade":1,"q":"“你几岁了”后面用什么标点？","choices":["。","！","？"],"answer":2,"why":"在问别人多大了，句末用问号。"},
  {"grade":1,"q":"平静地说“我叫小雨”，句末用什么？","choices":["，","。","？"],"answer":1,"why":"说完一句平常的话，可以画个小圆圈当句号。"},
  {"grade":1,"q":"“爸爸在看报。”谁在看报？","choices":["我","妈妈","爸爸"],"answer":2,"why":"看报的人写在句子开头，是爸爸。"},
  {"grade":1,"q":"“小鸭在河里游。”小鸭在哪儿？","choices":["河里","树上","草地上"],"answer":0,"why":"找一找“在”字后面的词，就能找到地点。"},
  {"grade":1,"q":"“姐姐把花送给妈妈。”谁收到了花？","choices":["姐姐","妈妈","妹妹"],"answer":1,"why":"“送给”后面写的是收花的人。"},
  {"grade":1,"q":"“先洗手，再吃饭。”先做什么？","choices":["吃饭","洗手","洗碗"],"answer":1,"why":"看到“先”就知道，洗手排在吃饭前。"},
  {"grade":2,"q":"“孩子长高了”中的“长”怎么读？","choices":["zhàng","cháng","zhǎng"],"answer":2,"why":"这里是说个子长高，和“成长”的“长”读音一样。"},
  {"grade":2,"q":"“我还书了”中的“还”怎么读？","choices":["hàn","huán","hái"],"answer":1,"why":"把借来的书送回去叫归还，读 huán。"},
  {"grade":2,"q":"“快乐”中的“乐”怎么读？","choices":["lè","yuè","lé"],"answer":0,"why":"快乐的“乐”读 lè，音乐的“乐”读 yuè。"},
  {"grade":2,"q":"“一行大雁”中的“行”怎么读？","choices":["hàng","háng","xíng"],"answer":1,"why":"大雁排成一行，就是排成一排，读 háng。"},
  {"grade":2,"q":"“大雪”中“雪”的韵母是什么？","choices":["ei","ie","üe"],"answer":2,"why":"ü 遇到 x 要省掉两点，韵母仍然是 üe。"},
  {"grade":2,"q":"按音序查“鸟 niǎo”，先查哪个字母？","choices":["I","A","N"],"answer":2,"why":"取拼音的第一个字母 n，变成大写就是 N。"},
  {"grade":2,"q":"“海”左边的部首是什么？","choices":["氵","冫","每"],"answer":0,"why":"“海”左边有三点，和“河、江”一样是三点水。"},
  {"grade":2,"q":"“晴、睛、清”三个字都有哪一部分？","choices":["日","目","青"],"answer":2,"why":"它们的左边各不相同，右边都有一个“青”。"},
  {"grade":2,"q":"哪个字的偏旁告诉我们它跟手的动作有关？","choices":["唱","拉","跑"],"answer":1,"why":"“拉”有提手旁，拉门要用到手。"},
  {"grade":2,"q":"“闻”字是什么结构？","choices":["上下","半包围","左右"],"answer":1,"why":"门字框从上、左、右三面包住了“耳”。"},
  {"grade":2,"q":"雨停了，天放（　）了。","choices":["睛","情","晴"],"answer":2,"why":"天晴能看见太阳，记住日字旁。"},
  {"grade":2,"q":"我的眼（　）亮晶晶。","choices":["晴","精","睛"],"answer":2,"why":"眼睛用来看东西，所以“睛”有目字旁。"},
  {"grade":2,"q":"弟弟口（　）了，想喝水。","choices":["渴","喝","河"],"answer":0,"why":"口渴时需要水，用三点水的“渴”。"},
  {"grade":2,"q":"上课（　）响了，快进教室。","choices":["铃","邻","岭"],"answer":0,"why":"铃常用金属做，所以“铃”有金字旁。"},
  {"grade":2,"q":"一（　）小星星在闪。","choices":["辆","棵","颗"],"answer":2,"why":"一颗星星，一棵树。星星不用木字旁。"},
  {"grade":2,"q":"这（　）石桥连着两岸。","choices":["座","做","坐"],"answer":0,"why":"“座”可以用来数桥和山，“坐”是动作。"},
  {"grade":2,"q":"我给小树（　）水。","choices":["浇","绕","烧"],"answer":0,"why":"从水壶里把水洒到树根上，叫浇水。"},
  {"grade":2,"q":"草地上开满了（　）的野花。","choices":["一心一意","四面八方","五颜六色"],"answer":2,"why":"野花有好多颜色，用“五颜六色”来形容。"},
  {"grade":2,"q":"小溪（　）地流，像在唱歌。","choices":["轰隆隆","哗啦啦","喵喵喵"],"answer":1,"why":"流水常发出哗啦啦的声音，打雷才常说轰隆隆。"},
  {"grade":2,"q":"“仔细看”中的“仔细”和哪个词意思最接近？","choices":["认真","马虎","飞快"],"answer":0,"why":"仔细看就是认真地看，连小地方也不漏掉。"},
  {"grade":2,"q":"“突然下起雨来。”哪个词能换掉“突然”？","choices":["经常","一直","忽然"],"answer":2,"why":"突然和忽然都表示事情发生得很快，没料到。"},
  {"grade":2,"q":"“大家很安静。”哪个词和“安静”意思相反？","choices":["宁静","吵闹","平静"],"answer":1,"why":"吵闹时声音又多又响，和安静正好相反。"},
  {"grade":2,"q":"“窄”的反义词是哪个字？","choices":["宽","长","远"],"answer":0,"why":"路的两边相隔得近叫窄，相隔得远叫宽。"},
  {"grade":2,"q":"按“红红火火”的样子，选一个词。","choices":["火红火红","亮晶晶","高高兴兴"],"answer":2,"why":"前一个字连用两次，后一个字也连用两次。"},
  {"grade":2,"q":"按“雪白雪白”的样子，选一个词。","choices":["绿油油","金黄金黄","明明白白"],"answer":1,"why":"先说“金黄”，再把这两个字原样说一遍。"},
  {"grade":2,"q":"补全成语“一（　）一意”。","choices":["目","心","手"],"answer":1,"why":"做事时心思集中，就叫一心一意。"},
  {"grade":2,"q":"补全成语“四（　）八方”。","choices":["面","只","边"],"answer":0,"why":"四面八方指周围各个方向。"},
  {"grade":2,"q":"“床前明月光”的下一句是什么？","choices":["举头望明月","疑是地上霜","低头思故乡"],"answer":1,"why":"《静夜思》里，李白先把地上的月光看成了霜。"},
  {"grade":2,"q":"“春眠不觉晓，处处闻啼（　）。”","choices":["雨","鸟","风"],"answer":1,"why":"《春晓》写春天早晨到处能听到鸟叫声。"},
  {"grade":2,"q":"“白日依山尽，黄河入海流。”哪条河流向海？","choices":["黄河","小河","长江"],"answer":0,"why":"后半句的前两个字就告诉了我们河的名字。"},
  {"grade":2,"q":"哪个句子是在打比方？","choices":["弯月像小船。","我抬头看月亮。","弯月出来了。"],"answer":0,"why":"弯月和小船形状相似，可以用小船来比月亮。"},
  {"grade":2,"q":"“风把树叶吹走了。”换个说法，意思不变。","choices":["风被树叶吹走了。","树叶把风吹走了。","树叶被风吹走了。"],"answer":2,"why":"是风在吹，被吹走的是树叶。"},
  {"grade":2,"q":"哪一句既写了谁，又写了她在做什么？","choices":["奶奶在织围巾。","奶奶的围巾。","一条红围巾。"],"answer":0,"why":"“奶奶”告诉我们是谁，“织围巾”写了她的动作。"},
  {"grade":2,"q":"“多美的晚霞呀”表达强烈的赞美，句末用什么？","choices":["？","！","，"],"answer":1,"why":"赞美的语气很强，句末用感叹号。"},
  {"grade":2,"q":"要借同桌的尺子，怎么说更有礼貌？","choices":["快把尺子给我！","请借我用一下，好吗？","我就要你的尺子！"],"answer":1,"why":"说“请”，再问一句“好吗”，给对方选择的机会。"},
  {"grade":2,"q":"“妹妹追着蝴蝶，她笑了。”谁笑了？","choices":["哥哥","妈妈","妹妹"],"answer":2,"why":"这里的“她”指前面追蝴蝶的妹妹。"},
  {"grade":2,"q":"“雨停后，我才出门。”哪件事先发生？","choices":["到家","雨停","出门"],"answer":1,"why":"“雨停后”说明出门时雨已经停了。"},
  {"grade":2,"q":"“小猫躲在椅子底下。”往哪儿找小猫？","choices":["椅子旁边","椅子上面","椅子下面"],"answer":2,"why":"“底下”和“下面”在这句话里是一个意思。"},
  {"grade":2,"q":"“岸边的灯一盏接一盏亮了。”灯是怎样亮的？","choices":["先后亮起","同时亮起","一盏也没亮"],"answer":0,"why":"“一盏接一盏”表示一盏亮了，接着另一盏又亮。"},
  {"grade":3,"q":"“弟弟挨着我坐”中的“挨”怎么读？","choices":["ǎi","āi","ái"],"answer":1,"why":"这里的“挨”是靠近的意思，读第一声。"},
  {"grade":3,"q":"“小船停在港湾”中，“港”的读音是？","choices":["xiàng","gāng","gǎng"],"answer":2,"why":"港口、海港里的“港”都读第三声 gǎng。"},
  {"grade":3,"q":"“他背着书包”中的“背”怎么读？","choices":["bèi","béi","bēi"],"answer":2,"why":"把书包放在背上带着走，这个动作读 bēi。"},
  {"grade":3,"q":"“果实累累”里的“累累”怎么读？","choices":["léi léi","lèi lèi","lěi lěi"],"answer":0,"why":"形容果实多得成串，两个“累”都读第二声。"},
  {"grade":3,"q":"哪个“假”和“假期”的“假”同音？","choices":["请假","真假","假如"],"answer":0,"why":"假期和请假都读 jià，真假和假如读 jiǎ。"},
  {"grade":3,"q":"自习时，教室里很（　）。","choices":["安净","安静","按静"],"answer":1,"why":"“静”表示没有声音。教室里很安静。"},
  {"grade":3,"q":"清晨，山谷里（　）着一层薄雾。","choices":["拢罩","笼照","笼罩"],"answer":2,"why":"雾像罩子一样盖住山谷，用“笼罩”。"},
  {"grade":3,"q":"请把窗户（　）干净。","choices":["查","擦","察"],"answer":1,"why":"用手拿布擦窗户，选提手旁的“擦”。"},
  {"grade":3,"q":"爸爸（　）我，过马路要看信号灯。","choices":["提神","提高","提醒"],"answer":2,"why":"提醒别人，就是让别人留心，别忘了。"},
  {"grade":3,"q":"我们要（　）时间，不能总是拖拉。","choices":["珍藏","珍惜","珍贵"],"answer":1,"why":"珍惜时间就是看重时间，好好利用它。"},
  {"grade":3,"q":"“大家陆续进了教室。”哪种情形是“陆续”？","choices":["全在门外等","同时涌进来","一个接一个进来"],"answer":2,"why":"陆续表示有先有后，不是同时发生的。"},
  {"grade":3,"q":"“他盯着远处的灯。”哪个词最能换掉“盯着”？","choices":["注视着","瞟了一眼","闭眼想着"],"answer":0,"why":"盯着是一直看向一个地方，和注视着意思相近。"},
  {"grade":3,"q":"“这道题难不倒我。”这句话是什么意思？","choices":["我能解出来","我一定做不出","题目没有答案"],"answer":0,"why":"“难不倒”说明有办法解决，心里有把握。"},
  {"grade":3,"q":"“一声不吭”是说一个人怎样？","choices":["说话声音很小","一句话也没说","不停地讲话"],"answer":1,"why":"“吭”在这里指发出声音，一声不吭就是沉默。"},
  {"grade":3,"q":"“手忙脚乱”最适合哪种情景？","choices":["从容地排好书本","静静地坐着看书","慌得打翻了水杯"],"answer":2,"why":"心里一急，做事没了条理，就会手忙脚乱。"},
  {"grade":3,"q":"天边的云一会儿像马，一会儿像鱼。用哪个词？","choices":["变化多端","一模一样","纹丝不动"],"answer":0,"why":"云的样子变来变去，变化多端正合适。"},
  {"grade":3,"q":"成语“掩耳盗铃”中的人错在哪儿？","choices":["不知道铃铛会响","以为别人也听不见","忘了准备铃铛"],"answer":1,"why":"捂住自己的耳朵，挡不住别人听见铃声。"},
  {"grade":3,"q":"“亡羊补牢”告诉我们什么？","choices":["有了损失要及时补救","犯了错就来不及了","做事全靠运气"],"answer":0,"why":"修好羊圈，才能防止更多的羊跑丢。"},
  {"grade":3,"q":"“揠苗助长”中的人为什么好心办了坏事？","choices":["忘记了播种","急着让禾苗长高","一直不肯下地"],"answer":1,"why":"禾苗要慢慢长，硬往上拔反而伤了根。"},
  {"grade":3,"q":"“千里之行，始于（　）。”","choices":["远方","山顶","足下"],"answer":2,"why":"再远的路，也要从脚下迈出的第一步开始。"},
  {"grade":3,"q":"“停车坐爱枫林晚”里的“坐”是什么意思？","choices":["座位","因为","坐下"],"answer":1,"why":"诗人因为喜爱傍晚的枫林，才特地停下车来。"},
  {"grade":3,"q":"“碧玉妆成一树高”写的是哪种树？","choices":["柳树","松树","梅树"],"answer":0,"why":"贺知章的《咏柳》把一树新绿比作碧玉。"},
  {"grade":3,"q":"“独在异乡为异客”中，“异乡”指哪里？","choices":["自家的院子","奇怪的村子","家乡以外的地方"],"answer":2,"why":"离开家乡，到了别的地方，就是身在异乡。"},
  {"grade":3,"q":"“两个黄鹂鸣翠柳”中，哪个字写出了声音？","choices":["鸣","柳","翠"],"answer":0,"why":"“鸣”是叫的意思，读到这里仿佛听见了鸟声。"},
  {"grade":3,"q":"“荷叶像一把把绿伞。”把什么比作绿伞？","choices":["池塘","荷叶","荷花"],"answer":1,"why":"荷叶圆圆的，摊开时很像撑起的绿伞。"},
  {"grade":3,"q":"“海浪拍着手，欢迎小船回家。”用了什么手法？","choices":["拟人","反问","夸张"],"answer":0,"why":"把拍手欢迎这个人的动作写到海浪身上，就是拟人。"},
  {"grade":3,"q":"哪一句用了夸张的写法？","choices":["嗓门大得能震碎山！","我在山脚下唱歌。","山上有一棵树。"],"answer":0,"why":"把嗓门说得能震碎山，是为了突出声音特别大。"},
  {"grade":3,"q":"哪一句是反问句？","choices":["你去过江边吗？","你几点出发？","难道我们能忘记吗？"],"answer":2,"why":"“难道我们能忘记吗”其实在说“我们不能忘记”。"},
  {"grade":3,"q":"选出表示转折的词。（　）雨大，大家（　）没退缩。","choices":["只有、才","虽然、但是","无论、都"],"answer":1,"why":"雨大了，大家却坚持了下来，前后意思有转折。"},
  {"grade":3,"q":"选出表示因果的词。（　）雾浓，（　）船停了。","choices":["无论、都","不但、而且","因为、所以"],"answer":2,"why":"雾太浓是原因，船停下来是结果。"},
  {"grade":3,"q":"风儿轻轻（　）吹过树梢。","choices":["的","得","地"],"answer":2,"why":"“轻轻”说的是怎么吹，在动作“吹”前面用“地”。"},
  {"grade":3,"q":"小妹妹跑（　）真快！","choices":["得","的","地"],"answer":0,"why":"“真快”补充说明跑得怎么样，动作后面用“得”。"},
  {"grade":3,"q":"“水面漂着几片金黄的落叶。”哪个词写颜色？","choices":["水面","金黄","几片"],"answer":1,"why":"金黄写落叶的颜色，几片写落叶的数量。"},
  {"grade":3,"q":"“妈妈说（　）‘带上雨衣。’”空里用什么？","choices":["句号","问号","冒号"],"answer":2,"why":"先交代谁在说话，再用冒号引出她说的原话。"},
  {"grade":3,"q":"哪句话没有重复的意思？","choices":["我又再次出发。","他首先第一个到。","我捡起一枚贝壳。"],"answer":2,"why":"“又”和“再次”重复，“首先”和“第一个”也重复。"},
  {"grade":3,"q":"“小雨把伞递给了我。”改成被字句。","choices":["我被小雨递给了伞。","伞被小雨递给了我。","小雨被我递给了伞。"],"answer":1,"why":"先找到被递出去的东西，是伞，再说是谁递的。"},
  {"grade":3,"q":"“起初风小，不久就大了。”哪个词表示没过多久？","choices":["起初","不久","风小"],"answer":1,"why":"不久指没过多长时间，起初说的是一开始。"},
  {"grade":3,"q":"“奶奶眯起眼，凑近了才看清字。”为什么凑近？","choices":["远了看不清","想听清声音","怕书被吹跑"],"answer":0,"why":"“才看清”是线索，说明原先看字有些吃力。"},
  {"grade":3,"q":"“小狗摇着尾巴扑向主人。”它心情怎样？","choices":["兴奋","忧愁","失望"],"answer":0,"why":"摇尾巴又扑过去，是见到主人时欢喜的样子。"},
  {"grade":4,"q":"“江面上笼罩着白雾”中的“笼”怎么读？","choices":["lóng","nǒng","lǒng"],"answer":2,"why":"表示盖住时读 lǒng，装鸟的笼子才读 lóng。"},
  {"grade":4,"q":"“风号浪吼”中的“号”怎么读？","choices":["háo","hǎo","hào"],"answer":0,"why":"这里写风发出很大的声音，和“号叫”的“号”同音。"},
  {"grade":4,"q":"“大家松了口气”中的“松”指什么？","choices":["松树","放松","松散"],"answer":1,"why":"原先绷着的心放了下来，所以说松了口气。"},
  {"grade":4,"q":"哪一组中，两个“薄”的读音相同？","choices":["薄荷、薄弱","单薄、薄弱","薄饼、薄荷"],"answer":1,"why":"单薄、薄弱读 bó，薄饼读 báo，薄荷读 bò。"},
  {"grade":4,"q":"哪个“行”和“沿江而行”的“行”同音？","choices":["银行","一行字","行走"],"answer":2,"why":"走路读 xíng，银行和一行字的“行”读 háng。"},
  {"grade":4,"q":"哪个词中的“观”表示看到的景象？","choices":["观察","观看","奇观"],"answer":2,"why":"奇观是少见的壮丽景象，另两个词中的“观”表示看。"},
  {"grade":4,"q":"“解释得很清楚。”哪个词能替换“清楚”？","choices":["明白","响亮","整洁"],"answer":0,"why":"解释得清楚，就是让人一听就明白。"},
  {"grade":4,"q":"“江面恢复了平静。”哪个词说明江面原本很静？","choices":["恢复","江面","平静"],"answer":0,"why":"“恢复”是变回原来的样子，暗示江面先前就很静。"},
  {"grade":4,"q":"“提着重物，手发酸。”这里的“酸”指什么？","choices":["心里难过","味道酸涩","肌肉酸痛"],"answer":2,"why":"提着重物时间久了，手臂会酸痛，和味道无关。"},
  {"grade":4,"q":"“她的歌声很甜。”这里的“甜”指什么？","choices":["悦耳动听","声音刺耳","糖放得多"],"answer":0,"why":"用味觉里的甜来形容声音，让人感到舒服又好听。"},
  {"grade":4,"q":"哪个词的字都写对了？","choices":["衡七竖八","横七竖八","横七坚八"],"answer":1,"why":"横和竖表示不同方向，横七竖八形容摆得很乱。"},
  {"grade":4,"q":"哪一个成语没有错别字？","choices":["山崩地列","人山人海","人声顶沸"],"answer":1,"why":"“人声鼎沸”用鼎，“山崩地裂”用裂。"},
  {"grade":4,"q":"古树枝叶茂密，几乎把天空都（　）了。","choices":["掩护","藏身","遮住"],"answer":2,"why":"树叶挡住了视线，让人看不见天空，所以用遮住。"},
  {"grade":4,"q":"下课铃一响，同学们（　）走出教室。","choices":["纷纷","芬芬","吩吩"],"answer":0,"why":"大家接连走出去，叫“纷纷走出”。"},
  {"grade":4,"q":"新旧照片放在一起，变化（　）。","choices":["一心一意","一声不响","一目了然"],"answer":2,"why":"“一目了然”是看一眼就能弄明白。"},
  {"grade":4,"q":"画上的小鱼仿佛要游出来了，真是（　）。","choices":["川流不息","风平浪静","栩栩如生"],"answer":2,"why":"栩栩如生形容画得非常生动，像活的一样。"},
  {"grade":4,"q":"形容注意力十分集中，哪个成语最恰当？","choices":["全神贯注","若有所失","手足无措"],"answer":0,"why":"“全神贯注”就是把全部精神都放在一件事上。"},
  {"grade":4,"q":"哪件事适合用“雪中送炭”来形容？","choices":["寒夜给受冻的人送棉被","给花园添一朵花","在雪地里堆雪人"],"answer":0,"why":"人在急需时得到帮助，就像大雪天收到了取暖的炭。"},
  {"grade":4,"q":"“尺有所短，寸有所长。”这句话提醒我们什么？","choices":["长的东西总比短的好","总要和别人比高低","各人都有长处和不足"],"answer":2,"why":"每个人都有擅长的事，也都有需要向别人学的地方。"},
  {"grade":4,"q":"“不识庐山真面目”，诗人说原因是什么？","choices":["横看成岭侧成峰","远近高低各不同","只缘身在此山中"],"answer":2,"why":"“只缘”就是只因为。身在山中，很难看清全貌。"},
  {"grade":4,"q":"“一道残阳铺水中”中的“残阳”指什么？","choices":["快落山的太阳","被云挡住的月亮","清晨的太阳"],"answer":0,"why":"“残阳”指夕阳，白居易写的是傍晚的江景。"},
  {"grade":4,"q":"“空山不见人，但闻人语响。”这里的“但”指什么？","choices":["但是","一定","只"],"answer":2,"why":"看不见人，只听见说话声。古诗里的“但”是“只”。"},
  {"grade":4,"q":"“梅须逊雪三分白”中的“逊”是什么意思？","choices":["胜过","比不上","谦让座位"],"answer":1,"why":"比起雪来，梅花在白的程度上还差一些。"},
  {"grade":4,"q":"“露似真珠月似弓。”诗人写月亮像什么？","choices":["一张弯弓","一颗珍珠","一只圆盘"],"answer":0,"why":"“月似弓”把初三弯弯的月亮比作一张弓。"},
  {"grade":4,"q":"“春风像母亲的手。”两者的相似之处是什么？","choices":["声音响亮","颜色鲜红","轻柔温暖"],"answer":2,"why":"春风吹在脸上的感受，像母亲温柔地抚摸。"},
  {"grade":4,"q":"“是谁在敲窗？原来是小雨点。”用了什么手法？","choices":["排比","设问","反问"],"answer":1,"why":"先提出问题，紧接着自己回答，这就是设问。"},
  {"grade":4,"q":"“雨在唱，风在唱。”把雨和风当人写叫什么？","choices":["反问","拟人","夸张"],"answer":1,"why":"让雨和风像人一样唱歌，这就是拟人。"},
  {"grade":4,"q":"“难道我们不该珍惜时间吗？”改成陈述句。","choices":["我们应该珍惜时间。","我们可能珍惜时间。","我们不该珍惜时间。"],"answer":0,"why":"“难道……不该……吗”是在强调应该这样做。"},
  {"grade":4,"q":"“高高的灯塔射出明亮的光。”缩句选哪句？","choices":["高高的灯塔。","灯塔射出光。","光射出灯塔。"],"answer":1,"why":"去掉“高高的”和“明亮的”，保留谁做了什么。"},
  {"grade":4,"q":"哪一句没有语病？","choices":["小明改正了错别字。","小明增加了写字水平。","小明改善了错别字。"],"answer":0,"why":"错误要改正，条件可以改善，水平可以提高。"},
  {"grade":4,"q":"“我大约等了差不多十分钟。”怎样修改最简洁？","choices":["删去“我”","删去“差不多”","删去“分钟”"],"answer":1,"why":"“大约”和“差不多”都表示估计，保留一个就够了。"},
  {"grade":4,"q":"“他买了苹果、梨和水果。”哪里分类不当？","choices":["梨不属于水果","水果包含苹果和梨","苹果和梨不能一起买"],"answer":1,"why":"苹果和梨都是水果，可改成“他买了苹果和梨”。"},
  {"grade":4,"q":"（　）风再大，他（　）要守好这盏灯。","choices":["即使、也","只有、才","既然、就"],"answer":0,"why":"“即使……也……”表示假设遇到困难，决心仍不变。"},
  {"grade":4,"q":"（　）晴天还是雨天，她（　）按时到校。","choices":["不但、还","虽然、却","无论、都"],"answer":2,"why":"“无论……都……”表示换了天气，做法也一样。"},
  {"grade":4,"q":"“他过了一小时才来。”哪一个字强调来得晚？","choices":["过","才","来"],"answer":1,"why":"用“才”可让人感觉到，他比期待的时间来得晚。"},
  {"grade":4,"q":"“他攥紧车票，踮脚望向站口。”他可能在做什么？","choices":["悠闲地读书","专心地画画","焦急地等车"],"answer":2,"why":"车票是线索。攥紧、踮脚两个动作写出了急切。"},
  {"grade":4,"q":"“爸爸把伞往我这边偏了偏。”他最可能在想什么？","choices":["把伞收起来","让孩子少淋雨","怕孩子走太快"],"answer":1,"why":"伞向孩子这边移，孩子就能多挡住一些雨。"},
  {"grade":4,"q":"“岸灯亮了，像星星。”去掉后半句会怎样？","choices":["少了形象的描写","不知灯亮没亮","不知灯在岸边"],"answer":0,"why":"前半句交代地点和变化，后半句让人想象灯的样子。"},
  {"grade":4,"q":"“屋里只听得见钟的滴答声。”突出了什么？","choices":["屋里的人很多","屋子里很安静","钟走得特别快"],"answer":1,"why":"连细小的滴答声都能听见，更显得四周安静。"}
];
;

/* qian.js */
/* 芊芊的提示灯。题目离线抽取，年级是本机偏好，线索只随本局存档。 */
(() => {
  'use strict';
  const guide = {
    clock:[
      '爸爸说，打完卡，小抽屉就会弹开。先去门左边的桌子旁，点亮着的菱形，读值班通知。',
      '门右边有台考勤钟。「午夜前一刻」就是再过 15 分钟到夜里 12 点。爸爸让你补打的是下班卡。',
      '走近门右边的考勤钟，按「＋」「−」调到 11 时 45 分。选「下班」，再按右边的红柄打卡。',
      '11:45　下班 → 打卡'],
    cog:[
      '要查那晚的出航记录，得先恢复供电。去机修间。点右上角的地图，在总装车间的左下方找一找。',
      '从传达室进总装车间，往前走一段，找左边的门进机修间。去南边找一张靠墙的木桌。',
      '靠近机修间南边的木桌，点草图旁的「十二齿小轮」收进背包。再去房间另一头的试车台。'],
    gear:[
      '拿好小齿轮，去机修间北边的试车台。看右边的表格，哪两行有目标数字？',
      '依次点两个齿轮，它们就会换位置。齿轮越大，转得越慢。中轴要转得最慢，试试把最大的换到这里。',
      '按「复位」，先点前轴、再点输出轴，然后点中轴、再点输出轴。三行齿数应为 12、24、18，最后按「试车」。',
      '前 12　中 24　出 18 → 试车'],
    power:[
      '调速器修好了。回总装车间，找一找门旁的备用发电机。',
      '从机修间回到大车间，朝传达室的方向走。发电机就在传达室门口的西边。',
      '到总装车间南边，站在传达室门口，面朝北。走向左手边的发电机，点控制台上的菱形，选「装入并启动」。'],
    radio:[
      '到总装车间东南角的调度室，看看桌上的日志和墙上的出勤表。谁跟爸爸一起走了？再试着接通电台。',
      '电台在调度室南边。先调频率，让两条线的波峰一样多，再调振幅让它们一样高，最后调相位让它们重合。',
      '点电台的「＋」「−」，把频率调到 4 Hz，振幅调到 4 V，相位调到 120°。两条线合在一起时按「接通」。',
      '4 Hz　4 V　120° → 接通'],
    pump:[
      '电台接通了。回到总装车间，往地图左上方走，去水泵房看看。',
      '试着动一动三个阀门。每动一档，自己的表变两格，另一块表也变一格。先把甲阀调到最高档。',
      '找到联动排水阀。点「复位」，甲按 3 次加，乙按 2 次减，丙按 2 次加。三块表读数为 9、4、8 时按「排水」。',
      '阀位　甲 4　乙 1　丙 2 → 排水'],
    remote:[
      '水退了。穿过水泵房北面的门，到检修涵洞看看。',
      '涵洞西边停着一辆手推车。走近看看上面放了什么，别忘了还有一张雾航图。',
      '在涵洞手推车上拿走黄色的桥吊手柄。再去涵洞最北边靠右的桌子，点开「雾航图残页」，以后能在手记里重看。'],
    crane:[
      '手柄是用来移开吊箱的。回到总装车间，找东边靠墙的黄色操纵台。',
      '装上手柄后，吊箱会一直滑到碰到斜纹挡块或边缘。要停在绿框里，试试先向左，再向下。',
      '先按「复位」，然后依次按八下。前四下是左、下、右、上，后四下是右、下、右、上。',
      '复位　← ↓ → ↑　→ ↓ → ↑'],
    list:[
      '先别急着上船。吊箱后面就是档案库，去看看房间中间桌上的工时袋。',
      '袋子背面写着领班的名字和去向。调度室北墙的出勤表上有临时工人数，记得领班不算在里面。',
      '点工时袋上的三个印轮，从左到右调成「陆」「十一人」「江心泵站」，再按「核对存根」。',
      '陆　十一人　江心泵站 → 核对'],
    echo:[
      '听，档案库里有敲击声！去北墙右边找三根传声管。',
      '先按「收听」，看哪根管子亮了。等出现「请回敲」，按刚才亮起的顺序点。没记清就按「再听」。',
      '每轮先收听，再回敲。第一轮是「低 高 中」，第二轮是「中 低 中 高」，第三轮是「高 中 低 低 高 中」。',
      '低高中　/　中低中高　/　高中低低高中'],
    beacon:[
      '去给爸爸开灯！从档案库北边的门进信号楼，先读桌上的译码卡。',
      '信号一共七拍。先发爸爸熟悉的敲门声，再接上译码卡的求援尾码。敲门声记在涵洞的雾航图背面。',
      '到信号楼北边点应答灯。先按「复位」，依次点「短、长、长」和「短、长、短、短」，再按「发报」。',
      '短 长 长　短 长 短 短 → 发报'],
    dock:[
      '要到江边，还得先打开总装车间的北门。开关在档案库里。',
      '回到档案库，去地图上这间屋子的左上角。寻找一台红色的机器。',
      '点档案库西北角的「北门启闭机」。回总装车间，从中间的大路一路向北，就能到北门栈桥。'],
    pilot:[
      '走到北门栈桥尽头，靠近渡船的驾驶台。雾里行船需要两份记录，看看手记里有没有。',
      '在调度室桌上读「调度日志」，到检修涵洞最北边的桌上读「雾航图残页」。按两份记录的先后顺序点航标。',
      '走进驾驶舱。先点「清空」，再依次选「西堤、水塔、沙洲、红灯」。确认准备好了，就按「出港」。',
      '西堤 → 水塔 → 沙洲 → 红灯']
  };
  // 已走到谜题前时，首条提示直接指向眼前能操作的部件。
  const atDesk={
    clock:'钟下面有两对加减键，一对调小时，一对调分钟。先想想值班通知里的「午夜零点前一刻」，再选爸爸要打的班次。',
    gear:'看表格最后一列。中轴的目标是每分钟 60 转，输出轴是 80 转。试着交换两行，看看转速怎么变。',
    radio:'看看屏幕上的两条波浪线。试着按频率旁的加号，看看一条线上能数出几个小山峰。',
    pump:'绿三角是目标。看着数字，试按甲阀的加号，除了甲表，还有哪块表动了？',
    crane:'绿框是目的地，带斜纹的格子能挡住吊箱。想走回上一步，点「撤回」就好。',
    list:'三个格子都能点。第一个要填领班的姓，中间是来帮忙的临时工人数，最后是大家去了哪里。',
    echo:'先按「收听」，看三根管子谁先亮。左边是低音，中间是中音，右边是高音。用眼睛跟着灯光也能过关。',
    beacon:'点短闪和长闪，把信号填满七格。前三格是爸爸和小满熟悉的暗号。按错可以撤回。',
    pilot:'先看航图下面的四个空格。按顺序点击地图上的四个名字就能记录路线，选错了可以撤销。'
  };
  const stage = document.getElementById('stage');
  const lamp = stage.querySelector('#tools [data-a="hint"]');
  lamp.title = '芊芊的提示灯 · 答语文题拿提示（H）';
  lamp.setAttribute('aria-label','答题提示 H');
  const labels = ['一年级','二年级','三年级','四年级'];
  const levels = ['找线索','想一想','具体做法'];
  const prefKey = 'aftertide1997.qian.grade';
  let grade = 1, current = null;
  try { const n = Number(localStorage.getItem(prefKey)); if(labels[n-1]) grade=n; } catch {}
  const decks = new Map();
  // 每个年级独立洗牌，整组出完才复用。重新打开不强制换题。
  function nextCard(){
    let deck = decks.get(grade);
    if(!deck){ deck={left:[],last:null};decks.set(grade,deck); }
    if(!deck.left.length){
      deck.left=window.TideQuestions.filter(t=>t.grade===grade);
      for(let i=deck.left.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [deck.left[i],deck.left[j]]=[deck.left[j],deck.left[i]];
      }
      if(deck.left.length>1 && deck.left[deck.left.length-1]===deck.last) deck.left.unshift(deck.left.pop());
    }
    return deck.last=deck.left.pop();
  }
  const escape = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const btn = (action,label,cls='',extra='')=>'<button type="button" data-q="'+action+'" class="'+cls+'" '+extra+'>'+label+'</button>';
  const icon = '<svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="m12 10 6-5 6 5Zm2 0v6h8v-6m-10 6h12m-10 0-2 11m10-11 2 11M4 29q3-3 7 0t7 0 7 0 7 0M4 10l5 2m-6 5 6-2m23-5-5 2m6 5-6-2"/><path d="M18 12v2" stroke-width="3"/></svg>';
  const cache = new WeakMap();
  function open(ctx){
    if(current || !ctx.state || !guide[ctx.key]) return;
    const {state, f, mode, panel, hud, Sfx} = ctx;
    const mini = mode==='mini', fromMap=mode==='map';
    const sceneFocus = document.activeElement;
    const rescue = !f.crane||f.beacon ? null : !f.list?'list':!f.echo?'echo':'beacon';
    const leave = f.dock ? 'pilot' : 'dock';
    const canSwitch = !!rescue && (!mini || ctx.key==='pilot');
    let key = canSwitch&&!mini?rescue:ctx.key, index, question;
    const stash = cache.get(state)||new Map();
    cache.set(state,stash);
    if(!state.hint)state.hint={};
    const unlocked = () => {
      const value=state.hint[key];
      return Number.isInteger(value)&&value>=0&&value<3 ? value : -1;
    };
    const target = mini?'回到谜题':fromMap?'回到地图':'继续调查';
    const heading = document.getElementById('room').textContent || '传达室';
    const layer=document.createElement('div');
    layer.id='qianLight';
    layer.innerHTML='<section class="q-sheet bodyText" role="dialog" aria-modal="true" aria-labelledby="q-name" tabindex="-1"></section>';
    const sheet=layer.firstElementChild;
    const find=sel=>sheet.querySelector(sel);
    // 地图和谜题只盖上遮罩，不重建它们的 DOM、选项、旋钮或回合。
    const covered=mini||fromMap?panel.parentElement:hud;
    const wasInert=covered.inert;
    ctx.clearInput();
    if(!mode)ctx.setMode('qian');
    Sfx.pause(true);
    covered.inert=true;
    stage.append(layer);
    current={close};
    function close(){
      layer.remove();
      covered.inert=wasInert;
      current=null;
      ctx.clearInput();
      if(!mode)ctx.setMode('');
      Sfx.pause(false);
      const prev=sceneFocus && sceneFocus!==document.body && sceneFocus.isConnected?sceneFocus:null;
      (prev || (mini?panel.querySelector('[data-a="miniHint"]'):fromMap?panel.querySelector('[data-a="hint"]'):null))?.focus({preventScroll:true});
    }
    function header(asking){
      const info=asking?('答对 1 题，点亮第 '+(index+1)+' 条提示'):heading+'　·　'+levels[index];
      return '<div class="q-top"><div class="q-mark">'+icon+'<h2 id="q-name">芊芊的提示灯</h2></div>'+
        (asking ? '<div role="group" aria-label="选择语文年级" class="q-grade">'+
        labels.map((name,i)=>btn('grade'+(i+1),name,'','aria-pressed="'+(grade===i+1)+'"')).join('')+'</div>' :
        '<div class="q-levels" role="group" aria-label="已点亮的提示">'+levels.map((name,i)=>btn('read'+i,name,'','aria-pressed="'+(i===index)+'" '+(i>unlocked()?'disabled':''))).join('')+'</div>')+
        btn('back','<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19"/></svg>','q-close','aria-label="关闭提示"')+
        '</div><div class="q-kicker"><i aria-hidden="true"></i>'+info+'</div>';
    }
    function footer(actions){
      const branch = canSwitch ? btn('branch',key===rescue?'切到离港路线':'先找爸爸','q-text') : '';
      return '<div class="q-foot">'+branch+'<div>'+actions+'</div></div>';
    }
    function display(body){
      sheet.innerHTML=body;
      sheet.scrollTop=0;
      sheet.focus({preventScroll:true});
    }
    function ask(change=false){
      index=unlocked()+1;
      const id=key+'-'+index+'-'+grade;
      question = change ? nextCard() : stash.get(id)||nextCard();
      stash.set(id,question);
      display(header(true)+
        '<h3 class="q-ask" id="q-ask">'+escape(question.q)+'</h3>'+
        '<div class="q-choices" role="group" aria-labelledby="q-ask">'+question.choices.map((v,i)=>btn('pick'+i,'<span aria-hidden="true">'+String.fromCharCode(65+i)+'</span><strong>'+escape(v)+'</strong>','q-option')).join('')+'</div>'+
        '<div class="q-feedback" role="status" aria-live="polite">选一个答案。可以换题，也可以换年级。</div>'+
        footer((index>0?btn('review','查看已得提示','q-text'):btn('back',target,'q-text'))+btn('swap','换一题','q-action')));
    }
    function hintLine(i){
      if(i!==0)return guide[key][i];
      if(mini && key===ctx.key)return atDesk[key]||guide[key][0];
      const found=id=>state.seen?.[id]||state.notes?.includes(id);
      if(key==='clock'&&found('notice'))return '考勤钟停了。去卷闸门右边找爸爸的下班卡。还记得通知要求把时间拨到什么时候吗？';
      if(key==='beacon'&&found('lightnote'))return '译码卡上写着求援信号的最后四拍。走到信号楼北边的应答灯前，想想小满小时候，是怎么敲门的？';
      return guide[key][0];
    }
    function read(i,answer){
      index=i;question=null;
      const explain=answer?'<div class="q-reason" role="status"><b>答对了！</b>'+escape(answer.why)+'</div>':'';
      const pin=mini && key===ctx.key && guide[key][3] && index===2;
      const next=index<2?btn('next',index<unlocked()?'下一条提示':'再答一题拿提示','q-action'):pin?btn('pin','贴在谜题旁','q-action'):'';
      display(header(false)+'<div id="hintText" aria-live="polite">'+escape(hintLine(i))+'</div>'+explain+
        footer((!mini?btn('route','帮我指路','q-text q-route'):'')+btn('back',target,next?'q-text':'q-action')+next));
    }
    function start(){ if(unlocked()>=0)read(unlocked());else ask(); }
    function pinHere(){
      const bar=panel.querySelector('.panelBar');
      if(!bar||!mini||key!==ctx.key||index!==2||!guide[key][3])return;
      bar.querySelector('.q-pin')?.remove();
      const note=document.createElement('button');
      note.type='button';note.className='q-pin';
      note.textContent=guide[key][3]+'　×';
      note.title='点一下收起提示';
      note.onclick=()=>note.remove();
      bar.appendChild(note);
      close();
    }
    sheet.addEventListener('click',e=>{
      const b=e.target.closest('[data-q]');
      if(!b || b.disabled) return;
      const a=b.dataset.q;
      if(a==='back')return close();
      if(a==='route'&&!mini&&index<=unlocked()){close();ctx.lead(key,index);return;}
      if(a==='branch'&&canSwitch){key=key===rescue?leave:rescue;return start();}
      if(a==='pin')return pinHere();
      if(a==='review')return start();
      if(a==='next')return index<unlocked()?read(index+1):index<2?ask():null;
      if(a==='swap')return ask(true);
      if(a.startsWith('read')){const n=Number(a.slice(4));if(n<=unlocked())read(n);return;}
      if(a.startsWith('grade')){
        const g=Number(a.slice(5));
        if(g===grade)return;
        grade=g;
        try{localStorage.setItem(prefKey,String(grade));}catch{}
        return ask();
      }
      if(a.startsWith('pick') && question){
        if(Number(a.slice(4))!==question.answer){
          b.classList.add('q-miss');
          find('.q-feedback').textContent='没关系，再读一遍，试试别的答案吧。';
          find('.q-feedback').classList.add('q-again');
          return;
        }
        stash.delete(key+'-'+index+'-'+grade);
        state.hint[key]=index;
        ctx.save();
        read(index,question);
      }
    });
    layer.addEventListener('click',e=>{if(e.target===layer)close();});
    start();
  }
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||window.TideScenes?.active)return;
    if(current){
      e.stopImmediatePropagation();
      if(e.key==='Escape'||e.code==='KeyH'){
        e.preventDefault();if(!e.repeat)current.close();
      } else if(e.key==='Tab'){
        const controls=Array.from(stage.querySelectorAll('#qianLight button:not([disabled])'));
        const i=controls.indexOf(document.activeElement);
        e.preventDefault();
        controls[i===-1?(e.shiftKey?controls.length-1:0):(i+(e.shiftKey?-1:1)+controls.length)%controls.length]?.focus();
      }
    }else if(e.code==='KeyH' && !e.repeat){
      const h=stage.querySelector('#dialog:not([hidden]) [data-a="miniHint"],#dialog:not([hidden]) [data-a="hint"]');
      if(h){e.preventDefault();e.stopImmediatePropagation();h.click();}
    }
  },true);
  window.QianHints={open};
})();

;

/* guide.js */
/* 提示灯的短程导航。只读取当前目标，不会自己切换到下一关。 */
(() => {
  'use strict';
  const W=89, N=W*95;
  const X=i=>(i%W-44)*.5, Z=i=>((i/W|0)-48)*.5;
  const at=(x,z)=>(Math.round(2*z)+48)*W+Math.round(2*x)+44;
  const steps=[-W,-1,1,W];
  const doneBy={clock:'gate',pump:'drained'};
  let nav=null;

  // 在真实可行走区域倒推路线。半米网格使用四连通，避免斜穿墙角。
  // 门升起或吊箱移开时重新计算一次。目标在家具上，只需走到能互动的位置。
  function field(map,s,margin=.47){
    const cost=new Int16Array(N).fill(-2), queue=new Int16Array(N);
    let end=0;
    for(let i=0;i<N;i++){
      const x=X(i), z=Z(i);
      if(!map.free(x,z,margin))continue;
      cost[i]=-1;
      if(Math.abs(s.x-x)<s.r && Math.hypot(s.x-x,s.z-z)<s.r-.38 && map.clear(x,z,s.x,s.z)){
        queue[end++]=i;cost[i]=0;
      }
    }
    for(let head=0;head<end;head++){
      const i=queue[head];
      for(const step of steps){
        const j=i+step;
        if(cost[j]===-1){cost[j]=cost[i]+1;queue[end++]=j;}
      }
    }
    return cost;
  }

  // 对玩家半径扩张后的所有碰撞盒做线段检测，真正能走直线才合并拐点。
  function segment(n,i,r=.412){
    const {x,z}=n.player, u=X(i), v=Z(i), dx=u-x||1e-9,dz=v-z||1e-9;
    for(const b of n.blocks){
      const w=b.w/2+r,h=b.d/2+r;
      if(b.x-w>Math.max(x,u)||b.x+w<Math.min(x,u)||b.z-h>Math.max(z,v)||b.z+h<Math.min(z,v))continue;
      const a=(b.x-x-w)/dx,c=(b.x-x+w)/dx,d=(b.z-z-h)/dz,e=(b.z-z+h)/dz;
      if(Math.max(0,Math.min(a,c),Math.min(d,e))<Math.min(1,Math.max(a,c),Math.max(d,e)))return false;
    }
    return true;
  }
  function waypoint(n){
    const {player:p,cost,s}=n, base=at(p.x,p.z);
    let i=-1,best=Infinity;
    for(const r of [2,9]){
      if(i>=0)break;
      for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){
        const j=base+dz*W+dx;
        if(!(cost[j]>=0))continue;
        const score=Math.hypot(X(j)-p.x,Z(j)-p.z)+cost[j]*.56;
        if(score<best && segment(n,j,.345)){i=j;best=score;}
      }
    }
    if(i<0)return null;
    let target=i;
    // 选同一条最短路径上能直达的最远一点，避免每半米左右摆动。
    while(cost[i]>0){
      let next=-1,d=Infinity;
      for(const step of steps){
        const j=i+step;
        if(cost[j]!==cost[i]-1)continue;
        const v=(s.x-X(j))**2+(s.z-Z(j))**2;
        if(v<d){d=v;next=j;}
      }
      if(next<0)break;
      i=next;
      if(segment(n,i,n.tight?.345:.412))target=i;
    }
    return {x:X(target),z:Z(target)};
  }
  function stop(){
    if(!nav)return;
    nav.s.el.classList.remove('tide-aim');
    nav.root.remove();
    nav=null;
  }
  function start({key,index,player,map,state,hud}){
    stop();
    let id=key==='pilot'?'boat':key;
    const doc=key==='clock'?'notice':key==='beacon'?'lightnote':null;
    if(doc && index===0 && !state.seen?.[doc] && !state.notes?.includes(doc))id=doc;
    const s=map.spots.find(t=>t.id===id);
    if(!s?.el)return;
    const root=document.createElement('div');
    root.className='tide-guide';
    root.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 21 22 12 17 3 22Z"/></svg><span></span><button aria-label="停止指路" title="停止指路">×</button>';
    root.querySelector('button').onclick=stop;
    hud.append(root);
    nav={key,s,root,player,map,state,hud,goal:null,tick:0,arrow:root.querySelector('svg'),label:root.querySelector('span')};
    update();
  }
  function update(){
    const n=nav;
    if(!n)return;
    const {player:p,map,state,s,root,hud,key}=n;
    if(state.flags[doneBy[key]||key]||!s.show(state.flags)||
      ((s.id==='notice'||s.id==='lightnote') && (state.seen?.[s.id]||state.notes?.includes(s.id))))return stop();
    if(hud.hidden)return;

    const near=Math.hypot(s.x-p.x,s.z-p.z)<s.r && map.clear(p.x,p.z,s.x,s.z);
    if(near)n.goal=s;
    else {
      // 大部分帧只更新相对朝向。静止时低频检查动态碰撞体。
      if(!n.cost||++n.tick>=12){
        n.tick=0;
        let mask=0;
        for(const b of map.walls)mask=mask*2+Number(b.active());
        if(!n.cost||n.mask!==mask){
          n.mask=mask;
          n.blocks=map.blocks.filter(b=>b.active());
          n.cost=field(map,s);
          n.tight=false;
          n.px=undefined;
        }
      }
      if(n.px===undefined||n.goal===s||Math.abs(n.px-p.x)+Math.abs(n.pz-p.z)>.106){
        n.goal=waypoint(n);
        // 家具背后的窄道没有额外余量，必要时才按实际玩家半径重算。
        if(!n.goal&&!n.tight){
          n.tight=true;
          n.cost=field(map,s,.345);
          n.goal=waypoint(n);
        }
        n.px=p.x;n.pz=p.z;
      }
    }
    const click=near&&!s.el.hidden;
    if(n.click!==click){
      n.click=click;
      s.el.classList.toggle('tide-aim',click);
      root.classList.toggle('tide-arrived',click);
    }
    let message=s.title;
    if(!n.goal)message='等通道打开';
    else {
      const a=Math.atan2(n.goal.x-p.x,p.z-n.goal.z)+p.yaw;
      const angle=Math.round(Math.atan2(Math.sin(a),Math.cos(a))*180/Math.PI);
      if(n.angle!==angle){
        n.arrow.style.transform='rotate('+angle+'deg)';
        n.angle=angle;
      }
      if(near){
        const pitch=Math.atan2(s.v.y-1.62,Math.hypot(s.x-p.x,s.z-p.z));
        const action=click?'点菱形':Math.abs(angle)>24?'转身看':p.pitch>pitch?'往下看':'往上看';
        message=action+' · '+s.title;
      }
    }
    if(message!==n.message){
      n.message=message;n.label.textContent=message;
      n.arrow.style.display=n.goal&&!click?'':'none';
    }
  }
  window.TideGuide={start,stop,update};
})();

;

/* drawer.js */
/* 传达室 · 存根匣和夹在里面的第二联 */
(()=>{
'use strict';
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const trace='<svg class="rd-oval" viewBox="0 0 200 96" fill="none" aria-hidden="true"><path d="M158 19C127 -2 39 1 12 37C-12 72 69 97 138 85C193 76 221 26 137 12C102 6 53 13 32 28" pathLength="1" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>';
const bolt='<i class="rd-bolt" aria-hidden="true"></i>';
const wrist='<svg width="27" height="16" viewBox="0 0 34 16" stroke="currentColor" stroke-width="1.4" fill="none" aria-hidden="true"><path d="M1 8h31m-8-7 8 7-8 7"/></svg>';
function panel(shell,readback,ledger){
 const reading=shell!=='drawer';
 const heading=reading?'七月十七日　／　夜班':'七月十八日　／　传达室';
 const head='<header class="rd-head"><span class="rd-dots" aria-hidden="true"></span>'+heading+'</header>';
 const box='<div class="rd-object" aria-hidden="true">'+
 '<div class="rd-enclosure">'+bolt+bolt+bolt+bolt+'<div class="rd-plate">临 江 机 修 总 厂</div><div class="rd-slot"></div></div>'+
 '<div class="rd-recess"><div class="rd-bed"><div class="rd-slide">'+
 '<div class="rd-gutter"></div><div class="rd-folded"><div><b>北门夜航签出单</b><span>第 二 联　／　门 房 留 存</span><i>№  0717</i></div></div></div></div></div>'+
 '<div class="rd-lip">'+bolt+bolt+'<div class="rd-pull"><i></i></div></div></div>';
 const card='<div class="rd-document rd-punched"><div class="rd-imprint">'+
 '<div class="rd-firm">临江机修总厂</div><div class="rd-kind">职 工 考 勤 卡</div>'+
 '<div class="rd-date">七月十七日<span>夜　班</span></div>'+
 '<div class="rd-name">姓　名 <strong>陆守川</strong></div>'+
 '<div class="rd-time"><span>下　班</span><b>23:45'+trace+'</b></div></div><div class="rd-crease"></div></div>';
 const note='<div class="rd-document rd-carbon"><div class="rd-imprint">'+
 '<div class="rd-firm">北门夜航签出单</div><div class="rd-kind">第二联　／　门房留存</div>'+
 '<div class="rd-date">七月十七日<span>十七号艇</span></div>'+
 '<div class="rd-name">领班签字 <strong>陆守川</strong></div>'+
 '<div class="rd-time"><span>离　岸</span><b>23:52'+trace+'</b></div></div><div class="rd-crease"></div></div>';
 const tray=reading?'<div class="rd-pair"><div class="rd-doc-wrap">'+card+'</div><div class="rd-doc-wrap">'+note+'</div></div>':box;
 const voice=readback&&ledger?'<h2>七分钟里，还有一通电话。</h2><p>门卫说爸走了。才过一分钟，<em>23:46</em>，厂部就打给方萍，<br class="rd-break">让她撕掉临时工那一页。又过了六分钟，爸签字上了船。</p>':reading?'<h2>差了七分钟。</h2><p>门卫说，昨晚十一点四十五，爸就回家了。可七分钟后，<br class="rd-break">他还在北门签字上船。<em>门卫为什么要骗我？</em></p>':
 '<h2>咔哒。</h2><p>爸说的那只小抽屉，真的弹开了。<br>里面压着一张折了两折的薄纸。</p>';
 const call=readback?'返回手记':reading?'看看卡背':'取出那张纸';
 return '<section class="rd-episode '+(reading?'rd-read':'rd-box')+(readback?' rd-review':'')+'" role="dialog" aria-modal="true" aria-label="'+(reading?'两张单据':'考勤钟下的抽屉')+'">'+head+
 '<div class="rd-space"><button type="button" class="rd-interact" aria-label="'+(reading?'对照下班卡和签出单':'拿起抽屉里的纸')+'" data-a="'+(reading?'traceSlip':'openSlip')+'">'+tray+'</button></div>'+
 '<div class="rd-footer"><div class="rd-copy">'+voice+'</div><button type="button" class="rd-act" data-a="'+(readback?'book':reading?'keepSlip':'openSlip')+'">'+call+wrist+'</button></div></section>';
}
function sound(id,delay=0,gain=.42){
 Sfx.sample(id,{delay,gain,echo:id==='drawer'?.33:.11,group:'drawer'});
}
function traceTimes(node,instant=false){
 const pair=node.querySelector('.rd-pair');if(!pair)return;
 pair.classList.remove('rd-mark');void pair.offsetWidth;
 pair.classList.add('rd-mark');
 if(!instant)sound('circle',reduced()?0:.1,.23);
}
function show(node,step,review=false,ledger=false){
 Sfx.endSamples('drawer');
 node.className='rd-case';
 node.innerHTML=panel(step,review,ledger);
 const episode=node.firstElementChild;
 if(step==='drawer'){
   sound('drawer',.26,.4);
 }else{
   sound('unfold',0,.32);
   traceTimes(node,true);
   if(!review&&!reduced())sound('circle',.79,.23);
 }
 episode.querySelector('.rd-act').focus({preventScroll:true,focusVisible:false});
}
window.TideSlip={show,traceTimes};
})();

;

/* game.js */
/* 退潮之后 | 脚本入口 */
(()=>{
'use strict';
const $=s=>document.getElementById(s),title=$('title'),film=$('film'),hud=$('hud'),dialog=$('dialog'),panel=$('panel'),game=$('game');
const paths={
 flash:'M7 3h10v4l-2.6 4v10H9.6V11L7 7z M7 7h10 M10 12h4 M12 15v2',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16',
 hand:'M7.5 12V5.8a1.5 1.5 0 0 1 3 0v5.6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v6C19.5 20 16 22 12 22c-3 0-4.4-1.3-6.4-4L2 12q.7-2.5 3-.8l2.5 3z',
 book:'M6 3h13v18H6q-2 0-2-2V5q0-2 2-2zM8 3v18M11 8h5m-5 4h4',
 hint:'M8 16v-1c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7v1H8zM9 19h6m-5 3h4',
 pause:'M8 5v14M16 5v14',sound:'M3 9h4l5-5v16l-5-5H3z M15 8q4 4 0 8M18 5q7 7 0 14',
 quiet:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',close:'M5 5l14 14M19 5L5 19'
};
const icon=n=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(n==='pause'?3:1.6)+'"><path d="'+paths[n]+'"/></svg>';
function button(a,txt,cl='minor'){return '<button class="'+cl+'" data-a="'+a+'">'+txt+'</button>'}
function icons(){document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon==='sound'&&pref.mute?'quiet':el.dataset.icon))}
const storage='aftertide1997.qian.2345.',read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(storage+k))||fallback}catch{return fallback}};
let canSave=true;function write(k,v){try{localStorage.setItem(storage+k,JSON.stringify(v))}catch{if(canSave)toast('浏览器限制了本地存档，本次进度仅在当前页面保留。');canSave=false}}
let touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
let pref=read('pref',{mute:false,high:!touch,sens:1,ends:[]}),saved=read('save',null);
if(!Array.isArray(pref.ends))pref.ends=[];
let kit,map,player,state,f,run=false,busy=false,mode='',active=null,place='',lastZone='',fresh=false,elapsed=0,lastSave=0,focus=null;
const motions={},keys={},PI=Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),TAU=PI*2;
let capTimer,msgTimer,areaTimer,nextStorm=17,storm=0,steps=0,pace=0,stickX=0,stickY=0,dragId=null,joyId=null,drag,joy;
const empty=()=>({flags:{light:true},notes:[],seen:{},visited:[],hint:{},time:0,pos:{x:0,z:20.35,yaw:0,pitch:-.092}});
function save(){if(!state)return;state.time=elapsed;state.pos={...player};saved=state;write('save',state);lastSave=elapsed}
function toast(s){$('status').textContent=s;$('status').classList.add('visible');clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('status').classList.remove('visible'),2800)}
function say(s,ms=4300){$('caption').hidden=false;$('caption').textContent=s;clearTimeout(capTimer);capTimer=setTimeout(()=>$('caption').hidden=true,ms)}
const epilogues=['alone','ledger','reunion'];
let oilTimer=0, bellTimers=[], bagPending=false;
function setMute(){
 pref.mute=!pref.mute;write('pref',pref);Sfx.mute(pref.mute);icons();return pref.mute
}
function recording(id,done,replay=false){
 if(TideScenes.active)return;
 Sfx.endSamples('home');const oldMode=mode,oldHud=hud.hidden;
 hud.hidden=true;clearInput();mode='listening';clearTimeout(oilTimer);stopBell();
 TideScenes.play(id,{muted:pref.mute,replay,toggleMute:setMute,done:reason=>{
   mode=oldMode;hud.hidden=oldHud;
   if(reason==='unavailable')toast(id==='memory'?'「小时候，隔两条巷子，我就知道是他回来了。」':'此设备无法播放该片段，已保留文字记录。');
   if(oldMode==='ending'||oldMode==='intro')Sfx.focus('movie');
   if(id==='radio')Sfx.sample('relay',{at:'relay',echo:.93,gain:.66});
   if(id==='pipe'&&reason==='unavailable')Sfx.sample('lock',{at:'lock',gain:.6});
   done?.(reason)
 }})
}
function posterStill(key){
 const src=TideAsset(key+'.jpg');
 film.style.setProperty('--still','url("'+src+'")');film.classList.add('withStill');
}
function replayButton(id,label=id==='pipe'?'重听':'重看'){
 return button('replay-'+id,'▷　'+label,'minor')
}
// 打卡也会唤起童年回忆，但不替玩家调查自行车或衣柜。旧存档可直接从手记重看。
function hasMemory(){
 return f.gate||state.seen.bike||state.seen.suit||state.notes.includes('bike')||state.notes.includes('suit')
}
function audioShelf(){
 let ids=['opening'];
 if(hasMemory())ids.push('memory');
 if(f.radio)ids.push('radio');
 if(f.echo)ids.push('pipe');
 for(let i=0;i<epilogues.length;i++)if(pref.ends.includes(i))ids.push(epilogues[i]);
 const glyph='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M10 7.7l6.5 4.3L10 16.3Z"/></svg>';
 return '<div class="tide-shelf"><b>声音与影像　'+ids.length+'</b>'+ids.map(id=>button('replay-'+id,glyph+TideScenes.name(id),'entry')).join('')+'</div>'
}
function stopBell(){
 bellTimers.forEach(clearTimeout);bellTimers=[];Sfx.endSamples('bell');
 document.querySelectorAll('.tide-bells .lit').forEach(l=>l.classList.remove('lit'));
}
function bellLights(){
 return '<span class="tide-bells" aria-label="一短，两长"><i></i><i></i><i></i></span>'
}
function bell(here=false){
 stopBell();
 if(here){
   say('一短，两长。爸以前下夜班就是这么敲门的。',3700);
   $('caption').insertAdjacentHTML('afterbegin',bellLights());
 }
 const lights=(here?$('caption'):panel).querySelectorAll('.tide-bells i');
 Sfx.focus('bell');
 Sfx.sample('bell_code',{gain:.5,group:'bell',echo:.39});
 for(const [i,t,len] of [[0,0,150],[1,440,680],[2,1280,680]]){
  bellTimers.push(setTimeout(()=>lights[i]?.classList.add('lit'),t));
  bellTimers.push(setTimeout(()=>lights[i]?.classList.remove('lit'),t+len));
 }
 bellTimers.push(setTimeout(()=>{Sfx.focus();bellTimers=[]},2120))
}
function inGear(){
 Sfx.focus('gear');
 function drip(){
  if(mode!=='mini'||miniKey!=='gear')return;
  Sfx.sample('oil',{gain:.27,echo:.47,at:'lathe',rate:.96+Math.random()*.08});
  oilTimer=setTimeout(drip,3200+Math.random()*4100)
 }
 oilTimer=setTimeout(drip,1250)
}
function titleMenu(){
 window.TideGuide.stop();
 film.classList.remove('withStill');clearTimeout(oilTimer);stopBell();Sfx.endSamples();
 title.hidden=false;hud.hidden=true;film.hidden=true;dialog.hidden=true;panel.replaceChildren();mode='title';run=false;clearInput();Sfx.pause(true);
 const receiver='<i class="signal" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path fill="currentColor" d="M2 6.2C2 5.4 3.5 3 4.7 2.45L7 2c.75-.11 1.34.12 1.65.97l1.06 4.25q.2.9-.4 1.37L7.64 10q2.06 4.12 6.37 6.34l1.45-1.65q.49-.64 1.33-.4l4.16 1.1q1.12.31 1 1.51l-.44 2.42c-.59 1.45-2.71 2.67-4.07 2.57C10.4 20.8 3.21 13.94 2 6.2Z"/><path stroke="currentColor" stroke-width="1.45" stroke-linecap="round" d="M13.6 2.62a9.1 9.1 0 0 1 7.76 7.7M13.58 6.6a5.1 5.1 0 0 1 3.82 3.79"/></svg></i>';
 const arrow='<i class="signal" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></i>';
 title.classList.toggle('has-file',!!saved);
 $('titleActions').innerHTML=(saved?button('resume',arrow+'继续调查','answer')+button('new','重新开始','minor-link'):button('new',receiver+'接听电话','answer'))+button('about','操作说明','minor-link');
 document.querySelector('.edgeTitle').innerHTML=saved?'<span>存档　'+ROOMS[loc(saved.pos)][1]+'</span><em></em><span>结局 '+pref.ends.length+' / 3</span>':'<span>给芊芊</span><em></em><span>卡住时，点亮提示灯</span>';
 document.querySelector('.calling').textContent=saved?(saved.flags.beacon?'对岸回了两次灯。该出发了。':saved.flags.radio?'江面上，还有人在等你的信号。':saved.punch?.step==='drawer'?'爸说的那张纸，就在小抽屉里。':saved.flags.gate?'那七分钟里，厂里到底发生了什么？':'爸的下班卡，还插在考勤钟里。'):'爸没回来的第二个雨夜，电话响了。';
 icons()
}
function loc(p){return map?map.zone(p.x,p.z):p.z>13?'gate':p.z< -13?p.x< -10?'tunnel':p.x>10?'out':'dock':p.x< -10?p.z>0?'shop':'pump':p.x>10?p.z>0?'office':'archive':'hall'}
function clearInput(){
 for(let k in keys)keys[k]=false;stickX=stickY=0;dragId=joyId=null;$('thumb').style.transform='';if(document.pointerLockElement)document.exitPointerLock?.()
}
function modal(name,heading,body,cl='small',extra=''){
 if(bellTimers.length){stopBell();Sfx.focus()}
 clearInput();mode=name;dialog.hidden=false;panel.className=cl;hud.hidden=true;
 panel.innerHTML='<header class="panelBar"><h2>'+heading+'</h2><div class="right">'+extra+button('close',icon('close'),'square')+'</div></header>'+body;
 panel.querySelector('[data-a=close]').setAttribute('aria-label','关闭')
}
function close(){
 if(mode==='slip')return state.punch?.step==='drawer'?openSlip():collectSlip();
 if(mode==='stamping')return;
 const fromNewCard=mode==='inspect'&&panel.querySelector('[data-recovered]');
 clearTimeout(oilTimer);Sfx.endSamples('drawer');
 stopBell();
 Sfx.focus();
 if(bagPending){
   bagPending=false;
   Sfx.sample('rear_knock',{gain:.54,delay:.22,echo:1.3,at:'pipes'});
   say('爸，还有十一位师傅。十二个手印都在。等等，墙角的传声管响了。',4800)
 }
 dialog.hidden=true;panel.replaceChildren();hud.hidden=!run;mode=run?'':'title';if(run)Sfx.pause(false);clearInput();if(run)save();
 if(fromNewCard){Sfx.play('door');say('北门的船归调度室管。得先去西南角的机修间，把厂里的电接上。',6200)}
}
function full(){if(document.fullscreenElement){document.exitFullscreen?.();return}try{let p=$('stage').requestFullscreen?.({navigationUI:'hide'})||$('stage').webkitRequestFullscreen?.();if(p)p.then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>toast('请尝试浏览器自带的全屏方法'));else toast('请用浏览器的全屏功能并横置手机')}catch{toast('当前浏览器限制了全屏')}}
function instructions(){
 modal('how','操作说明','<div class="bodyText"><p><b>手机</b>　左半屏拖动行走，右半屏划动转头。靠近后点发亮的菱形，或对准物品按手掌。左下摇杆推到底会快走。</p><p><b>电脑</b>　WASD 移动，按住左键拖动视角，双击空处锁定鼠标，Esc 释放。点击近处菱形或按 E 互动，Shift 快走，方向键也能转头。</p><p><b>M</b> 厂区图　 <b>J</b> 手记与物品　 <b>F</b> 手电　 <b>H</b> 答题提示。</p><p><b>芊芊的提示灯</b>　点右上角的灯泡，选一到四年级。每答对一道语文题，就能多看一条当前的提示。答错可以重试或换题，读过的提示随时能再看。找不到路可以点「帮我指路」。遇到机关，还能把最后一条提示贴在旁边。</p><p>手记中的纸张可上下滑动。「声音与影像」能重听录音、重看片段。播放中按空格暂停，按 Esc 跳过。</p><p class="muted">进度自动保存在本机当前浏览器。使用同一个文件续玩。三个结局共用离港前存档。</p></div><div class="footBtns">'+button('close','知道了','primary')+'</div>')
}
function startIntro(){
 film.classList.remove('finalAct');
 if(touch&&!document.fullscreenElement&&document.documentElement.requestFullscreen)full();
 close();Sfx.reset();Sfx.start();Sfx.mute(pref.mute);Sfx.pause(false);run=false;mode='intro';title.hidden=true;film.hidden=true;
 recording('opening',()=>{
  Sfx.focus('movie');posterStill('factory');film.hidden=false;
 film.innerHTML='<div class="filmText callText"><div class="serial">1997 / 07 / 18　　22:16　　临江机修总厂</div><h2>爸的车还在。</h2><p>今天下午，门卫跟我说：「昨晚十一点四十五，你爸打完卡就一个人回家了。我亲眼看见的。」</p><p>可刚才，爸在电话里叫我去替他打下班卡，还叫我收好考勤钟底下那张纸。</p><p>我从气窗翻进传达室。爸每天骑回家的那辆二八车，就靠在墙边。后座上的红布条还在滴水。</p><p class="promise">卷闸门右边，考勤钟里插着一张卡。</p><div class="footBtns">'+button('begin','打开手电　→','primary')+replayButton('opening','重看')+button('return','返回','plain')+'</div></div>'
 })
}
function build(){
 if(kit&&map)return;
 kit=makeWorld(game);map=buildFactory(kit);kit.resize(pref.high);
 for(let s of map.spots){
 let el=document.createElement('button');el.className='pin';el.setAttribute('aria-label',s.title);el.dataset.a='spot-'+s.id;el.hidden=true;$('markers').appendChild(el);s.el=el
 }
}
function begin(cont){
 window.TideGuide.stop();
 film.classList.remove('finalAct','withStill');Sfx.focus();Sfx.endSamples();
 if(busy)return;busy=true;clearInput();Sfx.start();Sfx.pause(false);Sfx.mute(pref.mute);if(cont)Sfx.reset();
 let data=cont&&saved?saved:empty();mode='loading';title.hidden=true;film.hidden=false;film.innerHTML='<div class="filmText"><div class="serial">临江机修总厂　/　正在点亮手电</div></div>';
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
 try{
 build();state=data;f=state.flags;player={...state.pos};elapsed=state.time;nextStorm=elapsed+11;storm=0;map.sync(f,.01,true);
 if(!map.free(player.x,player.z,.33)){player={...empty().pos}}
 lastZone='';run=true;fresh=!cont;close();film.hidden=true;
 if(cont&&state.punch)restoreSlip();
 else if(fresh)say(touch?'左手拖动行走，右手转头。靠近光点点菱形，卡住时点「提示」。':'WASD 行走，按住鼠标拖动转头。靠近光点按 E，卡住时按 H。',7400);
 else say('已回到上一次停留的地方。',2100);
 $('tools').querySelector('[data-a=flash]').classList.toggle('on',f.light);
 }catch(e){console.error(e);film.innerHTML='<div class="filmText"><h2>无法点亮车间</h2><p>请用支持 WebGL 的新版浏览器打开，并打开图形加速。</p>'+button('return','返回')+'</div>'}finally{busy=false}
 }))
}
function pause(){
 save();Sfx.pause(true);modal('pause','暂停调查','<div class="bodyText"><p class="muted">'+ROOMS[place||'gate'][1]+'　·　'+(canSave?'已自动保存':'仅本次会话')+'　·　已解锁 '+pref.ends.length+' / 3 个结局</p><div class="controls">'+button('quality','画质　'+(pref.high?'精细':'流畅'))+button('mute','声音　'+(pref.mute?'关':'开'))+button('sens','视角　'+(pref.sens===1?'标准':pref.sens>1?'灵敏':'柔和'))+button('full','切换全屏')+button('about','操作说明')+button('return','回到标题')+'</div></div><div class="footBtns">'+button('close','继续调查','primary')+'</div>')
}
function foot(inner){return '<div class="footBtns">'+inner+'</div>'}
function record(id){if(!state.notes.includes(id))state.notes.push(id);save()}
function doc(id,back=false){
 if(id==='dispatchSlip')return drawerView('compare',true);
 const [name,who,body,stamp]=DOCS[id];record(id);
 const text=body+(id==='radioMsg'&&!state.notes.includes('rota')?'<br><br>「那十一个人」……北墙的出勤黑板上，还能找到他们的名字吗？':'');
 const audio={radioMsg:'radio',echoMsg:'pipe',bike:'memory',suit:'memory'}[id];
 if(!audio)Sfx.play('paper');
 const extra=id==='ledger'&&state.notes.includes('dispatchSlip')?button('doc-dispatchSlip','对照单据','plain'):audio?replayButton(audio):(id==='chart'?bellLights()+button('bellSample','▷　试听'): '');
 modal('doc',name,'<div class="bodyText"><div class="paper">'+text+'<br><span class="stamp">'+stamp+'</span></div></div><div class="rowline"><small class="muted">'+who+'　·　已记入手记</small><div>'+ (back?button('book','返回手记','plain'):'')+button('close','收起','primary')+'</div></div>','small',extra)
}
function inspect(id,back=false,reverse=false){
 const [name,desc]=INVENTORY[id];modal('inspect',name,'<div class="inspection"><div id="viewer"></div><div class="bodyText"><p class="gold">实物检视　/　拖动旋转、轻点纸件翻面</p><p>'+desc+'</p>'+button(back?'book':'close',back?'返回手记':'收进背包','primary')+'</div></div>','');
 window.inspect3D?.($('viewer'),id,reverse);
 if(reverse){$('viewer').dataset.recovered='1';Sfx.focus('evidence')}
 if(id==='list')Sfx.sample('paper_fold',{gain:.42,echo:.31,group:'paper'})
}
function book(){
 let inv=Object.keys(INVENTORY).filter(k=>k==='card'?f.gate:f[k]);let items=inv.map(k=>button('item-'+k,INVENTORY[k][0]+(['gear','remote','cog'].includes(k)&&f[{gear:'power',remote:'crane',cog:'gear'}[k]]?'　· 已装':''),'entry')).join('');
 let notes=state.notes.slice().reverse().map(k=>button('doc-'+k,DOCS[k][0]+'　↗','entry')).join('');
 modal('book','随身手记','<div class="bodyText journal"><div><b>实物检视　'+inv.length+'</b>'+(items||'<p>背包暂时是空的。</p>')+'</div><div><b>调查记录　'+state.notes.length+'</b>'+(notes||'<p>调查过的纸张和录音会留在这里。</p>')+'</div>'+audioShelf()+'</div><div class="rowline rule"><span class="muted">已到访 '+state.visited.length+' / 9　　结局 '+pref.ends.length+' / 3</span>'+button('map','查看厂区图')+'</div>','',button('showMedia','声音与影像 ↓'))
}
function mapUI(){
 let layout={gate:[-6,13,12,9],hall:[-10,-13,20,26],office:[10,0,12,13],shop:[-22,0,12,13],pump:[-22,-13,12,13],archive:[10,-13,12,13],tunnel:[-22,-24,12,11],out:[10,-24,12,11],dock:[-10,-24,20,11]};
 let s='<svg class="atlas" viewBox="-236 -259 472 497"><path d="M-230-250H230" stroke="#6399a4" stroke-dasharray="12 4"/>';
 for(let [k,[x,z,w,d]] of Object.entries(layout)){
 let b=state.visited.includes(k),here=k===place;
 s+='<rect x="'+(x*10+2)+'" y="'+(z*10+2)+'" width="'+(w*10-4)+'" height="'+(d*10-4)+'" fill="'+(here?'#455149':b?'#20383c':'#162629')+'" stroke="'+(here?'#e4bd77':'#52797a')+'" stroke-width="2"/><text x="'+((x+w/2)*10)+'" y="'+((z+d/2)*10+5)+'" text-anchor="middle" font-size="16" fill="'+(here?'#ffe2a0':b?'#dfdcca':'#8aa8a8')+'">'+ROOMS[k][1]+'</text>'
 }
 for(let [x,z,a,k] of [[0,13,0,'gate'],[-10,7,1],[10,7,1],[-10,-7,1],[10,-7,1,'crane'],[0,-13,0,'dock'],[16,-13,0,'echo'],[-16,-13,0,'drained']])s+='<path transform="translate('+x*10+','+z*10+') rotate('+(a*90)+')" stroke="'+(k&&!f[k]?'#d7734b':'#b2ecca')+'" stroke-width="7" d="M-13 0h26"/>';
 s+='<g transform="translate('+player.x*10+','+player.z*10+') rotate('+(-player.yaw*180/PI)+')"><circle r="17" fill="#16474e" stroke="#d1eae4"/><path d="M0-14L10 10 0 6 -10 10Z" fill="#fff7ca"/></g></svg>';
 modal('map','厂区图　·　上北下南','<div class="atlasBox">'+s+'<div class="bodyText"><b>你在'+ROOMS[place||'gate'][1]+'</b><p>北面临江，正门在南。<br><span style="color:#b2ecca">━ 可通行</span>　<span style="color:#ed986c">━ 受阻</span></p><div class="muted">供电　'+(f.power?'备用机运行':'中断')+'<br>水位　'+(f.drained?'已回落':'高位')+'<br>吊箱　'+(f.crane?'已移开':'东侧')+'<br>北门　'+(f.dock?'已开启':'关闭')+'</div><p>'+button('hint','查看提示')+'</p></div></div>','')
}
function nextHint(){
 if(!f.gate)return 'clock';if(!f.cog)return 'cog';if(!f.gear)return 'gear';if(!f.power)return 'power';if(!f.radio)return 'radio';if(!f.drained)return 'pump';if(!f.remote)return 'remote';if(!f.crane)return 'crane';if(!f.dock)return 'dock';return 'pilot'
}
let miniKey='',selectRow=[0,0,0];
function hint(key=nextHint()){
 if(!run || !['','mini','map'].includes(mode))return;
 window.QianHints.open({state,f,mode,key,save,clearInput,setMode:m=>{mode=m},hud,panel,Sfx,lead:(key,index)=>{if(mode==='map')close();window.TideGuide.start({key,index,player,map,state,hud})}})
}
const titles={clock:'考勤钟　·　七月十七日夜班',gear:'调速器试车台',pump:'联动排水阀',radio:'调度电台',crane:'桥吊操纵台',echo:'江心传声管',beacon:'江防信号灯',pilot:'江运十二号 · 雾航台'};
function mini(k){
 miniKey=k;modal('mini',titles[k],'<div class="instrumentBody" id="instrument"></div>','instrument',button('miniHint','提示','minor'));
 const get=window.Mechanisms[k]||window.Instruments[k]||window.SignalBox[k],root=$('instrument');
 if(k==='gear')inGear();
 if(k==='echo'||k==='radio')Sfx.focus('listen');
 get(root,()=>{
  if(!root.isConnected||mode!=='mini')return;
  if(k==='clock')return stampClock();
  const cue={radio:'radio',echo:'pipe',gear:'gear'}[k];
  if(cue){
   // Make a completed puzzle durable before playing a recording.
   f[k]=true;
   if(k==='radio')record('radioMsg');
   else if(k==='echo')record('echoMsg');
   else save();
   recording(cue,()=>{close();solved(k)})
  }else{close();solved(k)}
 })
}
function flag(k,s,a='solve'){f[k]=true;save();if(s)say(s,5100);if(a)Sfx.play(a);if(shots[k])cinema(k)}

// 既可以在初次打卡后看，也可以由随身手记直接调出同一对单据。
function drawerView(step,review=false){
 clearInput();stopBell();window.TideGuide.stop();
 hud.hidden=true;dialog.hidden=false;mode=review?'slipReview':'slip';
 Sfx.focus('evidence');
 window.TideSlip.show(panel,step,review,state.notes.includes('ledger'));
}
function openSlip(){
 if(mode!=='slip'||state.punch?.step!=='drawer')return;
 state.punch.step='compare';record('dispatchSlip');
 drawerView('compare');
}
function collectSlip(){
 if(mode!=='slip'||state.punch?.step!=='compare')return;
 const memory=!state.punch.remembered;
 state.punch.step='card';save();
 Sfx.endSamples('drawer');Sfx.sample('card',{gain:.35,group:'paper'});
 const finish=()=>{
   delete state.punch;save();
   inspect('card',false,true)
 };
 if(memory)recording('memory',finish);
 else finish()
}
function restoreSlip(){
 if(!f.gate||!state.punch)return;
 if(state.punch.step==='card'){delete state.punch;save();inspect('card',false,true)}
 else drawerView(state.punch.step);
}
function stampClock(){
 // 一旦压下红柄便保存。开屉、对照途中关闭页面，下次原地接续。
 const remembered=hasMemory();
 mode='stamping';state.punch={step:'drawer',remembered};
 f.gate=true;save();clearInput();window.TideGuide.stop();
 panel.inert=true;panel.querySelector('.ins-card')?.classList.add('rd-pressed');
 Sfx.sample('punch',{gain:.42});
 setTimeout(()=>{
  panel.inert=false;
  if(mode!=='stamping')return;
  drawerView('drawer')
 },285)
}
function solved(k){
 if(k==='pilot'){cinema('sail',ending);return}
 if(k==='gear'){flag('gear','备用机组在总装车间南端，靠近传达室。',null);inspect('gear');return}
 if(k==='radio'){flag('radio','调度台已接通。我听见西北角传来继电器的响声。',null);doc('radioMsg');return}
 if(k==='pump'){flag('drained','水线在往下落。北边涵洞里露出一辆手推车。',null);return}
 if(k==='crane'){flag('crane','吊箱腾出了地方。档案库就在后面。',null);return}
 if(k==='echo'){flag('echo','档案库北墙的门开了。江边还有一座信号楼。',null);doc('echoMsg');return}
 if(k==='beacon'){flag('beacon','对岸回了两次灯。现在，得去北门栈桥把名单带出去。','radio');storm=.42;return}
}
function fitting(k,name,object,desc,go){
 modal('fit',name,'<div class="bodyText"><p>'+desc+'</p><p class="gold">随身物品　/　'+INVENTORY[object][0]+'</p></div>'+foot(button('close','暂不安装')+button('fitNow',go,'primary')));
 panel.querySelector('[data-a=fitNow]').onclick=e=>{e.stopPropagation();close();if(k==='power'){flag('power','灯亮了。到东南角的调度室查查，昨晚谁跟爸上了船？','power');storm=.25}else{flag('coupled','插头咬合，控制灯亮了。','click');mini('crane')}}
}
function filePuzzle(){
 record('logbook');selectRow=[0,0,0];
 modal('mini','核对工时袋','<div class="bodyText"><div class="paper">七月十七日　临工工时簿<br>背页写着，<b>陆守川领班，带队去江心泵站</b>。临工人数被涂掉了。<br>按领班姓氏、临工人数（不算领班）、去向转动印轮。<div id="rackPuzzle">'+[0,1,2].map((i)=>button('row'+i,['方','九人','北桥'][i],'')).join('')+'</div></div></div><div class="rowline">'+button('miniHint','提示','plain')+button('checkList','核对存根','primary')+'</div>');miniKey='list'
}
function boat(){
 modal('boat','渡船就在面前','<div class="bodyText"><p>驾驶台需要一条避开浅滩的雾航路线。调度室和检修涵洞各有半份记录。</p><p class="gold">'+(f.beacon?'江对岸收到了信号。得把工时袋送到岸上。':f.list?'十二个指印都在这里了。档案库那头，还有人等着我回应。':'船可以开。可和爸困在一起的工友都叫什么？档案库应该有他们的名字。')+'</p><p class="muted">离港会进入结局，之后仍可从这里继续调查。</p></div>'+foot(button('close','回厂调查')+button('helm','走进驾驶舱','primary')))
}
// 实景镜头借用游戏摄影机。跳过和自然结束都恢复原地朝向。
const shots={
 power:[[-1,1.94,7.33],[-1.18,1.68,6.48],[-5,1.24,9.67],'总装车间　·　备用电源接通',2.75],
 drained:[[-14.82,1.25,-8.45],[-15.94,1.68,-10.55],[-16,1.19,-14.01],'水泵房　·　涵洞的水正在消退',3.52],
 crane:[[.33,2.18,-3.81],[1.08,1.76,-5.43],[8.61,2.35,-7.68],'总装车间　·　吊箱让出了东侧入口',3.65],
 dock:[[1.03,1.76,-7.62],[.2,1.59,-10.5],[0,1.64,-18.2],'北门　·　江运十二号还在',3.26],
 beacon:[[13.53,1.87,-19.81],[14.15,2.41,-22.27],[15,2.38,-32.4],'江心方向　·　两次回灯',3.37],
 sail:[[-1.12,2.51,-21.18],[-2.51,5.37,-29.06],[-2.25,2.13,-41.72],'北门栈桥　·　离港',4.51]
};
let rolling=null;
function cinema(id,end){
 if(!run||!shots[id])return;
 clearInput();hud.hidden=true;mode='cut';$('cut').hidden=false;
 let [start,finish,target,text,length]=shots[id];rolling={id,start,finish,target,text,length,end,t0:performance.now()};
 $('cineText').textContent=text;save();
 Sfx.focus('cut');
 if(id==='drained'){
   Sfx.sample('pump',{at:'pump',gain:.53,group:'cut',echo:1.18});
   Sfx.sample('cart',{at:'cart',gain:.62,group:'cut',delay:1.42,echo:1.45})
 }
 if(id==='crane'){
   Sfx.sample('cable_load',{at:'crane',gain:.6,group:'cut',echo:1.11});
   Sfx.sample('cable_stop',{at:'crane',gain:.56,group:'cut',delay:2.5,echo:1.17})
 }
}
function stopCinema(skip=true){
 if(!rolling)return;Sfx.focus();if(skip)Sfx.endSamples('cut');let {id,end}=rolling;rolling=null;$('cut').hidden=true;hud.hidden=false;mode='';
 map.sync(f,0,true);if(end){kit.camera.position.fromArray(shots.sail[1]);kit.camera.lookAt(...shots.sail[2]);kit.draw(elapsed,f,0);end()}else draw(0)
}
function movie(now){
 let {id,start,finish,target,length,t0}=rolling;
 let u=clamp((now-t0)/1000/length,0,1),v=u*u*(3-2*u),c=kit.camera;
 c.position.fromArray(start.map((a,i)=>a+(finish[i]-a)*v));c.lookAt(...target);
 // 骤然变化的灯光与门、吊箱水位共用触发状态。
 let dt=Math.min(.5,(now-(rolling.last||t0))*.001);rolling.last=now;elapsed+=dt;
 map.sync(f,dt);Sfx.update(c.position.x,c.position.z,c.rotation.y,map.zone(c.position.x,c.position.z),f);
 kit.draw(elapsed,f,id==='power'?Math.max(0,1-6*u):0);if(u>=1)stopCinema(false)
}
function ending(){
 window.TideGuide.stop();
 save();run=false;hud.hidden=true;mode='ending';clearInput();film.classList.add('finalAct');film.hidden=true;
 let i=f.beacon?2:f.list?1:0;if(!pref.ends.includes(i)){pref.ends.push(i);write('pref',pref)}
 let [name,...paras]=ENDINGS[i];
 const id=epilogues[i];
 recording(id,()=>{
  Sfx.focus('movie');
  if(i===2){
    posterStill('reunion');
    // 回家路上的应答。使用同一组门声和传声管音色，重看时停止余音。
    for(const [tone,delay,gain,rate,balance] of [["door_code",2.93,0.28,1.18,0.21],["door_code",5.27,0.34,1.35,-0.21],["pipe_low",2.94,0.1776,0.893,0.21],["pipe_low",3.3129,0.24,1.0028,0.21],["pipe_low",4.0247,0.2808,1.1922,0.21],["pipe_low",5.28,0.2072,1.12,-0.21],["pipe_low",5.6059,0.28,1.2578,-0.21],["pipe_low",6.2281,0.3276,1.4952,-0.21]]){
      Sfx.sample(tone,{group:'home',echo:0,delay,gain,rate,balance})
    }
   }
  film.hidden=false;
 film.innerHTML='<div class="filmText"><div class="serial">结局 0'+(i+1)+'　/　已找到 '+pref.ends.length+' 个结局　·　调查记录 '+state.notes.length+' 份</div><h2>'+name+'</h2>'+paras.map(s=>'<p>'+s+'</p>').join('')+foot(button('resume','回到离港前','primary')+replayButton(id,'重看')+button('return','回到标题'))+'</div>'
 })
}
function interact(id){
 let s=map.spots.find(k=>k.id===id);
 if(!s||!s.show(f)||!near(s)||!run||mode)return;
 const triggerMemory=(id==='bike'||id==='suit')&&!hasMemory();
 state.seen[id]=true;save();
 if(triggerMemory){record(id);recording('memory',()=>doc(id));return}
 Sfx.play('tap');
 if(DOCS[id]){doc(id);return}
 switch(id){
 case 'clock':if(f.gate)inspect('card');else mini('clock');break;
 case 'cog':flag('cog','黄铜轮的齿尖，和车床上那两枚轮子一样亮。','pick');inspect('cog');break;
 case 'gear':if(f.gear)return say('三根轴的转速都对了。调速器已经取下。');
 if(!f.cog)return say('试车台少一枚小齿轮。师傅习惯把小零件留在桌上。');mini('gear');break;
 case 'power':if(f.power)return say('机组低声轰鸣。调度台有电了。');
 if(!f.gear)return say('调速器被人拆走了。防尘盖写着「送机修间试车」。');
 fitting('power','备用发电机','gear','空着的传动轴上，有父亲习惯刻下的两道斜杠。调速器的套筒上也有。','装入并启动');break;
 case 'radio':if(f.radio)return doc('radioMsg');if(!f.power)return say('电台的指针纹丝不动。得先恢复总装车间的备用电源。');mini('radio');break;
 case 'pump':if(f.drained)return say('水已经退下去了。北墙后面就是涵洞。');
 if(!f.power||!f.radio)return say(f.power?'远动灯还没亮。调度室的电台必须接通信号。':'三块表都是黑的。泵房缺电，先去找备用发电机。');mini('pump');break;
 case 'remote':flag('remote','手柄上刻着「总装跨」。插头还裹着防水胶套。','pick');inspect('remote');break;
 case 'crane':if(f.crane)return say('吊箱已经停在装卸位。档案库入口露出来了。');
 if(!f.remote)return say('底下只有一个空插口。工具车上的领料联也许能告诉我手柄在哪。');
 if(f.coupled)return mini('crane');fitting('crane','桥吊操纵台','remote','一只用油布包着的插口，和手柄的接头刚好配对。','装上手柄');break;
 case 'list':if(f.list)return doc('logbook');filePuzzle();break;
 case 'dock':if(f.dock)return say('北门已开启。穿过总装车间就能到栈桥。');
 flag('dock','车间北边的卷闸开了。雾里有一艘船。','door');break;
 case 'echo':if(f.echo)return doc('echoMsg');if(!f.list)return say('铜管那边有人在敲。得先在档案库查清是哪一班人。');mini('echo');break;
 case 'beacon':if(f.beacon)return say('他们收到了。现在要去北门栈桥，找到渡船。');mini('beacon');break;
 case 'boat':boat();break;
 case 'freight':say('吊箱封死了入口。桥吊操纵台就在东边的黄柜上。');break;
 case 'dockDoor':say('门上钉了张纸条。汛期由东边档案库代管北门。');break;
 case 'flood':say('还有水在往外涌。这里的排水阀得先恢复工作。');break;
 case 'gateDoor':say('爸说的小抽屉就在考勤钟底下。先去左边桌上看看交班通知。');break;
 case 'bell':bell(true);break;
 
 case 'poster':say('每个班都平安回家。最后两个字被人抹过，又重新描了一遍。');break;
 default:say('有些痕迹很新。')
 }
}
function dispatch(a){
 if(!a||busy||TideScenes.active||mode==='stamping')return;
 if(a==='openSlip')return openSlip();
 if(a==='keepSlip')return collectSlip();
 if(a==='traceSlip'){
   const pair=panel.querySelector('.rd-pair');
   if(pair){pair.classList.add('rd-twice');pair.closest('.rd-episode').classList.remove('rd-review');Sfx.endSamples('drawer');window.TideSlip.traceTimes(panel)}
   return
 }
 if(mode==='slipReview')Sfx.endSamples('drawer');
 if(a.startsWith('replay-'))return recording(a.slice(7),null,true);
 if(a==='bellSample')return bell();
 if(a==='showMedia'){
  const page=panel.querySelector('.journal'),shelf=panel.querySelector('.tide-shelf');
  if(page&&shelf){
   page.scrollTop=page.scrollHeight;
   const first=shelf.querySelector('button');
   if(first)first.focus({preventScroll:true});
  }
  return
 }
 if(a==='skip')return stopCinema();
 if(a==='close'){close();return}
 if(a==='return'){if(run)save();titleMenu();return}
 if(a==='full'){full();return}
 if(a==='mute'){setMute();if(mode==='pause')pause();else toast(pref.mute?'已静音':'声音已开启');return}
 if(a==='new'){if(saved)modal('reset','从头调查','<div class="bodyText">开始后会覆盖当前调查进度。已经找到的结局会保留。</div>'+foot(button('close','取消')+button('fresh','重新开始','primary')));else startIntro();return}
 if(a==='about')return instructions();if(a==='fresh')return startIntro();
 if(a==='begin'||a==='resume')return begin(a==='resume');if(!run)return;
 if(a==='quality'){pref.high=!pref.high;kit.resize(pref.high);write('pref',pref);return pause()}
 if(a==='sens'){pref.sens=pref.sens===1?1.4:pref.sens>1?.7:1;write('pref',pref);return pause()}
 if(a==='flash'){f.light=!f.light;$('tools').querySelector('[data-a=flash]').classList.toggle('on',f.light);if(!Sfx.sample('torch',{gain:.37}))Sfx.play('click');save();return}
 if(a==='use'){if(active)interact(active.id);else say('靠近闪光处，把它移到视野中央。',2100);return}
 if(a.startsWith('spot-'))return interact(a.slice(5));
 if(a==='pause')return pause();if(a==='map')return mapUI();if(a==='book')return book();
 if(a.startsWith('doc-'))return doc(a.slice(4),true);if(a.startsWith('item-'))return inspect(a.slice(5),true);
 if(a==='hint')return hint();if(a==='miniHint')return hint(miniKey);
 
 if(a.startsWith('row')){
 let i=+a[3],opts=[['方','陈','陆'],['九人','十人','十一人','十二人'],['北桥','江心泵站','老窑']][i];selectRow[i]=(selectRow[i]+1)%opts.length;panel.querySelector('[data-a='+a+']').textContent=opts[selectRow[i]];Sfx.play('click');return
 }
 if(a==='checkList'){
 if(selectRow.join()!=='2,2,1'){Sfx.play('fail');toast('对不上。调度室的黑板上还留着临工人数。');return}
 close();flag('list','',null);bagPending=true;inspect('list');return
 }
 if(a==='helm')mini('pilot')
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-a]');if(b){e.preventDefault();dispatch(b.dataset.a)}});
function live(){return run&&!mode&&!document.hidden}
function look(dx,dy){
 player.yaw-=dx*pref.sens;player.pitch=clamp(player.pitch-dy*pref.sens,-1.25,1.19)
}
function steerJoy(e){
 let x=(e.clientX-joy.x),y=(e.clientY-joy.y),r=$('stick').offsetWidth*.39,d=Math.max(Math.hypot(x,y),r);
 stickX=x/d;stickY=y/d;$('thumb').style.transform='translate('+stickX*r*.78+'px,'+stickY*r*.78+'px)'
}
game.addEventListener('pointerdown',e=>{
 if(!live())return;
 if(e.pointerType==='touch'){touch=true;document.body.classList.add('touch')}
 if(document.pointerLockElement===game){if(active)interact(active.id);return}
 try{game.setPointerCapture(e.pointerId)}catch{}
 if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.43&&joyId===null){
 joyId=e.pointerId;let b=$('stick').getBoundingClientRect(),v={x:b.left+b.width*.5,y:b.top+b.height*.5};joy=Math.hypot(e.clientX-v.x,e.clientY-v.y)<b.width*.63?v:{x:e.clientX,y:e.clientY};steerJoy(e)
 }else if(dragId===null){dragId=e.pointerId;drag={x:e.clientX,y:e.clientY,m:0}}
});
document.addEventListener('pointermove',e=>{
 if(!live())return;
 if(document.pointerLockElement===game){look(e.movementX*.0025,e.movementY*.0025);return}
 if(e.pointerId===joyId)steerJoy(e);
 if(e.pointerId===dragId){
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y,k=e.pointerType==='mouse'?2.5/Math.max(460,innerHeight):2.03/innerHeight;
 drag.m+=Math.abs(dx)+Math.abs(dy);look(dx*k,dy*k);drag.x=e.clientX;drag.y=e.clientY
 }
});
function release(e){
 if(joyId===e.pointerId){joyId=null;stickX=stickY=0;$('thumb').style.transform=''}
 if(dragId===e.pointerId){dragId=null;if(live()&&e.type==='pointerup'&&drag.m<7&&active&&Math.hypot(e.clientX-innerWidth/2,e.clientY-innerHeight/2)<60)interact(active.id)}
}
document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release);
game.addEventListener('dblclick',()=>{if(live()&&!touch)game.requestPointerLock?.()?.catch?.(()=>{})});
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||TideScenes.active)return;
 let k=e.code;
 if(mode==='stamping'){e.preventDefault();return}
 if((mode==='slip'||mode==='slipReview')&&['Space','Enter','KeyE','Escape'].includes(k)){
   if(k==='Enter'&&document.activeElement?.classList.contains('rd-interact'))return;
   e.preventDefault();if(e.repeat)return;
   if(mode==='slipReview'){Sfx.endSamples('drawer');return book()}
   return close()
 }
 if(mode==='cut'&&(k==='Escape'||k==='Space')){stopCinema();return}
 if(k==='Escape'&&!e.repeat){if(!dialog.hidden)close();else if(live())pause();return}
 if(run&&mode&&((mode==='map'&&k==='KeyM')||(mode==='book'&&k==='KeyJ')||(mode==='hint'&&k==='KeyH'))&&!e.repeat){close();return}
 if(!live())return;
 if(k.startsWith('Arrow')||k==='Space'||k==='Tab')e.preventDefault();keys[k]=true;
 if(!e.repeat)dispatch(({KeyE:'use',Space:'use',KeyF:'flash',KeyM:'map',KeyJ:'book',KeyH:'hint',KeyP:'pause',KeyI:'book'})[k])
});window.addEventListener('keyup',e=>keys[e.code]=false);
for(let ev of ['gesturestart','gesturechange','gestureend','contextmenu','dragstart'])document.addEventListener(ev,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(!e.target.closest('.bodyText,.filmText'))e.preventDefault()},{passive:false});
function suspend(){clearInput();if(run)save()}
window.addEventListener('blur',suspend);window.addEventListener('pagehide',suspend);
document.addEventListener('visibilitychange',()=>{if(document.hidden){suspend();if(live()||run&&!mode)pause()}});
window.addEventListener('resize',()=>{if(kit){kit.resize(pref.high);if(run&&!rolling)draw(0)}})
function near(s){return Math.hypot(player.x-s.x,player.z-s.z)<s.r&&map.clear(player.x,player.z,s.x,s.z)}
const pos=new THREE.Vector3();
function targets(){
 let best=1,selected=null;
 const w=innerWidth,h=innerHeight;
 for(let s of map.spots){
 let el=s.el,dist=Math.hypot(s.x-player.x,s.z-player.z);
 if(dist>9.35||!s.show(f)||!map.clear(player.x,player.z,s.x,s.z)){el.hidden=true;continue}
 pos.copy(s.v).project(kit.camera);
 if(pos.z>1||pos.z<0||Math.abs(pos.x)>.98||Math.abs(pos.y)>.966){el.hidden=true;continue}
 let isNear=dist<s.r;el.hidden=false;el.style.left=(pos.x+1)*w*.5+'px';el.style.top=(1-pos.y)*h*.5+'px';
 el.classList.toggle('near',isNear);el.classList.toggle('known',!!state.seen[s.id]);el.style.opacity=isNear?'1':state.seen[s.id]?'.37':'.79';el.tabIndex=isNear?0:-1;
 let d=Math.hypot(pos.x*kit.camera.aspect,pos.y);
 if(isNear&&d<Math.min(best,touch?.53:.46)){best=d;selected=s}
 }
 if(selected!==active){active=selected;$('use').classList.toggle('hot',!!active);$('verb').hidden=!active;
 if(active)$('verb').innerHTML=(touch?'':'<kbd>E</kbd>')+active.title
 }
}
function move(dt){
 let p=player;
 const key=k=>keys[k]?1:0;
 let a=key('KeyD')-key('KeyA')+stickX,b=key('KeyW')-key('KeyS')-stickY,d=Math.hypot(a,b);
 look((key('ArrowRight')-key('ArrowLeft'))*1.73*dt,(key('ArrowDown')-key('ArrowUp'))*1.25*dt);
 let v=(key('ShiftLeft')||key('ShiftRight')||Math.hypot(stickX,stickY)>.94?4.1:2.46)*Math.min(1,d);
 if(d>.1){let c=Math.cos(p.yaw),s=Math.sin(p.yaw),dx=(a*c-b*s)*dt*v/d,dz=-(a*s+b*c)*dt*v/d;
 if(map.free(p.x+dx,p.z))p.x+=dx;if(map.free(p.x,p.z+dz))p.z+=dz;
 steps+=v*dt;pace+=v*dt;if(steps>.91){steps-=.91;Sfx.play('step',place)}
 }
 let yy=1.62+(d>.1?Math.sin(pace*6.9)*.023:Math.sin(elapsed*1.4)*.006);
 kit.camera.position.set(p.x,yy,p.z);kit.camera.rotation.set(p.pitch,p.yaw,0,'YXZ');
 $('direction').textContent=['北','东北','东','东南','南','西南','西','西北'][((Math.round(-p.yaw/TAU*8)%8)+8)%8]
}
function locationCheck(){
 place=loc(player);
 if(place===lastZone)return;
 let [num,name]=ROOMS[place];$('areaNo').textContent=num;$('room').textContent=name;
 if(!state.visited.includes(place)){
 state.visited.push(place);if(lastZone){
 let desc={hall:'左边是机修间，右边是调度室。北门那头通往江边。',shop:'车床的皮带还有余温。工作桌上有张父亲的草图。',office:'桌上摊着昨晚的调度日志。北墙的黑板好像被人擦过。',pump:'墙上的水痕，足有一个人那么高。',archive:'一排工时袋。只有桌上的那一只还带着湿泥。',tunnel:'有人在水退之前就来过这里。',out:'雾对面有一点灯光，在等我的回答。',dock:'雾里的船还在。它盯着我，像一只睁着的眼睛。'};
 if(desc[place])say(desc[place]);
 if(['archive','office','tunnel'].includes(place))Sfx.play('scare')
 }
 save()
 }
 if(lastZone){$('zoneTitle').textContent=name;$('zoneTitle').style.opacity='1';clearTimeout(areaTimer);areaTimer=setTimeout(()=>$('zoneTitle').style.opacity='0',1550)}
 lastZone=place
}
function draw(dt){
 move(dt);map.sync(f,dt);locationCheck();
 if(elapsed>nextStorm){nextStorm=elapsed+24+Math.random()*41;storm=.82;setTimeout(()=>{if(live())Sfx.play('thunder')},680)}
 storm=Math.max(0,storm-dt*2.38);
 Sfx.update(player.x,player.z,player.yaw,place,f);kit.draw(elapsed,f,storm*(.65+.35*Math.cos(elapsed*41)));targets();window.TideGuide.update();
 if(elapsed-lastSave>2.8)save()
}
let last=0;
function loop(now){requestAnimationFrame(loop);let delta=now-last;if(delta<1000/(pref.high?65:42))return;last=now;if(rolling){movie(now);return}if(!live())return;
 let dt=Math.min(.095,Math.max(0,delta/1000));elapsed+=dt;draw(dt)
}
document.body.classList.toggle('touch',touch);titleMenu();requestAnimationFrame(loop);
})();

