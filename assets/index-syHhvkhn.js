(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,L=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Qe(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,R(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=1234567,at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function dt(e,t,n){return e===t?0:(n-e)/(t-e)}function ft(e,t,n){return(1-n)*e+n*t}function pt(e,t,n,r){return ft(e,t,1-Math.exp(-n*r))}function mt(e,t=1){return t-Math.abs(lt(e,t*2)-t)}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _t(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vt(e,t){return e+Math.random()*(t-e)}function yt(e){return e*(.5-Math.random())}function bt(e){e!==void 0&&(it=e);let t=it+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xt(e){return e*at}function St(e){return e*ot}function Ct(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Dt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function kt(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var At={DEG2RAD:at,RAD2DEG:ot,generateUUID:st,clamp:ct,euclideanModulo:lt,mapLinear:ut,inverseLerp:dt,lerp:ft,damp:pt,pingpong:mt,smoothstep:ht,smootherstep:gt,randInt:_t,randFloat:vt,randFloatSpread:yt,seededRandom:bt,degToRad:xt,radToDeg:St,isPowerOfTwo:Ct,ceilPowerOfTwo:wt,floorPowerOfTwo:Tt,setQuaternionFromProperEuler:Et,normalize:kt,denormalize:Ot},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mt.copy(this).projectOnVector(e),this.sub(Mt)}reflect(e){return this.sub(Mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mt=new B,Nt=new jt,Pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ft.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ft.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ft=new Pt,It=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lt=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rt(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var zt=Rt();function Bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ht,Ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=qe(`canvas`)),Ht.width=e.width,Ht.height=e.height;let t=Ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bt(t[e]/255)*255):t[e]=Bt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wt=0,Gt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kt(r[t].image)):e.push(Kt(r[t]))}else e=Kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var qt=0,Jt=new B,Yt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=st(),this.name=``,this.source=new Gt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=300,Yt.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Yt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qt=class extends Zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$t=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},en=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nn.setFromMatrixColumn(e,0).length(),i=1/nn.setFromMatrixColumn(e,1).length(),a=1/nn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(an,e,on)}lookAt(e,t,n){let r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),sn.crossVectors(n,ln),sn.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),sn.crossVectors(n,ln)),sn.normalize(),cn.crossVectors(ln,sn),r[0]=sn.x,r[4]=cn.x,r[8]=ln.x,r[1]=sn.y,r[5]=cn.y,r[9]=ln.y,r[2]=sn.z,r[6]=cn.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nn.set(r[0],r[1],r[2]).length(),o=nn.set(r[4],r[5],r[6]).length(),s=nn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rn.copy(this);let c=1/a,l=1/o,u=1/s;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=l,rn.elements[5]*=l,rn.elements[6]*=l,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nn=new B,rn=new tn,an=new B(0,0,0),on=new B(1,1,1),sn=new B,cn=new B,ln=new B,un=new tn,dn=new jt,fn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return un.makeRotationFromQuaternion(e),this.setFromRotationMatrix(un,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dn.setFromEuler(this),this.setFromQuaternion(dn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER=`XYZ`;var pn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mn=0,hn=new B,gn=new jt,_n=new tn,vn=new B,yn=new B,bn=new B,xn=new jt,Sn=new B(1,0,0),Cn=new B(0,1,0),wn=new B(0,0,1),Tn={type:`added`},En={type:`removed`},Dn={type:`childadded`,child:null},On={type:`childremoved`,child:null},kn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mn++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new fn,r=new jt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tn},normalMatrix:{value:new Pt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.multiply(gn),this}rotateOnWorldAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.premultiply(gn),this}rotateX(e){return this.rotateOnAxis(Sn,e)}rotateY(e){return this.rotateOnAxis(Cn,e)}rotateZ(e){return this.rotateOnAxis(wn,e)}translateOnAxis(e,t){return hn.copy(e).applyQuaternion(this.quaternion),this.position.add(hn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sn,e)}translateY(e){return this.translateOnAxis(Cn,e)}translateZ(e){return this.translateOnAxis(wn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vn.copy(e):vn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(yn,vn,this.up):_n.lookAt(vn,yn,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),gn.setFromRotationMatrix(_n),this.quaternion.premultiply(gn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Qe(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):Qe(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,e,bn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yn,xn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};kn.DEFAULT_UP=new B(0,1,0),kn.DEFAULT_MATRIX_AUTO_UPDATE=!0,kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends kn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},jn={type:`move`},Mn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Fn={h:0,s:0,l:0};function In(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=lt(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=In(i,r,e+1/3),this.g=In(i,r,e),this.b=In(i,r,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=Nn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return zt.workingToColorSpace(Ln.copy(this),e),Math.round(ct(Ln.r*255,0,255))*65536+Math.round(ct(Ln.g*255,0,255))*256+Math.round(ct(Ln.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,r=Ln.g,i=Ln.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=ze){zt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,r=Ln.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Fn);let n=ft(Pn.h,Fn.h,t),r=ft(Pn.s,Fn.s,t),i=ft(Pn.l,Fn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new V;V.NAMES=Nn;var Rn=class extends kn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new B,Bn=new B,Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new B,Yn=new Xt,Xn=new Xt,Zn=new Xt,Qn=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){zn.subVectors(r,t),Bn.subVectors(n,t),Vn.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(Bn),s=zn.dot(Vn),c=Bn.dot(Bn),l=Bn.dot(Vn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Hn)!==null&&Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Hn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Hn.x),s.addScaledVector(a,Hn.y),s.addScaledVector(o,Hn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Yn.setScalar(0),Xn.setScalar(0),Zn.setScalar(0),Yn.fromBufferAttribute(e,t),Xn.fromBufferAttribute(e,n),Zn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yn,i.x),a.addScaledVector(Xn,i.y),a.addScaledVector(Zn,i.z),a}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),Bn.subVectors(e,t),zn.cross(Bn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),zn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Un.subVectors(r,n),Wn.subVectors(i,n),Kn.subVectors(e,n);let s=Un.dot(Kn),c=Wn.dot(Kn);if(s<=0&&c<=0)return t.copy(n);qn.subVectors(e,r);let l=Un.dot(qn),u=Wn.dot(qn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Un,a);Jn.subVectors(e,i);let f=Un.dot(Jn),p=Wn.dot(Jn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Wn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Gn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Gn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Un,a).addScaledVector(Wn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tr):tr.fromBufferAttribute(r,t),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ur.subVectors(this.max,lr),rr.subVectors(e.a,lr),ir.subVectors(e.b,lr),ar.subVectors(e.c,lr),or.subVectors(ir,rr),sr.subVectors(ar,ir),cr.subVectors(rr,ar);let t=[0,-or.z,or.y,0,-sr.z,sr.y,0,-cr.z,cr.y,or.z,0,-or.x,sr.z,0,-sr.x,cr.z,0,-cr.x,-or.y,or.x,0,-sr.y,sr.x,0,-cr.y,cr.x,0];return!pr(t,rr,ir,ar,ur)||(t=[1,0,0,0,1,0,0,0,1],!pr(t,rr,ir,ar,ur))?!1:(dr.crossVectors(or,sr),t=[dr.x,dr.y,dr.z],pr(t,rr,ir,ar,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new B,new B,new B,new B,new B,new B,new B,new B],tr=new B,nr=new $n,rr=new B,ir=new B,ar=new B,or=new B,sr=new B,cr=new B,lr=new B,ur=new B,dr=new B,fr=new B;function pr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fr.fromArray(e,a);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),s=t.dot(fr),c=n.dot(fr),l=r.dot(fr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mr=hr();function hr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function gr(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=ct(e,-65504,65504),mr.floatView[0]=e;let t=mr.uint32View[0],n=t>>23&511;return mr.baseTable[n]+((t&8388607)>>mr.shiftTable[n])}function _r(e){let t=e>>10;return mr.uint32View[0]=mr.mantissaTable[mr.offsetTable[t]+(e&1023)]+mr.exponentTable[t],mr.floatView[0]}var vr=class{static toHalfFloat(e){return gr(e)}static fromHalfFloat(e){return _r(e)}},yr=new B,br=new z,xr=0,Sr=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix4(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyNormalMatrix(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.transformDirection(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.round(e*t)}},Cr=class extends Sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wr=class extends Sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},H=class extends Sr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tr=new $n,Er=new B,Dr=new B,Or=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Tr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Er,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Dr)),this.expandByPoint(Er.copy(e.center).sub(Dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kr=0,Ar=new tn,jr=new kn,Mr=new B,Nr=new $n,Pr=new $n,Fr=new B,Ir=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?wr:Cr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Pt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ar.makeRotationFromQuaternion(e),this.applyMatrix4(Ar),this}rotateX(e){return Ar.makeRotationX(e),this.applyMatrix4(Ar),this}rotateY(e){return Ar.makeRotationY(e),this.applyMatrix4(Ar),this}rotateZ(e){return Ar.makeRotationZ(e),this.applyMatrix4(Ar),this}translate(e,t,n){return Ar.makeTranslation(e,t,n),this.applyMatrix4(Ar),this}scale(e,t,n){return Ar.makeScale(e,t,n),this.applyMatrix4(Ar),this}lookAt(e){return jr.lookAt(e),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new H(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Qe(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Nr.setFromBufferAttribute(n),this.morphTargetsRelative?(Fr.addVectors(this.boundingBox.min,Nr.min),this.boundingBox.expandByPoint(Fr),Fr.addVectors(this.boundingBox.max,Nr.max),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(Nr.min),this.boundingBox.expandByPoint(Nr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Qe(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(Nr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Pr.setFromBufferAttribute(n),this.morphTargetsRelative?(Fr.addVectors(Nr.min,Pr.min),Nr.expandByPoint(Fr),Fr.addVectors(Nr.max,Pr.max),Nr.expandByPoint(Fr)):(Nr.expandByPoint(Pr.min),Nr.expandByPoint(Pr.max))}Nr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Fr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Fr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Fr.fromBufferAttribute(a,t),o&&(Mr.fromBufferAttribute(e,t),Fr.add(Mr)),r=Math.max(r,n.distanceToSquared(Fr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fr.fromBufferAttribute(e,t),Fr.normalize(),e.setXYZ(t,Fr.x,Fr.y,Fr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=st()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=st()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var zr=new B,Br=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Dt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix4(e),this.setXYZ(t,zr.x,zr.y,zr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyNormalMatrix(e),this.setXYZ(t,zr.x,zr.y,zr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.transformDirection(e),this.setXYZ(t,zr.x,zr.y,zr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Sr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.data.array):Math.round(e*t)}},Vr=new B,Hr=new B,Ur=new Pt,Wr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vr.subVectors(n,t).cross(Hr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Vr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ur.getNormalMatrix(e),r=this.coplanarPoint(Vr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gr=0,Kr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},qr=class extends Kr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new V(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,Yr=new B,Xr=new B,Zr=new B,Qr=new z,$r=new z,ei=new tn,ti=new B,ni=new B,ri=new B,ii=new z,ai=new z,oi=new z,si=class extends kn{constructor(e=new qr){if(super(),this.isSprite=!0,this.type=`Sprite`,Jr===void 0){Jr=new Ir;let e=new Lr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute(`position`,new Br(e,3,0,!1)),Jr.setAttribute(`uv`,new Br(e,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Xr.setFromMatrixScale(this.matrixWorld),ei.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-Zr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ci(ti.set(-.5,-.5,0),Zr,a,Xr,r,i),ci(ni.set(.5,-.5,0),Zr,a,Xr,r,i),ci(ri.set(.5,.5,0),Zr,a,Xr,r,i),ii.set(0,0),ai.set(1,0),oi.set(1,1);let o=e.ray.intersectTriangle(ti,ni,ri,!1,Yr);if(o===null&&(ci(ni.set(-.5,.5,0),Zr,a,Xr,r,i),ai.set(0,1),o=e.ray.intersectTriangle(ti,ri,ni,!1,Yr),o===null))return;let s=e.ray.origin.distanceTo(Yr);s<e.near||s>e.far||t.push({distance:s,point:Yr.clone(),uv:Qn.getInterpolation(Yr,ti,ni,ri,ii,ai,oi,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ci(e,t,n,r,i,a){Qr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?$r.copy(Qr):($r.x=a*Qr.x-i*Qr.y,$r.y=i*Qr.x+a*Qr.y),e.copy(t),e.x+=$r.x,e.y+=$r.y,e.applyMatrix4(ei)}var li=new B,ui=new B,di=new B,fi=new B,pi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ui.copy(e).add(t).multiplyScalar(.5),di.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(ui);let i=e.distanceTo(t)*.5,a=-this.direction.dot(di),o=fi.dot(this.direction),s=-fi.dot(di),c=fi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ui).addScaledVector(di,d),f}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends Kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hi=new tn,gi=new pi,_i=new Or,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=new B,wi=new B,Ti=new B,U=class extends kn{constructor(e=new Ir,t=new mi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ci.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Si.fromBufferAttribute(s,e),a?Ci.addScaledVector(Si,r):Ci.addScaledVector(Si.sub(t),r))}t.add(Ci)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_i.copy(n.boundingSphere),_i.applyMatrix4(i),gi.copy(e.ray).recast(e.near),_i.containsPoint(gi.origin)===!1&&(gi.intersectSphere(_i,vi)===null||gi.origin.distanceToSquared(vi)>(e.far-e.near)**2)||(hi.copy(i).invert(),gi.copy(e.ray).applyMatrix4(hi),(n.boundingBox===null||gi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Di(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Di(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Di(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Di(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ti.copy(s),Ti.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ti);return l<n.near||l>n.far?null:{distance:l,point:Ti.clone(),object:e}}function Di(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,yi),e.getVertexPosition(c,bi),e.getVertexPosition(l,xi);let u=Ei(e,t,n,r,yi,bi,xi,wi);if(u){let e=new B;Qn.getBarycoord(wi,yi,bi,xi,e),i&&(u.uv=Qn.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=Qn.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=Qn.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Qn.getNormal(yi,bi,xi,t.normal),u.face=t,u.barycoord=e}return u}var Oi=class extends Yt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ki=class extends Sr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ai=new tn,ji=new tn,Mi=[],Ni=new $n,Pi=new tn,Fi=new U,Ii=new Or,Li=class extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Pi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),Ni.copy(e.boundingBox).applyMatrix4(Ai),this.boundingBox.union(Ni)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ai),Ii.copy(e.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(Ii)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Fi.geometry=this.geometry,Fi.material=this.material,Fi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ii.copy(this.boundingSphere),Ii.applyMatrix4(n),e.ray.intersectsSphere(Ii)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ai),ji.multiplyMatrices(n,Ai),Fi.matrixWorld=ji,Fi.raycast(e,Mi);for(let e=0,n=Mi.length;e<n;e++){let n=Mi[e];n.instanceId=i,n.object=this,t.push(n)}Mi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ri=new Or,zi=new z(.5,.5),Bi=new B,Vi=class{constructor(e=new Wr,t=new Wr,n=new Wr,r=new Wr,i=new Wr,a=new Wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476+zi.distanceTo(e.center),Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Bi.x=r.normal.x>0?e.max.x:e.min.x,Bi.y=r.normal.y>0?e.max.y:e.min.y,Bi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hi=new tn,Ui=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Hi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Vi),n[e].setFromProjectionMatrix(Hi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Vi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Wi=class extends Kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new V(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gi=new B,Ki=new B,qi=new tn,Ji=new pi,Yi=new Or,Xi=new B,Zi=new B,Qi=class extends kn{constructor(e=new Ir,t=new Wi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Gi.fromBufferAttribute(t,e-1),Ki.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Gi.distanceTo(Ki);e.setAttribute(`lineDistance`,new H(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yi.copy(n.boundingSphere),Yi.applyMatrix4(r),Yi.radius+=i,e.ray.intersectsSphere(Yi)===!1)return;qi.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(qi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=$i(this,e,Ji,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=$i(this,e,Ji,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=$i(this,e,Ji,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=$i(this,e,Ji,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function $i(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Gi.fromBufferAttribute(s,i),Ki.fromBufferAttribute(s,a),n.distanceSqToSegment(Gi,Ki,Xi,Zi)>r)return;Xi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Xi);if(!(c<t.near||c>t.far))return{distance:c,point:Zi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ea=new B,ta=new B,na=class extends Qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ea.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ea.distanceTo(ta);e.setAttribute(`lineDistance`,new H(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ra=class extends Kr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new V(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia=new tn,aa=new pi,oa=new Or,sa=new B,ca=class extends kn{constructor(e=new Ir,t=new ra){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=i,e.ray.intersectsSphere(oa)===!1)return;ia.copy(r).invert(),aa.copy(e.ray).applyMatrix4(ia);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sa.fromBufferAttribute(l,n),la(sa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sa.fromBufferAttribute(l,a),la(sa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function la(e,t,n,r,i,a,o){let s=aa.distanceSqToPoint(e);if(s<n){let n=new B;aa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends Yt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Yt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends Yt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends fa{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ha=class e extends Ir{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ga=class e extends Ir{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new H(o,3)),this.setAttribute(`normal`,new H(s,3)),this.setAttribute(`uv`,new H(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_a=class e extends Ir{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`normal`,new H(o,3)),this.setAttribute(`uv`,new H(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},va=class e extends Ir{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ya=class e extends va{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class e extends Ir{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new H(i,3)),this.setAttribute(`normal`,new H(i.slice(),3)),this.setAttribute(`uv`,new H(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new tn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sa=class extends xa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends Sa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function wa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ta=new B,Ea=new B,Da=new wa,Oa=new wa,ka=new wa,Aa=class extends xa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ea.subVectors(r[0],r[1]).add(r[0]),c=Ea);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ta.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ta),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Da.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Oa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ka.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Da.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Oa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ka.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Da.calc(s),Oa.calc(s),ka.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ja(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ma(e,t){let n=1-e;return n*n*t}function Na(e,t){return 2*(1-e)*e*t}function Pa(e,t){return e*e*t}function Fa(e,t,n,r){return Ma(e,t)+Na(e,n)+Pa(e,r)}function Ia(e,t){let n=1-e;return n*n*n*t}function La(e,t){let n=1-e;return 3*n*n*e*t}function Ra(e,t){return 3*(1-e)*e*e*t}function za(e,t){return e*e*e*t}function Ba(e,t,n,r,i){return Ia(e,t)+La(e,n)+Ra(e,r)+za(e,i)}var Va=class extends xa{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ba(e,r.x,i.x,a.x,o.x),Ba(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends xa{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ba(e,r.x,i.x,a.x,o.x),Ba(e,r.y,i.y,a.y,o.y),Ba(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends xa{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends xa{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends xa{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Fa(e,r.x,i.x,a.x),Fa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends xa{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Fa(e,r.x,i.x,a.x),Fa(e,r.y,i.y,a.y),Fa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends xa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ja(o,s.x,c.x,l.x,u.x),ja(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:Aa,CubicBezierCurve:Va,CubicBezierCurve3:Ha,EllipseCurve:Sa,LineCurve:Ua,LineCurve3:Wa,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Ka,SplineCurve:qa}),Ya=class extends xa{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ja[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Xa=class extends Ya{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ua(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ga(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Va(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new qa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Sa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Za=class extends Xa{constructor(e){super(e),this.uuid=st(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Xa().fromJSON(n))}return this}};function Qa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=$a(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=oo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return to(a,o,n,s,c,l,0),o}function $a(e,t,n,r,i){let a;if(i===jo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Oo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Oo(i/r|0,e[i],e[i+1],a);return a&&bo(a,a.next)&&(ko(a),a=a.next),a}function eo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bo(n,n.next)||yo(n.prev,n,n.next)===0)){if(ko(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function to(e,t,n,r,i,a,o){if(!e)return;!o&&a&&fo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ro(e,r,i,a):no(e))t.push(c.i,e.i,l.i),ko(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=io(eo(e),t),to(e,t,n,r,i,a,2)):o===2&&ao(e,t,n,r,i,a):to(eo(e),t,n,r,i,a,1);break}}}function no(e){let t=e.prev,n=e,r=e.next;if(yo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&_o(i,s,a,c,o,l,m.x,m.y)&&yo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ro(e,t,n,r){let i=e.prev,a=e,o=e.next;if(yo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=mo(p,m,t,n,r),v=mo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&_o(s,u,c,d,l,f,y.x,y.y)&&yo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&_o(s,u,c,d,l,f,b.x,b.y)&&yo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&_o(s,u,c,d,l,f,y.x,y.y)&&yo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&_o(s,u,c,d,l,f,b.x,b.y)&&yo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function io(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bo(r,i)&&xo(r,n,n.next,i)&&To(r,i)&&To(i,r)&&(t.push(r.i,n.i,i.i),ko(n),ko(n.next),n=e=i),n=n.next}while(n!==e);return eo(n)}function ao(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vo(o,e)){let s=Do(o,e);o=eo(o,o.next),s=eo(s,s.next),to(o,t,n,r,i,a,0),to(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function oo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=$a(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ho(o))}i.sort(so);for(let e=0;e<i.length;e++)n=co(i[e],n);return n}function so(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function co(e,t){let n=lo(e,t);if(!n)return t;let r=Do(n,e);return eo(r,r.next),eo(n,n.next)}function lo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bo(e,n))return n;do{if(bo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&go(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);To(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&uo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function uo(e,t){return yo(e.prev,e,t.prev)<0&&yo(t.next,e,e.next)<0}function fo(e,t,n,r){let i=e;do i.z===0&&(i.z=mo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,po(i)}function po(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function mo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ho(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function go(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _o(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&go(e,t,n,r,i,a,o,s)}function vo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!wo(e,t)&&(To(e,t)&&To(t,e)&&Eo(e,t)&&(yo(e.prev,e,t.prev)||yo(e,t.prev,t))||bo(e,t)&&yo(e.prev,e,e.next)>0&&yo(t.prev,t,t.next)>0)}function yo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bo(e,t){return e.x===t.x&&e.y===t.y}function xo(e,t,n,r){let i=Co(yo(e,t,n)),a=Co(yo(e,t,r)),o=Co(yo(n,r,e)),s=Co(yo(n,r,t));return!!(i!==a&&o!==s||i===0&&So(e,n,t)||a===0&&So(e,r,t)||o===0&&So(n,e,r)||s===0&&So(n,t,r))}function So(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Co(e){return e>0?1:e<0?-1:0}function wo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function To(e,t){return yo(e.prev,e,e.next)<0?yo(e,t,e.next)>=0&&yo(e,e.prev,t)>=0:yo(e,t,e.prev)<0||yo(e,e.next,t)<0}function Eo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Do(e,t){let n=Ao(e.i,e.x,e.y),r=Ao(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Oo(e,t,n,r){let i=Ao(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ko(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ao(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Mo=class{static triangulate(e,t,n=2){return Qa(e,t,n)}},No=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Po(e),Fo(n,e);let a=e.length;t.forEach(Po);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Fo(n,t[e]);let o=Mo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Po(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Fo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Io=class e extends Ir{constructor(e=new Za([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new H(r,3)),this.setAttribute(`uv`,new H(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Lo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!No.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];No.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Qe(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=No.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=No.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ro(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ja[i.type]().fromJSON(i)),new e(r,t.options)}},Lo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function Ro(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var zo=class e extends ba{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Bo=class e extends Ir{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new H(a,3)),this.setAttribute(`uv`,new H(o,2)),this.setAttribute(`normal`,new H(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Vo=class e extends Ir{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ho=class e extends Ir{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new H(p,3)),this.setAttribute(`normal`,new H(m,3)),this.setAttribute(`uv`,new H(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Uo=class e extends Ir{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new H(c,3)),this.setAttribute(`normal`,new H(l,3)),this.setAttribute(`uv`,new H(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Wo=class e extends Ir{constructor(e=new Ka(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new H(u,3)),this.setAttribute(`normal`,new H(d,3)),this.setAttribute(`uv`,new H(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Go(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(qo(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(qo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ko(e){let t={};for(let n=0;n<e.length;n++){let r=Go(e[n]);for(let e in r)t[e]=r[e]}return t}function qo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var Xo={clone:Go,merge:Ko},Zo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$o=class extends Kr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zo,this.fragmentShader=Qo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=Jo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Xt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Pt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},es=class extends $o{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},W=class extends Kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ts=class extends W{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new V(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new V(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new V(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $e(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$e(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ns=class extends Kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rs=class extends Kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},is=class extends Wi{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function as(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function os(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ss=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cs=class extends ss{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ls=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},us=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ds=class extends ss{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ms(n,t,g,y,r);i[p]=fs(x,o,_,b,m)}return i}};function fs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ps(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ms(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ps(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),os(e.settings)&&(n.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new us(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ds(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;os(this.settings)&&(gs(this.settings.inTangents,e),gs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;os(this.settings)&&(_s(this.settings.inTangents,e),_s(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Qe(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Qe(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Qe(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Qe(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,os(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function gs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _s(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hs.prototype.ValueTypeName=``,hs.prototype.TimeBufferType=Float32Array,hs.prototype.ValueBufferType=Float32Array,hs.prototype.DefaultInterpolation=Pe;var vs=class extends hs{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName=`bool`,vs.prototype.ValueBufferType=Array,vs.prototype.DefaultInterpolation=Ne,vs.prototype.InterpolantFactoryMethodLinear=void 0,vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}};ys.prototype.ValueTypeName=`color`;var bs=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}};bs.prototype.ValueTypeName=`number`;var xs=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ss=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xs(this.times,this.values,this.getValueSize(),e)}};Ss.prototype.ValueTypeName=`quaternion`,Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends hs{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName=`string`,Cs.prototype.ValueBufferType=Array,Cs.prototype.DefaultInterpolation=Ne,Cs.prototype.InterpolantFactoryMethodLinear=void 0,Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}};ws.prototype.ValueTypeName=`vector`;var Ts=class extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Es=class extends Ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ds=new tn,Os=new B,ks=new B,As=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Os.setFromMatrixPosition(e.matrixWorld),t.position.copy(Os),ks.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ks),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ds.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ds,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ds)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},js=new B,Ms=new jt,Ns=new B,Ps=class extends kn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(js,Ms,Ns),Ns.x===1&&Ns.y===1&&Ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,Ms,Ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(js,Ms,Ns),Ns.x===1&&Ns.y===1&&Ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,Ms,Ns.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new B,Is=new z,Ls=new z,Rs=class extends Ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,Is,Ls),t.subVectors(Ls,Is)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=class extends Ps{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bs=class extends As{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Bs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Hs=-90,Us=1,Ws=class extends kn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rs(Hs,Us,e,t);r.layers=this.layers,this.add(r);let i=new Rs(Hs,Us,e,t);i.layers=this.layers,this.add(i);let a=new Rs(Hs,Us,e,t);a.layers=this.layers,this.add(a);let o=new Rs(Hs,Us,e,t);o.layers=this.layers,this.add(o);let s=new Rs(Hs,Us,e,t);s.layers=this.layers,this.add(s);let c=new Rs(Hs,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Gs=class extends Rs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ks=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=qs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qs(){this._document.hidden===!1&&this.reset()}var Js=`\\[\\]\\.:\\/`,Ys=RegExp(`[\\[\\]\\.:\\/]`,`g`),Xs=`[^\\[\\]\\.:\\/]`,Zs=`[^`+Js.replace(`\\.`,``)+`]`,Qs=`((?:WC+[\\/:])*)`.replace(`WC`,Xs),$s=`(WCOD+)?`.replace(`WCOD`,Zs),ec=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Xs),tc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Xs),nc=RegExp(`^`+Qs+$s+ec+tc+`$`),rc=[`material`,`materials`,`bones`,`map`],ic=class{constructor(e,t,n){let r=n||ac.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ac=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ys,``)}static parseTrackName(e){let t=nc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Qe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Qe(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Qe(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Qe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Qe(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Qe(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Qe(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;Qe(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Qe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Qe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ac.Composite=ic,ac.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ac.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ac.prototype.GetterByBindingType=[ac.prototype._getValue_direct,ac.prototype._getValue_array,ac.prototype._getValue_arrayElement,ac.prototype._getValue_toArray],ac.prototype.SetterByBindingTypeAndVersioning=[[ac.prototype._setValue_direct,ac.prototype._setValue_direct_setNeedsUpdate,ac.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ac.prototype._setValue_array,ac.prototype._setValue_array_setNeedsUpdate,ac.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ac.prototype._setValue_arrayElement,ac.prototype._setValue_arrayElement_setNeedsUpdate,ac.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ac.prototype._setValue_fromArray,ac.prototype._setValue_fromArray_setNeedsUpdate,ac.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function oc(e,t,n,r){let i=sc(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function sc(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function cc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function lc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var uc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new V(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new V(16777215)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},dc={basic:{uniforms:Ko([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:uc.meshbasic_vert,fragmentShader:uc.meshbasic_frag},lambert:{uniforms:Ko([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:uc.meshlambert_vert,fragmentShader:uc.meshlambert_frag},phong:{uniforms:Ko([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:uc.meshphong_vert,fragmentShader:uc.meshphong_frag},standard:{uniforms:Ko([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag},toon:{uniforms:Ko([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new V(0)}}]),vertexShader:uc.meshtoon_vert,fragmentShader:uc.meshtoon_frag},matcap:{uniforms:Ko([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:uc.meshmatcap_vert,fragmentShader:uc.meshmatcap_frag},points:{uniforms:Ko([G.points,G.fog]),vertexShader:uc.points_vert,fragmentShader:uc.points_frag},dashed:{uniforms:Ko([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:uc.linedashed_vert,fragmentShader:uc.linedashed_frag},depth:{uniforms:Ko([G.common,G.displacementmap]),vertexShader:uc.depth_vert,fragmentShader:uc.depth_frag},normal:{uniforms:Ko([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:uc.meshnormal_vert,fragmentShader:uc.meshnormal_frag},sprite:{uniforms:Ko([G.sprite,G.fog]),vertexShader:uc.sprite_vert,fragmentShader:uc.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:uc.background_vert,fragmentShader:uc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:uc.backgroundCube_vert,fragmentShader:uc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:uc.cube_vert,fragmentShader:uc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:uc.equirect_vert,fragmentShader:uc.equirect_frag},distance:{uniforms:Ko([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:uc.distance_vert,fragmentShader:uc.distance_frag},shadow:{uniforms:Ko([G.lights,G.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:uc.shadow_vert,fragmentShader:uc.shadow_frag}};dc.physical={uniforms:Ko([dc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:uc.meshphysical_vert,fragmentShader:uc.meshphysical_frag};var fc={r:0,b:0,g:0},pc=new tn,mc=new Pt;mc.set(-1,0,0,0,1,0,0,0,1);function hc(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new ha(1,1,1),new $o({name:`BackgroundCubeMaterial`,uniforms:Go(dc.backgroundCube.uniforms),vertexShader:dc.backgroundCube.vertexShader,fragmentShader:dc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mc),l.material.toneMapped=zt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new Vo(2,2),new $o({name:`BackgroundMaterial`,uniforms:Go(dc.background.uniforms),vertexShader:dc.background.vertexShader,fragmentShader:dc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=zt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(fc,Yo(e)),n.buffers.color.setClear(fc.r,fc.g,fc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function gc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function _c(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function vc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function yc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Wr,s=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bc=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ha(5,5,5),i=new $o({name:`CubemapFromEquirect`,uniforms:Go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Ws(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xc=256,Sc=3,Cc=20,wc=256,Tc=16,Ec=3,Dc=new B,Oc=new V,kc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new U(new ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Dc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Oc));let h=new Ws(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xc,Tt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ac(e,!1,!1),n=Math.log2(e)-Sc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mc(),this._integrationMaterial=Nc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ec)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ac(e,t,n){return new bc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function jc(e,t,n){return new $o({name:e,uniforms:t,vertexShader:uc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Mc(){return jc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wc}u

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
	`)}function Nc(){return jc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tc}},`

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
	`)}function Pc(){return jc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cc}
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
	`)}function Fc(){return jc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ic(){return jc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new bc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new kc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new kc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Rc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function zc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?wr:Cr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Bc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Qe(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Hc(e,t,n){let r=new WeakMap,i=new Xt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new $t(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Uc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Wc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Gc(e,t,n,r,i,a){let o=new Qt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ir;u.setAttribute(`position`,new H([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new H([0,2,0,0,2,0],2));let d=new es({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new U(u,d),p=new zs(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fa(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},zt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Wc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Kc=new Yt,qc=new fa(1,1),Jc=new pa(1),Yc=new $t,Xc=new en,Zc=new ua,Qc=[],$c=[],el=new Float32Array(16),tl=new Float32Array(9),nl=new Float32Array(4);function rl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Qc[i];if(a===void 0&&(a=new Float32Array(i),Qc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function il(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function al(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ol(e,t){let n=$c[t];n===void 0&&(n=new Int32Array(t),$c[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2fv(this.addr,t),al(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(il(n,t))return;e.uniform3fv(this.addr,t),al(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4fv(this.addr,t),al(n,t)}}function dl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;nl.set(r),e.uniformMatrix2fv(this.addr,!1,nl),al(n,r)}}function fl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;tl.set(r),e.uniformMatrix3fv(this.addr,!1,tl),al(n,r)}}function pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(il(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),al(n,t)}else{if(il(n,r))return;el.set(r),e.uniformMatrix4fv(this.addr,!1,el),al(n,r)}}function ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2iv(this.addr,t),al(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(il(n,t))return;e.uniform3iv(this.addr,t),al(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4iv(this.addr,t),al(n,t)}}function vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(il(n,t))return;e.uniform2uiv(this.addr,t),al(n,t)}}function bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(il(n,t))return;e.uniform3uiv(this.addr,t),al(n,t)}}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(il(n,t))return;e.uniform4uiv(this.addr,t),al(n,t)}}function Sl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Sl(qc):Kc,n.setTexture2D(t||a,i)}function wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Xc,i)}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Sl(Jc):Zc,n.setTextureCube(t||a,i)}function El(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Yc,i)}function Dl(e){switch(e){case 5126:return sl;case 35664:return cl;case 35665:return ll;case 35666:return ul;case 35674:return dl;case 35675:return fl;case 35676:return pl;case 5124:case 35670:return ml;case 35667:case 35671:return hl;case 35668:case 35672:return gl;case 35669:case 35673:return _l;case 5125:return vl;case 36294:return yl;case 36295:return bl;case 36296:return xl;case 35678:case 36198:case 36298:case 36306:case 35682:return Cl;case 35679:case 36299:case 36307:return wl;case 35680:case 36300:case 36308:case 36293:return Tl;case 36289:case 36303:case 36311:case 36292:return El}}function Ol(e,t){e.uniform1fv(this.addr,t)}function kl(e,t){let n=rl(t,this.size,2);e.uniform2fv(this.addr,n)}function Al(e,t){let n=rl(t,this.size,3);e.uniform3fv(this.addr,n)}function jl(e,t){let n=rl(t,this.size,4);e.uniform4fv(this.addr,n)}function Ml(e,t){let n=rl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Nl(e,t){let n=rl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pl(e,t){let n=rl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Fl(e,t){e.uniform1iv(this.addr,t)}function Il(e,t){e.uniform2iv(this.addr,t)}function Ll(e,t){e.uniform3iv(this.addr,t)}function Rl(e,t){e.uniform4iv(this.addr,t)}function zl(e,t){e.uniform1uiv(this.addr,t)}function Bl(e,t){e.uniform2uiv(this.addr,t)}function Vl(e,t){e.uniform3uiv(this.addr,t)}function Hl(e,t){e.uniform4uiv(this.addr,t)}function Ul(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Sl(qc):Kc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Wl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Xc,a[e])}function Gl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Sl(Jc):Zc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Kl(e,t,n){let r=this.cache,i=t.length,a=ol(n,i);il(r,a)||(e.uniform1iv(this.addr,a),al(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Yc,a[e])}function ql(e){switch(e){case 5126:return Ol;case 35664:return kl;case 35665:return Al;case 35666:return jl;case 35674:return Ml;case 35675:return Nl;case 35676:return Pl;case 5124:case 35670:return Fl;case 35667:case 35671:return Il;case 35668:case 35672:return Ll;case 35669:case 35673:return Rl;case 5125:return zl;case 36294:return Bl;case 36295:return Vl;case 36296:return Hl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ul;case 35679:case 36299:case 36307:return Wl;case 35680:case 36300:case 36308:case 36293:return Gl;case 36289:case 36303:case 36311:case 36292:return Kl}}var Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dl(t.type)}},Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ql(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function Ql(e,t){e.seq.push(t),e.map[t.id]=t}function $l(e,t,n){let r=e.name,i=r.length;for(Zl.lastIndex=0;;){let a=Zl.exec(r),o=Zl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ql(n,l===void 0?new Jl(s,e,t):new Yl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Xl(s),Ql(n,e)),n=e}}}var eu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);$l(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nu=37297,ru=0;function iu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var au=new Pt;function ou(e){zt._getMatrix(au,zt.workingColorSpace,e);let t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function su(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+iu(e.getShaderSource(t),r)}return i}function cu(e,t){let n=ou(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var lu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function uu(e,t){let n=lu[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var du=new B;function fu(){return zt.getLuminanceCoefficients(du),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${du.x.toFixed(4)}, ${du.y.toFixed(4)}, ${du.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gu).join(`
`)}function mu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gu(e){return e!==``}function _u(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(e){return e.replace(yu,xu)}function xu(e,t){let n=uc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bu(n)}var Su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(e){return e.replace(Su,wu)}function wu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Tu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Eu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Du(e){return Eu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ou={302:`ENVMAP_MODE_REFRACTION`};function ku(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ou[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Au={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ju(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Au[e.combine]||`ENVMAP_BLENDING_NONE`}function Mu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Du(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ku(n),d=ju(n),f=pu(n),p=mu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gu).join(`
`),g.length>0&&(g+=`
`)):(h=[Tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gu).join(`
`),g=[Tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:uc.tonemapping_pars_fragment,n.toneMapping===0?``:uu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,uc.colorspace_pars_fragment,cu(`linearToOutputTexel`,n.outputColorSpace),fu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gu).join(`
`)),o=bu(o),o=_u(o,n),o=vu(o,n),s=bu(s),s=_u(s,n),s=vu(s,n),o=Cu(o),s=Cu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tu(i,i.VERTEX_SHADER,v),x=tu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=su(i,b,`vertex`),n=su(i,x,`fragment`);Qe(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new eu(i,m),w=hu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ru++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Nu=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=Nu++,this.code=e,this.usedTimes=0}};function Iu(e){return e===1030||e===37490||e===36285}function Lu(e,t,n,r,i,a){let o=new pn,s=new Pu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=dc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Iu(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&zt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&zt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=dc[t];n=Xo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Mu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Ru(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Vu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||zu),r.length>1&&r.sort(t||Bu),i.length>1&&i.sort(t||Bu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Hu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Vu,e.set(t,[i])):n>=r.length?(i=new Vu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Uu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Gu=0;function Ku(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function qu(e){let t=new Uu,n=Wu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new tn,o=new tn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ku);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Gu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ju(e){let t=new qu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Yu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ju(e),t.set(n,[a])):r>=i.length?(a=new Ju(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zu=`uniform sampler2D shadow_pass;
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
}`,Qu=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$u=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ed=new tn,td=new B,nd=new B;function rd(e,t,n){let i=new Vi,a=new z,s=new z,c=new Xt,l=new ns,u=new rs,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new $o({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Xu,fragmentShader:Zu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Ir;y.setAttribute(`position`,new Sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new U(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Qt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new fa(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new bc(a.x),p.map.depthTexture=new pa(a.x,m)):(p.map=new Qt(a.x,a.y),p.map.depthTexture=new fa(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),td.setFromMatrixPosition(d.matrixWorld),e.position.copy(td),nd.copy(e.position),nd.add(Qu[t]),e.up.copy($u[t]),e.lookAt(nd),e.updateMatrixWorld(),n.makeTranslation(-td.x,-td.y,-td.z),ed.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ed,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Qt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function id(e,t){function n(){let t=!1,n=new Xt,r=null,i=new Xt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Xt().fromArray(ie),se=new Xt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Qe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Qe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Qe(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){Qe(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:L}}function ad(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=L(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:zt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),P(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function P(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(){ue=0}function fe(){return ue}function pe(e){ue=e}function me(){let e=ue;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e}function he(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ge(e,t){let n=f.get(e);if(e.isVideoTexture&&Re(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{De(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function _e(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function ve(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ye(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Oe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let be={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},xe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},Se={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function Ce(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,be[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,be[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,be[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,xe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,xe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,Se[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=he(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Te(r.start,t.width,4),c=Te(n.start,t.width,4);r.start<=o+1&&s===c&&Te(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function De(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=we(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=zt.getPrimaries(zt.workingColorSpace),n=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ze(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);Ce(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Ee(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=oc(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=oc(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=L(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=L(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Oe(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=zt.getPrimaries(zt.workingColorSpace),o=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ze(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);Ce(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=L(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ke(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Le(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ae(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function je(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ye(t.depthTexture,0):ge(t.depthTexture,0);let o=i.__webglTexture,s=Le(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)je(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?je(t.__webglFramebuffer[0],e,0):je(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ae(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ae(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ne(e,t,n){let r=f.get(e);t!==void 0&&ke(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Me(e)}function Pe(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&I(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Le(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ae(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),Ce(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ke(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),Ce(o,r),ke(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),Ce(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ke(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Me(e)}function F(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Fe=[];function Ie(e){if(e.samples>0){if(I(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Fe.length=0,Fe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Fe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Fe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Le(e){return Math.min(p.maxSamples,e.samples)}function I(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Re(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ze(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Qe(`WebGLTextures: Unsupported texture color space:`,n)),t}function L(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=me,this.resetTextureUnits=de,this.getTextureUnits=fe,this.setTextureUnits=pe,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=I,this.dispose=se}function od(e,t){function n(n,r=``){let i,a=zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var sd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cd=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $o({vertexShader:sd,fragmentShader:cd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new Vo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ld,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,ee=new Rs;ee.viewport=new Xt;let j=new Rs;j.viewport=new Xt;let te=[ee,j],M=new Gs,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Mn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Qt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fa(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Qt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Rs,o.layers.enable(n),o.viewport=new Xt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ma,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new cc;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},dd=new tn,fd=new Pt;fd.set(-1,0,0,0,1,0,0,0,1);function pd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Yo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(dd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(fd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function md(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var hd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gd=null;function _d(){return gd===null&&(gd=new Oi(hd,16,16,k,g),gd.name=`DFG_LUT`,gd.minFilter=o,gd.magFilter=o,gd.wrapS=t,gd.wrapT=t,gd.generateMipmaps=!1,gd.needsUpdate=!0),gd}var vd=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Xt,pe=new Xt,me=null,he=new V(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Xt(0,0,_e,ve),Ce=new Xt(0,0,_e,ve),we=!1,Te=new Vi,Ee=new Ui,De=!1,Oe=!1,ke=new tn,Ae=new B,je=new Xt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,$e,tt,nt,rt,it,at,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),Qe(`WebGLRenderer: `+e.message),e}function lt(){Ie=new Rc(F),Ie.init(),ot=new od(F,Ie),Le=new vc(F,Ie,e,ot),I=new id(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Vc(F),L=new Ru,Be=new ad(F,Ie,I,L,Le,ot,Re),Ve=new Lc(N),He=new lc(F),st=new gc(F,He),Ue=new zc(F,He,Re,st),Ge=new Uc(F,Ue,He,st,Re),rt=new Hc(F,Le,Be),$e=new yc(L),Ke=new Lu(N,Ve,Ie,Le,st,$e),qe=new pd(N,L),Ye=new Hu,Ze=new Yu(Ie),nt=new hc(N,Ve,I,Ge,x,s),tt=new rd(N,Ge,Le),ct=new md(F,Re,Le,I),it=new _c(F,Ie,Re),at=new Bc(F,Ie,Re),Re.programs=Ke.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=Ye,N.shadowMap=tt,N.state=I,N.info=Re}S!==1009&&(ne=new Gc(S,t.width,t.height,o,r,i));let ut=new ud(N,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ut.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Qe(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),nt.dispose(),Ye.dispose(),Ze.dispose(),Be.dispose(),L.dispose(),Ve.dispose(),Ge.dispose(),Ue.dispose(),st.dispose(),ct.dispose(),Ke.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,bt),ut.removeEventListener(`sessionend`,xt),St.stop()};function dt(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),re=!0}function ft(){Xe(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;lt(),Re.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function pt(e){Qe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),ht(t)}function ht(e){gt(e),L.remove(e)}function gt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Mt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=He.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&$e.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Ze.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=$e.init(this.clippingPlanes,Oe),De===!0&&$e.setGlobalState(this.clippingPlanes,t),ie!==null&&tt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(e){vt&&vt(e)}function bt(){St.stop()}function xt(){St.start()}let St=new cc;St.setAnimationLoop(yt),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){vt=e,ut.setAnimationLoop(e),e===null?St.stop():St.start()},ut.addEventListener(`sessionstart`,bt),ut.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Qe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Ze.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,We,t.reversedDepth),Oe=this.localClippingEnabled,De=$e.init(this.clippingPlanes,Oe),k=Ye.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,N.sortObjects)}Ct(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ne&&nt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&$e.beginShadows();let i=j.state.shadowsArray;if(tt.render(i,e,t),De===!0&&$e.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Tt(n,r,e,a)}Ne&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(k,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),Ne&&nt.render(e),wt(k,e,t)}P!==null&&le===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),st.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),De===!0&&$e.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ge.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&$e.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Qt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(16777215,.5),N.clear(),Ne&&nt.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&$e.setGlobalState(N.clippingPlanes,r),Et(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ke.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),jt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function z(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=eu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Mt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:zt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;$e.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?At(r,t,i,s,h):kt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Be),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=_d()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Nt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}eu.upload(F,z(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(eu.upload(F,z(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Ft(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Qe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){Qe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Qe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await et(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}},yd={id:`sloop`,name:`Sloop 8 m (type J/80)`,short:`Sloop de sport`,desc:`Quille lestée, spi asymétrique. Il pardonne et se redresse toujours.`,loa:8,lwl:6.6,beam:2.51,mass:1315,draft:1.49,freeboard:.75,stay:4.25,ends:{bow:4.25,stern:-3.75},crew:{mass:240,count:3,armMin:.35,armMax:1.25},gm:1,rollRadius:1.3,yawRadius:2.1,damping:{roll:2600,yaw:1300,side:2.6},wettedArea:13.5,waves:{own:1,sea:1},mast:{height:11.3,x:.9},boomHeight:1.05,rig:{deck:.8,tack:.95,sheet:{x:-1.75,y:.4,half:.55}},main:{area:17.7,ceHeight:5.3,ceX:-.45,ar:5.2,luff:9.6,foot:3.2},jib:{area:10.3,ceHeight:3.9,ceX:1.9,ar:6.5,luff:8.6,foot:2.6},reefs:[0,.155,.3],jibs:[{name:`Foc`,luff:1,foot:1},{name:`Foc de brise`,luff:.82,foot:.78},{name:`Tourmentin`,luff:.58,foot:.62}],spi:{area:51,ceHeight:5.6,ceX:2.8,ar:1.9,bowspritLength:1.6},keel:{area:.78,clAlpha:4.4,ar:3.4,x:.35,depth:.85,stall:13},rudder:{area:.3,clAlpha:3.6,ar:3,x:-3.25,depth:.55,maxAngle:32},trim:{hike:6,hikeSpan:12,ease:20,easeSpan:12,easeBy:14},topSpeed:9},bd={sloop:yd,cata:{id:`cata`,name:`Catamaran de sport 20 pieds`,short:`Catamaran`,desc:`Très rapide, sans lest. Il lève une coque, et il chavire si tu insistes.`,loa:6.1,lwl:5.9,beam:3.2,mass:195,draft:.95,freeboard:.5,stay:2.55,ends:{bow:3.2,stern:-2.9},crew:{mass:150,count:2,armMin:.7,armMax:2.5},gm:1.4,rollRadius:1.35,yawRadius:1.75,damping:{roll:1500,yaw:1e3,side:1.6},wettedArea:7,waves:{own:.62,sea:.3},mast:{height:9.6,x:.55},boomHeight:.75,rig:{deck:.8,tack:.95,sheet:{x:-1.98,y:.53,half:1.05}},main:{area:16.5,ceHeight:5,ceX:-.6,ar:6.5,luff:8.6,foot:2.35},jib:{area:4.6,ceHeight:3.3,ceX:1.35,ar:6.5,luff:5.9,foot:1.5},reefs:[0,.16,.3],jibs:[{name:`Foc`,luff:1,foot:1},{name:`Foc de brise`,luff:.8,foot:.8},{name:`Tourmentin`,luff:.58,foot:.65}],spi:{area:24,ceHeight:4.8,ceX:2.3,ar:2.3,bowspritLength:1.5},keel:{area:.44,clAlpha:4.6,ar:4.5,x:.15,depth:.5,stall:12},rudder:{area:.2,clAlpha:3.8,ar:3.5,x:-2.95,depth:.4,maxAngle:32},trim:{hike:-1,hikeSpan:5,ease:8,easeSpan:9,easeBy:26},topSpeed:15,multihull:{half:1.42,cg:.95,hullHalf:.2}},cruiser:{id:`cruiser`,name:`Croiseur 38 pieds`,short:`Croiseur`,desc:`Lourd et stable, il file droit dans la mer formée. Il lui faut deux mètres d'eau et de la place pour s'arrêter.`,loa:11.6,lwl:10.2,beam:3.8,mass:6800,draft:1.95,freeboard:1.15,stay:5.6,ends:{bow:5.95,stern:-5.65},crew:{mass:240,count:3,armMin:.8,armMax:1.5},gm:1.1,rollRadius:1.75,yawRadius:2.9,damping:{roll:17e3,yaw:11e3,side:7},wettedArea:31,waves:{own:1.05,sea:2.6,climb:13},mast:{height:15.6,x:1},boomHeight:1,rig:{deck:1.66,tack:1.4,sheet:{x:-.35,y:1.62,half:.7}},main:{area:41,ceHeight:7.9,ceX:-.75,ar:5.2,luff:13.8,foot:4.8},jib:{area:33,ceHeight:6.2,ceX:2.5,ar:5.8,luff:13.2,foot:4.4},reefs:[0,.155,.3],jibs:[{name:`Génois`,luff:1,foot:1},{name:`Trinquette`,luff:.8,foot:.72},{name:`Tourmentin`,luff:.55,foot:.55}],spi:{area:112,ceHeight:8.3,ceX:3.7,ar:1.9,bowspritLength:1},keel:{area:1.9,clAlpha:4,ar:2.4,x:.35,depth:1.05,stall:14},rudder:{area:.75,clAlpha:3.6,ar:2.8,x:-4.9,depth:.8,maxAngle:34},trim:{hike:4,hikeSpan:12,ease:20,easeSpan:12,easeBy:14},topSpeed:9}},K=yd,xd=yd.stay,Sd=yd.mast.x;function Cd(e){K=bd[e],xd=K.stay,Sd=K.mast.x}var q=Math.PI/180,wd=.514444,Td=9.81,Ed=1.225,Dd=1025,Od=119e-8,J=(e,t,n)=>e<t?t:e>n?n:e,kd=(e,t,n)=>e+(t-e)*n,Y=(e,t,n)=>{let r=J((n-e)/(t-e),0,1);return r*r*(3-2*r)},Ad=e=>(e=(e+Math.PI)%(2*Math.PI),e<0&&(e+=2*Math.PI),e-Math.PI),jd=e=>(e%360+360)%360;function Md(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return e[e.length-1][1]}var Nd=new Uint8Array(512);{let e=1337,t=Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){e=e*16807%2147483647;let r=e%(n+1);[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)Nd[e]=t[e&255]}var Pd=e=>e*e*e*(e*(e*6-15)+10);function Fd(e,t,n,r){let i=e&15,a=i<8?t:n,o=i<4?n:i===12||i===14?t:r;return(i&1?-a:a)+(i&2?-o:o)}function Id(e,t,n){let r=Math.floor(e)&255,i=Math.floor(t)&255,a=Math.floor(n)&255;e-=Math.floor(e),t-=Math.floor(t),n-=Math.floor(n);let o=Pd(e),s=Pd(t),c=Pd(n),l=Nd[r]+i,u=Nd[l]+a,d=Nd[l+1]+a,f=Nd[r+1]+i,p=Nd[f]+a,m=Nd[f+1]+a;return kd(kd(kd(Fd(Nd[u],e,t,n),Fd(Nd[p],e-1,t,n),o),kd(Fd(Nd[d],e,t-1,n),Fd(Nd[m],e-1,t-1,n),o),s),kd(kd(Fd(Nd[u+1],e,t,n-1),Fd(Nd[p+1],e-1,t,n-1),o),kd(Fd(Nd[d+1],e,t-1,n-1),Fd(Nd[m+1],e-1,t-1,n-1),o),s),c)*1.1}var Ld=(e,t,n)=>Id(e,t,n)*.7+Id(e*2.03+17.1,t*2.03-3.7,n*1.7)*.3,Rd=()=>K.ends.bow-.35,zd=()=>2.75+Math.max(0,K.beam/2-1.6);function Bd(e,t){return(100+2900*J((e-2.2)/3.3,0,1)**1.6)*(.35+.65*t)}var Vd=e=>[e.e+Math.sin(e.heading)*Rd(),e.n+Math.cos(e.heading)*Rd()],Hd=(e,t,n,r)=>t.height()-e.height(n,r),Ud=e=>Math.hypot(e.groundVx,e.groundVy)/.5144;function Wd(e,t){let n=Math.hypot(t.e1-t.e0,t.n1-t.n0),r=(t.e1-t.e0)/n,i=(t.n1-t.n0)/n,a=e.e-t.e0,o=e.n-t.n0,s=a*r+o*i,c=a*i-o*r,l=Math.max(4.2,K.loa*.525),u=J(s,l,n-l),d=zd(),f=c>=0?1:-1,p=Math.atan2(r,i),m=Math.abs(Ad(e.heading-p))<Math.PI/2?p:Ad(p+Math.PI);return{e:t.e0+r*u+i*f*d,n:t.n0+i*u-r*f*d,heading:m,gap:Math.max(0,Math.abs(c)-d),past:Math.max(0,-s,s-n),angle:Math.abs(Ad(e.heading-m))/q}}function Gd(e,t,n){let r=Ud(e),[i,a]=Vd(e),o=e=>e.toFixed(1).replace(`.`,`,`);if(t.pontoon){let n=Wd(e,t.pontoon);if(n.gap<3&&n.past<3)return r>1.3?{near:`dock`,why:`Trop vite pour accoster : ${o(r)} nds, il faut moins de 1,3`}:n.angle>28?{near:`dock`,why:`Présente-toi parallèle au ponton`}:{near:`dock`,ok:{kind:`dock`,e:n.e,n:n.n,heading:n.heading}}}for(let[n,s]of t.moorings??[]){let t=Math.min(Math.hypot(n-i,s-a),Math.hypot(n-e.e,s-e.n));if(!(t>6))return r>2?{near:`buoy`,why:`Trop vite pour attraper le coffre : ${o(r)} nds, il faut moins de 2`}:t>3.8?{near:`buoy`,why:`Encore un peu trop loin du coffre`}:{near:`buoy`,ok:{kind:`buoy`,e:n,n:s,length:4}}}let s=Hd(t,n,i,a);return s>16?{why:`Trop profond pour mouiller : ${Math.round(s)} m d'eau, cherche moins de 16 m`}:r>1.8?{why:`Arrête d'abord le bateau face au vent : ${o(r)} nds, il faut moins de 1,8`}:{ok:{kind:`anchor`,e:i,n:a,length:Math.min(90,Math.ceil(s*3/5)*5),sand:t.sand(i,a),dragging:!1,raising:!1}}}var Kd=(e,t,n)=>e.length/Math.max(1,Hd(t,n,e.e,e.n)+.8);function qd(e,t,n,r,i){let a={X:0,Y:0,N:0,free:!1};if(t.kind===`dock`)return a;let[o,s]=Vd(e),c=t.e-o,l=t.n-s,u=Math.hypot(c,l)||.001,d=c/u,f=l/u,p=t.length;if(t.kind===`anchor`){let e=r?Hd(r,i,t.e,t.n):5;if(t.raising&&(t.length-=1.6*n,t.length<e+.5))return{...a,free:!0};p=Math.sqrt(Math.max(.2,t.length**2-e**2))}let m=t.kind===`anchor`?.35*p:1,h=u-(p-m);if(h<=0)return a;let g=Math.sin(e.heading),_=Math.cos(e.heading),v=e.groundVx+_*e.r*Rd(),y=e.groundVy-g*e.r*Rd(),b=-(v*d+y*f),x=J(45*h+2200*Math.max(0,h-m)+900*b*Math.min(1,h/m),0,3e4);if(t.kind===`anchor`&&!t.raising&&r){let e=Bd(Kd(t,r,i),t.sand);if(t.dragging=x>e,t.dragging){x=e;let r=Math.min(1.2,Math.max(.15,b+.1))*n;t.e-=d*r,t.n-=f*r}}let S=x*d,C=x*f,w=S*_-C*g;return{X:S*g+C*_,Y:w,N:Rd()*w,free:!1}}var Jd=()=>({mainSheet:.7,traveller:.5,vang:.3,cunningham:.2,backstay:.3,jibSheet:.7,spiSheet:.5,spiHoist:0,spiFill:1,spiFold:0,spiLoad:1,hike:.6,reef:0,reefing:!1,jib:0,mainHoist:1,jibHoist:1});function Yd(e,t,n,r={}){let i=r.slope??.072,a=-t*32,o=(.5+7.5*t)*(r.clMaxAdj??1),s=a+o/i,c=e,l;if(c<=s)l=i*(c-a);else{let e=o*(1-.3*Y(s,s+18,c));l=e+(1.15*Math.sin(2*c*q)-e)*Y(35,70,c)}let u=r.luffAlpha??2,d=Y(u-4,u+4,c);l*=d;let f=Y(s-3,s+20,c),p=Math.sin(J(c,-90,90)*q),m=.012+1.2*t*t+l*l/(Math.PI*n*.85)+.25*f*p*p+1*Y(30,80,c)*p*p+.07*(1-d);return{cl:l,cd:m,stallAlpha:s}}var Xd=e=>-e*32+(.5+7.5*e)/.072-4.5;function Zd(){return{angle:0,alpha:0,alphaOpt:0,cl:0,cd:0,depth:0,twist:0,fx:0,fy:0,status:`down`,efficiency:0,curl:0}}function Qd(e){let t=K.reefs,n=Math.min(1,Math.floor(e.reef));return 1-(1-(t[n]+(t[n+1]-t[n])*(e.reef-n)))*e.mainHoist}function $d(e){return J(-6+e.traveller*22+(1-e.mainSheet)**1.15*85,0,85)*q}var ef=e=>(9+(1-e.jibSheet)**1.1*72)*q,tf=e=>(22+(1-e.spiSheet)**1.05*100)*q;function nf(e,t,n,r,i,a){let o=Math.cos(n),s=t*o,c=Math.hypot(e,s),l=Math.atan2(-s,-e),u={fx:0,fy:0,heelMoment:0,yawMoment:0,awa:l,aws:c,spiAwa:l,spiAws:c,main:Zd(),jib:Zd(),spi:Zd()};if(c<.05)return u;let d=e/c,f=s/c,p=.5*Ed*c*c,m=Math.abs(l)/q,h=c/wd,g=Math.atan2(f,d),_=e=>{let t=Math.atan2(i*Math.sin(e),-Math.cos(e));return Ad(g-t)*-i/q},v=i===-Math.sign(l)?Math.abs(l):Math.abs(l)>Math.PI/2?Math.PI:0,y=e=>Math.min(e,v),b=(e,t,r,a)=>{let s=p*t*e.cl,c=p*t*e.cd,l=c*d+s*i*f,m=c*f-s*i*d;e.fx=l,e.fy=m,u.fx+=l,u.fy+=m*o,u.heelMoment+=m*r,u.yawMoment+=a*m*o-r*Math.sin(n)*l};{let e=u.main;e.angle=y($d(r));let t=r.mainSheet**1.5*(1-Y(10*q,30*q,e.angle));e.twist=4+22*(1-Math.max(t,r.vang*.95,.12)),e.depth=J(.13-r.backstay*.04-r.cunningham*.012-r.vang*.008*Y(.3,.8,e.angle),.05,.16);let n=Y(11,19,h),i=(1-.006*(e.twist-10))*(1-.08*r.cunningham*(1-n));e.alpha=_(e.angle)-.45*(e.twist-10);let a=Yd(e.alpha,e.depth,K.main.ar,{clMaxAdj:i});e.cl=a.cl,e.cd=a.cd*(1-.18*r.cunningham*n),e.alphaOpt=Xd(e.depth),e.status=e.alpha<-6?`backed`:e.alpha<2?`luff`:e.alpha>a.stallAlpha+1?`stall`:`ok`,e.efficiency=J(1-Math.abs(e.alpha-e.alphaOpt)/15,0,1),r.reefing&&(e.cl*=.4,e.status=`luff`);let o=Qd(r),s=K.boomHeight+K.rig.deck,c=s+(K.main.ceHeight-s)*(1-o);b(e,K.main.area*(1-o)**1.7,c*(1-.012*(e.twist-10)),K.main.ceX*(1-o))}let x=r.spiHoist;if(x>.02){let e=u.spi,t=[d,f,p,m,g,v];if(a){let e=a.y*o,t=Math.max(.05,Math.hypot(a.x,e));d=a.x/t,f=e/t,p=.5*Ed*t*t,g=Math.atan2(f,d),u.spiAwa=Math.atan2(-e,-a.x),u.spiAws=t,m=Math.abs(u.spiAwa)/q,v=i===-Math.sign(u.spiAwa)?Math.abs(u.spiAwa):m>90?Math.PI:0}let n=J(r.spiFill,0,1);e.angle=y(tf(r)),e.depth=.06+.18*n,e.twist=15,e.alpha=_(e.angle);let s=Yd(e.alpha,.24,K.spi.ar,{slope:.055,clMaxAdj:.62,luffAlpha:6}),c=1-.6*Y(150,176,m);e.curl=J(r.spiFold,0,1);let l=.12+.88*n**1.5;e.cl=s.cl*c*l*(1-.4*e.curl*e.curl)*(1-.45*Y(21,42,e.alpha))*r.spiLoad,e.cd=(s.cd*.9+.05)*n+.17*(1-n),e.alphaOpt=18,e.status=n<.45?`collapsed`:e.alpha>27?`stall`:e.curl>.06?`curl`:`ok`,e.efficiency=J(1-Math.abs(e.alpha-18)/16,0,1)*n,b(e,K.spi.area*x*x,K.spi.ceHeight*(.6+.4*x),K.spi.ceX),[d,f,p,m,g,v]=t}{let e=u.jib;e.angle=y(ef(r)),e.depth=J(.135-r.backstay*.035,.07,.15),e.twist=10,e.alpha=_(e.angle);let t=Yd(e.alpha,e.depth,K.jib.ar),n=(1-.8*Y(120,165,m))*(1-.75*x);e.cl=t.cl*n,e.cd=t.cd*(.4+.6*n),e.alphaOpt=Xd(e.depth),e.status=e.alpha<-6?`backed`:e.alpha<2?`luff`:e.alpha>t.stallAlpha+1?`stall`:`ok`,e.efficiency=J(1-Math.abs(e.alpha-e.alphaOpt)/15,0,1)*n;let i=K.jibs[r.jib],a=r.jibHoist;b(e,K.jib.area*i.luff*i.foot*a*a,1+(K.jib.ceHeight-1)*i.luff*a,K.jib.ceX)}if(r.mainHoist<1){let e=.5*Ed*c*c*5.5*(1-r.mainHoist);u.fx+=e*d,u.fy+=e*f*1.6,u.yawMoment+=-.5*e*f}return u}function rf(e,t,n,r=0,i=10,a=t){let o=Math.abs(t)/q,s=Math.min(1,n*1.5),c=J((r-K.trim.ease)/K.trim.easeSpan,0,1),l=Y(12,20,i);e.backstay+=(.25+.65*l-e.backstay)*s*.3,e.cunningham+=(.1+.8*l-e.cunningham)*s*.3,e.vang+=(.25+.5*l-e.vang)*s*.3,e.traveller+=(.5+.35*c-e.traveller)*s;let u=J(e.reefing?o-2:o-15+c*K.trim.easeBy,0,85),d=J(o-13,9,81),f=J(Math.abs(a)/q-(e.spiFill<.5?36:25),22,122),p=1-J((u-(-6+e.traveller*22))/85,0,1)**(1/1.15),m=1-J((d-9)/72,0,1)**(1/1.1),h=1-J((f-22)/100,0,1)**(1/1.05);e.mainSheet+=(p-e.mainSheet)*s,e.jibSheet+=(m-e.jibSheet)*s,e.spiSheet+=(h-e.spiSheet)*Math.min(1,n*(h>e.spiSheet?1.8:.4))}var af=[[0,0],[.15,4e-4],[.25,.0022],[.3,.0045],[.35,.0095],[.4,.019],[.45,.031],[.5,.042],[.55,.05],[.6,.056],[.7,.064],[.85,.07],[1.2,.072]];function of(e,t,n){let r=n*q,i=Math.abs(e),a=Math.sign(e);if(i<=r)return t*e;let o=t*r;return a*Math.max(o*(1-.45*Y(r,r+15*q,i)),.9*Math.sin(2*i))}function sf(e,t,n,r,i,a,o,s){let c=Math.hypot(e,t),l=.5*Dd*c*c,u=c>.05?Math.atan2(t,Math.abs(e)+.05):0,d=Math.abs(Math.cos(r)),f=K.keel,p=of(u,f.clAlpha,f.stall),m=f.area*1.45*d,h=-(l*m*p),g=l*m*p*p/(Math.PI*f.ar*.9),_=K.rudder,v=t+n*_.x,y=Math.max(Math.abs(e),.05),b=.5*Dd*(y*y+v*v),x=i*Math.sign(e||1)+Math.atan2(v,y),S=K.multihull?Y(50*q,70*q,Math.abs(r)):Y(26*q,40*q,Math.abs(r)),C=d*(1-.7*S),w=of(x,_.clAlpha,18),T=-b*_.area*w*C,E=.012+w*w/(Math.PI*_.ar*.9)+.6*Math.sin(x)**2,D=b*_.area*E,O=Math.abs(e),k=Math.max(O*K.lwl/Od,1e5),A=.075/(Math.log10(k)-2)**2,ee=K.multihull?1-.27*Y(3*q,8*q,Math.abs(r)):1+1.2*Math.sin(r)**2,j=.5*Dd*O*O*K.wettedArea*A*1.12*ee,te=O/Math.sqrt(Td*K.lwl),M=s*Td*Md(af,te)*K.waves.own*(K.multihull?1:ee)*(1+(K.waves.climb??0)*Math.max(0,te-.41)),ne=(1+Math.cos(o))/2,N=85*K.waves.sea*a*a*(.3+.7*ne)*J(O/3,0,1.5),re=j+M+N+g+D,ie=-Math.sign(e)*re,ae=-.5*Dd*1*K.damping.side*t*Math.abs(t);return{fx:ie,fy:h+T*d+ae,yawMoment:f.x*h+_.x*T*d-K.damping.yaw*n*(Math.abs(e)+.6),heelMoment:-(h+T)*f.depth,leeway:u,rFriction:j,rWave:M,rInduced:g,rRudder:D,rSea:N,rudderStalled:Math.abs(x)>18*q&&c>1,rudderVentilated:S>.4}}var cf=()=>K.mass+(K.multihull?K.crew.mass:0);function lf(e){let t=Math.sin(e),n=K.multihull;return n?n.half*Math.cos(e)*Math.tanh(e/(3*q))-n.cg*t:K.gm*t*(1+.25*t*t)*(1-Y(70*q,125*q,Math.abs(e))*1.6)}var uf={h:0,sx:0,sy:0,ux:0,uy:0};function df(e,t,n,r){let i=Math.sin(r),a=Math.cos(r),o=Math.cos(r),s=-Math.sin(r),c=K.lwl*.45,l=K.beam*.42,u=e.sample(t+i*c,n+a*c,uf),d=u.h,f=u.ux*o+u.uy*s,p=e.sample(t-i*c,n-a*c,uf),m=p.h,h=p.ux*o+p.uy*s,g=e.sample(t-o*l,n-s*l,uf).h,_=e.sample(t+o*l,n+s*l,uf).h,v=e.sample(t,n,uf);return{heave:(d+m+g+_+2*v.h)/6,pitch:Math.atan2(d-m,2*c),roll:Math.atan2(g-_,2*l),slopeFwd:v.sx*i+v.sy*a,ux:v.ux,uy:v.uy,yawRate:(f-h)/(2*c)}}function ff(){let e=K.mass+K.crew.mass;return{MASS:e,MX:e*1.08,MY:e*1.7,IZ:e*K.yawRadius**2*1.3,IX:e*K.rollRadius**2*1.25}}var pf=()=>(K.mass+K.crew.mass)/1555,mf=class{e=0;n=0;heading=0;u=0;v=0;r=0;heel=0;p=0;pitch=0;pitchRate=0;heave=0;heaveRate=0;rudder=0;rudderInput=0;rudderFine=!1;controls=Jd();side=-1;crewSide=1;spiDeployed=!1;reefWanted=0;jibWanted=0;sailsUp=!0;mooring=null;assist=null;gear={drag:1,sails:1,strength:1,winch:1};autoTrim=!1;autoHike=!0;crewAboard=3;time=0;events=[];aero;hydro;wave;tel;groundVx=0;groundVy=0;damage=0;capsized=0;grounded=0;lastTack=-9;sinking=0;lastContact=-99;knockdownLatch=!1;broachLatch=!1;constructor(e){this.step(0,e)}reset(e,t,n,r,i=3){this.e=e,this.n=t,this.heading=n*q,this.u=i*wd,this.v=this.r=this.heel=this.p=this.pitchRate=this.heaveRate=0,this.rudder=0;let a=Ad(r.wind.params.twd*q-this.heading);this.gybeFree=0,this.side=a>=0?-1:1,this.crewSide=-this.side,this.controls=Jd(),this.spiDeployed=!1,this.reefWanted=this.jibWanted=0,this.crewAboard=K.crew.count,this.sailsUp=!0,this.mooring=null,this.damage=this.grounded=this.sinking=this.capsized=0,this.lastContact=-99,this.events=[],this.step(0,r)}step(e,t){this.time+=e;let{MASS:n,MX:r,MY:i,IZ:a,IX:o}=ff(),s=this.controls,c=Math.sin(this.heading),l=Math.cos(this.heading),u=K.rudder.maxAngle*q*(this.rudderFine?.3:1),d=this.rudderInput*u,f=75*q*e;this.rudder+=J(d-this.rudder,-f,f),s.spiHoist=this.spiDeployed?Math.min(1,s.spiHoist+e*.3*this.gear.winch):Math.max(0,s.spiHoist-e*.5),this.updateSpi(e),this.updateSailPlan(e*this.gear.winch),this.wave=df(t.sea,this.e,this.n,this.heading);let p=t.tide.current(this.e,this.n),m=p.vx+this.wave.ux*.5,h=p.vy+this.wave.uy*.5;this.groundVx=this.u*c+this.v*l+m,this.groundVy=this.u*l-this.v*c+h;let g=t.wind.sample(this.e,this.n,5),_=g.vx-this.groundVx,v=g.vy-this.groundVy,y=_*c+v*l,b=_*l-v*c-this.p*5,x=Math.atan2(-b,-y),S=Math.sign(x)||1,C=Math.atan2(-(b+this.p*5),-y);if((!K.multihull||!this.capsized&&this.time-this.lastTack>.8)&&this.side===S&&Math.hypot(y,b)>.3){let e=Math.abs(x),t=Math.hypot(this.u,this.v);if(e<Math.PI/2)this.side=-this.side,this.lastTack=this.time,s.spiHoist>.5&&this.loseSpi(),this.events.push({type:`tack`,time:this.time,speedBefore:t});else if(this.time>this.gybeFree&&Math.sign(C)===this.side&&Math.PI-Math.abs(C)>10*q){this.gybeFree=this.time+1.8;let e=this.aero?this.aero.main.angle:0,n=e>40*q&&g.speed>5;if(this.side=-this.side,s.spiHoist>.5&&this.loseSpi(),this.events.push({type:n?`crashGybe`:`gybe`,time:this.time,speedBefore:t,boomAngle:e}),n){let t=e/(80*q)*Math.min(g.speed/8,1.6);this.p+=this.side*.9*t,this.r+=-this.side*.45*t}}}let w=this.mooring?.55*(Math.sign(this.crewSide)||1):-this.side;if(this.crewSide+=J(w-this.crewSide,-e*.8,e*.8),this.autoTrim&&rf(s,x,e,this.heel*this.side/q,Math.hypot(y,b)/wd,this.aero?.spiAwa??x),this.autoHike||this.autoTrim){let t=J((this.heel*this.side/q-K.trim.hike)/K.trim.hikeSpan,0,1);s.hike+=(t-s.hike)*Math.min(1,e*1.2)}let T=t.wind.turbulence(),E=Math.cos(T.angle),D=Math.sin(T.angle),O=Math.min(1,e/.4),k=.22*Math.hypot(y,b);this.spiSway.x+=(J(this.pitchRate*8,-k,k)-this.spiSway.x)*O,this.spiSway.y+=(J(-this.p*3.5,-k,k)-this.spiSway.y)*O;let A=y+this.spiSway.x,ee=b+this.spiSway.y,j={x:(A*E-ee*D)*T.gain,y:(A*D+ee*E)*T.gain};this.aero=nf(y,b,this.heel,s,this.side,j);let te=Math.atan2(-this.wave.uy,-this.wave.ux)-this.heading;this.hydro=sf(this.u,this.v,this.r,this.heel,this.rudder,t.sea.hs,te,n);let M=-n*Td*this.wave.slopeFwd*.85,ne=-this.damage*(this.damage>=1?1600:130)*this.u,N=this.aero.fx*this.gear.sails+this.hydro.fx*this.gear.drag+M+ne,re=this.aero.fy+this.hydro.fy,ie=this.mooring?qd(this,this.mooring,e,t.seabed,t.tide):null;ie?.free&&this.release();let ae=(ie?.N??0)*pf()+this.aero.yawMoment+this.hydro.yawMoment+1500*this.wave.yawRate*(Math.abs(this.u)+.6),oe=K.crew.armMin+s.hike*(K.crew.armMax-K.crew.armMin),se=(this.mooring?.15:1)*this.crewSide*K.crew.mass*(this.crewAboard/K.crew.count)*Td*oe*(Math.cos(this.heel)-(K.multihull?.35*Math.abs(Math.sin(this.heel)):0)),ce=cf()*Td*lf(this.heel-this.wave.roll*.6),le=this.aero.heelMoment*Math.cos(this.heel)+this.hydro.heelMoment+se-ce-K.damping.roll*this.p;if(e>0){if(this.mooring?.kind===`dock`&&this.lieAlongside(e,this.mooring),this.u+=((ie?.X??0)*pf()+N+i*this.v*this.r)/r*e,this.v+=((ie?.Y??0)*pf()+re-r*this.u*this.r)/i*e,this.r+=ae/a*e,this.p+=le/o*e,this.assist&&!this.grounded){let t=this.assist;this.u+=(t.speed-this.u)*(1-Math.exp(-(t.speed>this.u?2.2:.6)*e)),this.v*=Math.exp(-1.5*e),this.r+=(t.turn-this.r)*(1-Math.exp(-7*e));let n=Math.abs(this.heel)-24*q;n>0&&(this.p-=(Math.sign(this.heel)*n*30+this.p*4)*e)}K.multihull&&this.capsize(e),this.heel+=this.p*e,this.heading=Ad(this.heading+this.r*e);let n=Math.sin(this.heading),s=Math.cos(this.heading);this.groundVx=this.u*n+this.v*s+m,this.groundVy=this.u*s-this.v*n+h,t.seabed&&this.contact(e,t,t.seabed,m,h),this.e+=this.groundVx*e,this.n+=this.groundVy*e;let c=-.012*Math.max(0,this.u-2)+.2*this.wave.pitch;this.pitchRate+=((this.wave.pitch*.85+c-this.pitch)*14-this.pitchRate*4.5)*e,this.pitch+=this.pitchRate*e,this.damage>=1&&(this.sinking=Math.min(1.5,this.sinking+e*.12)),this.heaveRate+=((this.wave.heave-this.sinking-this.heave)*16-this.heaveRate*4.5)*e,this.heave+=this.heaveRate*e,t.seabed&&this.settle(e,t,t.seabed)}let P=Math.abs(this.heel);P>55*q&&!K.multihull&&!this.knockdownLatch&&!this.grounded?(this.knockdownLatch=!0,this.events.push({type:`knockdown`,time:this.time,speedBefore:this.u})):P<30*q&&(this.knockdownLatch=!1),this.hydro.rudderVentilated&&Math.abs(this.r)>.25&&!this.broachLatch&&!this.grounded?(this.broachLatch=!0,this.events.push({type:`broach`,time:this.time,speedBefore:this.u})):this.hydro.rudderVentilated||(this.broachLatch=!1);let ue=g.dirFrom,de=Ad(ue-this.heading),fe=Math.hypot(this.u,this.v),pe=Math.hypot(this.groundVx,this.groundVy);this.tel={tws:g.speed/wd,twd:jd(ue/q),twa:de/q,aws:this.aero.aws/wd,awa:this.aero.awa/q,stw:fe/wd*Math.sign(this.u||1),sog:pe/wd,cog:jd(Math.atan2(this.groundVx,this.groundVy)/q),hdg:jd(this.heading/q),vmg:this.u*Math.cos(de)/wd,heel:this.heel/q,leeway:this.hydro.leeway/q,rudder:this.rudder/q,currentSpeed:Math.hypot(p.vx,p.vy)/wd,currentDir:jd(Math.atan2(p.vx,p.vy)/q),gust:g.gust,tack:this.side<0?`tribord`:`bâbord`,depth:t.seabed?Math.max(0,t.tide.height()+this.wave.heave-t.seabed.height(this.e,this.n)):1/0}}contact(e,t,n,r,i){let a=Math.sin(this.heading),o=Math.cos(this.heading),s=t.tide.height()+this.heave,c=this.groundVx,l=this.groundVy,u=Math.hypot(c,l),d=0,f=0,p=0,m=0,h=1,g=K.draft*Math.cos(this.heel);for(let[e,t]of[[K.keel.x,g],[K.ends.bow-.75,.2],[K.ends.stern+.35,.25]]){let r=this.e+a*e,i=this.n+o*e,c=n.height(r,i)+t-s;if(c<=0)continue;let l=Math.min(3,c/.25),u=(n.height(r+2,i)-n.height(r-2,i))/4,g=(n.height(r,i+2)-n.height(r,i-2))/4;d+=l,f-=u*l,p-=g*l,m+=e*(-u*o+g*a)*l,h=Math.min(h,n.sand(r,i))}if(this.grounded=Math.min(1,d),d>0){c+=f*Td*.8*e,l+=p*Td*.8*e;let t=Math.hypot(c,l),n=Math.min(t,.55*Td*d*e);t>1e-6&&(c-=c/t*n,l-=l/t*n),this.r+=J(m,-1.5,1.5)*e,this.r*=Math.exp(-2.5*Math.min(d,1)*e),this.touch(u,h>.5?`aground`:`crash`,1)}for(let e of n.obstacles)if(!(Math.abs(e.e-this.e)>9||Math.abs(e.n-this.n)>9))for(let t of[K.loa*.3375,0,-K.loa*.3375]){let n=this.e+a*t-e.e,r=this.n+o*t-e.n,i=Math.hypot(n,r)||.001,s=i-e.r-(K.beam/2-.205);if(s>=0)continue;let u=n/i,d=r/i,f=c*u+l*d;this.e-=u*s,this.n-=d*s,f<0&&(c-=u*f*(e.hard?1.2:.75),l-=d*f*(e.hard?1.2:.75),this.r+=J(t*(u*o-d*a)*-f/9,-.6,.6),this.touch(-f,e.hard?`crash`:`bump`,e.hard?1:.12))}this.groundVx=c,this.groundVy=l;let _=c-r,v=l-i;this.u=_*a+v*o,this.v=_*o-v*a}capsize(e){let t=Math.sign(this.heel)||1,n=Math.abs(this.heel);if(!this.capsized&&n>72*q&&(this.capsized=.001,this.setSpi(!1),this.events.push({type:`capsize`,time:this.time,speedBefore:this.u})),!this.capsized)return;this.capsized+=e,this.u*=Math.exp(-2.5*e),this.v*=Math.exp(-2*e),this.r*=Math.exp(-2*e);let r=this.capsized<5?88*q:Math.max(0,88-(this.capsized-5)*22)*q;this.p=J((r-n)*4,-.6,1.2)*t,this.controls.mainSheet=Math.min(this.controls.mainSheet,.2),this.controls.jibSheet=Math.min(this.controls.jibSheet,.2),this.capsized>5&&n<4*q&&(this.capsized=0,this.p=0,this.events.push({type:`righted`,time:this.time,speedBefore:this.u}))}touch(e,t,n){let r=this.time-this.lastContact>1.5;if(this.lastContact=this.time,!r||e<.35)return;let i=this.damage;t!==`aground`&&(this.damage=Math.min(1,i+this.gear.strength*n*1.05*(e/4)**2)),this.pitchRate-=.12*e*n,this.p+=this.side*.1*e*n,this.events.push({type:t,time:this.time,speedBefore:e}),this.damage>=1&&i<1&&this.events.push({type:`wreck`,time:this.time,speedBefore:e})}settle(e,t,n){if(this.grounded<.5)return;let r=n.height(this.e,this.n)-t.tide.height(),i=this.wave.heave-r,a=Math.acos(J((i+.15)/K.draft,Math.cos((K.multihull?4:58)*q),1))*(Math.sign(this.heel)||this.side);Math.abs(a)>Math.abs(this.heel)&&(this.heel+=(a-this.heel)*Math.min(1,e*3),this.p*=Math.exp(-25*e));let o=r+K.draft*Math.cos(this.heel)-.5;this.heave<o&&(this.heave=o,this.heaveRate=Math.max(0,this.heaveRate))}updateSpi(e){let t=this.controls;if(t.spiHoist<.02){t.spiFill=.05,t.spiFold=0,t.spiLoad=1,this.loseSpi();return}if(e<=0)return;let n=this.aero?.spi,r=n&&n.status!==`down`?n.alpha:0,i=this.aero?.spiAws??5,a=J(i/6,.6,1.5);this.spiDeep+=(Math.abs(this.aero?.awa??2)/q-this.spiDeep)*Math.min(1,e/2.5),this.spiAir+=(i-this.spiAir)*Math.min(1,e/1.5);let o=1-.35*Y(164,179,this.spiDeep),s=.3+.7*Y(.4,1.8,this.spiAir);if(this.spiCollapsed){let n=t.spiSheet>this.spiSheetLost+.06,i=t.spiHoist>.97&&r>(n?20:40)&&o*s>.45;this.spiRefill=Math.max(0,this.spiRefill+(i?e:-e)*a),t.spiFold+=(.5-t.spiFold)*Math.min(1,e*2),this.spiRefill>.55&&(this.spiCollapsed=!1,this.spiSnap=!0,t.spiFold=.15)}else{let n=1-Y(6.5,16,r-2.5*t.spiFold);t.spiFold+=(n-t.spiFold)*Math.min(1,e*a*(n>t.spiFold?1.5:2.4)),(t.spiFold>.7||o*s<.42||t.spiHoist<.9)&&(this.spiCollapsed=!0,this.spiRefill=0,this.spiSheetLost=t.spiSheet,this.spiDeployed&&t.spiFill>.6&&this.events.push({type:`spiCollapse`,time:this.time,speedBefore:this.u}))}let c=this.spiCollapsed?.1:(1-.3*t.spiFold)*o*s;t.spiFill+=(c-t.spiFill)*Math.min(1,e*a*(c<t.spiFill?2.6:2.2)),this.spiSnap&&t.spiFill>.72&&(this.spiSnap=!1,t.spiLoad=1+.9*J(i/8,.2,1),this.pitchRate-=.05*t.spiLoad,this.events.push({type:`spiFull`,time:this.time,speedBefore:i})),t.spiLoad+=(1-t.spiLoad)*Math.min(1,e*2.8)}loseSpi(){this.spiCollapsed=!0,this.spiRefill=0,this.spiSheetLost=-1}spiDeep=120;spiAir=4;spiSheetLost=-1;gybeFree=0;spiSway={x:0,y:0};spiCollapsed=!0;spiRefill=0;spiSnap=!1;updateSailPlan(e){let t=this.controls,n=this.reefWanted-t.reef;if(t.reefing=Math.abs(n)>.001,t.reefing){let r=this.aero&&this.aero.aws>5&&this.aero.main.alpha>7,i=e/8*(r?.25:1);t.reef+=J(n,-i,i),Math.abs(this.reefWanted-t.reef)<=.001&&(t.reef=this.reefWanted,t.reefing=!1,this.events.push({type:`reefed`,time:this.time,speedBefore:this.u}))}t.mainHoist=J(t.mainHoist+(this.sailsUp?e/7:-e/3),0,1),this.sailsUp?t.jib===this.jibWanted?t.jibHoist<1&&(t.jibHoist=Math.min(1,t.jibHoist+e/6),t.jibHoist===1&&t.mainHoist===1&&this.events.push({type:`jibChanged`,time:this.time,speedBefore:this.u})):(t.jibHoist=Math.max(0,t.jibHoist-e/4),t.jibHoist===0&&(t.jib=this.jibWanted)):(t.jibHoist=Math.max(0,t.jibHoist-e/3),t.jib=this.jibWanted)}lieAlongside(e,t){let n=Math.exp(-4*e),r=Math.min(1,e*.9);this.u*=n,this.v*=n,this.r*=n,this.e+=(t.e-this.e)*r,this.n+=(t.n-this.n)*r,this.heading=Ad(this.heading+Ad(t.heading-this.heading)*r)}moor(e){if(!e.seabed)return`Rien pour s'amarrer ici : va dans l'archipel`;let t=Gd(this,e.seabed,e.tide);return t.ok?(this.mooring=t.ok,this.sailsUp=!1,this.setSpi(!1),this.events.push({type:`moored`,time:this.time,speedBefore:this.u}),null):t.why??`Impossible ici`}unmoor(){let e=this.mooring;e&&(e.kind===`anchor`?e.raising=!0:this.release(),this.sailsUp=!0)}veer(e){let t=this.mooring;if(t?.kind!==`anchor`||t.raising)return!1;let n=J(t.length+e,5,90),r=n!==t.length;return t.length=n,r}release(){let e=this.mooring;e&&(this.mooring=null,e.kind===`dock`?this.u+=.9:this.r+=.3*(Math.sign(this.rudderInput)||-this.side),this.events.push({type:`castOff`,time:this.time,speedBefore:this.u}))}setSpi(e){e===this.spiDeployed||e&&!this.sailsUp||(this.spiDeployed=e,this.events.push({type:e?`spiUp`:`spiDown`,time:this.time,speedBefore:this.u}))}};function hf(e,t){let n=Jd();n.traveller=.5,n.backstay=e.backstay,n.cunningham=e.backstay,n.vang=e.vang,n.hike=1;let r=-6+n.traveller*22;return n.mainSheet=1-J((J(t-e.alphaMain,0,85)-r)/85,0,1)**(1/1.15),n.jibSheet=1-J((J(t-e.alphaJib,9,81)-9)/72,0,1)**(1/1.1),n.spiSheet=1-J((J(t-e.alphaSpi,22,122)-22)/100,0,1)**(1/1.05),n.spiHoist=+!!e.spi,n.reef=e.reef??0,n.jib=e.jib??0,n}function gf(e,t,n,r){let i=0,a=0,o=t>=0?-1:1,s=-1e9;for(let c=0;c<5;c++){let c=-e*Math.cos(t)-n,l=-e*Math.sin(t)-a,u=Math.atan2(-l*Math.cos(i),-c),d=hf(r,Math.abs(u)/q),f=nf(c,l,i,d,o),p=.5*Dd*n*n*K.keel.area*1.45*Math.cos(i)*K.keel.clAlpha+.001;a=J(f.fy/p*n,-.3*n,.3*n);let m=sf(n,a,0,i,0,0,0,K.mass+K.crew.mass),h=K.crew.mass*Td*K.crew.armMax,g=f.heelMoment*Math.cos(i)+m.heelMoment,_=Math.sign(g)*Math.max(0,Math.abs(g)-h*Math.cos(i))/(cf()*Td),v;if(K.multihull){if(Math.abs(_)>lf(10*q))return{net:-1e9,heel:0};let e=Math.abs(_)/lf(6*q);v=Math.sign(_)*(e>.85?9*q:3*q*Math.atanh(e))}else v=Math.asin(J(_/(K.gm*1.05),-1,1));if(i=i*.3+v*.7,Math.abs(i)>45*q)return{net:-1e9,heel:i};s=f.fx+m.fx}return{net:s,heel:i}}var _f=e=>{let t=[];if(e)for(let e of[14,20,26,32])for(let n of[8,15,30])t.push({alphaMain:n,alphaJib:20,alphaSpi:e,backstay:.3,vang:.6,spi:!0});else for(let e of[6,9.5,13,16.5,20])for(let n of[.15,.55,.95])for(let r of[.2,.85])t.push({alphaMain:e,alphaJib:e+1,alphaSpi:0,backstay:n,vang:r,spi:!1});return t},vf=_f(!1),yf=_f(!0),bf=[-2,-1,0,1,2,3,4,5,7,8,11].flatMap(e=>[.2,.85].map(t=>({alphaMain:e,alphaJib:11,alphaSpi:0,backstay:.95,vang:t,spi:!1}))),xf=[11,14,17,20].flatMap(e=>[-2,1,4,11].map(t=>({alphaMain:t,alphaJib:20,alphaSpi:e,backstay:.95,vang:.6,spi:!0}))),Sf=[[1,1],[2,1],[2,2]].flatMap(([e,t])=>vf.filter(e=>e.vang>.5&&e.backstay>.5).map(n=>({...n,reef:e,jib:t})));function Cf(e,t,n,r){let i=r&&vf.map(e=>({...e,...r})),a=e*wd*(5/10)**.11,o=t*q,s=[...i??(n?yf:e>=18?[...vf,...Sf]:vf)];K.multihull&&s.push(...n?xf:bf);let c=e=>{let t=-1e9,n=0;for(let r of s){let i=gf(a,o,e,r);i.net>t&&(t=i.net,n=i.heel)}return{net:t,heel:n}},l=.1,u=K.topSpeed;if(c(l).net<=0)return{speed:0,heel:0};let d=0;for(let e=0;e<14;e++){let e=(l+u)/2,t=c(e);t.net>0?(l=e,d=t.heel):u=e}return{speed:l/wd,heel:Math.abs(d)/q}}var wf=Array.from({length:31},(e,t)=>30+t*5),Tf=[4,6,8,10,12,14,16,20,25,30];function Ef(e){let t=[],n=[];for(let r of wf){let i=Cf(e,r,!1).speed,a=r>=75?Cf(e,r,!0).speed:0;t.push(Math.max(i,a)),n.push(a>i)}let r=0,i=45,a=0,o=150;return wf.forEach((e,n)=>{let s=t[n]*Math.cos(e*q);s>r&&(r=s,i=e),-s>a&&(a=-s,o=e)}),{tws:e,speed:t,spiBetter:n,upAngle:i,upVmg:r,downAngle:o,downVmg:a}}var Df=class{all=new Map;get own(){let e=this.all.get(K.id);return e||this.all.set(K.id,e={curves:new Map,queue:[...Tf]}),e}get curves(){return this.own.curves}computeNext(){let e=this.own.queue.shift();return e!==void 0&&(this.curves.set(e,Ef(e)),this.own.queue.length>0)}get ready(){return this.own.queue.length===0}curve(e){let t=Tf.filter(e=>this.curves.has(e));if(t.length===0)return null;let n=t[0],r=t[t.length-1];for(let i of t)if(i<=e&&(n=i),i>=e){r=i;break}let i=this.curves.get(n),a=this.curves.get(r),o=r===n?0:J((e-n)/(r-n),0,1),s=(e,t)=>e+(t-e)*o;return{tws:e,speed:i.speed.map((e,t)=>s(e,a.speed[t])),spiBetter:o<.5?i.spiBetter:a.spiBetter,upAngle:s(i.upAngle,a.upAngle),upVmg:s(i.upVmg,a.upVmg),downAngle:s(i.downAngle,a.downAngle),downVmg:s(i.downVmg,a.downVmg)}}target(e,t){let n=this.curve(e);if(!n)return 0;let r=J(Math.abs(t),30,180),i=Math.min(Math.floor((r-30)/5),wf.length-2),a=(r-wf[i])/5;return n.speed[i]+(n.speed[i+1]-n.speed[i])*a}},Of=()=>({coefficient:70,hourFromHW:3,currentMax:0,floodDir:90,timeScale:1}),kf=12.42,Af=4.2,jf=5.6,Mf=class{params;constructor(e){this.params=e}update(e){this.params.hourFromHW+=e*this.params.timeScale/3600,this.params.hourFromHW>12.42/2&&(this.params.hourFromHW-=kf),this.params.hourFromHW<-12.42/2&&(this.params.hourFromHW+=kf)}phase(){return 2*Math.PI*this.params.hourFromHW/kf}height(){let e=this.phase();return Af+jf/2*(this.params.coefficient/95)*(Math.cos(e)+.06*Math.cos(2*e+.6))}range(){return jf*(this.params.coefficient/95)}flowFactor(){let e=this.phase();return-Math.sin(e)*(1+.08*Math.sin(2*e))}current(e,t){let n=this.params;if(n.currentMax<=0)return{vx:0,vy:0};let r=1+.3*Math.sin(e/650+.4)*Math.cos(t/900),i=n.currentMax*wd*(n.coefficient/95)*this.flowFactor()*r,a=n.floodDir*q;return{vx:Math.sin(a)*i,vy:Math.cos(a)*i}}describe(){let e=this.params.hourFromHW,t=Math.abs(e);if(t<.5)return`Étale de pleine mer`;if(t>12.42/2-.5)return`Étale de basse mer`;let n=Math.round(t);return e>0?`Jusant (PM +${n}h)`:`Flot (PM −${n}h)`}},Nf=()=>({swellHeight:.8,swellPeriod:9,swellDir:300,windSeaFactor:1}),Pf=e=>.22+.78*Y(0,8,e),Ff=class{params;waves=[];time=0;windSeaHs=0;full=[];swells=0;depthAt;shelter;constructor(e){this.params=e}rebuild(e,t){let n=this.params,r=[],i=7,a=()=>(i=i*16807%2147483647)/2147483647,o=(e,t,n,i,o,s,c,l)=>{if(e<=.01)return;let u=[],d=0;for(let e=0;e<o;e++){let r=(e+.25+a()*.5)/o,s=t*(c+(l-c)*r),f=t/s,p=f**-3*Math.exp(-1.25*f**-4)+.02,m=i*(.6+.6*Math.abs(f-1)),h=(n+180+(a()+a()-1)*m*1.6)*q;u.push({T:s,dir:h,e:p}),d+=p}let f=2*(e/4)**2/d;for(let e of u){let t=2*Math.PI/e.T,n=t*t/Td,i=Math.sqrt(e.e*f);r.push({dx:Math.sin(e.dir),dy:Math.cos(e.dir),k:n,omega:t,amp:i,q:Math.min(s/(n*i*o+1e-6),1),phase:a()*Math.PI*2})}};o(n.swellHeight,n.swellPeriod,n.swellDir,10,4,.2,.82,1.2),this.swells=r.length;let s=e*wd,c=Math.min(.0105*s*s,3.2)*n.windSeaFactor;this.windSeaHs=c,o(c,1.6+3.1*Math.sqrt(Math.max(c,.01)),t,34,12,.7,.5,1.3),this.waves=r.slice(0,16),this.full=this.waves.map(e=>e.amp)}scaleWind(e,t){let n=e=>Math.min(.0105*(e*wd)**2,3.2),r=Math.min(1,n(e)/Math.max(.01,n(t)));this.waves.forEach((e,t)=>t>=this.swells&&(e.amp=this.full[t]*r))}update(e){this.time+=e}get hs(){let e=0;for(let t of this.waves)e+=t.amp*t.amp/2;return 4*Math.sqrt(e)}sample(e,t,n){let r=this.time,i=this.shelter,a=(i?i.calm+(1-i.calm)*Y(i.r0,i.r1,Math.hypot(e-i.e,t-i.n)):1)*(this.depthAt?Pf(this.depthAt(e,t)):1),o=e,s=t;for(let n=0;n<3;n++){let n=0,i=0;for(let e of this.waves){let t=e.k*(e.dx*o+e.dy*s)-e.omega*r+e.phase,c=a*e.q*e.amp*Math.sin(t);n-=e.dx*c,i-=e.dy*c}o=e-n,s=t-i}let c=0,l=0,u=0,d=0,f=0;for(let e of this.waves){let t=e.k*(e.dx*o+e.dy*s)-e.omega*r+e.phase,n=Math.cos(t),i=Math.sin(t);c+=e.amp*n;let a=-e.amp*e.k*i;l+=a*e.dx,u+=a*e.dy;let p=e.amp*e.omega*n;d+=p*e.dx,f+=p*e.dy}let p=n??{h:0,sx:0,sy:0,ux:0,uy:0};return p.h=c*a,p.sx=l*a,p.sy=u*a,p.ux=d*a,p.uy=f*a,p}},If=()=>({tws:12,twd:0,gustiness:.15,shiftAmp:6,shiftPeriod:240}),Lf=class{params;time=0;constructor(e){this.params=e}update(e){this.time+=e}shift(){let e=this.params,t=this.time/Math.max(e.shiftPeriod,10);return(Math.sin(t*2*Math.PI)*.6+Id(t*1.7,3.3,.5)*.7)*e.shiftAmp*q}gustFactor(e,t){let n=this.params;if(n.gustiness<=0)return 1;let r=n.tws*wd,i=n.twd*q,a=-Math.sin(i)*r*.9*this.time,o=-Math.cos(i)*r*.9*this.time,s=1/220,c=Ld((e-a)*s,(t-o)*s,this.time/45);return Math.max(.3,1+n.gustiness*1.7*c)}turbulence(){let e=Math.min(this.params.gustiness,.3),t=this.time;return{angle:e*80*q*(.95*Id(t/9.5,7.7,1.3)+.45*Id(t/3.6,2.1,9.4)+.25*Id(t/1.4,8.3,3.1)),gain:1+e*1.1*Id(t/2.7,5.5,4.2)}}sample(e,t,n=10){let r=this.params,i=this.gustFactor(e,t),a=r.twd*q+this.shift()+(i-1)*.25,o=(Math.max(n,.5)/10)**.11,s=Math.max(0,r.tws*wd*i*o);return{speed:s,dirFrom:a,vx:-Math.sin(a)*s,vy:-Math.cos(a)*s,gust:i}}},Rf=class e extends U{constructor(){let t=e.SkyShader,n=new $o({name:t.name,uniforms:Xo.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new ha(1,1,1),n),this.isSky=!0}};Rf.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new B},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var zf={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Bf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Vf=new zs(-1,1,1,-1,0,1),Hf=new class extends Ir{constructor(){super(),this.setAttribute(`position`,new H([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new H([0,2,0,0,2,0],2))}},Uf=class{constructor(e){this._mesh=new U(Hf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Wf=class extends Bf{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $o?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xo.clone(e.uniforms),this.material=new $o({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Uf(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Gf=class extends Bf{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Kf=class extends Bf{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},qf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new Qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wf(zf),this.copyPass.material.blending=0,this.timer=new Ks}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Gf!==void 0&&(r instanceof Gf?n=!0:r instanceof Kf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Jf=class extends Bf{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Yf={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Xf=class e extends Bf{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Qt(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Qt(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Yf;this.highPassUniforms=Xo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $o({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xo.clone(zf.uniforms),this.blendMaterial=new $o({uniforms:this.copyUniforms,vertexShader:zf.vertexShader,fragmentShader:zf.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new mi,this._fsQuad=new Uf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new $o({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $o({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Xf.BlurDirectionX=new z(1,0),Xf.BlurDirectionY=new z(0,1);var Zf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Qf=class extends Bf{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xo.clone(Zf.uniforms),this.material=new es({name:Zf.name,uniforms:this.uniforms,vertexShader:Zf.vertexShader,fragmentShader:Zf.fragmentShader}),this._fsQuad=new Uf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},$f={chase:`Poursuite`,trim:`Réglage des voiles`,helm:`À la barre`,orbit:`Libre`,top:`Vue du dessus`},ep=()=>({hour:15.6,clouds:.38,haze:.3,land:`coast`}),tp=(e=0,t=0,n=0)=>new B(e,t,n),np=(e,t)=>1-Math.exp(-e*t),rp=class{renderer;scene=new Rn;camera;sky;sun=new B;moon=new B;night=0;dim=!1;sunLight;hemi;envTarget;pmrem;envMap;envFloor;light;cameraMode=`chase`;attract=!0;reflection={texture:null,matrix:new tn};reflRt;reflCam=new Rs;clip=new Wr(tp(0,1,0),0);noReflect=[];composer;quality=`auto`;ratio=1;slow=0;chaseHeading=null;focus=tp();yaw=0;pitch=0;zoom=1;lateral=0;leeSide=1;trimOff=null;idle=99;dragging=!1;menuShift=0;constructor(e){this.renderer=new vd({antialias:/OculusBrowser/.test(navigator.userAgent),powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.62,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,e.appendChild(this.renderer.domElement),this.camera=new Rs(50,1,.12,3e4),this.sky=new Rf,this.sky.scale.setScalar(2e4),this.sky.material.fragmentShader=this.sky.material.fragmentShader.replace(/gl_FragColor\s*=\s*vec4\(\s*texColor\s*,\s*1\.0\s*\);/,`float skyL = dot(texColor, vec3(0.2126, 0.7152, 0.0722));
      texColor *= skyL > 400.0 ? 0.05 : 1.12 / (1.0 + 0.42 * skyL);
      if (uOver > 0.001) texColor = overcast(direction, texColor);
      if (uNight > 0.001) texColor += nightSky(direction);
      gl_FragColor = vec4(texColor, 1.0);`).replace(/void main\(\)/,`uniform float uNight, uDusk, uCover, uOver, uDay; uniform vec3 uMoon;
    /** Plafond gris des mauvais jours : couches étirées, plus claires vers l'horizon et du côté du soleil. */
    vec3 overcast(vec3 d, vec3 col) {
      float up = max(d.y, 0.0);
      vec2 sheet = d.xz / (up + 0.16);
      float n = 0.5 + 0.6 * fbm(sheet * 0.7, 1.7) + 0.3 * fbm(sheet * 2.3, 5.2);
      vec3 grey = mix(vec3(0.17, 0.2, 0.24), vec3(0.5, 0.55, 0.6), clamp(n, 0.0, 1.0));
      grey = mix(vec3(0.5, 0.55, 0.59), grey, smoothstep(0.0, 0.28, up));
      float toSun = max(dot(d, vSunDirection), 0.0);
      grey *= (0.9 + 0.35 * pow(toSun, 5.0)) * uDay;
      return mix(col, grey, uOver);
    }
    /** Lueur du crépuscule, étoiles, lune et nuages éclairés par elle. */
    vec3 nightSky(vec3 d) {
      float up = max(d.y, 0.0);
      vec3 col = mix(vec3(0.03, 0.052, 0.09), vec3(0.008, 0.016, 0.036), smoothstep(0.0, 0.55, up)) * uNight;
      float toSun = 0.5 + 0.5 * dot(normalize(d.xz + 1e-4), normalize(vSunDirection.xz + 1e-4));
      col += uDusk * exp(-up * 4.5) * mix(vec3(0.07, 0.08, 0.16), vec3(0.8, 0.32, 0.12), toSun * toSun * toSun);
      vec2 sheet = d.xz / (up + 0.12) * 1.5;
      float cloud = smoothstep(1.0 - 1.5 * uCover, 1.7 - 1.5 * uCover, 0.5 + fbm(sheet, 3.1) * 0.8) * smoothstep(0.02, 0.2, up);
      float moon = max(dot(d, uMoon), 0.0);
      col = mix(col, vec3(0.03, 0.04, 0.058) * uNight * (1.0 + 5.0 * pow(moon, 14.0)), cloud * 0.85);
      if (showSunDisc > 0.5) {
        // Étoiles : une au plus par case d'une grille sur le cube des directions
        vec3 a = abs(d); float m = max(a.x, max(a.y, a.z));
        vec2 uv = (a.x == m ? d.yz : a.y == m ? d.xz : d.xy) / m * 85.0 + (a.x == m ? 200.0 : a.y == m ? 500.0 : 900.0) * sign(a.x == m ? d.x : a.y == m ? d.y : d.z);
        vec2 id = floor(uv), h = gradient(id) * 0.35, g2 = gradient(id + 71.7);
        float star = smoothstep(0.1, 0.0, length(fract(uv) - 0.5 - h)) * step(0.4, g2.x) * (0.15 + 1.4 * pow(0.5 + 0.5 * g2.y, 5.0));
        col += star * mix(vec3(1.0, 0.86, 0.7), vec3(0.75, 0.87, 1.0), fract(g2.y * 7.0)) * uNight * uNight * (1.0 - cloud) * smoothstep(0.01, 0.2, up);
        float disc = smoothstep(0.99985, 0.99991, moon);
        col += disc * vec3(1.5, 1.45, 1.3) * (0.75 + 0.4 * noise(d.xy * 260.0)) * uNight * (1.0 - cloud * 0.9);
      }
      return col + vec3(0.16, 0.19, 0.24) * pow(moon, 260.0) * uNight * (1.0 - cloud * 0.5);
    }
    void main()`),Object.assign(this.sky.material.uniforms,{uNight:{value:0},uDusk:{value:0},uCover:{value:.4},uMoon:{value:this.moon},uOver:{value:0},uDay:{value:1}}),this.scene.add(this.sky),this.hemi=new Es(13625087,1915727,.5),this.sunLight=new Vs(16773590,3),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-.0022,this.sunLight.shadow.normalBias=.05,this.sunLight.shadow.radius=1.4;let t=this.sunLight.shadow.camera;t.left=t.bottom=-9,t.right=t.top=9,t.near=1,t.far=90,this.scene.add(this.hemi,this.sunLight,this.sunLight.target),this.envTarget=new bc(256,{type:g,generateMipmaps:!0,minFilter:c}),this.pmrem=new kc(this.renderer),this.envFloor=new U(new _a(9e3,48).rotateX(-Math.PI/2),new mi({color:732994})),this.envFloor.position.y=-20,this.light={env:this.envTarget.texture,sunDir:this.sun,sunColor:new V,skyLight:new V,haze:2e-4},this.reflRt=new Qt(16,16,{type:g,samples:2}),this.reflection.texture=this.reflRt.texture;let n=new Qt(16,16,{type:g,samples:4});this.composer=new qf(this.renderer,n),this.composer.addPass(new Jf(this.scene,this.camera)),this.composer.addPass(new Xf(new z(256,256),.12,.5,5)),this.composer.addPass(new Qf),this.setSky(ep()),this.setQuality(`auto`),window.addEventListener(`resize`,()=>this.resize()),this.bindPointer(this.renderer.domElement)}setSky(e){let t=.838,n=.314,r=(e.hour-12)*Math.PI/12,i=Math.asin(Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r)),a=Math.PI+Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(t)-Math.tan(n)*Math.cos(t)),o=At.radToDeg(i);this.sun.set(Math.cos(i)*Math.sin(a),Math.sin(i),-Math.cos(i)*Math.cos(a));let s=this.sky.material.uniforms,c=At.smoothstep,l=a+Math.PI+.55,u=.62;this.moon.set(Math.cos(u)*Math.sin(l),Math.sin(u),-Math.cos(u)*Math.cos(l));let d=this.night=c(-o,-1,9);this.dim=o<14,s.uNight.value=d,this.renderer.toneMappingExposure=.62*(1+1.7*c(-o,-3,3)),s.uDusk.value=c(-o,-3,2)*(1-c(-o,4,15))*(1-.6*e.clouds),s.uCover.value=e.clouds;let f=1-At.smoothstep(o,3,28);s.sunPosition.value.copy(this.sun),s.turbidity.value=1.2+e.haze*4,s.rayleigh.value=1+f*1.3,s.mieCoefficient.value=.0015+e.haze*.004,s.mieDirectionalG.value=.82,s.cloudCoverage.value=.18+e.clouds*.62,s.cloudDensity.value=.3+e.clouds*.4,s.cloudElevation.value=.55;let p=At.smoothstep(e.clouds,.6,1);s.uOver.value=.94*p,s.uDay.value=.03+.97*c(o,-5,16);let m=Math.sin(Math.max(i,.02))**.35*(1-.72*p),h=new V(1,.955,.88).lerp(new V(1,.56,.27),f),g=c(o,-2.5,1.5),_=g>0?4.6*m*g:1.15*c(-o,2.5,9)*(1-.75*e.clouds);g<=0&&(h.setRGB(.66,.8,1),this.sun.copy(this.moon)),this.sunLight.color.copy(h),this.sunLight.intensity=_,this.light.sunColor.copy(h).multiplyScalar(_);let v=new V(.62,.8,1).lerp(new V(.75,.66,.72),f).lerp(new V(.85,.9,.95),p).lerp(new V(.42,.6,1),d),y=(1-.8*d)*1.25*(.4+.6*Math.sin(Math.max(i,.02))**.5);this.light.skyLight.copy(v).multiplyScalar(y),this.light.haze=6e-5+e.haze*e.haze*5e-4,this.hemi.color.copy(v),this.hemi.intensity=.45*y,this.envFloor.material.color.setRGB(.02,.1,.14).multiplyScalar(y*1.6);let b=new Rn;s.showSunDisc.value=0;let x=s.cloudDensity.value;s.cloudDensity.value=x*.45,this.scene.remove(this.sky),b.add(this.sky),new Ws(1,3e4,this.envTarget).update(this.renderer,b),b.add(this.envFloor);let S=this.pmrem.fromScene(b,0,1,3e4);this.scene.add(this.sky),s.showSunDisc.value=1,s.cloudDensity.value=x,this.scene.environment=S.texture,this.scene.environmentIntensity=.62,this.envMap?.dispose(),this.envMap=S}setQuality(e){this.quality=e;let t=window.devicePixelRatio||1;this.ratio=e===`low`?Math.min(t,1)*.8:Math.min(t,e===`high`?2:1.75),this.slow=0,this.resize()}resize(){if(this.vr)return;let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(e,t),this.composer.setPixelRatio(this.ratio),this.composer.setSize(e,t),this.reflRt.setSize(Math.round(e*this.ratio*.5),Math.round(t*this.ratio*.5))}setVr(e){this.vr=e;let t=this.renderer;if(e){this.camera.view&&this.camera.clearViewOffset();let e=t.getRenderTarget(),n=t.getClearColor(new V),r=t.getClearAlpha();t.setClearColor(0,0),t.setRenderTarget(this.reflRt),t.clear(),t.setRenderTarget(e),t.setClearColor(n,r)}else this.resize(),this.snap()}vr=!1;followVr(e,t,n,r){this.leeSide=n,this.lightAt(e,t,r)}adapt(e){this.vr||this.quality!==`auto`||e>.25||(this.slow=Math.max(0,this.slow+(e>1/42?e:-e*.7)),this.slow>1.5&&this.ratio>.75&&(this.ratio=Math.max(.75,this.ratio*.82),this.slow=0,this.resize()))}bindPointer(e){let t=new Map,n=0;e.style.touchAction=`none`,e.addEventListener(`pointerdown`,r=>{t.set(r.pointerId,{x:r.clientX,y:r.clientY}),e.setPointerCapture(r.pointerId),this.dragging=!0,n=0}),e.addEventListener(`pointermove`,e=>{let r=t.get(e.pointerId);if(r&&!this.attract){if(t.size===1&&(this.yaw-=(e.clientX-r.x)*.005,this.pitch+=(e.clientY-r.y)*.004),r.x=e.clientX,r.y=e.clientY,t.size===2){let[e,r]=[...t.values()],i=Math.hypot(e.x-r.x,e.y-r.y);n&&this.zoomBy(n/i),n=i}this.idle=0}});let r=e=>{t.delete(e.pointerId),this.dragging=t.size>0,n=0};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.attract||this.zoomBy(Math.exp(e.deltaY*.0012))},{passive:!1})}zoomBy(e){this.zoom=At.clamp(this.zoom*e,.45,5)}cycleCamera(){let e=[`chase`,`trim`,`helm`,`orbit`,`top`],t=this.cameraMode;return this.cameraMode=e[(e.indexOf(t)+1)%e.length],this.yaw=this.cameraMode===`orbit`?(this.chaseHeading??0)+2.2:0,this.pitch=0,this.zoom=1,this.cameraMode}turnView(e){this.yaw+=e,this.idle=0}centerView(){this.yaw=this.cameraMode===`orbit`?(this.chaseHeading??0)+2.2:0,this.pitch=0,this.zoom=1}snap(){this.chaseHeading=null,this.yaw=this.pitch=0,this.zoom=1,this.cameraMode===`orbit`&&(this.cameraMode=`chase`)}rush=0;shake(e){this.jolt=Math.min(1,Math.max(this.jolt,e))}jolt=0;updateCamera(e,t,n,r,i,a,o,s,c,l){let u=this.camera;this.chaseHeading===null&&(this.chaseHeading=n,this.focus.copy(t),this.lateral=-i,this.leeSide=i,this.trimOff=null);let d=Math.atan2(Math.sin(n-this.chaseHeading),Math.cos(n-this.chaseHeading));this.chaseHeading+=d*np(1.7,e),this.lateral+=(-i-this.lateral)*np(.6,e),this.leeSide+=(i-this.leeSide)*np(1.3,e);let f=s.clone().sub(t);this.trimOff=this.trimOff?this.trimOff.lerp(f,np(2.5,e)):f,this.focus.set(t.x,this.focus.y+(t.y-this.focus.y)*np(.9,e),t.z),this.idle=this.dragging?0:this.idle+e,this.idle>4&&this.cameraMode!==`orbit`&&(this.yaw-=this.yaw*np(1.2,e),this.pitch-=this.pitch*np(1.2,e)),this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw)),this.pitch=At.clamp(this.pitch,this.cameraMode===`helm`?-.7:-.24,this.cameraMode===`helm`?.7:1.05);let p=50,m=(e,t,n,r,i=this.focus.clone().add(tp(0,r,0)))=>{let a=tp(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t));u.position.copy(i).addScaledVector(a,n),u.position.y=Math.max(u.position.y,this.focus.y+.9),u.lookAt(i)},h=Math.max(1,K.loa/8),g=h*Math.max(1,1.25/u.aspect);if(this.attract)m(l*.035+.6,.1,21*g,4.6*h);else if(this.cameraMode===`chase`)m(this.chaseHeading+Math.PI-this.lateral*.34+this.yaw,.17+this.pitch,20*this.zoom*g,5.1*h),p=50+Math.min(8,Math.max(0,a-3)*1.6)+this.rush*14;else if(this.cameraMode===`trim`){let e=At.lerp(1.5,1.75,c),n=At.lerp(7.8,14,c);m(this.chaseHeading-this.leeSide*e+this.yaw,At.lerp(.04,-.12,c)+this.pitch,n*this.zoom*g,0,this.trimOff.clone().add(t))}else if(this.cameraMode===`orbit`)m(this.yaw,.16+this.pitch,19*this.zoom*g,4.8*h);else if(this.cameraMode===`helm`){u.position.copy(o);let e=n-this.yaw,t=-.02-this.pitch,i=Math.sin(r)*.55;u.up.set(Math.cos(e)*i,1,Math.sin(e)*i).normalize(),u.lookAt(o.clone().add(tp(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)).multiplyScalar(20))),u.up.set(0,1,0),p=62/Math.max(.8,Math.min(1.6,1/this.zoom))}else u.position.set(t.x,130*this.zoom,t.z+.01),u.up.set(0,0,-1),u.lookAt(t),u.up.set(0,1,0);if(this.jolt>.01){this.jolt*=Math.exp(-e*5);let t=this.jolt*.35,n=performance.now()/1e3;u.position.x+=Math.sin(n*47)*t,u.position.y+=Math.sin(n*61)*t}Math.abs(u.fov-p)>.05&&(u.fov+=(p-u.fov)*np(3,e));let _=window.innerWidth,v=window.innerHeight,y=this.attract&&_>900?_*.21:0;this.menuShift+=(y-this.menuShift)*(this.attract?1:np(4,e)),this.menuShift>1?u.setViewOffset(_,v,-this.menuShift,0,_,v):u.view&&u.clearViewOffset(),u.updateProjectionMatrix(),u.updateMatrixWorld(),this.lightAt(t,u.position,l)}lightAt(e,t,n){this.sunLight.position.copy(e).addScaledVector(this.sun,45).add(tp(0,4,0)),this.sunLight.target.position.copy(e).add(tp(0,4,0)),this.sky.position.set(t.x,0,t.z),this.sky.material.uniforms.time.value=n}renderReflection(e){let t=this.camera,n=this.reflCam,r=this.renderer,i=t.getWorldPosition(tp()),a=t.getWorldDirection(tp()),o=tp(0,1,0).applyQuaternion(t.quaternion);n.position.set(i.x,2*e-i.y,i.z),n.up.set(-o.x,o.y,-o.z),n.lookAt(n.position.clone().add(tp(a.x,-a.y,a.z))),n.updateMatrixWorld(),n.projectionMatrix.copy(t.projectionMatrix),n.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.reflection.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let s=[this.sky,...this.noReflect].filter(e=>e.visible);for(let e of s)e.visible=!1;this.clip.constant=-e-.02,r.clippingPlanes=[this.clip],r.shadowMap.autoUpdate=!1;let c=r.getClearColor(new V),l=r.getClearAlpha();r.setClearColor(0,0),r.setRenderTarget(this.reflRt),r.clear(),r.render(this.scene,n),r.setRenderTarget(null),r.setClearColor(c,l),r.shadowMap.autoUpdate=!0,r.clippingPlanes=[];for(let e of s)e.visible=!0}render(e){this.vr?(this.renderer.xr.enabled=!0,this.renderer.render(this.scene,this.camera),this.renderer.xr.enabled=!1):(this.renderReflection(e),this.quality===`low`?this.renderer.render(this.scene,this.camera):this.composer.render())}};function ip(e){let t=e;return()=>(t=t*16807%2147483647)/2147483647}var ap=3.2;function op(){let e=ip(91),t=new Float32Array(262144),n=new Float32Array(262144),r=new Float32Array(512),i=new Float32Array(512);for(let a=0;a<90;a++){let a=3*22**e()**.8,o=(e()+e()+e()-1.5)*1.25,s=Math.round(a*Math.cos(o)),c=Math.round(a*Math.sin(o)),l=Math.hypot(s,c)||1,u=.6+e()*.8,d=e()*Math.PI*2;for(let e=0;e<512;e++){let t=2*Math.PI*s*e/512+d;r[e]=Math.cos(t),i[e]=Math.sin(t)}for(let e=0;e<512;e++){let a=2*Math.PI*c*e/512,o=Math.cos(a)*u,d=Math.sin(a)*u;for(let a=0;a<512;a++){let u=r[a]*o-i[a]*d;t[e*512+a]+=u*s/l,n[e*512+a]+=u*c/l}}}let a=0;for(let e=0;e<262144;e++)a+=t[e]*t[e]+n[e]*n[e];let o=1/Math.sqrt(a/262144),s=new Uint8Array(1048576),c=e=>Math.max(0,Math.min(255,Math.round(e/ap*127.5+127.5)));for(let e=0;e<262144;e++){let r=t[e]*o,i=n[e]*o;s[e*4]=c(r),s[e*4+1]=c(i),s[e*4+2]=Math.min(255,Math.round((r*r+i*i)/(ap*ap)*255)),s[e*4+3]=255}return cp(new Oi(s,512,512,w))}function sp(){let e=ip(17),t=t=>{let n=new Float32Array(t*t),r=new Float32Array(t*t);for(let i=0;i<t*t;i++)n[i]=e(),r[i]=e();return(e,i)=>{let a=e*t,o=i*t,s=Math.floor(a),c=Math.floor(o),l=9,u=9;for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let d=(c+e+t)%t*t+(s+i+t)%t,f=Math.hypot(s+i+n[d]-a,c+e+r[d]-o);f<l?(u=l,l=f):f<u&&(u=f)}return 1-Math.min(1,(u-l)*1.6)}},n=t=>{let n=Float32Array.from({length:t*t},e),r=(e,r)=>n[r%t*t+e%t];return(e,n)=>{let i=e*t,a=n*t,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s;return c=c*c*(3-2*c),l=l*l*(3-2*l),(r(o,s)*(1-c)+r(o+1,s)*c)*(1-l)+(r(o,s+1)*(1-c)+r(o+1,s+1)*c)*l}},r=t(9),i=t(23),a=n(5),o=n(11),s=n(27),c=new Uint8Array(262144);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t/256,l=e/256,u=(e*256+t)*4,d=a(n,l)*.5+o(n,l)*.32+s(n,l)*.18,f=n+(o(n,l)-.5)*.05,p=l+(o(l,n)-.5)*.05,m=e=>(e%1+1)%1,h=r(m(f),m(p))**2*.55+i(m(f),m(p))**2*.45;c[u]=Math.min(255,(h*.75+d*.35)*255),c[u+1]=d*255,c[u+3]=255}return cp(new Oi(c,256,256,w))}function cp(t){return t.wrapS=t.wrapT=e,t.magFilter=o,t.minFilter=c,t.generateMipmaps=!0,t.anisotropy=8,t.needsUpdate=!0,t}var lp=3072,up=1024,dp=lp/up,fp=[{name:`Île de Kerann`,e:-790,n:660,a:340,b:215,axis:60,h:34,cliff:7,seed:3},{name:`Île Longue`,e:830,n:480,a:390,b:120,axis:25,h:22,cliff:9,seed:17},{name:`Île Verte`,e:770,n:-780,a:240,b:175,axis:110,h:27,cliff:6,seed:29}],pp={e:-535,n:430,r0:50,r1:170,calm:.16},mp={e0:-180,n0:60,e1:-560,n1:420},hp=Math.hypot(mp.e1-mp.e0,mp.n1-mp.n0),gp=[(mp.e1-mp.e0)/hp,(mp.n1-mp.n0)/hp],_p=(e,t)=>[mp.e0+gp[0]*hp*e+gp[1]*t,mp.n0+gp[1]*hp*e-gp[0]*t],vp=([e,t],n,r)=>({e,n:t,top:n,k:r}),yp=[vp(_p(.55,-150),-.5,.05),vp(_p(.5,150),-.5,.05),vp(_p(.35,-88),5.4,.35),vp(_p(.72,-84),3,.3),vp(_p(.25,92),3.6,.3),vp(_p(.62,84),6.8,.35),...[[0,0,11],[-55,30,6.5],[48,42,8],[70,-30,4.2],[-30,-62,5.2],[20,-88,2.6],[-96,-18,3.4],[-12,88,2.8],[104,18,2.2]].map(([e,t,n])=>({e:-650+e,n:-520+t,top:n,k:.4})),{e:-650,n:-520,top:-1,k:.05},{e:60,n:640,top:1.4,k:.085},{e:330,n:-330,top:7.4,k:.45},{e:150,n:1270,top:11,k:.3},{e:610,n:35,top:4.4,k:.3},{e:640,n:75,top:6,k:.3}],bp=[...[0,.34,.68].flatMap((e,t)=>{let[n,r]=_p(e,-27),[i,a]=_p(e,27);return[{id:`ch-b${t}`,kind:`port`,e:n,n:r},{id:`ch-t${t}`,kind:`starboard`,e:i,n:a}]}),{id:`safe`,kind:`safe`,e:-75,n:-40},{id:`mo-n`,kind:`north`,e:-650,n:-345},{id:`mo-e`,kind:`east`,e:-465,n:-520},{id:`mo-s`,kind:`south`,e:-650,n:-690},{id:`mo-w`,kind:`west`,e:-835,n:-520},{id:`mi-n`,kind:`north`,e:60,n:800},{id:`mi-s`,kind:`south`,e:60,n:480},{id:`lo-w`,kind:`west`,e:505,n:35},{id:`co-s`,kind:`south`,e:150,n:1160},{id:`plate`,kind:`danger`,e:330,n:-330,fixed:!0},{id:`verte`,kind:`special`,e:500,n:-640}],xp=[{name:`Phare de Kerann`,e:-860,n:700,height:31,color:`red`,period:10,flashes:2},{name:`Le Cormoran`,e:150,n:1270,height:27,color:`granite`,period:15,flashes:3},{name:`Feu de l'île Longue`,e:965,n:735,height:12,color:`green`,period:5,flashes:1}],Sp=[...fp.map(e=>({text:e.name,e:e.e,n:e.n-(e.axis===60?75:0)})),{text:`Les Moines`,e:-650,n:-595,danger:!0},{text:`Basse du Milieu`,e:60,n:580,danger:!0},{text:`Roche Plate`,e:330,n:-400,danger:!0},{text:`Le Cormoran`,e:150,n:1345,danger:!0}],Cp=class{heights=new Float32Array(up*up);sandy=new Float32Array(up*up);obstacles=[];pier;pontoon=(()=>{let[e,t]=_p(.93,25),[n,r]=_p(1.005,25);return{e0:e,n0:t,e1:n,n1:r}})();moorings=[[428,-632],[462,-625],[478,-657],[440,-664]];constructor(){this.build();let[e,t]=_p(1.04,-34),n=fp[0],r=Math.hypot(n.e-e,n.n-t),i=(n.e-e)/r,a=(n.n-t)/r,o=0;for(;o<r&&this.height(e+i*o,t+a*o)<9;)o+=2;this.pier={e0:e+i*o,n0:t+a*o,e1:e,n1:t};for(let n=0;n<o;n+=3)this.obstacles.push({e:e+i*n,n:t+a*n,r:2.4,hard:!0});let s=this.pontoon,c=Math.hypot(s.e1-s.e0,s.n1-s.n0);for(let e=.6;e<c;e+=1.6)this.obstacles.push({e:s.e0+(s.e1-s.e0)*e/c,n:s.n0+(s.n1-s.n0)*e/c,r:1.2,hard:!1});for(let e of bp)this.obstacles.push({e:e.e,n:e.n,r:e.fixed?2.3:1.2,hard:!!e.fixed})}build(){let e=this.heights,t=this.sandy,n=e=>(e+.5)*dp-lp/2,r=new Float32Array(16641),i=new Float32Array(16641);for(let e=0;e<129;e++)for(let t=0;t<129;t++){let n=t*8*dp-lp/2,a=e*8*dp-lp/2;r[e*129+t]=-15+5*Ld(n/420,a/420,8)-8*Y(1150,1500,Math.max(Math.abs(n),Math.abs(a))),i[e*129+t]=Y(-.02,.22,Id(n/210,a/210,4.4))}let a=(e,t,n)=>{let r=t/8,i=n/8,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*129+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+129]*(1-s)+e[l+129+1]*s)*c};for(let n=0;n<up;n++)for(let o=0;o<up;o++)e[n*up+o]=a(r,o,n),t[n*up+o]=a(i,o,n);let o=(e,t,r,i)=>{let a=e=>J(Math.floor((e-r+lp/2)/dp),0,1023),o=e=>J(Math.ceil((e+r+lp/2)/dp),0,1023);for(let r=a(t);r<=o(t);r++)for(let t=a(e);t<=o(e);t++)i(r*up+t,n(t),n(r))};for(let n of fp){let r=Math.sin(n.axis*Math.PI/180),i=Math.cos(n.axis*Math.PI/180),a=Math.min(n.a,n.b);o(n.e,n.n,n.a*1.5+420,(o,s,c)=>{let l=s-n.e,u=c-n.n,d=(1-Math.hypot((l*r+u*i)/n.a,(l*i-u*r)/n.b)*(1+.24*Ld(s/170,c/170,n.seed)))*a,f=t[o],p;p=d>0?4.8+(1-f)*n.cliff*Y(0,11,d)+f*Math.min(d*.13,4)+n.h*Y(.02,.85,d/a)*(.72+.5*Ld(s/90,c/90,n.seed+5)):4.8+d*(.2-.13*f)+(1-f)*2.2*Ld(s/26,c/26,2)*Y(0,-8,d),e[o]=Math.max(e[o],p)})}for(let n of yp)o(n.e,n.n,(n.top+22)/n.k,(r,i,a)=>{let o=Math.hypot(i-n.e,a-n.n)*(1+.3*Id(i/19,a/19,6.1)),s=n.top-n.k*o;n.k>.2&&(s+=(1.9*Ld(i/9,a/9,3.3)+.9*Id(i/4.2,a/4.2,8))*Y(-7,1,s)*Y(2,9,o)),s>e[r]&&(e[r]=s,n.k>.2&&(t[r]=0))});o(440,-630,190,(e,n,r)=>{t[e]=Math.max(t[e],1-Y(110,190,Math.hypot(n-440,r+630)))});let s=mp;o((s.e0+s.e1)/2,(s.n0+s.n1)/2,hp/2+80,(t,n,r)=>{let i=J(((n-s.e0)*gp[0]+(r-s.n0)*gp[1])/hp,0,1),a=-3.6+Y(31,58,Math.hypot(n-(s.e0+gp[0]*hp*i),r-(s.n0+gp[1]*hp*i)))*60;e[t]=Math.min(e[t],a)})}read(e,t,n){let r=J((t+lp/2)/dp-.5,0,1022.999),i=J((n+lp/2)/dp-.5,0,1022.999),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*up+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+up]*(1-s)+e[l+up+1]*s)*c}height(e,t){return this.read(this.heights,e,t)}sand(e,t){return this.read(this.sandy,e,t)}},wp,Tp=()=>wp??=new Cp,Ep=512,Dp=128/Ep,Op=1/60,kp=`
uniform vec4 uHull; // tableau arrière (m), longueur, demi-largeur d'une coque, demi-écartement (0 : une seule coque)
/** Abscisse ramenée à celle du sloop, dont la forme sert de modèle. */
float hullX(float x) { return (x - uHull.x) / uHull.y * 8.0 - 3.75; }
/** Distance à l'axe de la coque la plus proche. */
float hullZ(float z) { return uHull.w > 0.0 ? abs(z) - uHull.w : z; }
float hullHalfBeam(float x) {
  float t = clamp((hullX(x) + 3.75) / 8.0, 0.0, 1.0);
  float f = max(0.0, t - 0.42) / 0.58, a = max(0.0, 0.42 - t) / 0.42;
  return uHull.z * (1.0 - pow(f, 1.9)) * (1.0 - 0.22 * a * a);
}
`,Ap=`
uniform sampler2D uPrev;
uniform vec2 uShift;
uniform vec4 uBoat; // position (repère de la carte, m), sin et cos du cap
uniform float uSpeed;
uniform float uC2;
uniform float uTurn;
varying vec2 vUv;
${kp}
void main() {
  vec2 uv = vUv + uShift;
  float px = 1.0 / ${Ep}.0;
  vec4 c = texture2D(uPrev, uv);
  vec4 l = texture2D(uPrev, uv - vec2(px, 0.0)), r = texture2D(uPrev, uv + vec2(px, 0.0));
  vec4 b = texture2D(uPrev, uv - vec2(0.0, px)), t = texture2D(uPrev, uv + vec2(0.0, px));
  vec4 avg = (l + r + b + t) * 0.25;
  // Équation d'ondes amortie : h(t+1) = h + (h − h(t−1)) + c²·∇²h
  float h = c.r + (c.r - c.g) * 0.985 + uC2 * 4.0 * (avg.r - c.r);
  h = mix(h, avg.r, 0.03) * 0.9985;
  float foam = mix(c.b, avg.b, 0.035) * 0.9955 - 0.0006;

  vec2 d = (vUv - 0.5) * 128.0 - uBoat.xy;
  float x = d.x * uBoat.z + d.y * uBoat.w;   // vers l'avant
  float z = d.x * uBoat.w - d.y * uBoat.z;   // vers tribord
  float hb = hullHalfBeam(x);
  x = hullX(x);
  z = hullZ(z);
  float edge = abs(z) - hb;
  float s = clamp(uSpeed / 4.0, 0.0, 1.8);
  float s2 = s * s;
  float bow = exp(-pow((x - 2.9) / 1.0, 2.0) - pow((edge - 0.1) / 0.45, 2.0));
  float mid = exp(-pow((x + 0.4) / 1.8, 2.0) - pow(edge / 0.5, 2.0));
  float stern = exp(-pow((x + 4.3) / 0.8, 2.0) - pow(z / 0.9, 2.0));
  // Des coques fines creusent bien moins de vagues
  float slim = uHull.w > 0.0 ? 0.32 : 1.0;
  h += (bow * 0.020 - mid * 0.009 + stern * 0.002) * s2 * slim;
  h = clamp(h, -0.5, 0.5);

  // Écume : moustaches d'étrave, filets le long du bordé, remous du tableau et du safran
  float along = step(-3.9, x) * step(x, 3.6);
  foam += (exp(-pow((x - 2.5) / 0.9, 2.0) - pow((edge - 0.12) / 0.22, 2.0)) * 0.075 * smoothstep(0.35, 1.3, s)
        + along * exp(-pow(edge / 0.14, 2.0)) * 0.012 * s
        + exp(-pow((x + 4.0) / 0.4, 2.0) - pow(z / 0.55, 2.0)) * (0.055 * smoothstep(0.25, 1.5, s) + 0.07 * uTurn));
  vec2 q = abs(vUv - 0.5) * 2.0;
  float border = 1.0 - smoothstep(0.86, 0.99, max(q.x, q.y));
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) { h = 0.0; foam = 0.0; c.r = 0.0; }
  gl_FragColor = vec4(h * border, c.r * border, clamp(foam, 0.0, 1.0) * border, 1.0);
}
`,jp=()=>new Xt(K.ends.stern,K.ends.bow-K.ends.stern,K.multihull?K.multihull.hullHalf:K.beam*1.12/2.51,K.multihull?.half??0),Mp=class{renderer;rt;quad;mat;cur=0;acc=0;center=new z;drift=new z;needsClear=!0;origin=new z;constructor(e){this.renderer=e;let t=()=>new Qt(Ep,Ep,{type:g,minFilter:o,magFilter:o,depthBuffer:!1});this.rt=[t(),t()],this.mat=new $o({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:Ap,depthTest:!1,depthWrite:!1,uniforms:{uPrev:{value:null},uShift:{value:new z},uBoat:{value:new Xt},uSpeed:{value:0},uC2:{value:0},uTurn:{value:0},uHull:{value:jp()}}}),this.quad=new Uf(this.mat)}get texture(){return this.rt[this.cur].texture}reset(){this.needsClear=!0}update(e,t,n,r){let i=this.renderer,a=i.getRenderTarget();if(this.needsClear){this.needsClear=!1,this.drift.set(0,0),this.center.set(Math.round(t.e/Dp)*Dp,Math.round(t.n/Dp)*Dp);let e=i.getClearColor(new V),n=i.getClearAlpha();i.setClearColor(0,0);for(let e of this.rt)i.setRenderTarget(e),i.clear();i.setClearColor(e,n)}this.drift.x+=n*e,this.drift.y+=r*e,this.acc=Math.min(this.acc+e,Op*4);let o=this.mat.uniforms;o.uHull.value.copy(jp());let s=Math.abs(t.u);for(;this.acc>=Op;){this.acc-=Op;let e=t.e-this.drift.x,n=t.n-this.drift.y,r=Math.round(e/Dp)*Dp,a=Math.round(n/Dp)*Dp;o.uShift.value.set((r-this.center.x)/128,(a-this.center.y)/128),this.center.set(r,a),o.uBoat.value.set(e-r,n-a,Math.sin(t.heading),Math.cos(t.heading)),o.uSpeed.value=s,o.uTurn.value=Math.min(1,Math.abs(t.rudder)*s*.35);let c=Math.max(.5,Math.min(3,.34*s));o.uC2.value=(c*Op/Dp)**2,o.uPrev.value=this.rt[this.cur].texture,this.cur=1-this.cur,i.setRenderTarget(this.rt[this.cur]),this.quad.render(i)}i.setRenderTarget(a),this.origin.copy(this.center).add(this.drift)}},Np=`
uniform sampler2D uGround;
uniform float uTide;
uniform float uHasGround;
float groundAt(vec2 p) { return uHasGround > 0.5 ? texture2D(uGround, p / ${lp}.0 + 0.5).r : -60.0; }
float shoaling(float depth, vec2 p) {
  float inside = uHasGround > 0.5 ? mix(${pp.calm}, 1.0, smoothstep(${pp.r0}.0, ${pp.r1}.0, distance(p, vec2(${pp.e}.0, ${pp.n}.0)))) : 1.0;
  return inside * (0.22 + 0.78 * smoothstep(0.0, 8.0, depth));
}
`,Pp=`
uniform float uTime;
uniform vec4 uWaveA[16]; // dirE, dirN, k, omega
uniform vec4 uWaveB[16]; // amp, q, phase, -
uniform int uCount;
uniform sampler2D uWake;
uniform vec2 uWakeOrigin;
varying vec3 vWorld;
varying vec2 vP0;
${Np}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec2 p0 = vec2(wp.x, -wp.z);
  float r = length(position.xz);
  float cell = 0.3 + r * 0.017; // taille locale des mailles
  vec3 disp = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= uCount) break;
    vec4 A = uWaveA[i];
    vec4 B = uWaveB[i];
    float fade = 1.0 - smoothstep(0.12, 0.35, cell * A.z / 6.2831);
    float a = B.x * fade;
    float th = A.z * dot(A.xy, p0) - A.w * uTime + B.z;
    disp.xy -= A.xy * B.y * a * sin(th);
    disp.z += a * cos(th);
  }
  disp *= shoaling(uTide - groundAt(p0), p0);
  wp.x += disp.x;
  wp.z -= disp.y;
  vec2 wuv = (vec2(wp.x, -wp.z) - uWakeOrigin) / 128.0 + 0.5;
  if (all(greaterThan(wuv, vec2(0.0))) && all(lessThan(wuv, vec2(1.0)))) disp.z += texture2D(uWake, wuv).r * 0.8;
  wp.y += disp.z;
  vP0 = p0;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Fp=`
uniform samplerCube uEnv;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyLight;
uniform float uTime;
uniform vec4 uWaveA[16];
uniform vec4 uWaveB[16];
uniform int uCount;
uniform float uHs;
uniform sampler2D uRipple;
uniform sampler2D uFoam;
uniform sampler2D uGust;
uniform vec4 uGustRect;
uniform vec2 uWindDir;
uniform float uWind; // m/s
uniform float uShowGusts;
uniform sampler2D uWake;
uniform vec2 uWakeOrigin;
uniform mat4 uBoatInv; // monde → repère du bateau
uniform sampler2D uRefl;
uniform mat4 uReflM;
uniform float uReflY;
uniform float uHaze;
varying vec3 vWorld;
varying vec2 vP0;
${Np}
${kp}

vec4 ripple(vec2 q, float tile, float ang, float speed) {
  float c = cos(ang), s = sin(ang);
  vec2 p = vec2(c * q.x + s * q.y, -s * q.x + c * q.y);
  vec4 t = texture2D(uRipple, (p - vec2(speed * uTime, 0.0)) / tile);
  vec2 g = (t.rg * 2.0 - 1.0) * ${ap.toFixed(1)};
  float var = max(0.0, t.b * ${(ap*ap).toFixed(2)} - dot(g, g));
  return vec4(c * g.x - s * g.y, s * g.x + c * g.y, var, 0.0);
}

void main() {
  vec2 pE = vec2(vWorld.x, -vWorld.z);
  // Pas d'eau dans le cockpit
  vec3 lb = (uBoatInv * vec4(vWorld, 1.0)).xyz;
  if (uHull.w == 0.0 && lb.y > 0.3 && lb.x > -3.74 && lb.x < 3.5 && abs(lb.z) < hullHalfBeam(lb.x) - 0.1) discard;

  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 v = toCam / dist;
  float px = max(length(dFdx(vP0)), length(dFdy(vP0)));

  // --- Risées
  vec2 guv = (pE - uGustRect.xy) / uGustRect.zw;
  float gust = 0.5;
  if (all(greaterThan(guv, vec2(0.0))) && all(lessThan(guv, vec2(1.0)))) gust = texture2D(uGust, guv).r;
  float g = (gust - 0.5) * 2.0 * uShowGusts;

  // --- Vagues de Gerstner, dérivées au pixel ; celles plus fines qu'un pixel deviennent de la rugosité
  vec3 tx = vec3(1.0, 0.0, 0.0), ty = vec3(0.0, 1.0, 0.0);
  float jac = 0.0, lost = 0.0;
  float ground = groundAt(pE);
  float depth = uTide - ground, att = shoaling(depth, pE);
  for (int i = 0; i < 16; i++) {
    if (i >= uCount) break;
    vec4 A = uWaveA[i];
    vec4 B = uWaveB[i];
    float fade = 1.0 - smoothstep(0.2, 0.6, px * A.z / 6.2831);
    float ak = B.x * A.z * att;
    lost += 0.5 * ak * ak * (1.0 - fade * fade);
    float th = A.z * dot(A.xy, vP0) - A.w * uTime + B.z;
    float s = sin(th) * ak * fade, c = cos(th) * ak * B.y * fade;
    tx += vec3(-A.x * A.x * c, -A.y * A.x * c, -s * A.x);
    ty += vec3(-A.x * A.y * c, -A.y * A.y * c, -s * A.y);
    jac += c;
  }
  vec3 wn = cross(tx, ty);
  vec2 slope = -wn.xy / max(wn.z, 0.2);

  // --- Rides de vent : la pente moyenne suit la loi de Cox & Munk (elle croît avec le vent local)
  vec2 wd = uWindDir, wp = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(pE, wd), dot(pE, wp));
  float U = max(0.0, uWind * (1.0 + 0.45 * g));
  float sig = sqrt(0.0004 + 0.0042 * U) * (0.75 + 0.35 * g);
  vec4 r1 = ripple(q, 31.0, 0.25, 1.7), r2 = ripple(q, 11.3, -0.45, 1.0), r3 = ripple(q, 3.7, 0.1, 0.55);
  vec2 rs = (r1.xy * 0.55 + r2.xy * 0.62 + r3.xy * 0.5) * sig;
  float rv = (r1.z * 0.30 + r2.z * 0.38 + r3.z * 0.25) * sig * sig;
  slope += wd * rs.x + wp * rs.y;

  // --- Sillage
  float wakeFoam = 0.0;
  vec2 wuv = (pE - uWakeOrigin) / 128.0 + 0.5;
  if (all(greaterThan(wuv, vec2(0.002))) && all(lessThan(wuv, vec2(0.998)))) {
    float e = 1.0 / 512.0;
    vec4 w0 = texture2D(uWake, wuv);
    float hx = texture2D(uWake, wuv + vec2(e, 0.0)).r - texture2D(uWake, wuv - vec2(e, 0.0)).r;
    float hy = texture2D(uWake, wuv + vec2(0.0, e)).r - texture2D(uWake, wuv - vec2(0.0, e)).r;
    slope += clamp(vec2(hx, hy) * 2.0, -0.6, 0.6);
    wakeFoam = w0.b;
  }

  float s2 = lost + rv + 0.0006;
  float sigma = sqrt(s2);
  vec3 n = normalize(vec3(-slope.x, 1.0, slope.y));
  float ndv = max(dot(n, v), 0.015);

  // --- Réflexion du ciel, Fresnel moyenné sur la rugosité (Bruneton)
  float F = 0.02 + 0.98 * pow(1.0 - ndv, 5.0 * exp(-2.69 * sigma)) / (1.0 + 22.7 * pow(sigma, 1.5));
  vec3 r = reflect(-v, n);
  r.y = abs(r.y) + sigma * 0.45;
  vec3 sky = textureLod(uEnv, normalize(r), 2.0 + 9.0 * sigma).rgb;
  // Reflet du bateau, des bouées et de la côte
  vec4 rp = uReflM * vec4(vWorld.x - slope.x * 2.2, uReflY, vWorld.z + slope.y * 2.2, 1.0);
  vec2 ruv = rp.xy / rp.w;
  if (rp.w > 0.0 && all(greaterThan(ruv, vec2(0.0))) && all(lessThan(ruv, vec2(1.0)))) {
    vec4 rc = texture2D(uRefl, ruv);
    sky = mix(sky, rc.rgb, clamp(rc.a, 0.0, 1.0) * 0.85 * (1.0 - 0.85 * smoothstep(30.0, 260.0, dist) * smoothstep(0.04, 0.13, sigma)));
  }

  // --- Couleur propre de l'eau : diffusion en volume + lumière qui traverse les crêtes
  float h = clamp(vWorld.y / max(uHs, 0.25), -1.0, 1.2);
  vec3 light = uSkyLight + uSunColor * max(uSunDir.y, 0.0) * 0.32;
  vec3 water = vec3(0.007, 0.058, 0.082) * light;
  float back = pow(max(dot(normalize(vec3(-v.x, 0.0, -v.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 3.0);
  float thin = clamp(0.35 + 0.65 * h, 0.0, 1.0) * clamp(length(slope) * 2.2, 0.0, 1.0);
  water += vec3(0.02, 0.16, 0.145) * thin * (uSkyLight * 0.35 + uSunColor * back * 0.28);
  water *= 1.0 - 0.22 * g;
  // Hauts-fonds : le fond transparaît, la lumière rouge étant absorbée la première
  float wd0 = max(depth + vWorld.y, 0.0);
  if (uHasGround > 0.5 && wd0 < 14.0) {
    vec2 bp = pE + slope * min(wd0, 3.0);
    float weed = smoothstep(0.42, 0.62, texture2D(uFoam, bp / 61.0).g * 0.6 + texture2D(uFoam, bp / 23.0).r * 0.4);
    vec3 bed = mix(vec3(0.42, 0.36, 0.24), vec3(0.05, 0.06, 0.025), weed);
    vec3 through = exp(-vec3(0.62, 0.17, 0.2) * wd0 * (1.0 + 0.6 / max(ndv, 0.25)));
    water = mix(water + vec3(0.0, 0.05, 0.045) * light * exp(-wd0 * 0.32), bed * light * 0.75, through);
  }
  vec3 col = mix(water, sky, F);

  // --- Soleil : lobe de Beckmann élargi par la rugosité → traînée scintillante
  vec3 hv = normalize(uSunDir + v);
  float c2 = max(dot(n, hv), 0.0);
  c2 *= c2;
  float m = 2.0 * s2 + 0.0012;
  float D = exp(-(1.0 - c2) / (max(c2, 1e-3) * m)) / (3.1416 * m * max(c2 * c2, 1e-3));
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(hv, v), 0.0), 5.0);
  col += uSunColor * min(D * Fh / (4.0 * max(ndv, 0.12)), 5.0) * step(0.0, uSunDir.y);

  // --- Écume : moutons sur les crêtes qui déferlent + sillage
  vec3 f1 = texture2D(uFoam, pE / 7.3 + 0.012 * uTime).rgb;
  vec3 f2 = texture2D(uFoam, vec2(q.x / 34.0 - 0.004 * uTime, q.y / 13.0)).rgb;
  float th = mix(0.5, 0.13, smoothstep(5.0, 12.0, U));
  float cap = smoothstep(th, th + 0.22, jac + (f2.g - 0.5) * 0.7) * smoothstep(4.5, 8.0, U);
  float streak = smoothstep(0.62, 0.95, f2.r) * smoothstep(9.0, 15.0, U) * 0.3;
  float cover = clamp(cap * 0.95 + streak, 0.0, 1.0);
  float pattern = mix(f1.r, 0.5, smoothstep(0.1, 0.7, px));
  float foam = smoothstep(1.0 - cover, 1.4 - cover, pattern + 0.1) * smoothstep(0.05, 0.45, cover);
  vec3 fw = texture2D(uFoam, pE / 3.1).rgb;
  float fn = fw.r * 0.55 + f1.r * 0.3 + f1.g * 0.25;
  float wf = smoothstep(0.95 - wakeFoam * 0.8, 1.4 - wakeFoam * 0.8, fn + 0.2) * smoothstep(0.0, 0.1, wakeFoam);
  col = mix(col, col + vec3(0.012, 0.035, 0.035) * light, clamp(wakeFoam * 1.5, 0.0, 1.0)); // bulles sous la surface
  // Ressac : la frange d'écume avance et recule sur les roches et les plages
  float surf = 0.0;
  if (uHasGround > 0.5 && depth < 9.0) {
    float d = depth + vWorld.y * 1.2, breath = 0.5 + 0.5 * sin(uTime * 0.75 + f2.g * 9.0 + pE.x * 0.031 + pE.y * 0.043);
    float reach = 0.35 + (0.35 + uHs * 0.75) * breath;
    float edge = 1.0 - smoothstep(0.0, reach, d);
    float lines = smoothstep(0.75, 1.0, sin(d * 3.4 - uTime * 1.1 + f1.g * 3.0)) * (1.0 - smoothstep(0.6, 1.2 + uHs * 1.6, d)) * 0.55;
    surf = smoothstep(0.98 - max(edge, lines) * 0.68, 1.4 - max(edge, lines) * 0.68, mix(fn + 0.2, 0.75, smoothstep(0.15, 0.8, px))) * step(0.01, max(edge, lines));
  }
  foam = clamp(max(max(foam * 0.8, wf * 0.9), surf * 0.92), 0.0, 1.0);
  vec3 foamCol = vec3(0.8, 0.86, 0.88) * (uSkyLight * 0.62 + uSunColor * 0.26 * max(dot(n, uSunDir), 0.0));
  col = mix(col, foamCol, foam);

  // --- Brume : l'eau se fond dans la couleur réelle du ciel à l'horizon
  float fog = 1.0 - exp(-pow(dist * uHaze, 1.25));
  vec3 hz = textureLod(uEnv, normalize(vec3(-v.x, 0.035, -v.z)), 2.5).rgb;
  gl_FragColor = vec4(mix(col, hz, fog), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ip=64,Lp=1600;function Rp(){let e=[];for(let t=.4;t<9e3;t+=.3+t*.017)e.push(t);e.push(16e3);let t=[0,0,0],n=[];for(let n of e)for(let e=0;e<400;e++)t.push(Math.cos(e/400*Math.PI*2)*n,0,Math.sin(e/400*Math.PI*2)*n);for(let e=0;e<400;e++)n.push(0,1+(e+1)%400,1+e);for(let t=0;t<e.length-1;t++)for(let e=0;e<400;e++){let r=1+t*400+e,i=1+t*400+(e+1)%400;n.push(r,i,r+400,i,i+400,r+400)}let r=new Ir;return r.setAttribute(`position`,new H(t,3)),r.setIndex(n),r}var zp=class{wake;mesh;material;gustData=new Uint8Array(16384);gustTex;gustTimer=0;showGusts=!0;constructor(e,t,n){this.wake=t,this.gustTex=new Oi(this.gustData,Ip,Ip,w),this.gustTex.magFilter=this.gustTex.minFilter=o,this.material=new $o({vertexShader:Pp,fragmentShader:Fp,uniforms:{uTime:{value:0},uWaveA:{value:Array.from({length:16},()=>new Xt)},uWaveB:{value:Array.from({length:16},()=>new Xt)},uCount:{value:0},uHs:{value:1},uEnv:{value:null},uSunDir:{value:new B(0,1,0)},uSunColor:{value:new V},uSkyLight:{value:new V},uHaze:{value:2e-4},uRipple:{value:op()},uFoam:{value:sp()},uGust:{value:this.gustTex},uGustRect:{value:new Xt(0,0,Lp,Lp)},uWindDir:{value:new z(0,-1)},uWind:{value:5},uShowGusts:{value:1},uWake:{value:null},uWakeOrigin:{value:new z},uBoatInv:{value:new tn},uHull:{value:jp()},uRefl:{value:n.texture},uReflM:{value:n.matrix},uReflY:{value:0},uGround:{value:null},uTide:{value:0},uHasGround:{value:0}}}),this.mesh=new U(Rp(),this.material),this.mesh.frustumCulled=!1,e.add(this.mesh)}setGround(e){this.material.uniforms.uGround.value=e,this.material.uniforms.uHasGround.value=+!!e}setLight(e){let t=this.material.uniforms;t.uEnv.value=e.env,t.uSunDir.value.copy(e.sunDir).normalize(),t.uSunColor.value.copy(e.sunColor),t.uSkyLight.value.copy(e.skyLight),t.uHaze.value=e.haze}syncWaves(e){let t=this.material.uniforms;e.waves.forEach((e,n)=>{t.uWaveA.value[n].set(e.dx,e.dy,e.k,e.omega),t.uWaveB.value[n].set(e.amp,e.q,e.phase,0)}),t.uCount.value=e.waves.length,t.uHs.value=e.hs}update(e,t,n,r,i,a,o){let s=this.material.uniforms;s.uTide.value=o,s.uTime.value=t.time,this.mesh.position.set(r.x,0,r.z);let c=n.params.twd*q;if(s.uWindDir.value.set(-Math.sin(c),-Math.cos(c)),s.uWind.value=n.params.tws*.5144,s.uShowGusts.value=+!!this.showGusts,s.uWake.value=this.wake.texture,s.uWakeOrigin.value.copy(this.wake.origin),s.uBoatInv.value.copy(a).invert(),s.uHull.value.copy(jp()),s.uReflY.value=i.wave.heave,this.gustTimer-=e,this.gustTimer<=0){this.gustTimer=.25;let e=i.e-Lp/2,t=i.n-Lp/2,r=Math.max(n.params.gustiness*1.7,.15);for(let i=0;i<Ip;i++)for(let a=0;a<Ip;a++){let o=n.gustFactor(e+(a+.5)/Ip*Lp,t+(i+.5)/Ip*Lp),s=Math.min(1,8*Math.min(a,i,63-a,63-i)/Ip);this.gustData[(i*Ip+a)*4]=Math.max(0,Math.min(255,127.5+(o-1)/r*127*s))}this.gustTex.needsUpdate=!0,s.uGustRect.value.set(e,t,Lp,Lp)}}},Bp=`
attribute vec3 color;
varying vec3 vColor; varying vec3 vN; varying vec3 vW;
#include <clipping_planes_pars_vertex>
void main() {
  vColor = color; vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  #include <clipping_planes_vertex>
  gl_Position = projectionMatrix * mvPosition;
}`,Vp=`
uniform samplerCube uEnv; uniform vec3 uSunDir, uSunColor, uSkyLight; uniform float uHaze;
varying vec3 vColor; varying vec3 vN; varying vec3 vW;
#include <clipping_planes_pars_fragment>
void main() {
  #include <clipping_planes_fragment>
  vec3 n = normalize(vN);
  vec3 col = vColor * (uSkyLight * (0.45 + 0.25 * n.y) + uSunColor * max(dot(n, uSunDir), 0.0) * 0.32);
  vec3 v = vW - cameraPosition; float d = length(v); v /= d;
  float fog = 1.0 - exp(-pow(d * uHaze * 1.15, 1.25));
  col = mix(col, textureLod(uEnv, normalize(vec3(v.x, 0.035, v.z)), 2.5).rgb, fog);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Hp=new V(9076588),Up=new V(6122298),Wp=new V(3099180),Gp=new V(13482383),Kp=new V(9609306);function qp(e,t,n,r,i,a){let o=Math.round((t-e)/360*900)+20,s=[],c=[],l=[],u=t-e>=360;for(let l=0;l<=o;l++){let d=l/o,f=(e+(t-e)*d)*Math.PI/180,p=u?1:Y(0,.12,d)*(1-Y(.86,1,d)),m=Math.sin(f),h=-Math.cos(f),g=n*(1+.16*Id(m*3+a,h*3,1.5));for(let e=0;e<=22;e++){let t=e/22,n=g+t*r,o=m*n,l=h*n,u=Ld(o/900+a,l/900,.3)*.5+.5,d=Ld(o/230,l/230+a,4.2),f=-4+p*(Y(0,.1,t)*.22+Y(.05,.75,t)*.78)*i*(.45+.85*u+.22*d)+(t>0?4*p:0);s.push(o,f,l);let _=Id(o/160,l/160,a+9),v=t<.07?u>.52?Hp:Gp:_>.12?Wp:_<-.25?Kp:Up,y=.88+.24*(Id(o/40,l/40,2)*.5+.5);c.push(v.r*y,v.g*y,v.b*y)}}for(let e=0;e<o;e++)for(let t=0;t<22;t++){let n=e*23+t,r=n+22+1;l.push(n,n+1,r,r,n+1,r+1)}let d=new Ir;return d.setAttribute(`position`,new H(s,3)),d.setAttribute(`color`,new H(c,3)),d.setIndex(l),d.computeVertexNormals(),d}function Jp(e,t){let n=new V(t),r=e.attributes.position.count;return e.setAttribute(`color`,new H(Array.from({length:r*3},(e,t)=>[n.r,n.g,n.b][t%3]),3)),e}var Yp=class{group=new An;sets;mat;lamp;isle;showIsle=!0;constructor(e){this.mat=new $o({vertexShader:Bp,fragmentShader:Vp,side:2,clipping:!0,uniforms:{uEnv:{value:null},uSunDir:{value:new B},uSunColor:{value:new V},uSkyLight:{value:new V},uHaze:{value:0}}});let t=new An,n=new An,r=(e,t,n=0,r=0,i=0)=>{let a=new U(t,this.mat);return a.position.set(n,r,i),a.frustumCulled=!1,e.add(a),a};r(t,qp(28,128,3400,2600,150,3)),r(t,qp(-62,-22,4300,1500,95,11));let i=new Ho(1,40,20,0,Math.PI*2,0,Math.PI/2),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),r=a.getZ(e),i=1+.35*Ld(t*2.2,r*2.2,7);a.setXYZ(e,t*150*i,n*17*(.8+.5*i)-1,r*80*i)}i.computeVertexNormals();let[o,s]=[-1150,-1500];this.isle=[],this.isle.push(r(t,Jp(i,7302730),o,0,s));let c=(e,n,i,a,c)=>this.isle.push(r(t,Jp(new va(i,n,e,20),c),o,a+e/2,s));c(11,4.4,4,14,15789540),c(8,4,3.7,25,12859942),c(10,3.7,3.3,33,15789540),c(1,4.6,4.6,43,2764595),c(4,2.3,2.3,44,12570838),c(2.5,2.8,.2,48,12859942),this.lamp=new U(new Ho(2.4,10,8),new mi({color:new V(9,7.5,5)})),this.lamp.position.set(o,46,s),t.add(this.lamp),r(n,qp(0,360,1900,2600,330,21)),this.sets={coast:t,lake:n},this.group.add(t,n),e.add(this.group)}setSky(e,t){this.sets.coast.visible=e.land===`coast`,this.sets.lake.visible=e.land===`lake`;let n=this.mat.uniforms;n.uEnv.value=t.env,n.uSunDir.value.copy(t.sunDir),n.uSunColor.value.copy(t.sunColor),n.uSkyLight.value.copy(t.skyLight),n.uHaze.value=t.haze}update(e,t,n){let r=Math.hypot(e,t),i=r>1?1-700*(1-Math.exp(-r/1400))/r:0;this.group.position.set(e*i,0,-t*i);for(let e of this.isle)e.visible=this.showIsle;this.lamp.visible=this.showIsle&&n%5<.35}},Xp=new B(0,1,0);function Zp(e){let t=new An,n=new An,r=Math.hypot(e.e1-e.e0,e.n1-e.n0),i=Math.atan2(e.n1-e.n0,e.e1-e.e0),a=(e,t=.85)=>new W({color:e,roughness:t}),o=(e,n,r,i,a,o=t)=>{let s=new U(e,n);s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,o.add(s)},s=[a(10126694),a(9205851),a(10850160)],c=Math.round(r/.3);for(let e=0;e<c;e++)o(new ha(r/c-.02,.06,2.3),s[e*7%3],-r/2+(e+.5)*r/c,.56,0);let l=a(2304043),u=a(11844285,.35),d=a(8357251);for(let e of[-1,1]){o(new ha(r,.2,.12),l,0,.44,e*1.17);for(let t=-r/2+2;t<r/2;t+=5)o(new ga(.05,.34,4,8).rotateZ(Math.PI/2),u,t,.68,e*.98)}for(let e=-r/2+1.5;e<r/2;e+=4)o(new ha(2.4,.6,1.9),d,e,.15,0);for(let e of[-r/2+.3,0,r/2-.3])o(new va(.17,.17,26,14),a(7035461),e,-4,0,n);for(let e of[-r/2+.3,0,r/2-.3])o(new ya(.2,.3,14),a(15921386),e,9.15,0,n);for(let r of[t,n])r.position.set((e.e0+e.e1)/2,0,-(e.n0+e.n1)/2),r.rotation.y=i;return{deck:t,piles:n}}var Qp=class{rods;constructor(e){this.rods=[0,1].map(()=>{let t=new U(new va(1,1,1,8),new W({roughness:.7}));return t.castShadow=!0,t.visible=!1,e.add(t),t})}update(e,t,n,r){let i=e.mooring,a=(e,t,n,r,i)=>{let a=this.rods[e],o=n.clone().sub(t),s=o.length()||.001;a.visible=!0,a.position.copy(t).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(Xp,o.divideScalar(s)),a.scale.set(r,s,r),a.material.color.set(i)};for(let e of this.rods)e.visible=!1;if(!i)return;t.updateMatrixWorld();let o=(e,n,r)=>t.localToWorld(new B(e,n,r)),s=o(xd-.15,K.rig.tack-.03,0);if(i.kind===`dock`){if(!r)return;let e=Math.hypot(r.e1-r.e0,r.n1-r.n0),t=(r.e1-r.e0)/e,n=(r.n1-r.n0)/e,c=(i.e-r.e0)*t+(i.n-r.n0)*n,l=(i.e-r.e0)*n-(i.n-r.n0)*t,u=Math.sign(l),d=Math.sign(Math.sin(i.heading)*t+Math.cos(i.heading)*n),f=e=>new B(r.e0+t*e+n*u*.98,.7,-(r.n0+n*e-t*u*.98)),p=Math.sign(-l*d)*K.beam*.36,m=t=>Math.max(.4,Math.min(e-.4,t));a(0,s,f(m(c+d*K.loa*.575)),.014,15262936),a(1,o(K.ends.stern+.35,K.freeboard+.05,p),f(m(c-d*K.loa*.55)),.014,15262936);return}if(i.kind===`buoy`)return a(0,s,new B(i.e,.75,-i.n),.014,15262936);let c=i.e-s.x,l=-i.n-s.z,u=Math.min(1,Math.hypot(c,l)/Math.max(1,i.length))**2;a(0,s,new B(s.x+c*u,-n,s.z+l*u),.016,9278615)}};function $p(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ir;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=em(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=em(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function em(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Sr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function tm(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,nm(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>nm(e,c,l));return h.setIndex(u),h}function nm(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var rm;function im(){if(rm)return rm;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.16,`rgba(255,255,255,0.75)`),n.addColorStop(.4,`rgba(255,255,255,0.16)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),rm=new da(e)}function am(e,t,n=2.2){let r=new si(new qr({map:im(),color:new V(e).multiplyScalar(n),blending:2,depthWrite:!1,transparent:!0,sizeAttenuation:!1}));return r.scale.setScalar(t),r.renderOrder=3,r}var om=lp/up,sm=`
attribute vec3 color;
varying vec3 vColor; varying vec3 vN; varying vec3 vW;
#include <clipping_planes_pars_vertex>
void main() {
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = modelMatrix * instanceMatrix;
  #endif
  vColor = color; vN = mat3(M) * normal;
  vec4 w = M * vec4(position, 1.0); vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  #include <clipping_planes_vertex>
  gl_Position = projectionMatrix * mvPosition;
}`,cm=`
uniform samplerCube uEnv; uniform vec3 uSunDir, uSunColor, uSkyLight; uniform float uHaze, uTide;
varying vec3 vColor; varying vec3 vN; varying vec3 vW;
#include <clipping_planes_pars_fragment>
float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
void main() {
  #include <clipping_planes_fragment>
  vec3 n = normalize(vN);
  vec3 v = vW - cameraPosition; float d = length(v); v /= d;
  vec3 alb = vColor;
  #ifdef TERRAIN
  float z = vW.y + uTide;              // altitude au-dessus du zéro des cartes
  vec3 p = vec3(vW.x, z, vW.z);
  float near = 1.0 - smoothstep(60.0, 420.0, d);
  float a = vnoise(p / 13.0), b = vnoise(p / 3.1), c = vnoise(p * 1.7);
  // Relief fin : fissures du granite
  float e = 0.35, h0 = vnoise(p * vec3(0.9, 2.0, 0.9)) + 0.5 * vnoise(p * vec3(2.3, 4.6, 2.3));
  vec3 gr = vec3(vnoise((p + vec3(e,0,0)) * vec3(0.9, 2.0, 0.9)) + 0.5 * vnoise((p + vec3(e,0,0)) * vec3(2.3, 4.6, 2.3)) - h0, 0.0,
                 vnoise((p + vec3(0,0,e)) * vec3(0.9, 2.0, 0.9)) + 0.5 * vnoise((p + vec3(0,0,e)) * vec3(2.3, 4.6, 2.3)) - h0);
  float sandy = smoothstep(0.35, 0.65, vColor.r + (a - 0.5) * 0.3) * (1.0 - smoothstep(8.6, 10.5, z + b));
  float up = n.y;
  float close = 1.0 - smoothstep(15.0, 90.0, d), g0 = vnoise(p * 6.0) * 0.6 + vnoise(p * 15.0) * 0.4;
  vec3 gf = vec3(vnoise((p + vec3(0.08,0,0)) * 6.0) - vnoise(p * 6.0), 0.0, vnoise((p + vec3(0,0,0.08)) * 6.0) - vnoise(p * 6.0));
  n = normalize(n - (gr * mix(2.1, 0.12, sandy) + gf * mix(1.6, 0.25, sandy) * close) * near);
  float cracks = mix(1.0, 0.62 + 0.55 * h0, near * 0.9 + 0.1);
  vec3 granite = mix(vec3(0.25, 0.215, 0.18), vec3(0.36, 0.27, 0.19), a) * cracks * mix(1.0, 0.65 + 0.7 * g0, close);
  granite = mix(granite, vec3(0.42, 0.28, 0.06), smoothstep(0.66, 0.8, b * 0.7 + c * 0.3) * smoothstep(7.5, 10.0, z) * 0.6);   // lichen doré
  granite = mix(vec3(0.035, 0.034, 0.032) * (0.6 + 0.8 * c), granite, smoothstep(6.3, 8.2, z + (b - 0.5) * 1.8));                 // lichen noir
  granite = mix(mix(vec3(0.03, 0.028, 0.01), vec3(0.105, 0.085, 0.02), b) * (0.35 + 0.75 * c + 0.6 * g0 * close), granite, smoothstep(4.6, 6.0, z + (a - 0.5) * 2.0 + (b - 0.5)));          // goémon
  vec3 sand = mix(vec3(0.44, 0.36, 0.24), vec3(0.56, 0.48, 0.34), a) * (0.92 + 0.16 * c);
  sand *= mix(0.55, 1.0, smoothstep(0.1, 1.1, vW.y));
  vec3 grass = mix(vec3(0.075, 0.1, 0.03), vec3(0.17, 0.165, 0.055), smoothstep(0.3, 0.7, a));
  grass = mix(grass, vec3(0.03, 0.055, 0.02), smoothstep(0.5, 0.72, b));                                                          // ajoncs, fougères
  grass = mix(grass, vec3(0.2, 0.085, 0.14), smoothstep(0.68, 0.8, vnoise(p / 7.0 + 9.0)) * 0.55);                                // bruyère
  float green = smoothstep(9.0, 11.5, z + (b - 0.5) * 3.0) * smoothstep(0.66, 0.84, up + (b - 0.5) * 0.2);
  alb = mix(mix(granite, sand, sandy), grass * (0.75 + 0.5 * c), green);
  alb *= mix(0.5, 1.0, smoothstep(0.0, 0.7, vW.y));                                                                               // mouillé
  #endif
  vec3 col = alb * (uSkyLight * (0.5 + 0.35 * n.y) + uSunColor * max(dot(n, uSunDir), 0.0) * 0.32);
  float fog = 1.0 - exp(-pow(d * uHaze, 1.25));
  col = mix(col, textureLod(uEnv, normalize(vec3(v.x, 0.035, v.z)), 2.5).rgb, fog);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function lm(e,t){e.index&&(e=e.toNonIndexed()),e.deleteAttribute(`uv`);let n=new V(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);return e.setAttribute(`color`,new Sr(i,3)),e}var um=class{world;group=new An;texture;uniforms={uEnv:{value:null},uSunDir:{value:new B},uSunColor:{value:new V},uSkyLight:{value:new V},uHaze:{value:0},uTide:{value:0}};lamps=[];seed=41;pontoon;constructor(e,t){this.world=t;let n=new Uint16Array(up*up);for(let e=0;e<n.length;e++)n[e]=vr.toHalfFloat(t.heights[e]);this.texture=new Oi(n,up,up,D,g),this.texture.magFilter=this.texture.minFilter=o,this.texture.needsUpdate=!0;let r=e=>new $o({vertexShader:sm,fragmentShader:cm,uniforms:this.uniforms,defines:e,clipping:!0}),i=r({TERRAIN:``}),a=r({});this.terrain(i),this.boulders(i),this.trees(a),this.buildings(a);let{deck:s,piles:c}=Zp(t.pontoon);this.pontoon=s,this.group.add(s,c),this.group.visible=!1,e.add(this.group)}rnd(){return(this.seed=this.seed*16807%2147483647)/2147483647}terrain(e){let t=this.world.heights,n=om;for(let r=0;r<up/64;r++)for(let i=0;i<up/64;i++){let a=new Map,o=[],s=[],c=[],l=[],u=(i+.5)*64*n-lp/2,d=-((r+.5)*64*n-lp/2),f=(e,r)=>{let i=r*up+e,l=a.get(i);if(l===void 0){l=o.length/3,a.set(i,l);let f=(e+.5)*n-lp/2,p=(r+.5)*n-lp/2;o.push(f-u,t[i],-p-d);let m=new B(-(t[i+1]-t[i-1])/(2*n),1,(t[i+up]-t[i-up])/(2*n)).normalize();s.push(m.x,m.y,m.z),c.push(this.world.sand(f,p),0,0)}return l};for(let e=Math.max(1,r*64);e<Math.min(up-2,(r+1)*64);e++)for(let n=Math.max(1,i*64);n<Math.min(up-2,(i+1)*64);n++){let r=e*up+n;if(Math.max(t[r],t[r+1],t[r+1024],t[r+1024+1])<-2.5)continue;let i=f(n,e),a=f(n+1,e),o=f(n,e+1),s=f(n+1,e+1);l.push(i,a,s,i,s,o)}if(!l.length)continue;let p=new Ir;p.setAttribute(`position`,new H(o,3)),p.setAttribute(`normal`,new H(s,3)),p.setAttribute(`color`,new H(c,3)),p.setIndex(l);let m=new U(p,e);m.position.set(u,0,d),this.group.add(m)}}boulders(e){let t=[];for(let e=0;e<6e4&&t.length<1100;e++){let e=(this.rnd()-.5)*lp*.9,n=(this.rnd()-.5)*lp*.9,r=this.world.height(e,n);r>4.6&&r<11&&this.world.sand(e,n)<.3&&t.push([e,n,.9+this.rnd()**2*2.4])}for(let e of yp)if(e.top>4)for(let n=0;n<7;n++){let n=this.rnd()*6.28,r=this.rnd()*(e.top-3.4)/e.k*.7;t.push([e.e+Math.cos(n)*r,e.n+Math.sin(n)*r,1.2+this.rnd()*1.9])}let n=new tn,r=new jt,i=new B,a=new B,o=new fn;for(let s=0;s<3;s++){let c=new zo(1,5);c.deleteAttribute(`uv`),c.deleteAttribute(`normal`);let l=tm(c),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getY(e),r=u.getZ(e),i=(.82+.4*Id(t*1.4+s*7,n*1.4,r*1.4)+.12*Id(t*4,n*4+s,r*4))*(.55+.45/Math.max(Math.abs(t),Math.abs(n),Math.abs(r))*.75);u.setXYZ(e,t*i,n*i*.8,r*i)}l.setAttribute(`color`,new Sr(new Float32Array(u.count*3),3)),l.computeVertexNormals();let d=t.filter((e,t)=>t%3===s),f=new Li(l,e,d.length);d.forEach(([e,t,s],c)=>{a.set(e,this.world.height(e,t)-s*.1,-t),r.setFromEuler(o.set((this.rnd()-.5)*.5,this.rnd()*6.28,(this.rnd()-.5)*.5)),i.set(s*(.8+this.rnd()*.7),s*(.6+this.rnd()*.5),s*(.8+this.rnd()*.5)),f.setMatrixAt(c,n.compose(a,r,i))}),f.frustumCulled=!1,this.group.add(f)}}trees(e){let t=[lm(new va(.1,.2,4.6,6).translate(0,2.3,0),4863526)];for(let[e,n,r,i]of[[.3,5.2,0,1.9],[1.5,4.7,.6,1.3],[-.8,4.6,-.7,1.35],[.9,5.9,-.5,1.25]]){let a=new zo(i,2),o=a.attributes.position;for(let t=0;t<o.count;t++){let i=1+.35*Id(o.getX(t)*1.1+e,o.getY(t)*1.1+n,o.getZ(t)*1.1+r);o.setXYZ(t,o.getX(t)*i+e,o.getY(t)*i*.55+n,o.getZ(t)*i+r)}a.computeVertexNormals(),t.push(lm(a,n>5?4940086:3822128))}let n=$p(t),r=[];for(let e=0;e<4e4&&r.length<420;e++){let e=(this.rnd()-.5)*lp*.8,t=(this.rnd()-.5)*lp*.8,n=this.world.height(e,t);n>13&&Id(e/75,t/75,12)>.12&&!xp.some(n=>Math.hypot(n.e-e,n.n-t)<28)&&r.push([e,t,n])}let i=new Li(n,e,r.length),a=new tn,o=new jt,s=new B(0,1,0);r.forEach(([e,t,n],r)=>{let c=.8+this.rnd()*.75;i.setMatrixAt(r,a.compose(new B(e,n-.2,-t),o.setFromAxisAngle(s,(this.rnd()-.5)*1.4),new B(c,c*(.85+this.rnd()*.4),c)))}),i.frustumCulled=!1,this.group.add(i)}buildings(e){let t=[],n=(e,n,r,i,a,o=0)=>t.push(lm(e,n).rotateY(o).translate(r,i,a)),{pier:r}=this.world,i=[];for(let e=0;e<6e3&&i.length<13;e++){let e=this.rnd()*6.28,t=20+this.rnd()*190,a=r.e0+Math.cos(e)*t,o=r.n0+Math.sin(e)*t,s=this.world.height(a,o),c=Math.hypot(this.world.height(a+5,o)-this.world.height(a-5,o),this.world.height(a,o+5)-this.world.height(a,o-5))/10;if(s<9.5||s>27||c>.3||i.some(([e,t])=>Math.hypot(e-a,t-o)<17))continue;i.push([a,o]);let l=8+this.rnd()*5,u=this.rnd()*.7-.35,d=3.6,f=s-1,p=(e,t)=>[a+e*Math.cos(u)+t*Math.sin(u),-o-e*Math.sin(u)+t*Math.cos(u)];n(new ha(l,4.6,6),15855334,a,f+4.6/2,-o,u);let m=new va(3.96,3.96,l+.5,3,1).rotateX(Math.PI/2).rotateZ(0).rotateY(Math.PI/2);m.scale(1,.72,1),n(m,3884624,a,f+d+1+1.4256,-o,u);for(let e of[-1,1]){let[t,r]=p(e*(l/2-.6),0);n(new ha(.8,2.6,1),14275526,t,f+d+4.1,r,u)}for(let e=-1;e<=1;e++)for(let t of[-1,1]){let[r,a]=p(e*l*.3,t*3.03);n(new ha(e?1:1.1,e?1.3:2.2,.08),[3104646,3104646,8138538][i.length%3],r,f+1+(e?1.9:1.1),a,u)}}let a=Math.hypot(r.e1-r.e0,r.n1-r.n0),o=Math.atan2(r.n1-r.n0,r.e1-r.e0);n(new ha(a+6,13,4.6),9274740,(r.e0+r.e1)/2,2.6,-(r.n0+r.n1)/2,o),n(new va(.9,1.1,5,14),752187,r.e1,11.6,-r.n1),n(new va(.2,1.2,1,14),15789540,r.e1,14.6,-r.n1);for(let e of xp)this.lighthouse(e,n);let s=new U($p(t),e);this.group.add(s)}lighthouse(e,t){let n=this.world.height(e.e,e.n)-1.5,r=e.height,i=r*.115+.5,a=i*.66,o=(n,r,i,a,o)=>t(new va(r,n,i,28),a,e.e,o+i/2,-e.n),s={red:[15789540,12136226],granite:[10261634,9603704],green:[15789540,15789540]}[e.color];o(i*1.7,i*1.55,3,9274740,n);for(let t=0;t<6;t++){let c=e=>i+(a-i)*e**.8;o(c(t/6),c((t+1)/6),r/6,s[e.color,t%2],n+2+r*t/6)}let c=n+2+r,l=a,u=e.color===`green`?748344:e.color===`red`?12136226:2764595;o(l*1.1,l*1.5,.9,7170658,c-.5);for(let n=0;n<14;n++)t(new va(.05,.05,1.1,5),2369579,e.e+Math.cos(n*6.283/14)*l*1.4,c+.95,-e.n+Math.sin(n*6.283/14)*l*1.4);t(new Uo(l*1.4,.07,6,30).rotateX(Math.PI/2),2369579,e.e,c+1.5,-e.n),o(l*.82,l*.82,l*1.5,11124422,c+.4);for(let n=0;n<8;n++)t(new ha(.12,l*1.5,.12),2369579,e.e+Math.cos(n*6.283/8)*l*.84,c+.4+l*.75,-e.n+Math.sin(n*6.283/8)*l*.84);t(new Ho(l*.95,24,12,0,6.283,0,1.571),u,e.e,c+.4+l*1.5,-e.n),o(.07,.05,l,2369579,c+l*2.3);for(let o=1;o<6;o++)t(new ha(.7,1.2,.5),2106922,e.e,n+2+r*o/6,-e.n+i+(a-i)*(o/6)**.8-.12);e.color!==`granite`&&(t(new ha(i*4.5,4.4,i*2.6),15789540,e.e+i*3.4,n+2.6,-e.n),t(new ha(i*4.7,.5,i*2.8),3884624,e.e+i*3.4,n+5,-e.n));let d=new U(new Ho(l*.6,14,10),new mi({color:new V(e.color===`green`?4063114:16773320).multiplyScalar(16)}));d.scale.setScalar(1.45),d.position.set(e.e,c+.4+l*.8,-e.n),this.group.add(d),d.add(am(e.color===`green`?4063114:16773320,.05)),this.lamps.push({mesh:d,l:e})}setLight(e){let t=this.uniforms;t.uEnv.value=e.env,t.uSunDir.value.copy(e.sunDir),t.uSunColor.value.copy(e.sunColor),t.uSkyLight.value.copy(e.skyLight),t.uHaze.value=e.haze}update(e,t){if(this.group.visible){this.group.position.y=-e,this.pontoon.position.y=e,this.uniforms.uTide.value=e;for(let{mesh:e,l:n}of this.lamps){let r=t%n.period;e.visible=r<n.flashes*1.4&&r%1.4<.4}}}},dm=`"Avenir Next", "Segoe UI", system-ui, sans-serif`,fm=`#23303a`,pm=`#a3206f`,mm=class{world;base;points=[];route=[];soundings=[];constructor(e){this.world=e;let t=this.base=document.createElement(`canvas`);t.width=t.height=up;let n=t.getContext(`2d`),r=n.createImageData(up,up),i=e.heights,a=[[7.2,[240,219,160]],[0,[176,199,148]],[-2,[140,190,219]],[-5,[178,214,233]],[-10,[213,233,242]],[-999,[246,249,249]]],o=e=>a.findIndex(([t])=>e>=t);for(let e=0;e<up;e++)for(let t=0;t<up;t++){let n=e*up+t,s=o(i[n]),c=t+1<1024&&o(i[n+1])!==s||e+1<1024&&o(i[n+1024])!==s,l=a[s][1],u=c?s<=1?.45:.75:1,d=((up-1-e)*up+t)*4;r.data[d]=l[0]*u,r.data[d+1]=l[1]*u,r.data[d+2]=l[2]*u,r.data[d+3]=255}n.putImageData(r,0,0);for(let t=-1440;t<1500;t+=125)for(let n=-1440+(t/125&1)*60;n<1500;n+=125){let r=e.height(n,t);r<0&&!bp.some(e=>Math.hypot(e.e-n,e.n-t)<60)&&this.soundings.push({e:n,n:t,z:r})}}drawBase(e,t,n,r){e.drawImage(this.base,t(-lp/2),n(lp/2),lp*r,lp*r)}draw(e,t,n,r,i,a,o=1){let s=e.getContext(`2d`),c=e.width,l=e.height,u=c/i,d=o*(a?c/1e3:c/260),f=e=>c/2+(e-n)*u,p=e=>l/2-(e-r)*u;if(s.fillStyle=`#f6f9f9`,s.fillRect(0,0,c,l),s.imageSmoothingEnabled=!0,s.drawImage(this.base,f(-lp/2),p(lp/2),lp*u,lp*u),s.textAlign=`center`,s.textBaseline=`middle`,a){s.fillStyle=`rgba(35,48,58,0.62)`,s.font=`500 ${11.5*d}px ${dm}`;for(let e of this.soundings)s.fillText(String(Math.round(-e.z)),f(e.e),p(e.n))}for(let e of xp){let t=f(e.e),n=p(e.n),r=9*d;s.fillStyle=pm,s.globalAlpha=.75,s.beginPath(),s.moveTo(t,n),s.quadraticCurveTo(t+r*1.2,n-r*1.1,t+r*2.1,n-r*2.3),s.quadraticCurveTo(t+r*2.6,n-r*1.4,t,n),s.fill(),s.globalAlpha=1,s.fillStyle=fm,s.beginPath();for(let e=0;e<10;e++){let i=e*Math.PI/5-Math.PI/2,a=e%2?r*.4:r*.95;s.lineTo(t+Math.cos(i)*a,n+Math.sin(i)*a)}s.fill()}for(let e of bp)this.symbol(s,e.kind,f(e.e),p(e.n),(a?7:6.5)*d);if(a){s.lineJoin=`round`;let e=(e,t,n,r,i)=>{s.font=`${i} ${r*d}px ${dm}`,s.strokeStyle=`rgba(250,250,246,0.85)`,s.lineWidth=4*d,s.strokeText(e,t,n),s.fillStyle=fm,s.fillText(e,t,n)};for(let t of Sp)e(t.text,f(t.e),p(t.n),t.danger?14:18,t.danger?`italic 500`:`600`);for(let t of xp)t.name!==`Le Cormoran`&&e(t.name,f(t.e),p(t.n)+19*d,12.5,`500`);let t=24*d,n=l-26*d;s.strokeStyle=fm,s.lineWidth=2*d,s.beginPath(),s.moveTo(t,n-5*d),s.lineTo(t,n),s.lineTo(t+500*u,n),s.lineTo(t+500*u,n-5*d),s.stroke(),e(`500 m`,t+250*u,n-11*d,13,`600`)}let m=this.world.pontoon;s.strokeStyle=fm,s.lineWidth=Math.max(2.5*u,2*d),s.beginPath(),s.moveTo(f(m.e0),p(m.n0)),s.lineTo(f(m.e1),p(m.n1)),s.stroke(),s.lineWidth=1.4*d,s.strokeStyle=pm;for(let[e,t]of this.world.moorings)s.beginPath(),s.arc(f(e),p(t),3.2*d,0,7),s.stroke();if(this.route.length){s.strokeStyle=pm,s.lineWidth=1.8*d,s.setLineDash([7*d,5*d]),s.beginPath();for(let[e,t]of this.route)s.lineTo(f(e),p(t));s.stroke(),s.setLineDash([])}for(let e of this.points){s.strokeStyle=e.color??`#e0301e`,s.lineWidth=2.4*d;for(let t of[5,11])s.beginPath(),s.arc(f(e.e),p(e.n),t*d,0,7),s.stroke()}let h=f(t.e),g=p(t.n);s.strokeStyle=`#d4431c`,s.lineWidth=2*d,s.setLineDash([5*d,4*d]),s.beginPath(),s.moveTo(h,g),s.lineTo(f(t.e+t.groundVx*120),p(t.n+t.groundVy*120)),s.stroke(),s.setLineDash([]),s.save(),s.translate(h,g),s.rotate(t.heading),s.fillStyle=`#e8501f`,s.strokeStyle=`#fff`,s.lineWidth=1.6*d;let _=10*d;s.beginPath(),s.moveTo(0,-_*1.15),s.quadraticCurveTo(_*.75,-_*.1,_*.5,_*.9),s.lineTo(-_*.5,_*.9),s.quadraticCurveTo(-_*.75,-_*.1,0,-_*1.15),s.fill(),s.stroke(),s.restore()}symbol(e,t,n,r,i){let a=(t,r)=>{let a=i*.95,o=r?1:-1;e.beginPath(),e.moveTo(n,t-o*a/2),e.lineTo(n-i*.55,t+o*a/2),e.lineTo(n+i*.55,t+o*a/2),e.closePath(),e.fill()};e.lineWidth=Math.max(1,i*.16),e.strokeStyle=fm,e.fillStyle=fm;let o=r+i*.95;if(t===`port`||t===`starboard`){e.fillStyle=t===`port`?`#d3202a`:`#12833f`,t===`port`?(e.fillRect(n-i*.6,r-i*.7,i*1.2,i*1.4),e.strokeRect(n-i*.6,r-i*.7,i*1.2,i*1.4)):(e.beginPath(),e.moveTo(n,r-i),e.lineTo(n-i*.85,r+i*.7),e.lineTo(n+i*.85,r+i*.7),e.closePath(),e.fill(),e.stroke());return}if(t===`safe`||t===`danger`||t===`special`){if(e.beginPath(),e.arc(n,r,i*.75,0,Math.PI*2),e.fillStyle=t===`special`?`#f2b600`:t===`safe`?`#d3202a`:fm,e.fill(),e.stroke(),t===`danger`){e.fillStyle=`#d3202a`,e.fillRect(n-i*.75,r-i*.2,i*1.5,i*.4),e.fillStyle=fm;for(let t of[-1.15,-1.9])e.beginPath(),e.arc(n,r+i*t,i*.34,0,7),e.fill()}return}let s={north:[!0,!0],south:[!1,!1],east:[!0,!1],west:[!1,!0]}[t];a(r-i*1.35,s[0]),a(r-i*.3,s[1]);let c={north:[`#15181a`,`#f2b600`],south:[`#f2b600`,`#15181a`],east:[`#15181a`,`#f2b600`,`#15181a`],west:[`#f2b600`,`#15181a`,`#f2b600`]}[t];c.forEach((t,r)=>{e.fillStyle=t,e.fillRect(n-i*.35,o-i*.6+r*i*1.5/c.length,i*.7,i*1.5/c.length+.5)}),e.strokeRect(n-i*.35,o-i*.6,i*.7,i*1.5)}},hm=class{points;N=700;pos=new Float32Array(this.N*3);vel=new Float32Array(this.N*3);life=new Float32Array(this.N);size=new Float32Array(this.N);next=0;lastRate=0;slam=0;mat;constructor(e){let t=new Ir;t.setAttribute(`position`,new Sr(this.pos,3)),t.setAttribute(`aLife`,new Sr(this.life,1)),t.setAttribute(`aSize`,new Sr(this.size,1)),this.mat=new $o({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new V(1,1,1)},uScale:{value:800}},vertexShader:`attribute float aLife; attribute float aSize; uniform float uScale; varying float vL;
        void main(){ vL = aLife; vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aLife > 0.0 ? clamp(aSize * (1.6 - 0.6 * aLife) * uScale / -mv.z, 1.0, 90.0) : 0.0; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uColor; varying float vL;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); if (vL <= 0.0) discard;
        gl_FragColor = vec4(uColor, a * a * min(1.0, vL * 1.6) * 0.5);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`}),this.points=new ca(t,this.mat),this.points.frustumCulled=!1,e.add(this.points)}setLight(e){this.mat.uniforms.uColor.value.copy(e.skyLight).multiplyScalar(.6).add(e.sunColor.clone().multiplyScalar(.18))}emit(e,t,n,r,i,a,o){let s=this.next;this.next=(s+1)%this.N,this.pos.set([e,t,n],s*3),this.vel.set([r,i,a],s*3),this.life[s]=1,this.size[s]=o}update(e,t,n,r){if(this.mat.uniforms.uScale.value=r,this.slam=0,e<=0)return;let i=Math.sin(t.heading),a=Math.cos(t.heading),o=Math.max(0,t.u),s=-t.pitchRate*3-t.heaveRate+Math.max(0,t.wave.slopeFwd)*o,c=s-this.lastRate;this.lastRate=s;let l=Math.max(0,s-.45)*Math.min(1,o/2.5);l>.35&&c>0&&(this.slam=Math.min(1,l*.8));let u=(l*170+Math.max(0,o-2.4)*16)*e;u=Math.floor(u)+ +(Math.random()<u%1);for(let e=0;e<u;e++){let e=Math.random()<.5?-1:1,n=Math.random()*1.1,r=K.ends.bow-1.15-n,s=e*(K.multihull?K.multihull.half+(Math.random()-.5)*.4:.35+n*.4),c=t.e+r*i+s*a,u=t.n+r*a-s*i,d=e*(.8+Math.random()*1.6)*(.5+l),f=o*(.55+Math.random()*.4),p=(.7+Math.random()*1.5)*(.6+Math.min(1.7,l*1.3+o*.08));this.emit(c,t.heave+.12,-u,f*i+d*a,p,-(f*a-d*i),.035+Math.random()**3*.16)}let d=n.sample(t.e,t.n,2),f=1-Math.exp(-1.3*e);for(let n=0;n<this.N;n++){if(this.life[n]<=0)continue;let r=n*3;this.life[n]-=e*.85,this.vel[r]+=(d.vx-this.vel[r])*f,this.vel[r+1]-=7.5*e,this.vel[r+2]+=(-d.vy-this.vel[r+2])*f;for(let t=0;t<3;t++)this.pos[r+t]+=this.vel[r+t]*e;this.pos[r+1]<t.heave-.4&&(this.life[n]=0)}for(let e of[`position`,`aLife`,`aSize`])this.points.geometry.attributes[e].needsUpdate=!0}},gm=class{lines;N=220;SEG=6;p=new Float32Array(this.N*4);visible=!1;constructor(e){let t=new Ir,n=this.N*this.SEG*2;t.setAttribute(`position`,new Sr(new Float32Array(n*3),3)),t.setAttribute(`color`,new Sr(new Float32Array(n*4),4)),this.lines=new na(t,new Wi({vertexColors:!0,transparent:!0,depthWrite:!1})),this.lines.frustumCulled=!1,e.add(this.lines)}update(e,t,n,r){if(this.lines.visible=this.visible,!this.visible)return;let i=this.lines.geometry.attributes.position,a=this.lines.geometry.attributes.color;for(let o=0;o<this.N;o++){let s=o*4,[c,l,u,d]=this.p.subarray(s,s+4);if(d<=0||Math.hypot(c-n,l-r)>60){let e=Math.random()*Math.PI*2,t=Math.sqrt(Math.random())*60;c=n+Math.cos(e)*t,l=r+Math.sin(e)*t,u=1+Math.random()**1.5*13,d=2+Math.random()*3}let f=t.sample(c,l,u);c+=f.vx*e,l+=f.vy*e,d-=e,this.p.set([c,l,u,d],s);let p=.65,m=Math.min(1,d,1.5)*Math.min(1,Math.max(.25,(f.gust-.6)*1.1));for(let e=0;e<this.SEG;e++)for(let t=0;t<2;t++){let n=(e+t)/this.SEG,r=(o*this.SEG+e)*2+t;i.setXYZ(r,c-f.vx*p*n,u+Math.sin((c+l)*.12-n*1.6)*.18,-(l-f.vy*p*n)),a.setXYZW(r,.8,1.1,1.5,m*(1-n)*.75)}}i.needsUpdate=a.needsUpdate=!0}},_m=class{birds=[];cx=0;cz=0;constructor(e){let t=new Ir;t.setAttribute(`position`,new H([.14,0,0,-.14,0,0,.12,.07,.38,-.1,.05,.38,-.12,0,.8],3)),t.setIndex([0,2,1,1,2,3,2,4,3]),t.computeVertexNormals();let n=new W({color:15330282,roughness:.9,side:2}),r=new W({color:10134440,roughness:.9,side:2});for(let i=0;i<6;i++){let a=new An,o=new U(new Ho(1,10,8),n);o.scale.set(.3,.075,.075);let s=new U(t,r),c=new U(t,r);c.scale.z=-1,a.add(o,s,c),e.add(a),this.birds.push({g:a,l:s,r:c,ph:i*1.9,rad:26+i*11,h:9+i%3*5,sp:.1+i%4*.022})}}update(e,t,n,r){Math.hypot(t-this.cx,n-this.cz)>400&&(this.cx=t,this.cz=n),this.cx+=(t-this.cx)*Math.min(1,e*.25),this.cz+=(n-this.cz)*Math.min(1,e*.25);for(let e of this.birds){let t=e.ph+r*e.sp;e.g.position.set(this.cx+Math.cos(t)*e.rad,e.h+Math.sin(r*.31+e.ph)*2.5,this.cz+Math.sin(t)*e.rad*.7),e.g.rotation.set(.28,-t-Math.PI/2,0,`YXZ`);let n=Math.max(0,Math.sin(r*.45+e.ph*3))**3,i=.12+Math.sin(r*9+e.ph)*.55*n;e.l.rotation.x=-i,e.r.rotation.x=i}}},vm=new B;function ym(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;vm.copy(t),vm[r]=0,vm.normalize();let l=.5*o/(o+s),u=1-vm.angleTo(e)/c;return Math.sign(vm[n])===1?u*l:s/(o+s)+l+l*(1-u)}var bm=class e extends ha{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ym(m,c,`z`,`y`,i,n),f[a+1]=1-ym(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ym(m,c,`z`,`y`,i,n),f[a+1]=1-ym(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ym(m,c,`x`,`z`,i,e),f[a+1]=ym(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ym(m,c,`x`,`z`,i,e),f[a+1]=1-ym(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ym(m,c,`x`,`y`,i,e),f[a+1]=1-ym(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ym(m,c,`x`,`y`,i,e),f[a+1]=1-ym(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function xm(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new da(r);return i.colorSpace=ze,i.anisotropy=8,i}function Sm(e,t,n,r){e.fillStyle=`#efece2`,e.fillRect(0,0,t,n);for(let i=0;i<r;i++){let a=i/r*n;e.fillStyle=i%2?`rgba(90,100,95,0.05)`:`rgba(255,255,255,0.12)`,e.fillRect(0,a,t,n/r),e.strokeStyle=`rgba(70,80,85,0.38)`,e.lineWidth=2,e.beginPath(),e.moveTo(0,a),e.quadraticCurveTo(t/2,a+16,t,a-6),e.stroke()}for(let[r,i,a]of[[0,0,.12],[0,n,.17],[t,n,.17]])for(let o=3;o>=1;o--)e.fillStyle=`rgba(120,125,120,0.09)`,e.beginPath(),e.ellipse(r,i,t*1.3*a*o/1.6,n*.55*a*o/1.6,0,0,Math.PI*2),e.fill()}var Cm=()=>xm(1024,2048,(e,t,n)=>{Sm(e,t,n,11);for(let r of[.2,.4,.6,.79]){let i=n*(1-r);e.fillStyle=`rgba(60,70,78,0.4)`,e.fillRect(t*.42,i-5,t*.58,10),e.fillStyle=`rgba(255,255,255,0.35)`,e.fillRect(t*.42,i-3,t*.58,4)}e.fillStyle=`#17304a`,e.textAlign=`center`,e.textBaseline=`middle`;for(let[r,i,a,o]of[[`FRA`,.5,2.3,120],[`807`,.435,2,120]])e.save(),e.translate(t*.5,n*(1-i)),e.scale(a,1),e.font=`700 ${o}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`,e.fillText(r,0,0),e.restore();for(let r of[.155,.3]){e.fillStyle=`rgba(217,72,43,0.75)`,e.fillRect(0,n*(1-r),t,9),e.fillStyle=`rgba(40,50,60,0.6)`;for(let i=1;i<8;i++)e.beginPath(),e.ellipse(i/8*t,n*(1-r)-6,9,5,0,0,7),e.fill()}}),wm=()=>xm(512,1024,(e,t,n)=>{Sm(e,t,n,9),e.fillStyle=`rgba(120,150,165,0.5)`,e.beginPath(),e.roundRect(t*.3,n*.87,t*.36,n*.05,14),e.fill()}),Tm=()=>xm(1024,1024,(e,t,n)=>{let r=e=>n*(1-e);e.fillStyle=`#f1efe8`,e.fillRect(0,0,t,n);let i=(t,n,r,i)=>{e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};for(let a of[0,1])for(let o=0;o<9;o++){let s=o/9*(Math.PI/2),c=(o+1)/9*(Math.PI/2),l=a*t,u=a?-1:1,d=t*1.2;e.save(),e.beginPath(),e.rect(a?t/2:0,r(.5),t/2,n),e.clip(),e.fillStyle=o%2?`rgba(20,55,94,0.05)`:`rgba(255,255,255,0.25)`,e.beginPath(),e.moveTo(l,n),e.lineTo(l+u*Math.cos(s)*d,n-Math.sin(s)*d),e.lineTo(l+u*Math.cos(c)*d,n-Math.sin(c)*d),e.fill(),e.strokeStyle=`rgba(60,70,80,0.35)`,e.lineWidth=2,i(l,n,l+u*Math.cos(c)*d,n-Math.sin(c)*d),e.restore()}for(let n=0;n<12;n++)e.fillStyle=n%2?`#e8502a`:`#dc4522`,e.fillRect(n/12*t,0,t/12+1,r(.6)),e.fillStyle=`rgba(90,20,5,0.35)`,e.fillRect(n/12*t,0,2,r(.6));e.fillStyle=`#14375e`,e.fillRect(0,r(.545),t,r(.47)-r(.545)),e.strokeStyle=`rgba(40,50,60,0.45)`,e.lineWidth=3;for(let e of[.6,.545,.47])i(0,r(e),t,r(e));e.fillStyle=`rgba(20,55,94,0.75)`,e.fillRect(0,0,7,n),e.fillRect(t-7,0,7,n),e.fillRect(0,n-7,t,7);for(let r of[0,t])for(let t=3;t>=1;t--)e.fillStyle=`rgba(110,115,120,0.13)`,e.beginPath(),e.arc(r,n,44*t,0,7),e.fill()});function Em(e,t){let n=new W({roughness:.62,side:2,...e});return n.shadowSide=2,n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        float thru = max(0.0, -dot(normal, directionalLights[0].direction));
        reflectedLight.directDiffuse += directionalLights[0].color * thru * diffuseColor.rgb * diffuseColor.rgb * ${(t/Math.PI).toFixed(4)};
      #endif`)},n.customProgramCacheKey=()=>`sail${t}`,n}var Dm=26,Om=34,km=945,Am=(e,t)=>t*27+e,jm=1/120,Mm=9;function Nm(){let e=new B(xd+K.spi.bowspritLength-.05,K.rig.tack+.45,0),t=new B(Sd+.2,K.rig.deck+K.mast.height-.35,0),n=55*q,r=5.5,i=e.clone().add(new B(-Math.cos(n)*r,1,Math.sin(n)*r)),a=e.clone().lerp(t,.45).add(new B(1.7,0,1.6)),o=i.clone().lerp(t,.5).add(new B(-.5,0,1.7)),s=new B(0,1,0),c=new B,l=new B,u=new B,d=new B,f=(e,t,n,r,i)=>i.set(0,0,0).addScaledVector(e,(1-r)**2).addScaledVector(t,2*r*(1-r)).addScaledVector(n,r*r),p=new Float32Array(km*3);for(let n=0;n<=Om;n++)for(let r=0;r<=Dm;r++){let m=r/Dm,h=n/Om;f(e,a,t,h,c),f(i,o,t,h,l),u.subVectors(l,c);let g=u.length();d.crossVectors(u,s).normalize(),d.z<0&&d.negate();let _=g*.25*(1-.5*h*h)*m**.85*(1-m)**1.05*4;c.addScaledVector(u,m).addScaledVector(d,_),c.x+=.4*Math.sin(Math.PI*m)*Math.sin(Math.PI*h),p.set([c.x,c.y,c.z],Am(r,n)*3)}return p}var Pm=class{mesh;geo=new Ir;design=Nm();p=new Float32Array(km*3);q=new Float32Array(km*3);nrm=new Float32Array(km*3);inv=new Float32Array(km).fill(1);ca;cb;rest;kind;reach;acc=0;live=!1;open=0;time=0;side=1;sideAge=9;sheetLen=6;slack=0;sheet;lazy;tackLine;tack=new B;head=new B;block=new B;fly=new B;constructor(e){let t=[],n=[],r=[],i=(e,i,a,o,s)=>{a<0||a>Dm||o>Om||(t.push(Am(e,i)),n.push(Am(a,o)),r.push(s))};for(let e=0;e<=Om;e++)for(let t=0;t<=Dm;t++)i(t,e,t+1,e,0),i(t,e,t,e+1,1),i(t,e,t+1,e+1,2),i(t,e,t-1,e+1,2),i(t,e,t+2,e,3),i(t,e,t,e+2,3);this.ca=Uint16Array.from(t),this.cb=Uint16Array.from(n),this.kind=Uint8Array.from(r);let a=this.design,o=(e,t)=>Math.hypot(a[e*3]-a[t*3],a[e*3+1]-a[t*3+1],a[e*3+2]-a[t*3+2]);this.rest=Float32Array.from(t,(e,t)=>o(e,n[t])),this.reach=new Float32Array(km*2);for(let e=0;e<km;e++)this.reach[e*2]=o(e,Am(0,0))*1.05+.05,this.reach[e*2+1]=o(e,Am(0,Om))*1.05+.05;this.inv[Am(0,0)]=0;for(let e=0;e<=Dm;e++)this.inv[Am(e,Om)]=0;this.geo.setAttribute(`position`,new Sr(this.p,3)),this.geo.setAttribute(`normal`,new Sr(new Float32Array(km*3),3));let s=new Float32Array(km*2),c=[];for(let e=0;e<=Om;e++)for(let t=0;t<=Dm;t++)s.set([t/Dm,e/Om],Am(t,e)*2),t<Dm&&e<Om&&c.push(Am(t,e),Am(t,e+1),Am(t+1,e),Am(t,e+1),Am(t+1,e+1),Am(t+1,e));this.geo.setAttribute(`uv`,new Sr(s,2)),this.geo.setIndex(c),this.mesh=new U(this.geo,Em({map:Tm(),roughness:.48},.8)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let l=(t,n)=>{let r=new Qi(new Ir().setFromPoints(Array.from({length:t},()=>new B)),new Wi({color:n}));return r.frustumCulled=!1,e.add(r),r};this.sheet=l(16,16740096),this.lazy=l(20,2001125),this.tackLine=l(2,2236962),e.add(this.mesh)}update(e,t){let n=t.controls.spiHoist,r=n>.02;if(this.mesh.visible=this.sheet.visible=this.lazy.visible=this.tackLine.visible=r,!r){this.live=!1,this.open=0;return}let i=t.aero.spi;t.side!==this.side&&(this.side=t.side,this.sideAge=0);let a=J(n*3,0,1)*K.spi.bowspritLength;this.tack.set(xd+a-.05,K.rig.tack+.45*n,0);let o=Y(0,.95,n);this.head.set(Sd+.2+1.2*(1-o),1.6+(K.rig.deck+K.mast.height-1.95)*o,this.side*.7*(1-o)),this.block.set(-3.5,.85,this.side*.85);let s=Math.min(i.angle||50*q,96*q),c=5.5,l=J((s/q-22)/100,0,1);this.fly.set(this.tack.x-Math.cos(s)*c,this.tack.y+.55+1.5*l,this.side*Math.sin(s)*c);let u=this.fly.distanceTo(this.block);for(this.live||this.launch(u),this.acc=Math.min(this.acc+e,5*jm);this.acc>=jm;){this.acc-=jm,this.time+=jm,this.sideAge+=jm,this.open+=(+(n>.96)-this.open)*jm*(n>.96?2.2:4);let e=this.sideAge<1.1?11:u;this.sheetLen+=J(e-this.sheetLen,-5.5*jm,9*jm),this.step(t)}Number.isFinite(this.p[Am(Dm,0)*3])||this.launch(u),this.draw()}launch(e){this.live=!0,this.sheetLen=e+2;for(let e=0;e<=Om;e++)for(let t=0;t<=Dm;t++){let n=e/Om,r=t/Dm,i=Am(t,e)*3;this.p[i]=this.tack.x+(this.head.x-this.tack.x)*n-r*.5*(1-n),this.p[i+1]=this.tack.y+(this.head.y-this.tack.y)*n+.05*Math.sin(r*9),this.p[i+2]=this.tack.z+(this.head.z-this.tack.z)*n+this.side*(.25+r*.5)*(1-n)}this.q.set(this.p)}normals(){let e=this.p,t=this.nrm;for(let n=0;n<=Om;n++)for(let r=0;r<=Dm;r++){let i=Am(Math.max(0,r-1),n)*3,a=Am(Math.min(Dm,r+1),n)*3,o=Am(r,Math.max(0,n-1))*3,s=Am(r,Math.min(Om,n+1))*3,c=e[a]-e[i],l=e[a+1]-e[i+1],u=e[a+2]-e[i+2],d=e[s]-e[o],f=e[s+1]-e[o+1],p=e[s+2]-e[o+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=Math.hypot(m,h,g)||1,v=Am(r,n)*3;t[v]=m/_,t[v+1]=h/_,t[v+2]=g/_}}step(e){let{p:t,q:n,nrm:r,inv:i,ca:a,cb:o,rest:s,kind:c,reach:l,side:u,tack:d,head:f,block:p}=this,m=e.controls,h=e.aero,g=this.time,_=J(h.spiAws,0,16),v=h.spiAwa,y=-Math.cos(v)*_,b=-Math.sin(v)*_,x=J(m.spiFill,0,1)*this.open,S=J(m.spiFold,0,1),C=1-Y(.15,.6,x),w=this.sideAge<5?1-Y(.3,2,t[Am(Dm,0)*3+2]*u):0,T=this.sideAge<5?Y(-.3,1.3,t[Am(Dm,0)*3+2]*u):1,E=T*Math.min(80,26+1.05*_**1.65)*x*m.spiLoad,D=9.8*(1-.85*Y(.3,.75,x)),O=-D*Math.sin(e.pitch),k=-D*Math.cos(e.heel),A=D*Math.sin(e.heel);this.normals();let ee=.66+.07*Id(g*.7,1.5,0),j=.17+.5*S,te=.15+.22*S,M=1-.9*jm;for(let e=0;e<Om;e++){let a=e/Om,o=Math.min(1,S*3.4*Math.exp(-(((a-ee)/j)**2))),s=Id(a*2.4-g*.5,g*2.1,3.7);for(let c=0;c<=Dm;c++){let l=Am(c,e);if(!i[l])continue;let d=l*3,f=c/Dm,p=r[d],m=r[d+1],h=r[d+2],v=(t[d]-n[d])/jm,x=(t[d+1]-n[d+1])/jm,T=(t[d+2]-n[d+2])/jm,D=E*(.72+.38*Math.sin(Math.PI*Math.min(1,f*1.15)));f<te&&o>0&&(D*=1-(3.3+1.2*S)*o*Math.sqrt(1-f/te)*(.8+.45*Math.sin(g*13-a*17)));let ee=Math.sin(f*8-g*(8+_)+s*5)+.6*Math.sin(a*13+f*4-g*(11+_*.8)),j=.05+.55*C*(.35+.65*f)+.3*o*(1-f),ne=(y-v)*p-x*m+(b-T)*h+_*j*(ee+1.4*s),N=-u*D+2.6*ne,re=.55*C+.12,ie=w*f*f*(1-a)*(1-a)*26,ae=O+p*N+re*(y-v)+ie*(t[d]<xd+.6&&t[d+2]*u<0?1:-.3),oe=k+m*N-re*x,se=A+h*N+re*(b-T)+ie*u;n[d]=t[d],n[d+1]=t[d+1],n[d+2]=t[d+2],t[d]+=J((v+ae*jm)*M,-22,22)*jm,t[d+1]+=J((x+oe*jm)*M,-22,22)*jm,t[d+2]+=J((T+se*jm)*M,-22,22)*jm}}let ne=Am(0,0)*3,N=Am(Dm,0)*3;t[ne]=n[ne]=d.x,t[ne+1]=n[ne+1]=d.y,t[ne+2]=n[ne+2]=d.z;for(let e=0;e<=Dm;e++){let r=Am(e,Om)*3;t[r]=n[r]=f.x,t[r+1]=n[r+1]=f.y,t[r+2]=n[r+2]=f.z}let re=.12+.88*Y(0,.95,m.spiHoist),ie=.2+.8*this.open,ae=[ie,re,(ie+re)/2,Math.min(ie,re)],oe=[1,1,.35,.06],se=a.length,ce=e=>{let n=a[e],r=o[e],l=i[n]+i[r];if(!l)return;let u=c[e],d=s[e]*ae[u],f=n*3,p=r*3,m=t[p]-t[f],h=t[p+1]-t[f+1],g=t[p+2]-t[f+2],_=Math.sqrt(m*m+h*h+g*g);if(_<1e-6||d<1e-6)return;let v=(_-d)/_*(_<d&&u<3?.12:oe[u])/l,y=v*i[n],b=v*i[r];t[f]+=m*y,t[f+1]+=h*y,t[f+2]+=g*y,t[p]-=m*b,t[p+1]-=h*b,t[p+2]-=g*b},le=.03*Y(.35,.8,x)*(this.sideAge<5?T:1);for(let e=0;e<Mm;e++){if(e%2)for(let e=se-1;e>=0;e--)ce(e);else for(let e=0;e<se;e++)ce(e);if(le>0)for(let e=0;e<3;e++){let r=(this.fly.getComponent(e)-t[N+e])*le;t[N+e]+=r,n[N+e]+=r*.6}let r=t[N]-p.x,i=t[N+1]-p.y,a=t[N+2]-p.z,o=Math.hypot(r,i,a);if(this.slack=Math.max(0,this.sheetLen-o),o>this.sheetLen){let e=this.sheetLen/o;t[N]=p.x+r*e,t[N+1]=p.y+i*e,t[N+2]=p.z+a*e}}let P=h.main.angle,ue=Math.tan(Math.min(P,78*q)),de=Y(1.4,3.2,this.sideAge);for(let e=0;e<Om;e++)for(let r=0;r<=Dm;r++){let a=Am(r,e),o=a*3;if(!i[a])continue;for(let e=0;e<2;e++){let n=e?f:d,r=l[a*2+e]*Math.max(re,.3),i=t[o]-n.x,s=t[o+1]-n.y,c=t[o+2]-n.z,u=Math.sqrt(i*i+s*s+c*c);u>r&&(t[o]=n.x+i*r/u,t[o+1]=n.y+s*r/u,t[o+2]=n.z+c*r/u)}if(de>0){let e=J((t[o+1]-K.rig.tack)/(K.rig.deck+K.mast.height*.8-K.rig.tack),0,1),n=xd-.2+(Sd+.25-xd+.2)*e-t[o],r=Sd-t[o];if(n>0){let i=Math.min(.12+n*.12,.45)+(r>0?Math.min(r,2.6*Math.cos(P))*ue*(1-e):0),a=t[o+2]*u;a<i&&(t[o+2]+=u*Math.min(i-a,5*jm)*de)}}let s=Math.abs(t[o+2])<1.3&&t[o]<xd-.05?K.rig.tack:-.1;t[o+1]<s&&(t[o+1]=s,n[o]+=(t[o]-n[o])*.3,n[o+2]+=(t[o+2]-n[o+2])*.3)}}draw(){this.geo.attributes.position.needsUpdate=!0,this.geo.computeVertexNormals();let e=this.p,t=Am(Dm,0)*3,n=this.block,r=new B(e[t],e[t+1],e[t+2]),i=(e,t,n,r,i,a,o)=>{let s=e.geometry.attributes.position;for(let e=t;e<=n;e++){let c=(e-t)/(n-t),l=4*c*(1-c);s.setXYZ(e,r.x+(i.x-r.x)*c,Math.max(r.y+(i.y-r.y)*c-a*l,.3),r.z+(i.z-r.z)*c+o*Math.sin(c*9-this.time*14)*l)}s.needsUpdate=!0},a=r.distanceTo(n);i(this.sheet,0,15,r,n,Math.min(1.6,Math.sqrt(this.slack*(a+this.slack))*.55),Math.min(.35,this.slack*.3));let o=new B(xd-.1,K.rig.tack+.2,0);i(this.lazy,0,9,r,o,.4,.03),i(this.lazy,10,19,o,new B(-3.5,.85,-this.side*.85),.25,0);let s=this.tackLine.geometry.attributes.position;s.setXYZ(0,this.tack.x,K.rig.tack,0),s.setXYZ(1,this.tack.x,this.tack.y,0),s.needsUpdate=!0}},Fm=class{nu;nv;mesh;geo;p=new B;constructor(e,t,n,r){this.nu=t,this.nv=n;let i=new Float32Array((t+1)*(n+1)*3),a=[];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n,i=r+t+1;a.push(r,i,r+1,i,i+1,r+1)}this.geo=new Ir,this.geo.setAttribute(`position`,new Sr(i,3));let o=new Float32Array((t+1)*(n+1)*2);for(let e=0;e<=n;e++)for(let r=0;r<=t;r++)o.set([r/t,e/n],(e*(t+1)+r)*2);this.geo.setAttribute(`uv`,new Sr(o,2)),this.geo.setIndex(a),this.mesh=new U(this.geo,r),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,e.add(this.mesh)}cutFoot(e){if(Math.abs(e-this.foot)<1e-4)return;this.foot=e;let t=this.geo.attributes.uv;for(let n=0;n<=this.nv;n++)for(let r=0;r<=this.nu;r++)t.setY(n*(this.nu+1)+r,e+(1-e)*(n/this.nv));t.needsUpdate=!0}foot=0;build(e){let t=this.geo.attributes.position;for(let n=0;n<=this.nv;n++)for(let r=0;r<=this.nu;r++)e(r/this.nu,n/this.nv,this.p),t.setXYZ(n*(this.nu+1)+r,this.p.x,this.p.y,this.p.z);t.needsUpdate=!0,this.geo.computeVertexNormals()}},Im=class{mesh;constructor(e,t){let n=new Vo(.32,.035);n.translate(-.16,0,0),this.mesh=new U(n,new mi({color:t,side:2})),e.add(this.mesh)}set(e,t){this.mesh.position.copy(e);let n=Math.atan2(t.z,-t.x);this.mesh.rotation.set(0,n,Math.atan2(t.y,Math.hypot(t.x,t.z))*-1)}},Lm=e=>Y(-3,5,e.alpha),Rm=e=>Y(.8,1,e.controls.jibHoist),zm=class{main;jib;bundle;spi;telltales=[];leech=[];tmp=new B;jibClew=new B;constructor(e,t){let n=Em({map:wm()},.42),r=Em({map:Cm()},.38);this.main=new Fm(e,18,32,r),this.jib=new Fm(e,16,28,n),this.spi=new Pm(e);let i=new va(1,1,1,14,24).rotateZ(Math.PI/2),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=.82+.18*Math.abs(Math.sin(a.getX(e)*Math.PI*5));a.setY(e,a.getY(e)*t),a.setZ(e,a.getZ(e)*t)}i.computeVertexNormals(),this.bundle=new U(i,new W({color:15131350,roughness:.8})),this.bundle.castShadow=!0,t.add(this.bundle);for(let t of[.25,.5,.75])this.telltales.push({t:new Im(e,3066944),v:t,windward:!0}),this.telltales.push({t:new Im(e,16728374),v:t,windward:!1});for(let t of[.3,.6,.88])this.leech.push({t:new Im(e,16728374),v:t})}set seeThrough(e){for(let t of this.telltales){let n=t.t.mesh.material;t.windward||n.transparent===e||(n.transparent=e,n.depthTest=!e,n.opacity=e?.6:1,n.needsUpdate=!0)}}update(e,t,n,r){let i=t.aero,a=t.side,o=this.tmp;{let e=i.main,s=t.controls.reefing||t.controls.mainHoist<1?.15:1,c=Lm(e)*s*(e.alpha<-6?-.6:1),l=1-Math.abs(Lm(e))*s,u=e.twist*q,d=K.main.luff,f=K.main.foot,p=K.rig.deck+K.boomHeight+.05,m=Qd(t.controls);this.main.cutFoot(m),this.bundle.visible=m>.01,this.main.mesh.visible=m<.97;let h=f*(1-Math.min(m,.3*t.controls.mainHoist)),g=.05+.2*Math.min(m,.62);this.bundle.scale.set(h*.9,g,g*.85),this.bundle.position.set(-h*.47-.08,.07+g*.6,0);let _=e=>p+(e-m)*d;this.main.build((t,i,o)=>{let s=m+(1-m)*i,d=r+a*u*s**1.2,p=f*(1-s)*.92+.12+.45*Math.sin(Math.PI*s)*(1-s*.3),h=-Math.cos(d),g=Math.sin(d),v=a*Math.sin(d),y=a*Math.cos(d),b=e.depth*p*6.75*t*(1-t)*(1-t)*c+(l*.085*Math.sin(t*9-n*17+s*5)+l*.04*Math.sin(t*17-n*27-s*11)+.0025*Math.sin(t*5-n*3.1+s*7))*p*t**1.4;o.set(Sd-.06+h*p*t+v*b,_(s),g*p*t+y*b)});for(let t of this.leech){t.t.mesh.visible=m<.7;let i=Math.max(t.v,m+.06),s=r+a*u*i**1.2,c=f*(1-i)*.92+.12+.45*Math.sin(Math.PI*i)*(1-i*.3);o.set(Sd-.06-Math.cos(s)*c,_(i),Math.sin(s)*c);let l=e.status===`stall`,d=Math.sin(n*(l?17:6)+i*10)*(l?1.2:.15),p=new B(-Math.cos(s+d*.6),l?.6*Math.sin(n*13+i*5):0,Math.sin(s+d*.6));l&&p.applyAxisAngle(new B(0,1,0),a*1.8),t.t.set(o,p)}}{let e=i.jib,r=.2+.8*Rm(t),s=Lm(e)*r*(e.alpha<-6?-.6:1),c=1-Math.abs(Lm(e))*r,l=a*e.angle,u=new B(xd-.2,K.rig.tack,0),d=K.jibs[t.controls.jib],f=t.controls.jibHoist,p=new B(Sd+.25,K.rig.deck+K.mast.height*.8,0).sub(u).multiplyScalar(d.luff*Math.max(.03,f)).add(u),m=K.jib.foot*d.foot;this.jib.mesh.material.color.set(t.controls.jib===2?16742972:16777215);let h=t.controls.spiHoist;this.jib.mesh.visible=f>.04;let g=(t,r,i)=>{let o=l+a*9*q*r,d=(m*(1-r)+.08)*(1-.88*h),f=u.x+(p.x-u.x)*r,g=u.y+(p.y-u.y)*r,_=-Math.cos(o),v=Math.sin(o),y=a*Math.sin(o),b=a*Math.cos(o),x=e.depth*d*6.75*t*(1-t)*(1-t)*s*(1-h*.5)+(c*.08*Math.sin(t*9-n*19+r*6)+c*.04*Math.sin(t*18-n*31-r*12)+.003*Math.sin(t*5-n*3.7+r*6))*d*t**1.4;i.set(f+_*d*t+y*x,g+.25*t*(1-r),v*d*t+b*x)};this.jib.build(g),g(1,0,this.jibClew);let _=e.alpha<4.5,v=e.alpha>e.alphaOpt+6;for(let e of this.telltales){g(.14,e.v,o);let t=l+a*9*q*e.v,r=(e.windward?-1:1)*a,i=o.clone().add(new B(Math.sin(t)*r*.03,0,Math.cos(t)*r*.03)),s=e.windward?_:v,c=s?1.4:.12,u=Math.sin(n*(s?15:7)+e.v*9+(e.windward?0:2))*c,d=new B(-Math.cos(t+u*.5*r),s?.7+.5*Math.sin(n*11):0,Math.sin(t+u*.5*r));e.t.set(i,d),e.t.mesh.visible=h<.5&&f>.7}}this.spi.update(e,t)}},Bm=new B(0,1,0),Vm=new B(0,0,1),Hm=new va(1,1,1,14),Um=new Ho(1,20,14),Wm=new Bo([[0,-.5],[.72,-.5],[.76,-.3],[.84,0],[.98,.25],[.94,.4],[.62,.52],[0,.56]].map(([e,t])=>new z(e,t)),20),Gm=class{r;mesh;constructor(e,t,n){this.r=n,this.mesh=new U(Hm,t),this.mesh.castShadow=!0,e.add(this.mesh)}set(e,t,n=this.r){let r=new B().subVectors(t,e),i=r.length();this.mesh.position.copy(e).add(t).multiplyScalar(.5),this.mesh.quaternion.setFromUnitVectors(Bm,r.divideScalar(i||1)),this.mesh.scale.set(n,i,n)}},Km=class{w;d;mesh;m=new tn;constructor(e,t,n,r){this.w=n,this.d=r,this.mesh=new U(Wm,t),this.mesh.castShadow=this.mesh.receiveShadow=!0,e.add(this.mesh)}set(e,t,n){let r=new B().subVectors(t,e),i=r.length();r.normalize();let a=n.clone().addScaledVector(r,-n.dot(r)).normalize(),o=new B().crossVectors(a,r);this.mesh.position.copy(e).add(t).multiplyScalar(.5),this.mesh.quaternion.setFromRotationMatrix(this.m.makeBasis(a,r,o)),this.mesh.scale.set(this.w,i,this.d)}},qm=class{mesh;constructor(e,t,n){this.mesh=new U(Um,t),this.mesh.scale.setScalar(n),this.mesh.castShadow=!0,e.add(this.mesh)}set(e){this.mesh.position.copy(e)}},Jm=class{group=new An;thigh;shin;knee;boot;torso;vest;hair;glasses;neck;head;cap;visor;upper;fore;hand;elbow;shoulderBall;hipBall;constructor(e,t,n,r,i=3810840){let a=this.group,o=new W({color:t,roughness:.6}),s=new W({color:2042422,roughness:.7}),c=new W({color:n,roughness:.5}),l=new W({color:14197370,roughness:.75}),u=new W({color:2829099,roughness:.6}),d=new W({color:r,roughness:.6});this.thigh=[new Gm(a,s,.075),new Gm(a,s,.075)],this.shin=[new Gm(a,s,.06),new Gm(a,s,.06)],this.knee=[new qm(a,s,.07),new qm(a,s,.07)],this.boot=[0,1].map(()=>{let e=new U(new ha(.1,.1,.24),u);return e.castShadow=!0,a.add(e),e}),this.hipBall=new qm(a,s,.15),this.torso=new Km(a,o,.2,.125),this.vest=new Km(a,c,.215,.15),this.neck=new Gm(a,l,.05),this.head=new qm(a,l,.105),this.hair=new qm(a,new W({color:i,roughness:.9}),.104),this.glasses=new U(new ga(.022,.1,4,10).rotateZ(Math.PI/2),new ts({color:658704,roughness:.1,clearcoat:1})),a.add(this.glasses),this.cap=new U(new Ho(.116,20,10,0,Math.PI*2,0,Math.PI/2),d),this.visor=new U(new va(.075,.075,.012,18),d),a.add(this.cap,this.visor),this.shoulderBall=[new qm(a,o,.065),new qm(a,o,.065)],this.upper=[new Gm(a,o,.052),new Gm(a,o,.052)],this.fore=[new Gm(a,o,.045),new Gm(a,o,.045)],this.elbow=[new qm(a,o,.05),new qm(a,o,.05)],this.hand=[new qm(a,l,.045),new qm(a,l,.045)],e.add(a)}set visible(e){this.group.visible=e}apply(e){let t=e.across,n=.1,r=new B().subVectors(e.shoulder,e.hip).normalize();for(let i=0;i<2;i++){let a=i===0?-1:1,o=e.hip.clone().addScaledVector(t,a*n),s=e.knee.clone().addScaledVector(t,a*n*1.1),c=e.foot.clone().addScaledVector(t,a*n*1.2);this.thigh[i].set(o,s),this.knee[i].set(s),this.shin[i].set(s,c);let l=this.boot[i];l.position.copy(c).addScaledVector(r,-.02);let u=new B().subVectors(s,o).setY(0).normalize();l.quaternion.setFromUnitVectors(Vm,u.lengthSq()>0?u:Vm);let d=e.shoulder.clone().addScaledVector(t,a*.19),f=i===0?e.handL:e.handR,p=d.clone().lerp(f,.5).addScaledVector(t,a*.08).addScaledVector(r,-.06);this.shoulderBall[i].set(d),this.upper[i].set(d,p),this.elbow[i].set(p),this.fore[i].set(p,f),this.hand[i].set(f)}this.hipBall.set(e.hip);let i=e.hip.clone().lerp(e.shoulder,.55);this.torso.set(e.hip.clone().addScaledVector(r,-.02),e.shoulder.clone().addScaledVector(r,.03),t),this.vest.set(i.clone().addScaledVector(r,-.17),e.shoulder.clone().addScaledVector(r,0),t);let a=e.head.clone().addScaledVector(r,-.08);this.neck.set(e.shoulder,a),this.head.set(e.head),this.cap.position.copy(e.head).addScaledVector(r,.01),this.cap.quaternion.setFromUnitVectors(Bm,r);let o=e.look.clone().addScaledVector(r,-e.look.dot(r)).normalize();this.visor.position.copy(e.head).addScaledVector(r,.03).addScaledVector(o,.13),this.visor.quaternion.setFromUnitVectors(Bm,r),this.visor.position.addScaledVector(o,-.03),this.hair.set(e.head.clone().addScaledVector(o,-.014).addScaledVector(r,-.006)),this.glasses.position.copy(e.head).addScaledVector(r,.012).addScaledVector(o,.088),this.glasses.quaternion.setFromUnitVectors(Vm,o)}},Ym=new va(1,1,1,6);function Xm(e,t,n,r){let i=new U(Ym,r);return i.userData.r=n,Qm(i,e,t),i}var Zm=new B(0,1,0);function Qm(e,t,n){let r=n.clone().sub(t),i=r.length()||.001;e.position.copy(t).add(n).multiplyScalar(.5),e.quaternion.setFromUnitVectors(Zm,r.divideScalar(i)),e.scale.set(e.userData.r,i,e.userData.r)}function $m(e,t,n,r=.7){let i=new Za;for(let t=0;t<=16;t++){let r=t/16,a=5*n*(.2969*Math.sqrt(r)-.126*r-.3516*r*r+.2843*r**3-.1015*r**4);t===0?i.moveTo(-r*e,a*e):i.lineTo(-r*e,a*e)}for(let t=16;t>=0;t--){let r=t/16,a=5*n*(.2969*Math.sqrt(r)-.126*r-.3516*r*r+.2843*r**3-.1015*r**4);i.lineTo(-r*e,-a*e)}let a=new Io(i,{depth:t,bevelEnabled:!1,steps:6});a.rotateX(Math.PI/2);let o=a.attributes.position;for(let n=0;n<o.count;n++){let i=-o.getY(n)/t,a=1-(1-r)*i;o.setX(n,o.getX(n)*a-i*e*.25),o.setZ(n,o.getZ(n)*a)}return a.computeVertexNormals(),a}var eh=(e,t,n)=>new B(e,t,n),th=.52,nh=-2,rh=.5,ih=.75;function ah(){let{bow:e,stern:t}=K.ends,n=K.multihull.hullHalf,r=[],i=[],a=[],o=new V(15856367),s=new V(12831176),c=new V(14833451),l=new V(1519690);for(let a=0;a<=60;a++){let u=a/60,d=Math.max(0,u-.4)/.6,f=Math.max(0,.4-u)/.4,p=n*(1-d**2.3)*(1-.22*f*f)+.012,m=.47+.07*u-.05*d**3,h=-.2*Math.sin(Math.PI*(.1+.84*u))**.7-.03*d;for(let n=0;n<=28;n++){let a=n/28*Math.PI*2,f=Math.cos(a),g=Math.sin(a),_=(m+h)/2+(m-h)/2*Math.sign(g)*Math.abs(g)**(g>0?.55:.85);r.push(t+u*(e-t)-.32*d**2*((_-h)/(m-h)),_,p*Math.sign(f)*Math.abs(f)**.7);let v=g>.82?s:_<-.02?l:_>.27&&_<.33?c:o;i.push(v.r,v.g,v.b)}}for(let e=0;e<60;e++)for(let t=0;t<28;t++){let n=e*29+t,r=n+28+1;a.push(n,r,n+1,r,r+1,n+1)}let u=r.length/3;r.push(t,.18,0),i.push(o.r,o.g,o.b);for(let e=0;e<28;e++)a.push(u,e,e+1);let d=new Ir;return d.setAttribute(`position`,new H(r,3)),d.setAttribute(`color`,new H(i,3)),d.setIndex(a),d.computeVertexNormals(),d}function oh(){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#23282c`,n.fillRect(0,0,128,128);for(let e=0;e<128;e+=8)n.fillStyle=e%16?`#2e353a`:`#1b1f22`,n.fillRect(e,0,4,128),n.fillRect(0,e,128,3);let r=new da(t);return r.colorSpace=ze,r.wrapS=r.wrapT=e,r.repeat.set(5,5),r.anisotropy=8,r}var sh=class{pivots=[];bar;wires;tip=eh(0,0,0);constructor(e){let t=K.multihull.half,n=new ts({vertexColors:!0,roughness:.3,clearcoat:1,clearcoatRoughness:.06,side:2}),r=new W({color:10134441,roughness:.38,metalness:.75}),i=new W({color:2303531,roughness:.35,metalness:.4}),a=new W({color:7173242,roughness:.4,metalness:.8}),o=ah();for(let a of[-1,1]){let s=new U(o,n);s.position.z=a*t,s.castShadow=s.receiveShadow=!0;let c=new U($m(.26,1.3,.11,.85),i);c.position.set(K.keel.x+.15,.35,a*t);let l=new An;l.position.set(K.ends.stern-.08,0,a*t);let u=new U($m(.22,.95,.12,.8),i);u.position.set(.05,.36,0);let d=new U(new ha(.16,.3,.06),i);d.position.set(0,.42,0),l.add(u,d,Xm(eh(0,.55,0),eh(ih,.6,0),.016,r)),this.pivots.push(l),e.add(s,c,l)}for(let[n,i]of[[rh,.055],[nh,.05]]){let a=Xm(eh(n,th,-t),eh(n,th,t),i,r);a.castShadow=!0,e.add(a)}let s=eh(K.stay+K.spi.bowspritLength,.86,0),c=Xm(eh(rh,.5,0),s,.03,i);c.castShadow=!0,e.add(c,Xm(eh(.55,th,0),eh(.55,.82,0),.05,r));for(let n of[-1,1])e.add(Xm(s,eh(K.ends.bow-.5,.46,n*t),.005,a),Xm(eh(2.35,.92,0),eh(K.ends.bow-.55,.46,n*t),.006,a),Xm(eh(rh,.24,0),eh(rh,th,n*t*.8),.007,a));let l=new Vo(2.5,(t-.17)*2,16,16).rotateX(-Math.PI/2),u=l.attributes.position;for(let e=0;e<u.count;e++)u.setY(e,-.05*(1-(u.getX(e)/1.25)**2)*(1-(u.getZ(e)/1.25)**2));l.computeVertexNormals();let d=new U(l,new W({map:oh(),roughness:.9,side:2}));d.position.set(-1.5/2,.54,0),d.receiveShadow=d.castShadow=!0,e.add(d),this.bar=Xm(eh(0,0,0),eh(0,1,0),.015,r),this.wires=[0,1].map(()=>Xm(eh(0,0,0),eh(0,1,0),.005,a)),e.add(this.bar,...this.wires)}update(e,t,n,r){let i=e.rudder,a=K.multihull.half;for(let e of this.pivots)e.rotation.y=i;let o=this.pivots.map(e=>eh(e.position.x+ih*Math.cos(i),.6,e.position.z-ih*Math.sin(i)));Qm(this.bar,o[0],o[1]),this.tip.copy(o[0]).add(o[1]).multiplyScalar(.5);let s=e.crewSide,c=s>=0?1:-1,l=eh(0,0,c),u=eh(0,1,0),d=eh(1,0,0),f=e.controls.hike,p=e.capsized>0,m=p||e.mooring?0:Y(.2,.75,f)*Y(.9,1,Math.abs(s)),h=Math.sin(r*1.3)*.012;[-1.55,-.75].forEach((r,i)=>{let o=t[i];o.visible=i===0||e.crewAboard>1;let g=(e,t,n,r=0)=>e.clone().addScaledVector(l,t).addScaledVector(u,n).addScaledVector(d,r),_,v,y,b,x;if(p)y=eh(r+.9,-.5,-c*(a-.05)),v=g(y,.43,.04),_=g(y,.86,-.06),b=g(_,.48,-.22),x=g(b,.19,-.05);else{let e={hip:eh(r,.6+(.12+h),s*(a-.02))};e.knee=g(e.hip,.4,.02),e.foot=g(e.knee,.06,-.42),e.shoulder=g(e.hip,.12+.25*f,.5),e.head=g(e.shoulder,.05,.2);let t={foot:eh(r,.52,s*(a+.17))},n=1.2,o=1.32-.1*i;t.knee=g(t.foot,.43*Math.sin(n),.43*Math.cos(n)+.03),t.hip=g(t.foot,.86*Math.sin(n),.86*Math.cos(n)+h),t.shoulder=g(t.hip,.52*Math.sin(o),.52*Math.cos(o)+.05),t.head=g(t.shoulder,.17,.12);let c=n=>e[n].lerp(t[n],m);[_,v,y,b,x]=[c(`hip`),c(`knee`),c(`foot`),c(`shoulder`),c(`head`)]}let S=_.clone().lerp(b,.55),C=g(S,-.18,.2,i?.16:-.06),w=p?g(b,.1,.4):g(S,-.12,.16,i?-.12:.2);if(o.apply({hip:_,knee:v,foot:y,shoulder:b,head:x,handL:w,handR:C,look:d.clone().addScaledVector(l,p?.4:-.25),across:d}),this.wires[i].visible=m>.4,Qm(this.wires[i],g(_,0,.14),eh(K.mast.x-.05,.8+K.mast.height*.72,c*.05)),i===0){n.visible=o.visible&&!p;let e=C.clone().sub(this.tip),t=e.length()+.12;e.normalize(),n.position.copy(this.tip).addScaledVector(e,t/2),n.quaternion.setFromUnitVectors(u,e),n.scale.set(.013,t,.013)}})}},ch=(e,t)=>e.stern+t*(e.bow-e.stern),lh=(e,t)=>(t-e.stern)/(e.bow-e.stern);function uh(e){let t=[],n=[],r=[];for(let i of[-1,1]){let a=t.length/3;for(let r=0;r<=64;r++){let a=r/64,o=e.stern+a*(e.bow-e.stern),s=e.halfBeam(a),c=e.sheer(a),l=e.keel(a);for(let r=0;r<=40;r++){let a=r/40*(Math.PI/2),u=l+(c-l)*(1-Math.cos(a))**1.15,d=i*s*Math.sin(a)**.55;t.push(o,u,d);let f=e.paint(u,c);n.push(f.r,f.g,f.b)}}for(let e=0;e<64;e++)for(let t=0;t<40;t++){let n=a+e*41+t,o=n+40+1;i>0?r.push(n,o,n+1,o,o+1,n+1):r.push(n,n+1,o,o,n+1,o+1)}}{let i=e.halfBeam(0),a=e.sheer(0),o=e.keel(0),s=e.well(0),c=[];for(let e=0;e<=36;e++){let t=e/36,n=Math.abs(1-2*t)*(Math.PI/2),r=t<.5?-1:1,s=o+(a-o)*(1-Math.cos(n))**1.15;c.push(new z(r*i*Math.sin(n)**.55,s))}c.push(new z(s,a),new z(s,e.floor),new z(-s,e.floor),new z(-s,a));let l=No.triangulateShape(c,[]),u=t.length/3;for(let r of c){t.push(e.stern,r.y,r.x);let i=e.paint(r.y,a);n.push(i.r,i.g,i.b)}for(let[e,t,n]of l)r.push(u+e,u+t,u+n)}let i=new Ir;return i.setAttribute(`position`,new H(t,3)),i.setAttribute(`color`,new H(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function dh(e){let t=[],n=[];for(let n=0;n<=48;n++){let r=n/48,i=ch(e,r),a=e.halfBeam(r),o=e.sheer(r),s=e.well(r);t.push(i,o,-a,i,o+.015,-s,i,o+.05,0,i,o+.015,s,i,o,a)}for(let t=0;t<48;t++){let r=t*5,i=r+5,a=ch(e,(t+1)/48)<=e.front+.01;for(let e=0;e<4;e++)(!a||e!==1&&e!==2)&&n.push(r+e,r+e+1,i+e,i+e,r+e+1,i+e+1)}let r=new Ir;r.setAttribute(`position`,new H(t,3));let i=[];for(let e=0;e<t.length;e+=3)i.push(t[e]/1.15,t[e+2]/1.15+.5);return r.setAttribute(`uv`,new H(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function fh(e){let t=Math.round(lh(e,e.front)*48),n=[],r=[],i=e=>{let t=n.length/3;for(let t of e)n.push(...t);r.push(t,t+1,t+2,t+2,t+1,t+3)};for(let n=0;n<t;n++){let t=n/48,r=(n+1)/48,a=ch(e,t),o=ch(e,r),s=e.well(t),c=e.well(r),l=e.sheer(t)+.015,u=e.sheer(r)+.015;i([[a,e.floor,-s],[a,e.floor,s],[o,e.floor,-c],[o,e.floor,c]]);for(let t of[-1,1])i([[a,e.floor,t*s],[a,l,t*s],[o,e.floor,t*c],[o,u,t*c]])}let a=t/48,o=ch(e,a),s=e.well(a),c=e.sheer(a)+.05;i([[o,e.floor,-s],[o,c,-s],[o,e.floor,s],[o,c,s]]);let l=new Ir;return l.setAttribute(`position`,new H(n,3)),l.setIndex(r),l.computeVertexNormals(),l}function ph(e){let t=[],n=[],r=e.front,i=e.cabin.fore;for(let n=0;n<=24;n++){let a=n/24,o=r+a*(i-r),s=a**3.2,c=e.cabin.half*(1-.45*s),l=e.sheer(lh(e,o))+0,u=(e.cabin.top-l)*(1-s)+.02;for(let e=0;e<=20;e++){let n=e/20*Math.PI,r=Math.cos(n),i=Math.sin(n);t.push(o,l+u*i**.42,-Math.sign(r)*c*Math.abs(r)**.3*(1-.13*i**.5))}}for(let e=0;e<24;e++)for(let t=0;t<20;t++){let r=e*21+t,i=r+20+1;n.push(r,r+1,i,i,r+1,i+1)}let a=t.length/3;t.push(r,e.floor+.35,0);for(let e=0;e<=20;e++)t.push(t[e*3],t[e*3+1],t[e*3+2]);for(let e=0;e<20;e++)n.push(a,a+2+e,a+1+e);let o=new Ir;return o.setAttribute(`position`,new H(t,3)),o.setIndex(n),o.computeVertexNormals(),o}var mh=(e,t,n)=>new B(e,t,n),hh=e=>{let t=Math.max(0,e-.42)/.58,n=Math.max(0,.42-e)/.42;return 1.9*(1-t**1.95)*(1-.18*n*n)},gh=new V(2047324),_h=new V(15790574),vh=new V(8202786),yh=.66,bh={stern:-5.65,bow:5.95,halfBeam:hh,sheer:e=>1.1+.28*e*e,keel:e=>-.5*Math.sin(Math.PI*(.07+.93*e))**.75+.2*e**8,paint:(e,t)=>e<.06?vh:e>.1&&e<.17||e>t-.08?_h:gh,floor:yh,front:-1.5,well:e=>Math.min(hh(e)-.55,1.15),cabin:{fore:3.7,top:1.74,half:1.2}},xh=e=>lh(bh,e),Sh=mh(-4.05,1.42,0),Ch=.5;function wh(){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);for(let e=0;e<8;e++)n.fillStyle=[`#b08a5c`,`#a88355`,`#b89263`,`#ad8759`][e*3%4],n.fillRect(0,e*16,128,16),n.fillStyle=`#2f2a24`,n.fillRect(0,e*16,128,2);let r=new da(t);return r.colorSpace=ze,r.wrapS=r.wrapT=e,r.anisotropy=8,r}function Th(){let e=[],t=[];for(let t=0;t<=14;t++){let n=t/14,r=.62*Math.sin((1-n)*Math.PI*.5)**.7,i=1.12-.12*n;for(let t=0;t<=24;t++){let a=t/24*Math.PI,o=Math.cos(a);e.push(-1.72+1.05*n,1.66+r*Math.sin(a)**.45,-Math.sign(o)*i*Math.abs(o)**.45)}}for(let e=0;e<14;e++)for(let n=0;n<24;n++){let r=e*25+n,i=r+24+1;t.push(r,r+1,i,i,r+1,i+1)}let n=new Ir;return n.setAttribute(`position`,new H(e,3)),n.setIndex(t),n.computeVertexNormals(),n}var Eh=class{rudder=new An;wheel=new An;constructor(e,t,n,r){let i=(t,n,r=0,i=0,a=0,o=e)=>{let s=new U(t,n);return s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,o.add(s),s},a=new ts({vertexColors:!0,roughness:.28,clearcoat:1,clearcoatRoughness:.05,side:2}),o=new W({color:14014941,roughness:.25,metalness:.9}),s=new ts({color:726043,roughness:.06,clearcoat:1}),c=wh(),l=new W({map:c,roughness:.75});i(uh(bh),a),i(dh(bh),t),i(fh(bh),new W({color:14277848,roughness:.8,side:2})),i(ph(bh),n);for(let e of[-1,1]){for(let[t,n]of[[-.75,1.1],[.55,1.2],[1.75,.8]])i(new bm(n,.2,.03,3,.014),s,t,1.47,e*(t>1.5?1.03:1.09)).rotation.set(-e*.16,t>1.5?e*.07:0,0);for(let t of[-1.2,1.1])i(new bm(.85,.16,.03,3,.014),s,t,.86,e*(hh(xh(t))-.005)).rotation.y=t>0?e*.11:0;let t=.86;i(new bm(1.95,.36,.56,3,.03),n,-2.55,.8400000000000001,e*t),i(new ha(1.9,.02,.5),l,-2.55,1.03,e*t);for(let[t,n]of[[-2.9,1.25],[-1.75,1]]){let a=bh.sheer(xh(t)),s=e*(bh.well(xh(t))+.22);i(new va(.08*n,.1*n,.07,20),r,t,a+.04,s),i(new va(.055*n,.07*n,.15*n,20),o,t,a+.14,s)}i(new ha(2.2,.02,.04),r,.2,bh.sheer(xh(.2))+.04,e*1.42)}i(new ha(3.9000000000000004,.012,.95),l,-6.9/2,.668,0),c.repeat.set(3,1.5),i(new bm(.05,.85,.66,3,.02),new W({color:4861723,roughness:.45}),-1.51,1.22,0);for(let e of[2.35,4.3])i(new bm(.56,.05,.56,3,.02),s,e,e<3?1.71:bh.sheer(xh(e))+.08,0);i(new ha(.06,.05,K.rig.sheet.half*2+.2),r,K.rig.sheet.x,1.76,0);let u=i(Th(),new W({color:2375772,roughness:.95,side:2}));u.receiveShadow=!1;let d=new W({color:12041666,roughness:.35,metalness:.8});for(let t of[-1,1]){let n=[],r=[];for(let i of[-5.5,-4.2,-2.8,-1.4,0,1.4,2.8,4.1,5.1]){let a=bh.sheer(xh(i)),s=t*Math.max(.1,hh(xh(i))-.06);e.add(Xm(mh(i,a,s),mh(i,a+.66,s),.014,o)),n.push(mh(i,a+.33,s)),r.push(mh(i,a+.65,s))}r.push(mh(5.85,bh.sheer(1)+.66,t*.14));for(let t of[n,r])for(let n=1;n<t.length;n++)e.add(Xm(t[n-1],t[n],n===t.length-1||n===1?.013:.006,n===t.length-1||n===1?o:d));e.add(Xm(mh(5.85,bh.sheer(1)+.66,t*.14),mh(5.7,bh.sheer(1),t*.1),.014,o))}e.add(Xm(mh(5.85,bh.sheer(1)+.66,-.14),mh(5.85,bh.sheer(1)+.66,.14),.014,o));let f=new W({color:9278615,roughness:.45,metalness:.7});e.add(Xm(mh(5.45,1.46,0),mh(6.15,1.38,0),.025,f)),i(new ya(.17,.42,4).rotateZ(-Math.PI/2).scale(1,.35,1),f,6.05,1.24,0).rotation.z=.9,i($m(1.55,K.draft-.55,.12,.75),r,K.keel.x+.75,-.4,0),i(new ga(.24,1.6,6,12).rotateZ(Math.PI/2),r,K.keel.x-.15,-K.draft+.2,0),i($m(.58,1.55,.13,.8),r,.15,-.1,0,this.rudder),this.rudder.position.set(K.rudder.x,0,0),i(new va(.075,.13,Sh.y-yh+.1,16),n,Sh.x+.14,(Sh.y+yh)/2,0),i(new bm(.2,.2,.34,3,.04),r,Sh.x+.16,Sh.y+.2,0);let p=new W({color:3812386,roughness:.8});i(new Uo(Ch,.02,10,48).rotateY(Math.PI/2),p,0,0,0,this.wheel);for(let e=0;e<5;e++){let t=e/5*Math.PI*2;this.wheel.add(Xm(mh(0,0,0),mh(0,Math.cos(t)*Ch,Math.sin(t)*Ch),.009,e?o:p))}this.wheel.position.copy(Sh),e.add(this.rudder,this.wheel)}eye(e){return mh(-4.55,2.55,e*.42)}get lead(){return mh(.1,bh.sheer(xh(.1))+.08,1.42)}update(e,t,n){this.rudder.rotation.y=e.rudder,this.wheel.rotation.x=e.rudder*5,t[2].visible=e.crewAboard>2;let r=e.crewSide,i=r>=0?1:-1,a=mh(0,1,0),o=mh(1,0,0),s=mh(0,0,1),c=Math.sin(n*1.3)*.01,l=-e.heel*.6;{let e=mh(-4.72,.73,r*.3),n=(t,n=0)=>mh(e.x+n,e.y+t*Math.cos(l),e.z+t*Math.sin(l)),i=e=>mh(Sh.x-.02,Sh.y+Ch*.55,e*Ch*.83);t[0].apply({hip:n(.86),knee:n(.45,.07),foot:e,shoulder:n(1.38+c,.06),head:n(1.6+c,.09),handL:i(-1),handR:i(1),look:o,across:s})}let u=mh(0,0,i),d=u.clone().negate(),f=e.controls.hike;[-3.15,-2.15].forEach((e,n)=>{let i=mh(e,bh.sheer(xh(e))+.13,r*(bh.well(xh(e))+.12+f*.12)),s=i.clone().addScaledVector(d,.38).addScaledVector(a,.02),l=mh(e+.04,1.11,s.z+d.z*.1),p=.08+f*.3,m=a.clone().multiplyScalar(Math.cos(p)).addScaledVector(u,Math.sin(p)),h=i.clone().addScaledVector(m,.52+c),g=h.clone().addScaledVector(m,.2);t[n+1].apply({hip:i,knee:s,foot:l,shoulder:h,head:g,handL:s.clone().addScaledVector(a,.09).addScaledVector(o,-.12),handR:s.clone().addScaledVector(a,.09).addScaledVector(o,.12),look:o.clone().addScaledVector(d,n?.5:.9),across:o})})}},Dh=-3.75,Oh=4.25,kh=1.25,Ah=.24,jh=e=>{let t=Math.max(0,e-.42)/.58,n=Math.max(0,.42-e)/.42;return 1.25*(1-t**1.9)*(1-.22*n*n)},Mh=e=>.7+.2*e*e,Nh=.4,Ph=-1,Fh=1.02,Ih=e=>Math.min(jh(e)-.4,jh(e)*.6),Lh=new V(15659246),Rh=new V(1519690),zh=new V(14833451),Bh={stern:Dh,bow:Oh,halfBeam:jh,sheer:Mh,keel:e=>-.36*Math.sin(Math.PI*(.06+.94*e))**.75+.16*e**8,paint:(e,t)=>e<.05?Rh:e>.09&&e<.15?zh:e>t-.12&&e<t-.07?Rh:Lh,floor:Nh,front:Ph,well:Ih,cabin:{fore:1.75,top:Fh,half:.74}},Vh=e=>lh(Bh,e),Hh=(e,t,n)=>new B(e,t,n);function Uh(){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#e6e7e2`,n.fillRect(0,0,256,256),n.fillStyle=`#c6ccca`,n.beginPath(),n.roundRect(8,8,240,240,26),n.fill();for(let e=0;e<5200;e++)n.fillStyle=e%2?`rgba(255,255,255,0.16)`:`rgba(40,55,60,0.10)`,n.fillRect(12+Math.random()*232,12+Math.random()*232,1.6,1.6);let r=new da(t);return r.colorSpace=ze,r.wrapS=r.wrapT=e,r.anisotropy=8,r}var Wh=class{root=new An;body=new An;rudderPivot=new An;boomPivot=new An;bowsprit;windex=new An;navLights=new An;sails;cat;big;crew;extension;ropes;car;boomAngle=0;boomRate=0;constructor(e){let t=new ts({vertexColors:!0,roughness:.32,clearcoat:1,clearcoatRoughness:.06,side:2}),n=new W({color:16777215,map:Uh(),roughness:.82,side:2}),r=new ts({color:15001315,roughness:.4,clearcoat:.5,clearcoatRoughness:.2}),i=new W({color:1777444,roughness:.4,metalness:.2}),a=new W({color:11449786,roughness:.38,metalness:.75}),o=new W({color:2303531,roughness:.35,metalness:.4});K.multihull?this.cat=new sh(this.body):K.id===`cruiser`?this.big=new Eh(this.body,n,r,i):this.buildMono(t,n,r,i),this.buildRig(i,a,o),this.sails=new zm(this.body,this.boomPivot),this.body.rotation.order=`YZX`,this.root.add(this.body),e.add(this.root)}dispose(){this.root.removeFromParent(),this.root.traverse(e=>{let t=e;t.geometry?.dispose();for(let e of t.material?[t.material].flat():[])e.map?.dispose(),e.dispose()})}buildMono(e,t,n,r){let i=new U(uh(Bh),e);i.castShadow=i.receiveShadow=!0;let a=new U(dh(Bh),t);a.receiveShadow=a.castShadow=!0,this.body.add(i,a);let o=new U(fh(Bh),new W({color:12173245,roughness:.9,side:2}));o.receiveShadow=!0;let s=new U(ph(Bh),n);s.castShadow=s.receiveShadow=!0;let c=new U(new bm(.05,.42,.56,3,.02),new W({color:4861723,roughness:.45}));c.position.set(-1.01,.64,0);let l=new U(new bm(.75,.045,.64,3,.02),n);l.position.set(-.6,1.04,0);let u=new U(new bm(.5,.05,.5,3,.02),new ts({color:924194,roughness:.08,clearcoat:1}));u.position.set(2.05,Mh(Vh(2.05))+.07,0),this.body.add(l,u);let d=new ts({color:726043,roughness:.06,clearcoat:1}),f=new U(new bm(.95,.1,.03,3,.014),d);f.position.set(-.1,.87,.625),f.rotation.x=-.3;let p=f.clone();p.position.z=-.625,p.rotation.x=.3,this.addDeckGear(r),this.body.add(o,s,c,f,p);let m=new W({color:14014941,roughness:.25,metalness:.9}),h=new W({color:12041666,roughness:.35,metalness:.8}),g=[-3.55,-2.6,-1.6,-.6,.4,1.4,2.4,3.3];for(let e of[-1,1]){let t=[],n=[];for(let r of g){let i=Vh(r),a=e*(jh(i)-.05),o=Mh(i),s=new U(new va(.013,.015,.62,6),m);s.position.set(r,o+.31,a),this.body.add(s),t.push(new B(r,o+.3,a)),n.push(new B(r,o+.6,a))}n.push(new B(3.95,Mh(1)+.6,e*.12));for(let e of[t,n])for(let t=1;t<e.length;t++)this.body.add(Xm(e[t-1],e[t],.006,h))}let _=new U(new Uo(.2,.014,6,16,Math.PI),m);_.rotation.set(0,Math.PI/2,0),_.position.set(3.93,Mh(1)+.5,0),_.scale.set(1,.6,1),this.body.add(_);let v=new U($m(.75,K.draft-.35,.12,.75),r);v.position.set(K.keel.x+.35,-.3,0);let y=new U(new ga(.17,.9,6,12),r);y.rotation.z=Math.PI/2,y.position.set(K.keel.x-.15,-K.draft+.12,0),this.body.add(v,y);let b=new U($m(.36,1.25,.12,.8),r);b.position.set(.1,.3,0),this.rudderPivot.add(b),this.rudderPivot.position.set(-3.6,0,0);let x=new W({color:10119738,roughness:.45}),S=new va(.022,.034,kh,10);S.translate(0,kh/2,0);let C=new U(S,x);C.rotation.z=-(Math.PI/2-Ah),C.position.set(.12,.46,0),C.castShadow=!0;let w=new U(new va(.035,.035,.2,8),r);w.position.set(.12,Nh,0),this.rudderPivot.add(C,w),this.body.add(this.rudderPivot)}buildRig(e,t,n){let r=K.multihull,i=!!this.big,a=K.mast.height,o=new U(i?new va(.07,.1,a,16):new va(.042,.07,a,16),t);o.position.set(Sd,K.rig.deck+a/2,0),o.scale.x=1.35,o.castShadow=!0;let s=new U(new ha(.06,.04,r?.7:i?2.3:1.5),t),c=K.rig.deck+a*(r?.42:6.2/11.3),l=r?.35:i?1.15:.75;s.position.set(Sd-.1,c,0),this.body.add(o,s);let u=new U(new bm(.13,K.main.foot+.2,.085,3,.035),t);u.rotation.z=Math.PI/2,u.position.set(-(K.main.foot+.2)/2,0,0),u.castShadow=!0,this.boomPivot.add(u),this.boomPivot.position.set(Sd,K.rig.deck+K.boomHeight,0),this.body.add(this.boomPivot),this.bowsprit=new U(new va(.035,.04,K.spi.bowspritLength+.6,8),n),this.bowsprit.rotation.z=Math.PI/2,this.bowsprit.visible=!r,this.body.add(this.bowsprit);let d=new W({color:7173242,roughness:.4,metalness:.8}),f=new B(Sd,K.rig.deck+a,0),p=new B(Sd,K.rig.deck+a*.86,0),m=new B(Sd,K.rig.deck+a*.78,0),h=r?[[new B(2.35,.92,0),new B(Sd,K.rig.deck+a*.8,0)]]:[[new B(K.stay-.15,K.rig.tack-.05,0),p],[new B(K.ends.stern+.05,K.freeboard-.03,0),f]];for(let e of[-1,1]){let t=new B(Sd-.1,c,e*l);r?h.push([new B(Sd-.75,.5,e*r.half),m],[new B(Sd,K.rig.deck+.7,0),t],[t,m]):h.push([new B(Sd-.2,i?1.22:.82,e*(i?1.68:1.15)),t],[t,f])}for(let[e,t]of h)this.body.add(Xm(e,t,.007,d));let g=new U(new ya(.06,.55,6),new W({color:16726815,emissive:5574912}));g.rotation.z=Math.PI/2,g.position.x=.25;let _=new U(new ha(.3,.2,.01),new W({color:16777215}));_.position.x=-.15,this.windex.add(g,_),this.windex.position.set(Sd,K.rig.deck+a+.25,0),this.body.add(this.windex);let v=r?[K.ends.bow-.7,.62,r.half]:[K.ends.bow-.45,K.rig.tack+.55,.2];for(let[e,t,n,i]of[[v[0],v[1],-v[2],16722458],[...v,1965930],[r?-2:K.ends.stern+.05,r?.75:K.freeboard+.6,0,16777215]]){let r=am(i,.013,1.6);r.position.set(e,t,n),this.navLights.add(r)}this.navLights.visible=!1,this.body.add(this.navLights);let y=[[1849950,14239787,15921126,5913120],[15328988,14239787,1849950,1906195],[2831160,14722342,14239787,10119989]];this.crew=y.slice(0,K.crew.count).map(([e,t,n,r])=>new Jm(this.body,e,t,n,r)),this.extension=new U(new va(1,1,1,6),new W({color:2236962,roughness:.4})),this.extension.castShadow=!0,this.body.add(this.extension);let b=e=>new W({color:e,roughness:.9}),x=(e,t)=>{let n=Xm(Hh(0,0,0),Hh(0,1,0),t,b(e));return this.body.add(n),n};this.ropes={main:[x(15262936,.009),x(15262936,.009)],vang:x(3108277,.012),jib:x(14172463,.009)},this.car=new U(new bm(.12,.07,.1,2,.015),e),this.body.add(this.car)}addDeckGear(e){let t=new W({color:12896974,roughness:.22,metalness:.95});for(let n of[-1,1]){let r=n*(Ih(Vh(-1.35))+.16),i=Mh(Vh(-1.35)),a=new U(new va(.075,.09,.06,20),e);a.position.set(-1.35,i+.04,r);let o=new U(new va(.05,.062,.12,20),t);o.position.set(-1.35,i+.12,r);let s=new U(new va(.066,.055,.03,20),t);s.position.set(-1.35,i+.19,r);for(let e of[a,o,s])e.castShadow=!0,this.body.add(e);let c=new U(new ha(.9,.02,.035),e);c.position.set(.35,Mh(Vh(.35))+.025,n*.82),this.body.add(c);let l=new U(new bm(.16,.03,.03,2,.012),t);l.position.set(3.35,Mh(Vh(3.35))+.05,n*.26),this.body.add(l)}let n=new U(new ha(.05,.04,K.rig.sheet.half*2+.2),e);n.position.set(K.rig.sheet.x,.45,0),this.body.add(n)}helmPosition(){return this.body.localToWorld(this.big?this.big.eye(this.helmSide):this.cat?new B(-2,1.5,this.helmSide*1.75):new B(-2.7,1.95,this.helmSide*.4))}helmSide=1;trimPoint(e,t){let n=this.big?1.4:1;return this.body.localToWorld(new B((2.5+1.7*t)*n,(4.4+1.9*t)*n,e*(.4+1.1*t)*n))}set helmView(e){this.crew[0].visible=!e}updateCrew(e,t){let n=e.crewSide,r=n>=0?1:-1;this.helmSide=n;let i=e.controls.hike;if(this.big)return this.extension.visible=!1,this.big.update(e,this.crew,t);if(this.cat)return this.cat.update(e,this.crew,this.extension,t);this.crew[2].visible=e.crewAboard>2;let a=(e,t,n)=>new B(e,t,n),o=a(0,1,0),s=a(1,0,0),c=a(0,0,r),l=s.clone(),u=Math.sin(t*1.3)*.01;[-1.45,-.45].forEach((e,t)=>{let r=Vh(e),d=jh(r)-.06,f=.15+i*.8+(t===1?.05:0),p=n*(d-(1-i)*.15),m=a(e,Mh(r)+.12,p),h=Math.abs(n)<.95,g=h?m.clone().addScaledVector(c,.3).addScaledVector(o,.1):m.clone().addScaledVector(c,.36).addScaledVector(o,-.02),_=h?g.clone().addScaledVector(o,-.4):g.clone().addScaledVector(c,.1).addScaledVector(o,-.44),v=o.clone().multiplyScalar(Math.cos(f)).addScaledVector(c,Math.sin(f)),y=m.clone().addScaledVector(v,.52+u),b=y.clone().addScaledVector(v,.2),x=g.clone().addScaledVector(o,.08).addScaledVector(s,-.12),S=g.clone().addScaledVector(o,.08).addScaledVector(s,.12);this.crew[t+1].apply({hip:m,knee:g,foot:_,shoulder:y,head:b,handL:x,handR:S,look:c.clone().addScaledVector(s,.6),across:l})});{let t=-2.05,r=Vh(t),l=n*(jh(r)-.14),d=a(t,Mh(r)+.12,l),f=c.clone().negate(),p=d.clone().addScaledVector(f,.4).addScaledVector(s,.08).addScaledVector(o,.06),m=a(p.x+.05,.46,p.z+f.z*.08),h=.1+i*.4,g=o.clone().multiplyScalar(Math.cos(h)).addScaledVector(c,Math.sin(h)),_=d.clone().addScaledVector(g,.52+u),v=_.clone().addScaledVector(g,.2),y=e.rudder,b=this.rudderPivot.position,x=a(.12+kh*Math.cos(Ah),.46+kh*Math.sin(Ah),0),S=a(b.x+x.x*Math.cos(y),x.y,-x.x*Math.sin(y)),C=d.clone().addScaledVector(f,.28).addScaledVector(o,.3).addScaledVector(s,.05),w=p.clone().addScaledVector(o,.1);this.crew[0].apply({hip:d,knee:p,foot:m,shoulder:_,head:v,handL:w,handR:C,look:s.clone().addScaledVector(f,.5),across:s.clone()});let T=new B().subVectors(C,S),E=T.length()+.12;T.normalize(),this.extension.position.copy(S).addScaledVector(T,E/2),this.extension.quaternion.setFromUnitVectors(a(0,1,0),T),this.extension.scale.set(.014,E,.014)}}update(e,t,n){let r=this.body,i=K.multihull?Math.abs(Math.sin(t.heel))*K.multihull.half*.9:0;r.position.set(t.e,t.heave+i,-t.n),r.rotation.set(t.heel,Math.PI/2-t.heading,t.pitch),r.updateMatrixWorld(),this.rudderPivot.rotation.y=t.rudder;let a=t.aero,o=$d(t.controls),s=t.side*Math.min(a.main.angle||0,o),c=2*Math.sqrt(30)*.55;this.boomRate+=((s-this.boomAngle)*30-this.boomRate*c)*e,this.boomAngle+=this.boomRate*e,this.boomPivot.rotation.y=this.boomAngle;let l=J(t.controls.spiHoist*3,0,1)*K.spi.bowspritLength,u=K.spi.bowspritLength+.6;this.bowsprit.position.set(K.stay-.6+l-u/2+.6,K.rig.tack,0),this.windex.rotation.y=-a.awa;let d=Math.cos(this.boomAngle),f=Math.sin(this.boomAngle),p=this.boomPivot.position,m=(e,t=-.06)=>Hh(p.x-d*e,p.y+t,f*e),h=t.side*J((t.controls.traveller-.5)*2,-1,1)*K.rig.sheet.half,g=K.rig.sheet.y,_=K.rig.sheet.x;this.car.position.set(_,g+.1,h);let v=m(p.x-_);Qm(this.ropes.main[0],Hh(_+.04,g+.13,h),v.clone().add(Hh(.03,0,0))),Qm(this.ropes.main[1],Hh(_-.04,g+.13,h),v.clone().add(Hh(-.03,0,0))),Qm(this.ropes.vang,Hh(Sd-.1,K.rig.deck+.12,0),m(1)),this.updateCrew(t,n),this.sails.update(e,t,n,this.boomAngle);let y=this.big?this.big.lead:this.cat?Hh(.45,.62,.75):Hh(-.05,Mh(Vh(-.05))+.05,jh(Vh(-.05))-.38);y.z*=t.side,this.ropes.jib.visible=t.controls.spiHoist<.5&&t.controls.jibHoist>.04,Qm(this.ropes.jib,this.sails.jibClew,y)}},Gh=512,Kh=64,qh=class{height;sprite;g;tex;shown=``;constructor(e,t=!1){this.height=e;let n=document.createElement(`canvas`);n.width=Gh,n.height=Kh,this.g=n.getContext(`2d`),this.tex=new da(n),this.tex.colorSpace=ze,this.sprite=new si(new qr({map:this.tex,toneMapped:!1,fog:!1,depthWrite:!1,sizeAttenuation:!t})),this.sprite.center.set(.5,0),this.sprite.renderOrder=6}update(e,t){if(this.shown===e+t)return;this.shown=e+t;let n=this.g;n.clearRect(0,0,Gh,Kh),n.font=`600 34px "Avenir Next", "Segoe UI", system-ui, sans-serif`;let r=Math.min(508,n.measureText(e).width+44);n.fillStyle=t?`#ff7a4a`:`rgba(13, 31, 44, 0.85)`,n.beginPath(),n.roundRect((Gh-r)/2,2,r,60,18),n.fill(),n.fillStyle=t?`#14222c`:`#f0eee6`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,Gh/2,33,468),this.tex.needsUpdate=!0,this.sprite.scale.set(this.height*Gh/Kh,this.height,1)}dispose(){this.sprite.removeFromParent(),this.tex.dispose(),this.sprite.material.dispose()}},Jh=13112861,Yh=752187,Xh=1382426,Zh=16103168,Qh=15921386,$h=(e,t,n,r=.35)=>i=>{let a=i%n;return a<e*t&&a%t<r},eg={port:{bands:[Jh],top:[`can`],light:16722458,on:$h(1,4,4,.8),name:`Bouée bâbord`,advice:`<b>Bouée rouge, cylindrique</b> : laisse-la à <b>bâbord</b> (à ta gauche) en entrant au port, à droite en sortant.`},starboard:{bands:[Yh],top:[`cone`],light:1965930,on:$h(1,4,4,.8),name:`Bouée tribord`,advice:`<b>Bouée verte, conique</b> : laisse-la à <b>tribord</b> (à ta droite) en entrant au port, à gauche en sortant.`},north:{bands:[Zh,Xh],top:[`up`,`up`],light:16777215,on:$h(1,.7,.7,.3),name:`Cardinale nord`,advice:`<b>Cardinale nord</b> (deux cônes vers le haut, noir sur jaune) : le danger est au sud. Passe <b>au nord</b> de la bouée.`},south:{bands:[Xh,Zh],top:[`down`,`down`],light:16777215,on:e=>{let t=e%10;return t<4.2&&t%.7<.3||t>4.6&&t<6.6},name:`Cardinale sud`,advice:`<b>Cardinale sud</b> (deux cônes vers le bas, jaune sur noir) : le danger est au nord. Passe <b>au sud</b> de la bouée.`},east:{bands:[Xh,Zh,Xh],top:[`down`,`up`],light:16777215,on:$h(3,.7,5,.3),name:`Cardinale est`,advice:`<b>Cardinale est</b> (cônes opposés par la base, noir-jaune-noir) : le danger est à l'ouest. Passe <b>à l'est</b> de la bouée.`},west:{bands:[Zh,Xh,Zh],top:[`up`,`down`],light:16777215,on:$h(9,.7,10,.3),name:`Cardinale ouest`,advice:`<b>Cardinale ouest</b> (cônes opposés par la pointe, jaune-noir-jaune) : le danger est à l'est. Passe <b>à l'ouest</b> de la bouée.`},danger:{bands:[Xh,Jh,Xh],top:[`balls`],light:16777215,on:$h(2,1,5),name:`Danger isolé`,advice:`<b>Danger isolé</b> (deux boules noires) : la roche est juste sous la marque. L'eau est saine <b>tout autour</b>, garde tes distances.`},safe:{bands:[Jh,Qh],top:[`ball`],light:16777215,on:e=>e%4<2,name:`Eaux saines`,advice:`<b>Eaux saines</b> (rayée rouge et blanc) : elle annonce l'entrée du chenal. Tu peux passer <b>des deux côtés</b>.`},special:{bands:[Zh],top:[`cross`],light:16761370,on:$h(1,5,5),name:`Marque spéciale`,advice:`<b>Marque spéciale</b> (jaune, croix) : elle délimite une zone particulière, ici un mouillage. Ce n'est pas un danger.`}},tg=new Map,ng=(e,t=.5)=>{let n=`${e}-${t}`;return tg.has(n)||tg.set(n,new W({color:e,roughness:t,emissive:e,emissiveIntensity:.12})),tg.get(n)};function rg(e,t){let n=eg[e],r=new An,i=(e,t,n,i=0,a=.5)=>{let o=new U(e,ng(t,a));return o.position.set(i,n,0),o.castShadow=o.receiveShadow=!0,r.add(o),o},a=(e,t,n)=>new va(t,e,n,24),o=t?8.2:4.3;if(t){i(a(2.5,2.1,2.4),7828330,.2,0,.95);let e=n.bands.length,t=5.6;n.bands.forEach((n,r)=>i(a(1.9-.7*r/e,1.9-.7*(r+1)/e,t/e),n,1.4+t/e*(r+.5),0,.75)),i(a(1.35,1.35,.18),4935504,7.1)}else{let t=n.bands[0];if(i(a(1.15,1.2,.95),t,.12),i(new Uo(1.19,.07,8,28).rotateX(Math.PI/2),2304043,.5),e===`port`)i(a(.95,.95,2.1),Jh,1.6);else if(e===`starboard`)i(a(1.02,.32,2.7),Yh,1.9);else if(e===`safe`)for(let e=0;e<8;e++)i(new va(.4,.78,3,6,1,!1,e*Math.PI/4,Math.PI/4),e%2?Qh:Jh,2.05);else{let e=n.bands.length;n.bands.forEach((t,n)=>i(a(.78-.42*n/e,.78-.42*(n+1)/e,3/e),t,.58+3/e*(n+.5)))}for(let e of[-.95,.95])i(new Uo(.13,.03,6,14),4936278,.68,e)}i(a(.05,.05,2.6),3817539,o);let s=(e,t,n)=>i(new ya(.42,.72,20),n,e).rotation.x=t?Math.PI:0,c=o+.45;for(let e of n.top){if(e===`up`||e===`down`)s(c,e===`down`,Xh);else if(e===`cone`)s(c,!1,Yh);else if(e===`can`)i(a(.36,.36,.7),Jh,c);else if(e===`ball`)i(new Ho(.4,20,14),Jh,c);else if(e===`balls`)i(new Ho(.38,20,14),Xh,c),i(new Ho(.38,20,14),Xh,c+.92);else for(let e of[-1,1])i(new ha(.16,1,.16),Zh,c).rotation.z=e*Math.PI/4;c+=.86}let l=new U(new Ho(.17,12,8),new mi({color:new V(n.light).multiplyScalar(14)}));return l.name=`lamp`,l.position.set(.3,o-.35,0),l.visible=!1,l.add(am(n.light,.032)),r.add(l),t||r.scale.setScalar(1.15),r}var ig={buoy:16734738,pin:16761856,committee:16777215,target:1226092,pot:14162784},ag=(e,t=.5)=>new W({color:e,roughness:t});function og(){let e=new An,t=[[0,-.5],[.72,-.25],[.94,.25],[1,1.15]],n=[],r=[];for(let e of[-1,1]){let i=n.length/3;for(let r=0;r<=24;r++){let i=r/24,a=1.55*(1-(Math.max(0,i-.35)/.65)**2.4);for(let[r,o]of t)n.push(-4.5+9*i+(o>0?i*o*.35:0),o+(o>0?.55*i*i:.45*i**4),e*r*a)}for(let t=0;t<24;t++)for(let n=0;n<3;n++){let a=i+t*4+n,o=a+4;e>0?r.push(a,o,a+1,o,o+1,a+1):r.push(a,a+1,o,o,a+1,o+1)}}for(let e=0;e<24;e++){let t=e*4+3,n=100+t;r.push(t,n,t+4,n,n+4,t+4)}for(let e=0;e<3;e++)r.push(e,100+e,e+1,100+e,100+e+1,e+1);let i=new Ir;i.setAttribute(`position`,new H(n,3)),i.setIndex(r);let a=i.toNonIndexed();a.computeVertexNormals();let o=new U(a,new ts({color:1849950,roughness:.3,clearcoat:.8,side:2})),s=new U(new bm(3.4,1.5,2.3,4,.18),ag(15658986,.4));s.position.set(.3,1.95,0);let c=new U(new bm(3.46,.6,2.36,4,.12),new ts({color:792093,roughness:.06,clearcoat:1}));c.position.set(.3,2.2,0);let l=new U(new bm(3.9,.12,2.5,3,.05),ag(15658986,.4));l.position.set(.2,2.75,0);let u=new U(new va(.035,.05,4.4,8),ag(12173251,.3));return u.position.set(-.8,4.9,0),e.add(o,s,c,l,u,sg(1.5,1,15228972,-.8,6.5)),e}function sg(e,t,n,r,i){let a=new Vo(e,t,10,2);a.translate(e/2,0,0);let o=new An;o.position.set(r,i,0),o.name=`flag`;let s=new U(a,new W({color:n,side:2,roughness:.8}));return s.userData.w=e,o.add(s),o}function cg(e){if(e===`committee`){let e=og();return e.traverse(e=>e.castShadow=e.receiveShadow=!0),e}if(e===`mob`)return ug();if(e===`mooring`)return lg();let t=new An,n=new ts({color:ig[e],roughness:.42,clearcoat:.35,clearcoatRoughness:.35,emissive:ig[e],emissiveIntensity:.07});if(e===`pot`){let e=new U(new Ho(.34,20,14),n);e.scale.y=.85;let r=new U(new va(.022,.022,2.2,6),ag(3817282));r.position.y=.9,t.add(e,r,sg(.5,.34,1448219,0,1.8))}else{let e=2.3,r=.78,i=new U(new Bo([[0,-.45],[r*.8,-.45],[r*.97,-.32],[r,-.1],[r*1.02,e*.45],[r,1.9999999999999998],[r*.93,2.1999999999999997],[r*.72,e],[0,2.34]].map(([e,t])=>new z(e,t)),36),n),a=new U(new va(r*1.025,r*1.025,.42,36,1,!0),ag(16052970,.5));a.position.y=e*.52,t.add(i,a);for(let e of[.16,1.88]){let n=new U(new Uo(r*1.01,.022,6,36),ag(2238508,.8));n.rotation.x=Math.PI/2,n.position.y=e,t.add(n)}}return t.traverse(e=>e.castShadow=e.receiveShadow=!0),t}function lg(){let e=new An,t=new U(new Ho(.62,28,20),ag(16052970,.45));t.scale.y=.82,t.position.y=.16;let n=new U(new va(.625,.625,.16,28,1,!0),ag(2385320,.5));n.position.y=.17;let r=new U(new Uo(.12,.028,8,20),ag(8226442,.35));return r.position.y=.76,e.add(t,n,r),e.traverse(e=>e.castShadow=e.receiveShadow=!0),e}function ug(){let e=new An,t=(e,t,n)=>new B(e,t,n);new Jm(e,2831160,16738842,14239787,10119989).apply({hip:t(-.35,-.42,0),knee:t(-.6,-.75,0),foot:t(-.95,-.95,0),shoulder:t(0,.02,0),head:t(.05,.24,0),handL:t(.12,.75,-.42),handR:t(.5,.06,.3),look:t(1,.1,0),across:t(0,0,1)});let n=new U(new Uo(.34,.12,12,28,Math.PI*1.6),ag(16765471,.55));n.rotation.x=-Math.PI/2,n.position.set(.72,.04,.35);let r=new U(new va(.025,.025,3.4,8),ag(16052970));r.position.set(1.3,1.2,.7);let i=new U(new Ho(.17,16,12),ag(16734738));i.position.set(1.3,.05,.7);let a=sg(.75,.5,16756736,1.3,2.6);return a.position.z=.7,e.add(n,r,i,a),e.traverse(e=>e.castShadow=!0),e}var dg=class{group=new An;aids=new An;marks=[];lines=[];labels=new Map;labelLayer;headset=!1;tags=new Map;laylines;showLaylines=!1;lights=!1;constructor(e,t){e.add(this.group,this.aids),this.labelLayer=t,this.laylines=new na(new Ir,new is({color:16777215,dashSize:8,gapSize:6,transparent:!0,opacity:.7})),this.laylines.frustumCulled=!1,this.aids.add(this.laylines)}clear(){for(let e of this.marks)this.group.remove(e.obj);for(let e of this.lines)this.aids.remove(e);this.marks=[],this.lines=[];for(let e of this.labels.values())e.remove();this.labels.clear();for(let e of this.tags.values())e.dispose();this.tags.clear()}add(e,t,n,r,i){return this.place(e,t,n,r,cg(r),i)}addObject(e,t,n,r,i,a){return this.place(e,t,n,r,i,a)}addNav(e,t){let n=this.place(e.id,e.e,e.n,e.kind,rg(e.kind,!!e.fixed),eg[e.kind].name);return n.labelRange=170,n.phase=(e.e*.37+e.n*.11)%7,e.fixed&&(n.base=t),n}removeAll(e){this.marks=this.marks.filter(t=>!t.id.startsWith(e)||(this.group.remove(t.obj),this.labels.get(t.id)?.remove(),this.labels.delete(t.id),this.tags.get(t.id)?.dispose(),this.tags.delete(t.id),!1))}place(e,t,n,r,i,a){i.position.set(t,0,-n),this.group.add(i);let o={id:e,e:t,n,kind:r,label:a,obj:i};if(this.marks.push(o),a){let t=document.createElement(`div`);t.className=`mark-label`,t.innerHTML=`<b></b><span></span>`,t.firstElementChild.textContent=a,this.labelLayer.appendChild(t),this.labels.set(e,t)}return o}get(e){return this.marks.find(t=>t.id===e)}addLine(e,t,n=16777215){let r=new Qi(new Ir().setFromPoints([new B(e.e,.3,-e.n),new B(t.e,.3,-t.n)]),new is({color:n,dashSize:3,gapSize:2}));r.computeLineDistances(),this.aids.add(r),this.lines.push(r)}setLaylines(e,t,n){let r=this.showLaylines&&!!e;if(this.laylines.visible=r,!r||!e)return;let i=[];for(let r of[-1,1]){let a=(t+180+r*n)*Math.PI/180;i.push(new B(e.e,.4,-e.n),new B(e.e+Math.sin(a)*900,.4,-(e.n+Math.cos(a)*900)))}this.laylines.geometry.setFromPoints(i),this.laylines.computeLineDistances()}update(e,t,n,r,i,a,o){let s=new B;for(let c of this.marks){let l=e.sample(c.e,c.n),u=c.kind===`committee`;c.obj.position.set(c.e,l.h*(u?.7:1),-c.n);let d=t.current(c.e,c.n),f=c.kind===`gate`?.12:u?.3:.6,p=-l.sy*f-(u?0:d.vy*.08),m=-l.sx*f+(u?0:d.vx*.08);if(c.phase!==void 0){let e=c.obj.getObjectByName(`lamp`);e&&(e.visible=this.lights&&eg[c.kind].on(n+20+c.phase))}let h=i.sample(c.e,c.n,5);u?c.obj.rotation.set(p,Math.atan2(-h.vy,-h.vx)+Math.sin(n*.05)*.15,m,`XZY`):c.base===void 0?c.obj.rotation.set(p,0,m):c.obj.position.y=c.base-t.height(),c.obj.children.forEach(e=>{if(e.name!==`flag`)return;e.rotation.y=Math.atan2(h.vy,h.vx)-c.obj.rotation.y;let t=e.children[0],r=t.geometry.attributes.position,i=t.userData.w;for(let e=0;e<r.count;e++){let t=r.getX(e)/i;r.setZ(e,Math.sin(t*7-n*(4+h.speed))*.13*i*t)}r.needsUpdate=!0,t.geometry.computeVertexNormals()});let g=this.labels.get(c.id);if(!g)continue;let _=Math.hypot(c.e-a.e,c.n-a.n),v=this.tags.get(c.id);if(v&&(v.sprite.visible=!1),c.labelRange&&_>c.labelRange){g.style.display=`none`;continue}let y=`${_<1e3?Math.round(_/5)*5:(_/1e3).toFixed(1).replace(`.`,`,`)} ${_<1e3?`m`:`km`}`,b=g.lastElementChild;b.textContent!==y&&(b.textContent=y),s.set(c.e,c.obj.position.y+(u?7.6:c.kind===`gate`?21.5:c.base===void 0?c.phase===void 0?3.4:7.8:11),-c.n);let x=!!o&&Math.abs(o.e-c.e)<1&&Math.abs(o.n-c.n)<1;if(this.headset){g.style.display=`none`,v||(this.tags.set(c.id,v=new qh(.04,!0)),this.aids.add(v.sprite)),v.update(`${c.label} · ${y}`,x),v.sprite.position.copy(s),v.sprite.visible=!0;continue}s.project(r);let S=s.z>1,C=S?-s.x:s.x,w=S?-1:s.y,T=S||Math.abs(C)>.94||Math.abs(w)>.92;g.classList.toggle(`active`,x),g.classList.toggle(`edge`,T),g.style.display=T&&!x?`none`:`flex`,T&&(S&&(C=C>=0?1:-1),C=Math.max(-.98,Math.min(.98,C)),w=Math.max(-.1,Math.min(.5,w)),g.dataset.dir=C<0?`left`:`right`),g.style.transform=`translate(${(C+1)/2*innerWidth}px, ${(1-w)/2*innerHeight}px) translate(${T?C<0?`0`:`-100%`:`-50%`}, -100%)`}}},fg={helmLeft:`ArrowLeft`,helmRight:`ArrowRight`,mainIn:`KeyW`,mainOut:`KeyS`,travWind:`KeyQ`,travLee:`KeyE`,vangOn:`KeyR`,vangOff:`KeyF`,cunnOn:`KeyT`,cunnOff:`KeyG`,backOn:`KeyY`,backOff:`KeyH`,jibIn:`ArrowUp`,jibOut:`ArrowDown`,spiIn:`KeyI`,spiOut:`KeyK`,hikeOn:`KeyZ`,hikeOff:`KeyX`,spiToggle:`Space`,reefIn:`Digit1`,reefOut:`Digit2`,jibSmaller:`Digit3`,jibBigger:`Digit4`,autoTrim:`KeyA`,camera:`KeyC`,laylines:`KeyL`,windViz:`KeyV`,coach:`KeyN`,mute:`KeyU`,hud:`KeyB`,weather:`KeyO`,chart:`KeyP`,tow:`KeyJ`,mob:`KeyM`,debrief:`KeyD`,moor:`Digit5`,missions:`Digit9`,sails:`Digit6`,chainIn:`Digit7`,chainOut:`Digit8`,pause:`Escape`,help:`F1`},pg={ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`,Space:`Espace`,Escape:`Échap`,F1:`F1`,Digit1:`1`,Digit2:`2`,Digit3:`3`,Digit4:`4`,Digit5:`5`,Digit6:`6`,Digit7:`7`,Digit8:`8`},mg={KeyQ:`A`,KeyA:`Q`,KeyW:`Z`,KeyZ:`W`,Semicolon:`M`,KeyM:`,`},hg=new Map,gg=null,_g=!1;async function vg(){_g=(navigator.languages??[navigator.language]).map(e=>e.toLowerCase()).some(e=>e===`fr`||e.startsWith(`fr-`)&&!e.startsWith(`fr-ch`)&&!e.startsWith(`fr-ca`));try{let e=navigator.keyboard;e?.getLayoutMap&&(gg=await e.getLayoutMap())}catch{gg=null}}var yg=null;function bg(e,t=!1){if(!t&&yg?.[e])return yg[e];let n=fg[e];if(pg[n])return pg[n];let r=hg.get(n)??gg?.get(n)??(_g?mg[n]:void 0);return r?r.toUpperCase():n.replace(`Key`,``)}var X=e=>`<kbd data-act="${e}">${bg(e)}</kbd>`,xg=e=>`<kbd data-act="${e}" data-keyboard>${bg(e,!0)}</kbd>`;function Sg(e=document){e.querySelectorAll(`kbd[data-act]`).forEach(e=>{let t=bg(e.dataset.act,`keyboard`in e.dataset);e.textContent!==t&&(e.textContent=t)})}var Cg=class{held=new Set;shift=!1;pad=new Map;device=`keyboard`;touchHelm=null;drags=new Map;handlers={};helm=0;sheeting=0;constructor(){window.addEventListener(`keydown`,e=>{let t=e.target;if(!(t?.tagName===`INPUT`&&t.type!==`range`||t?.tagName===`SELECT`)){if(this.use(`keyboard`),this.learn(e),this.shift=e.shiftKey,Object.values(fg).includes(e.code)&&(e.preventDefault(),t&&t!==document.body&&typeof t.blur==`function`&&t.blur()),!e.repeat)for(let[t,n]of Object.entries(fg))n===e.code&&this.handlers[t]?.();this.held.add(e.code)}},{capture:!0}),window.addEventListener(`keyup`,e=>{this.shift=e.shiftKey,this.held.delete(e.code)},{capture:!0}),window.addEventListener(`blur`,()=>this.held.clear()),new MutationObserver(e=>{for(let t of e)t.addedNodes.forEach(e=>e instanceof HTMLElement&&Sg(e.parentElement??e))}).observe(document.body,{childList:!0,subtree:!0})}learn(e){if(!/^Key[A-Z]$|^Semicolon$/.test(e.code)||e.key.length!==1||e.altKey||e.metaKey||e.ctrlKey)return;let t=e.key.toUpperCase();hg.get(e.code)!==t&&(hg.set(e.code,t),Sg())}use(e,t=null){(e!==this.device||t!==yg)&&(this.device=e,yg=t,document.body.classList.toggle(`pad`,e===`pad`),document.body.classList.toggle(`touch-ui`,e===`touch`),Sg())}dragSheet(e,t){this.drags.set(e,{goal:J(t,0,1),held:!0})}releaseSheet(e){let t=this.drags.get(e);t&&(t.held=!1)}on(e,t){this.handlers[e]=t}fire(e){this.handlers[e]?.()}press(e,t){t?this.held.add(fg[e]):this.held.delete(fg[e])}isHeld(e){return this.held.has(fg[e])||this.pad.has(e)}applyDrags(e,t,n){let r=e.controls;for(let[i,a]of this.drags){if(e.autoTrim&&!a.held){this.drags.delete(i);continue}e.autoTrim=!1;let o=a.goal-r[i],s=(o>0?.9*(i===`spiSheet`?n:1):1.6)*t;r[i]+=J(o,-s,s),Math.abs(o)>.004?this.sheeting=Math.sign(o)*Math.min(1,Math.abs(o)/.1):a.held||this.drags.delete(i)}}apply(e,t){let n=e.controls,r=(this.shift?.1:.4)*t,i=e=>this.held.has(fg[e])?1:this.pad.get(e)??0,a=(e,t)=>i(e)-i(t),o=this.touchHelm??a(`helmRight`,`helmLeft`),s=(this.touchHelm!==null||this.pad.has(`helmLeft`)||this.pad.has(`helmRight`)?7:o===0||o*this.helm<0?5:1.5)*t;this.helm+=J(o-this.helm,-s,s),e.rudderInput=this.helm,e.rudderFine=this.shift;let c=!e.autoTrim,l=a(`mainIn`,`mainOut`),u=a(`jibIn`,`jibOut`),d=a(`spiIn`,`spiOut`);!c&&(l||u||d)&&(e.autoTrim=!1);let f=(e,t)=>t>0&&e<1||t<0&&e>0?t:0;this.sheeting=f(n.mainSheet,l)||f(n.jibSheet,u)||(e.spiDeployed?f(n.spiSheet,d):0),n.mainSheet=J(n.mainSheet+l*r,0,1),n.jibSheet=J(n.jibSheet+u*r,0,1);let p=d>0?.85-.3*n.spiFill*J(e.aero.spiAws/10,0,1):.8;n.spiSheet=J(n.spiSheet+d*r*p,0,1),this.applyDrags(e,t,p/.8),n.traveller=J(n.traveller+a(`travLee`,`travWind`)*r,0,1),n.vang=J(n.vang+a(`vangOn`,`vangOff`)*r,0,1),n.cunningham=J(n.cunningham+a(`cunnOn`,`cunnOff`)*r,0,1),n.backstay=J(n.backstay+a(`backOn`,`backOff`)*r,0,1);let m=a(`hikeOn`,`hikeOff`);m&&(e.autoHike=!1,n.hike=J(n.hike+m*r*1.5,0,1))}},wg=.5,Tg=.04,Eg=25,Dg=class{samples=[];manoeuvres=[];time=0;next=0;on=!0;open;reset(){this.samples=[],this.manoeuvres=[],this.time=this.next=0,this.open=void 0,this.on=!0}stop(){this.on=!1}onEvent(e,t){if(!this.on||t.mooring||!t.sailsUp||e.type!==`tack`&&e.type!==`gybe`&&e.type!==`crashGybe`)return;let n=this.manoeuvres[this.manoeuvres.length-1];if(n&&this.time-n.t<8)return;let r=this.samples.slice(-14).map(e=>e.stw),i=Math.max(e.speedBefore/wd,...r);this.open={m:{type:e.type,t:this.time,e:t.e,n:t.n,before:i,min:i,recover:Eg,lost:0},done:!1},this.manoeuvres.push(this.open.m)}update(e,t,n){if(!this.on)return;this.time+=e;let r=this.open;if(r&&!r.done){let n=this.time-r.m.t,i=Math.max(0,t.tel.stw);r.m.min=Math.min(r.m.min,i),r.m.lost+=Math.max(0,r.m.before-i)*wd*e,(n>4&&i>.9*r.m.before||n>Eg)&&(r.done=!0,r.m.recover=n)}if(this.time<this.next)return;this.next=this.time+wg;let i=n.curve(t.tel.tws)?.upAngle??42,a=t.mooring||!t.sailsUp||t.controls.mainHoist<1?NaN:n.target(t.tel.tws,Math.max(i,Math.abs(t.tel.twa)));this.samples.push({t:this.time,e:t.e,n:t.n,stw:Math.max(0,t.tel.stw),target:a>.3?a:NaN,tws:t.tel.tws,cause:this.cause(t,n)})}cause(e,t){let n=e.controls,r=e.aero,i=Math.abs(e.tel.twa);if(e.grounded>.05)return`aground`;if(this.open&&!this.open.done)return this.open.m.type===`tack`?`tack`:`gybe`;if(i<33)return`irons`;if(n.reefing||n.jibHoist<1)return`reefing`;if(Math.abs(e.tel.heel)>(K.multihull?18:28))return`heel`;let a=n.spiHoist>.5;return a&&n.spiFill<.5?`spiCollapsed`:a&&r.spi.status===`stall`?`spiTight`:!a&&i>95&&e.tel.tws<22&&t.curve(e.tel.tws)?.spiBetter[Math.min(30,Math.round((i-30)/5))]?`noSpi`:r.main.status===`luff`||r.main.status===`backed`?`mainLuff`:!a&&(r.jib.status===`luff`||r.jib.status===`backed`)?`jibLuff`:r.main.status===`stall`&&i<120?`mainTight`:!a&&r.jib.status===`stall`&&i<120?`jibTight`:`other`}report(){return Og(this.samples,this.manoeuvres)}};function Og(e,t){let n=new Map,r=0,i=0,a=0,o=0,s=0;for(let t=1;t<e.length;t++){let c=e[t],l=Math.min(2,c.t-e[t-1].t);if(r+=c.stw*wd*l,i=Math.max(i,c.stw),!(c.target>0))continue;let u=c.stw/c.target;a+=Math.min(1.1,u),o++;let d=Math.max(0,1-u-Tg)*l;if(!d)continue;s+=d;let f=n.get(c.cause)??{cause:c.cause,seconds:0,e:c.e,n:c.n,worst:0};f.seconds+=d,d>f.worst&&Object.assign(f,{worst:d,e:c.e,n:c.n}),n.set(c.cause,f)}let c=e.length?e[e.length-1].t-e[0].t:0,l=[...n.values()].filter(e=>e.cause!==`other`&&e.seconds>=2).sort((e,t)=>t.seconds-e.seconds).slice(0,3).map(({cause:e,seconds:t,e:n,n:r})=>({cause:e,seconds:t,e:n,n:r}));return{seconds:c,miles:r/1852,avg:c?r/c/wd:0,max:i,efficiency:o?a/o*100:NaN,manoeuvres:t,losses:l,lost:s}}var kg={aground:[`Échoué`,()=>`Surveille la carte et le sondeur près des côtes.`],tack:[`Virements de bord`,()=>`Entre dans le virement avec de la vitesse, tourne sans mettre toute la barre, et abats un peu pour relancer.`],gybe:[`Empannages`,()=>`Reste au portant pendant la manœuvre et reborde vite le spi sur la nouvelle amure.`],irons:[`Trop près du vent`,()=>`Sous 35 à 40° du vent, le bateau ralentit fort. Abats jusqu'à l'angle marqué « près » sur la polaire.`],reefing:[`Changements de voilure`,()=>`Choque bien la grand-voile avant de prendre un ris : la manœuvre ira quatre fois plus vite.`],heel:[`Trop de gîte`,()=>`Équipage au rappel, chariot sous le vent, pataras raide. Sinon, prends un ris (${X(`reefIn`)}).`],noSpi:[`Portant sans spi`,()=>`Au-delà de 110° du vent et sous 20 nœuds, envoie le spi (${X(`spiToggle`)}).`],spiCollapsed:[`Spi effondré`,()=>`Reborde dès que la frisure grandit (${X(`spiIn`)}). S'il tombe : borde franchement, puis rechoque.`],spiTight:[`Spi trop bordé`,()=>`Choque jusqu'à voir le guindant friser (${X(`spiOut`)}).`],mainTight:[`Grand-voile trop bordée`,()=>`Choque jusqu'à ce que les penons de chute volent vers l'arrière (${X(`mainOut`)}).`],mainLuff:[`Grand-voile qui faseye`,()=>`Borde jusqu'à ce que le guindant se remplisse (${X(`mainIn`)}).`],jibTight:[`Foc trop bordé`,()=>`Choque quand le penon rouge décroche (${X(`jibOut`)}).`],jibLuff:[`Foc qui faseye`,()=>`Borde quand le penon vert se soulève (${X(`jibIn`)}), ou abats un peu.`],other:[`Réglages et vagues`,()=>``]},Ag={camera:`<path d="M3 8.5h4l1.6-2.5h6.8L17 8.5h4v10H3z"/><circle cx="12" cy="13" r="3.3"/>`,wind:`<path d="M3 9h11a2.5 2.5 0 1 0-2.4-3.2M3 13h15.5a2.5 2.5 0 1 1-2.4 3.2M3 17h7"/>`,laylines:`<circle cx="12" cy="5" r="2"/><path d="M10.7 6.8 4 20M13.3 6.8 20 20" stroke-dasharray="3 2.4"/>`,coach:`<path d="M4 5h16v11h-8l-4.5 3.5V16H4z"/><path d="M8.5 9h7M8.5 12h4.5"/>`,sound:`<path d="M4 9.5v5h3.5L12 18V6L7.500 9.500z"/><path d="M15 9.2a4 4 0 0 1 0 5.600M17.600 6.800a7.500 7.500 0 0 1 0 10.400"/>`,muted:`<path d="M4 9.5v5h3.5L12 18V6L7.500 9.500z"/><path d="m15.500 9.700 5 4.600M20.500 9.700l-5 4.600"/>`,weather:`<circle cx="9" cy="8.500" r="3"/><path d="M9 2.500v1.300M3 8.500h1.300M4.800 4.300l.9.9M13.200 4.300l-.9.9"/><path d="M8 19h9a3.300 3.300 0 0 0 .3-6.600A4.800 4.800 0 0 0 8.300 13 3 3 0 0 0 8 19z"/>`,mob:`<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.500"/><path d="m6 6 3.500 3.500M18 6l-3.500 3.500M6 18l3.500-3.500M18 18l-3.500-3.500"/>`,debrief:`<path d="M4 4v16h16"/><path d="m7 15 4-5 3.500 3L20 6"/>`,anchor:`<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8.500 10.500h7M4.500 13.500c.5 4 3.500 6.500 7.500 6.500s7-2.500 7.500-6.500"/>`,menu:`<path d="M4 7h16M4 12h16M4 17h16"/>`,spi:`<path d="M7 3c8 2.500 11.500 8 11 14L6 19.500C9.500 14 9.500 8 7 3z"/><path d="M8.800 12.500 18 10.500"/>`,chart:`<path d="M3 6.500 9 4l6 2.500L21 4v13.500L15 20l-6-2.500L3 20z"/><path d="M9 4v13.500M15 6.500V20"/>`,more:`<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>`,tune:`<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>`,close:`<path d="m6 6 12 12M18 6 6 18"/>`,check:`<path d="m5 12.500 4.500 4.500L19 7.500"/>`},jg=e=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${Ag[e]??``}</svg>`,Mg=`#10222f`,Ng=`#f0eee6`,Pg=`#a9bac2`,Fg=`rgba(240,238,230,0.13)`,Ig=`#e8612f`,Lg=`"Avenir Next", "Segoe UI", system-ui, sans-serif`,Rg=(e,t=1)=>Number.isFinite(e)?e.toFixed(t).replace(`.`,`,`):`–`,zg=e=>`${Math.floor(e/60)}:${Math.floor(e%60).toString().padStart(2,`0`)}`,Bg=e=>e<60?`${Math.round(e)} s`:`${Math.floor(e/60)} min ${Math.round(e%60).toString().padStart(2,`0`)}`;function Vg(e){let t=Math.max(0,Math.min(1,(e-.4)/.55)),n=[38,74,104],r=[150,212,255];return`rgb(${n.map((e,n)=>Math.round(e+(r[n]-e)*t)).join(`,`)})`}var Hg=class{root=document.createElement(`div`);raf=0;onClose=()=>{};constructor(e){this.root.className=`modal debrief`,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-modal`,`true`),this.root.setAttribute(`aria-label`,`Débriefing`),e.appendChild(this.root),this.root.addEventListener(`click`,e=>{(e.target===this.root||e.target.closest(`.close`))&&this.close()})}get open(){return this.root.style.display===`flex`}close(){return this.open?(this.root.style.display=`none`,this.root.innerHTML=``,this.onClose(),!0):!1}show(e,t){let n=e.report();if(this.root.style.display=`flex`,n.seconds<20){this.root.innerHTML=`<div class="card"><button class="close" aria-label="Fermer">${jg(`close`)}</button><h2>Débriefing</h2><p>Navigue encore un peu : il faut au moins vingt secondes de trace.</p></div>`,this.root.querySelector(`.close`).focus();return}let r=(e,t,n)=>`<div><span class="lbl">${e}</span><span class="val"><b>${t}</b><small>${n}</small></span></div>`,i=n.manoeuvres.filter(e=>e.type===`tack`),a=n.manoeuvres.filter(e=>e.type!==`tack`);this.root.innerHTML=`<div class="card">
      <button class="close" aria-label="Fermer">${jg(`close`)}</button><h2>Débriefing</h2>
      <div class="tiles">${r(`Durée`,Bg(n.seconds),``)}${n.miles<.5?r(`Distance`,String(Math.round(n.miles*185.2)*10),`m`):r(`Distance`,Rg(n.miles),`milles`)}${r(`Vitesse moyenne`,Rg(n.avg),`nds`)}${r(`Vitesse max`,Rg(n.max),`nds`)}${r(`Rendement`,Rg(n.efficiency,0),`%`)}</div>
      <div class="cols">
        <figure><figcaption>Trace <span class="ramp-key">lent<i></i>vitesse cible</span></figcaption><canvas class="track"></canvas></figure>
        <section><h3>Où tu as perdu du temps</h3>${this.losses(n)}</section>
      </div>
      <figure class="speed"><figcaption>Vitesse <span class="line-key"><i></i>ton bateau</span><span class="line-key target"><i></i>vitesse cible</span></figcaption><canvas tabindex="0" aria-label="Vitesse du bateau et vitesse cible au fil du temps"></canvas><div class="tipbox"></div></figure>
      ${n.manoeuvres.length?`<details ${n.manoeuvres.length<7?`open`:``}><summary>${[i.length&&`${i.length} virement${i.length>1?`s`:``}`,a.length&&`${a.length} empannage${a.length>1?`s`:``}`].filter(Boolean).join(` et `)}</summary>
        <table><tr><th>À</th><th>Manœuvre</th><th>Avant</th><th>Mini</th><th>Relance</th><th>Coût</th></tr>${n.manoeuvres.map(e=>`<tr><td>${zg(e.t)}</td><td>${e.type===`tack`?`Virement`:e.type===`gybe`?`Empannage`:`Empannage chinois`}</td><td>${Rg(e.before)} nds</td><td>${Rg(e.min)} nds</td><td>${e.recover>=25?`> 25`:Math.round(e.recover)} s</td><td>${Rg(e.lost/K.loa)} long.</td></tr>`).join(``)}</table>
        <p class="small">Coût en longueurs de bateau (8 m). Un bon virement coûte 2 à 3 longueurs.</p></details>`:``}
    </div>`,this.root.querySelector(`.close`).focus(),cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(()=>this.plot(e.samples,n,t))}losses(e){return Number.isFinite(e.efficiency)?!e.losses.length&&e.efficiency<93?`<p>Pas d'erreur marquante : le bateau était surtout en train de <b>relancer</b>. Moins de changements de cap, et il gardera sa vitesse.</p>`:e.losses.length?`<ol class="losses">${e.losses.map((e,t)=>`<li><span class="num">${t+1}</span><div><b>${kg[e.cause][0]}</b><em>${Bg(e.seconds)}</em><p>${kg[e.cause][1]()}</p></div></li>`).join(``)}</ol>
      <p class="small">Temps perdu par rapport à un bateau toujours à sa vitesse cible : ${Bg(e.lost)} en tout.</p>`:`<p>Rien de notable : tu as tenu la vitesse cible. Bravo !</p>`:`<p>La polaire du bateau n'était pas encore calculée : navigue encore un peu.</p>`}fit(e){let t=e.clientWidth,n=e.clientHeight,r=Math.min(2,devicePixelRatio||1);e.width=t*r,e.height=n*r;let i=e.getContext(`2d`);return i.scale(r,r),[i,t,n]}plot(e,t,n){let r=this.root.querySelector(`.track`),i=this.root.querySelector(`.speed canvas`),a=this.root.querySelector(`.tipbox`);if(!r||!i)return;let o=i=>{let[a,o,s]=this.fit(r),c=e=>Math.max(...e)-Math.min(...e),l=Math.max(c(e.map(e=>e.e)),c(e.map(e=>e.n)),60),u=e[e.length>>1],d=n.marks.filter(e=>Math.hypot(e.e-u.e,e.n-u.n)<l*1.6).filter(e=>e.kind===`buoy`||e.kind===`pin`||e.kind===`committee`||e.kind===`target`),f=e.map(e=>e.e).concat(d.map(e=>e.e)),p=e.map(e=>e.n).concat(d.map(e=>e.n)),m=[Math.min(...f),Math.min(...p)],h=[Math.max(...f),Math.max(...p)],g=Math.min((o-60)/Math.max(120,h[0]-m[0]),(s-60)/Math.max(120,h[1]-m[1])),_=e=>o/2+(e-(m[0]+h[0])/2)*g,v=e=>s/2-(e-(m[1]+h[1])/2)*g;n.chart&&(a.globalAlpha=.3,n.chart(a,_,v,g),a.globalAlpha=1),a.lineWidth=3,a.lineCap=`round`;let y=Math.max(1,Math.floor(e.length/1500));for(let t=y;t<e.length;t+=y)a.strokeStyle=Vg(e[t].target>0?e[t].stw/e[t].target:1),a.beginPath(),a.moveTo(_(e[t-y].e),v(e[t-y].n)),a.lineTo(_(e[t].e),v(e[t].n)),a.stroke();let b=(e,t,n,r)=>{a.fillStyle=r,a.strokeStyle=Mg,a.lineWidth=2,a.beginPath(),a.arc(e,t,n,0,7),a.fill(),a.stroke()};a.font=`500 12px ${Lg}`;for(let e of d)b(_(e.e),v(e.n),4.5,`#ffb638`);b(_(e[0].e),v(e[0].n),4.5,Ng),((e,t,n)=>{a.fillStyle=Pg,a.textAlign=t>o-70?`right`:`left`,a.fillText(e,t+(t>o-70?-9:9),n+4)})(`départ`,_(e[0].e),v(e[0].n)),t.losses.forEach((e,t)=>{b(_(e.e),v(e.n),10,Ig),a.fillStyle=`#fff`,a.textAlign=`center`,a.font=`700 12px ${Lg}`,a.fillText(String(t+1),_(e.e),v(e.n)+4),a.font=`500 12px ${Lg}`}),i&&b(_(i.e),v(i.n),6,Ng);let x=n.twd*Math.PI/180,S=o-24;a.save(),a.translate(S,28),a.rotate(x),a.strokeStyle=a.fillStyle=Ng,a.lineWidth=2,a.beginPath(),a.moveTo(0,-13),a.lineTo(0,8),a.stroke(),a.beginPath(),a.moveTo(0,14),a.lineTo(-5,5),a.lineTo(5,5),a.fill(),a.restore(),a.fillStyle=Pg,a.textAlign=`right`,a.fillText(`vent`,S-16,32)},s=e[0].t,c=e[e.length-1].t-s,l=Math.ceil(Math.max(4,t.max,...e.map(e=>e.target>0?e.target:0))/2)*2,u=e=>0,d=e=>0,f=[],p=t=>{let[n,r,a]=this.fit(i);if(u=e=>30+(e-s)/c*(r-30-10),d=e=>a-20-e/l*(a-20-10),!f.length){let t=Math.max(1,Math.floor(e.length/((r-30-10)/3)));for(let n=0;n<e.length;n+=t){let r=e.slice(n,n+t),i=r.filter(e=>e.target>0);f.push({t:r[0].t,s:r[0],v:r.reduce((e,t)=>e+t.stw,0)/r.length,c:i.length?i.reduce((e,t)=>e+t.target,0)/i.length:NaN})}}n.font=`500 11px ${Lg}`,n.textAlign=`right`,n.lineWidth=1;for(let e=0;e<=l;e+=l>8?4:2)n.strokeStyle=Fg,n.beginPath(),n.moveTo(30,Math.round(d(e))+.5),n.lineTo(r-10,Math.round(d(e))+.5),n.stroke(),n.fillStyle=Pg,n.fillText(String(e),23,d(e)+4);let o=[15,30,60,120,300,600,1200].find(e=>c/e<9)??3600;n.textAlign=`center`;for(let e=o;e<c;e+=o)n.fillText(zg(e),u(s+e),a-5);let p=e=>{n.beginPath();let t=!1;for(let r of f){let i=e(r);Number.isFinite(i)?(t?n.lineTo(u(r.t),d(i)):n.moveTo(u(r.t),d(i)),t=!0):t=!1}n.stroke()};n.lineJoin=`round`,n.setLineDash([6,4]),n.lineWidth=1.5,n.strokeStyle=Pg,p(e=>e.c),n.setLineDash([]),n.lineWidth=2,n.strokeStyle=Ig,p(e=>e.v),t&&(n.strokeStyle=`rgba(240,238,230,0.5)`,n.lineWidth=1,n.beginPath(),n.moveTo(u(t.t),10),n.lineTo(u(t.t),a-20),n.stroke(),n.fillStyle=Ig,n.strokeStyle=Mg,n.lineWidth=2,n.beginPath(),n.arc(u(t.t),d(t.v),5,0,7),n.fill(),n.stroke())},m=-1,h=e=>{m=Math.max(0,Math.min(f.length-1,e));let t=f[m];p(t),o(t.s),a.textContent=`${zg(t.t-s)} · ${Rg(t.v)} nds${Number.isFinite(t.c)?` sur ${Rg(t.c)}`:``} · vent ${Rg(t.s.tws,0)} nds${t.s.cause!==`other`&&t.v<t.c*.95?` · ${kg[t.s.cause][0]}`:``}`,a.style.display=`block`;let n=u(t.t),r=a.offsetWidth,c=i.clientWidth;a.style.left=`${Math.max(0,Math.min(c-r,n-r/2))}px`},g=()=>{m=-1,a.style.display=`none`,p(),o()};i.addEventListener(`pointermove`,e=>{let t=(e.offsetX-30)/(i.clientWidth-30-10);h(Math.round(t*(f.length-1)))}),i.addEventListener(`pointerleave`,g),i.addEventListener(`blur`,g),i.addEventListener(`keydown`,e=>{let t=e.key===`ArrowRight`?1:e.key===`ArrowLeft`?-1:0;t&&h((m<0?0:m)+t*Math.max(1,Math.round(f.length/60)))}),p(),o()}},Ug={helmLeft:`Barre ←`,helmRight:`Barre →`,mainIn:`GV ↓`,mainOut:`GV ↑`,jibIn:`Foc ↓`,jibOut:`Foc ↑`,spiIn:`Spi ↓`,spiOut:`Spi ↑`,hikeOn:`Rappel +`,hikeOff:`Rappel −`,travWind:`Chariot −`,travLee:`Chariot +`,vangOn:`Hale-bas +`,vangOff:`Hale-bas −`,cunnOn:`Cunningham +`,cunnOff:`Cunningham −`,backOn:`Pataras +`,backOff:`Pataras −`,spiToggle:`Spi`,autoTrim:`Auto`,camera:`Caméra`,laylines:`Laylines`,windViz:`Vent`,coach:`Coach`,mute:`Son`,weather:`Météo`,chart:`Carte`,pause:`Menu`,tow:`Remorquage`,mob:`Homme à la mer`,missions:`Missions`,debrief:`Débriefing`,moor:`Ancre`,sails:`Voiles`,chainIn:`Chaîne −`,chainOut:`Chaîne +`,reefIn:`Ris +`,reefOut:`Ris −`,jibSmaller:`Foc −`,jibBigger:`Foc +`},Wg=[[`Barrer`,`Glisse sur la barre, en bas à gauche`],[`Border une voile`,`Tire sa poignée vers le bas`],[`Choquer une voile`,`Pousse sa poignée vers le haut`],[`Réglage conseillé`,`Trait vert à côté de la poignée`],[`Ris, foc, chariot, hale-bas…`,`Bouton des réglages, à côté de Spi`],[`Tourner la vue`,`Glisse sur la mer`],[`Zoomer`,`Pince à deux doigts`],[`Comprendre une mesure`,`Touche-la`]];function Gg(e,t){let n=J(e/t,-1,1);return Math.sign(n)*Math.abs(n)**1.4}var Kg=class{input;el=document.createElement(`div`);helm;knob;main;front;spi=!1;constructor(e,t){this.input=e,this.el.className=`touch`;let n=document.createElement(`div`);n.className=`touch-left`;let r=document.createElement(`div`);r.className=`touch-chips`,r.append(...t),this.helm=document.createElement(`div`),this.helm.className=`touch-helm panel`,this.helm.setAttribute(`role`,`slider`),this.helm.setAttribute(`aria-label`,`Barre`),this.helm.innerHTML=`<span>←</span><span>→</span><i></i>`,this.knob=this.helm.querySelector(`i`),n.append(r,this.helm);let i=document.createElement(`div`);i.className=`touch-sheets`,this.main=this.handle(`GV`,()=>`mainSheet`),this.front=this.handle(`Foc`,()=>this.spi?`spiSheet`:`jibSheet`),i.append(this.main.el,this.front.el),this.el.append(n,i),this.track(this.helm,{move:t=>{let n=this.helm.clientWidth/2-30;e.touchHelm=Gg(t,n),this.knob.style.transform=`translateX(${J(t,-n,n)}px)`},end:()=>{e.touchHelm=null,this.knob.style.transform=``}})}handle(e,t){let n=document.createElement(`div`);n.className=`touch-sheet panel`,n.innerHTML=`<b>${e}</b><div class="rail"><u></u><i></i></div><em></em>`;let r=n.querySelector(`.rail`),i=t(),a=0,o=0;return this.track(n,{start:()=>{i=t(),o=NaN},move:(e,t)=>{if(Number.isNaN(o)){if(Math.abs(t)<5)return;o=t,a=this.values[i]}this.input.dragSheet(i,a+(t-o)/(r.clientHeight*.9))},end:()=>this.input.releaseSheet(i)}),{el:n,name:n.querySelector(`b`),state:n.querySelector(`em`),knob:n.querySelector(`i`),tick:n.querySelector(`u`)}}values={mainSheet:0,jibSheet:0,spiSheet:0};track(e,t){let n=null,r=0,i=0;e.addEventListener(`pointerdown`,a=>{n===null&&(a.preventDefault(),n=a.pointerId,[r,i]=[a.clientX,a.clientY],e.setPointerCapture(n),e.classList.add(`down`),t.start?.())}),e.addEventListener(`pointermove`,e=>e.pointerId===n&&t.move(e.clientX-r,e.clientY-i));for(let r of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(r,r=>{r.pointerId===n&&(n=null,e.classList.remove(`down`),t.end())});e.addEventListener(`contextmenu`,e=>e.preventDefault())}update(e){let t=e.controls;this.spi=t.spiHoist>.05,this.values={mainSheet:t.mainSheet,jibSheet:t.jibSheet,spiSheet:t.spiSheet},this.main.knob.style.top=`${t.mainSheet*100}%`,this.front.knob.style.top=`${(this.spi?t.spiSheet:t.jibSheet)*100}%`;let n=this.spi?`Spi`:`Foc`;this.front.name.textContent!==n&&(this.front.name.textContent=n),this.el.classList.toggle(`auto`,e.autoTrim)}setSheet(e,t,n,r){let i=this[e];i.state.textContent!==t&&(i.state.textContent=t),i.state.className=n,i.tick.style.display=r===null?`none`:`block`,r!==null&&(i.tick.style.top=`${r*100}%`)}},qg={depth:{title:`Profondeur`,body:`Hauteur d'eau sous le bateau, mesurée par le sondeur. La quille descend à <b>1,5 m</b> : en dessous, tu touches.
    <br>Hauteur d'eau = <b>sonde de la carte + hauteur de marée</b>. Une roche cotée 4 m sur l'estran (en vert sur la carte) est couverte à pleine mer et découverte à basse mer.
    <br>Échoué sur du <b>sable</b> : choque les voiles, fais gîter le bateau pour relever la quille, ou attends que la mer monte. Sur la <b>roche</b>, le choc ouvre la coque.`},hull:{title:`État de la coque`,body:`Chaque choc contre une roche, une tourelle ou un quai abîme la coque, avec le <b>carré de la vitesse</b> : à 6 nœuds, le choc est quatre fois plus grave qu'à 3 nœuds. Une coque percée embarque de l'eau et ralentit le bateau. À 0 %, il coule.
    <br>Près des cailloux, ralentis.`},stw:{title:`Vitesse surface (STW)`,body:`Vitesse du bateau <b>par rapport à l'eau</b>, mesurée par le loch. C'est elle qui reflète la qualité de tes réglages.
    <br>Un sloop de 8 m a une « vitesse de carène » d'environ 1,34·√LWL(pieds) ≈ <b>6,3 nœuds</b> : au-delà, la vague d'étrave et la vague de poupe le retiennent, sauf s'il part au planing ou au surf au portant.`},sog:{title:`Vitesse fond (SOG)`,body:`Vitesse <b>par rapport au fond</b> (GPS). Elle diffère de la vitesse surface dès qu'il y a du courant.
    <br>SOG = STW + courant (en vecteurs). Avec 2 nœuds de courant contraire, un bateau à 6 nœuds n'avance plus qu'à 4 nœuds sur le fond.`},hdg:{title:`Cap (HDG)`,body:`Direction vers laquelle pointe l'étrave (compas). Avec la dérive et le courant, le bateau ne va pas exactement là où il pointe.`},cog:{title:`Route fond (COG)`,body:`Direction réellement suivie par rapport au fond. L'écart entre le cap et la route fond vient de la <b>dérive</b> (le vent pousse le bateau sur le côté) et du <b>courant</b>.
    <br>Pour rejoindre une bouée en traversant un courant, il faut « crabe » : viser en amont du courant pour que la route fond pointe sur la bouée.`},tws:{title:`Vent réel (TWS)`,body:`Force du vent tel qu'on le mesurerait à l'arrêt. Il varie sans cesse : les <b>risées</b> (zones sombres sur l'eau) apportent du vent en plus, les molles en enlèvent.
    <br>Échelle de Beaufort : 7–10 nds = force 3 (petite brise), 11–16 nds = force 4, 17–21 nds = force 5. Au-delà de 18–20 nds, on réduit la puissance (pataras, cunningham, chariot sous le vent).`},twa:{title:`Angle du vent réel (TWA)`,body:`Angle entre l'axe du bateau et le vent réel. Il définit l'<b>allure</b> :
    <ul><li>0–35° : vent debout, zone interdite (les voiles faseyent)</li>
    <li>35–55° : <b>près</b></li><li>55–80° : petit largue</li><li>80–100° : <b>travers</b></li>
    <li>100–150° : <b>largue</b> / grand largue</li><li>150–180° : <b>vent arrière</b></li></ul>`},aws:{title:`Vent apparent (AWS)`,body:`Vent ressenti à bord = vent réel − vitesse du bateau (en vecteurs). C'est lui qui gonfle les voiles.
    <br>Au près, le vent apparent est <b>plus fort</b> que le vent réel (on va contre lui) ; au portant, il est <b>plus faible</b> — d'où l'impression trompeuse de calme au vent arrière.`},awa:{title:`Angle du vent apparent (AWA)`,body:`Angle du vent apparent par rapport à l'étrave, indiqué par la girouette en tête de mât.
    <br>Plus le bateau accélère, plus le vent apparent « refuse » (vient de l'avant) : un catamaran rapide a toujours le vent apparent devant lui ! C'est pour cela qu'on borde quand on accélère.`},vmg:{title:`VMG (Velocity Made Good)`,body:`Vitesse utile dans l'axe du vent : <b>VMG = vitesse × cos(TWA)</b>.
    <br>Au près, serrer le vent réduit la distance à parcourir mais ralentit le bateau ; abattre accélère mais éloigne de l'objectif. Le meilleur compromis se trouve sur la <b>polaire</b> (≈ 40–45° pour un J/80).
    <br>Au portant, même logique : un spi asymétrique va bien plus vite au grand largue (140–150°) qu'au vent arrière, et on « tire des bords » d'empannage.`},polar:{title:`Pourcentage de la polaire`,body:`Rapport entre ta vitesse et la vitesse théorique du bateau dans ce vent et à cet angle, calculée par un <b>VPP</b> (programme de prédiction de vitesse) avec les mêmes lois physiques que le jeu.
    <br>95–100 % : excellent. En dessous de 85 %, vérifie les penons, la gîte et la barre.`},heel:{title:`Gîte`,body:`Inclinaison latérale du bateau. La force latérale des voiles crée un <b>couple de chavirement</b>, compensé par le <b>couple de redressement</b> (lest de la quille + poids de l'équipage au rappel).
    <br>Un J/80 aime naviguer à plat : au-delà de 20–25°, la carène traîne, la barre devient <b>ardente</b> et le safran décroche (<b>départ au lof</b>). Pour réduire la gîte : rappel, chariot sous le vent, GV choquée, pataras et cunningham raidis.`},leeway:{title:`Dérive`,body:`Angle entre le cap et la trajectoire dans l'eau. La quille ne produit de force anti-dérive que si elle avance avec un petit angle d'incidence (comme une aile) : c'est la dérive, typiquement 3–5° au près.
    <br>Plus le bateau va vite, plus la quille est efficace et moins on dérive : <b>la vitesse fait le cap</b>.`},current:{title:`Courant de marée`,body:`La marée crée des courants (flot quand la mer monte, jusant quand elle descend). Ils sont nuls à l'étale et maximaux à mi-marée (<b>règle des douzièmes</b> : 1/12, 2/12, 3/12, 3/12, 2/12, 1/12 du marnage par heure).
    <br>L'intensité est proportionnelle au <b>coefficient</b> (20 à 120). Le courant modifie aussi le vent apparent : <i>vent de courant</i>.`},tide:{title:`Hauteur d'eau`,body:`Hauteur d'eau au-dessus du zéro des cartes. Le marnage (différence pleine mer / basse mer) dépend du coefficient. La marée suit un cycle d'environ <b>12 h 25</b> (onde semi-diurne M2).`},rudder:{title:`Barre`,body:`Angle du safran. Chaque degré de barre freine le bateau (traînée du safran). Un bateau bien équilibré se barre avec 2–5° de barre au vent.
    <br>Barre <b>ardente</b> (il faut contrer vers le vent) : trop de gîte, GV trop bordée. Barre <b>molle</b> : le bateau tend à abattre.`},reef:{title:`Ris et voiles d'avant`,body:`Quand aplatir les voiles ne suffit plus, on <b>réduit la toile</b>. Prendre un ris, c'est descendre un peu la grand-voile et ferler le bas sur la bôme : elle est plus petite et surtout <b>plus basse</b>, donc elle fait moins gîter. On équilibre en mettant une voile d'avant plus petite : <b>foc de brise</b>, puis <b>tourmentin</b> (orange) dans la tempête.
    <br>Sur ce bateau : 1 ris vers 22 nœuds au près, 2 ris et foc de brise vers 28, tourmentin au-delà de 35. Au portant, on peut attendre un peu plus.
    <br>Pour la manœuvre, <b>choque d'abord la grand-voile</b> : gonflée, elle ne descend pas. Et le dicton des marins : le bon moment pour prendre un ris, c'est quand on commence à y penser.`},mainSheet:{title:`Écoute de grand-voile`,body:`Règle l'ouverture de la bôme. Bordée : bôme dans l'axe ; choquée : bôme ouverte. Quand la bôme est près de l'axe, l'écoute tire aussi vers le bas et ferme la chute (moins de <b>vrillage</b>).
    <br>Repère : les <b>penons de chute</b> doivent voler vers l'arrière. S'ils s'enroulent derrière la voile, elle est trop bordée (décrochage).`},traveller:{title:`Chariot de grand-voile`,body:`Déplace le point d'écoute latéralement. Monter le chariot au vent rapproche la bôme de l'axe sans fermer la chute (petit temps). Le descendre sous le vent ouvre la bôme sans libérer la chute : c'est le moyen le plus efficace de <b>réduire la gîte dans une risée</b>.`},vang:{title:`Hale-bas`,body:`Empêche la bôme de monter quand l'écoute est choquée (au largue et au portant). Il contrôle le <b>vrillage</b> de la grand-voile : hale-bas mou = la tête de voile s'ouvre (dépuissance), hale-bas raide = voile plate et chute tendue.`},cunningham:{title:`Cunningham`,body:`Tend le guindant de la grand-voile, ce qui ramène le creux vers l'avant et aplatit la voile. Utile <b>dans la brise</b> pour réduire la traînée et la gîte ; à relâcher dans le petit temps.`},backstay:{title:`Pataras`,body:`Câble entre la tête de mât et l'arrière. En le raidissant, on cintre le mât (grand-voile plus plate) et on tend l'étai (foc plus plat, meilleur cap). C'est le <b>premier réglage de dépuissance</b> quand le vent forcit.`},jibSheet:{title:`Écoute de foc`,body:`Règle l'angle du foc. Regarde les <b>penons</b> près du guindant :
    <ul><li>le penon <b>au vent</b> (vert) se soulève → le foc est trop choqué (ou tu lofes trop) : borde ou abats ;</li>
    <li>le penon <b>sous le vent</b> (rouge) décroche → trop bordé (ou tu abats trop) : choque ou lofe ;</li>
    <li>les deux filent à l'horizontale → réglage parfait.</li></ul>`},spi:{title:`Spinnaker asymétrique`,body:`Grande voile d'avant (51 m²) amurée au bout du bout-dehors. Elle n'est efficace qu'au portant (vent apparent > 70°). Règle d'or : <b>choquer jusqu'à voir le guindant friser</b>, puis reborder un peu. Trop bordé, il décroche et fait gîter ; trop choqué, le pli s'agrandit et il s'effondre.
    <br>Aucun réglage ne tient longtemps : chaque risée et chaque vague déplace le vent apparent. L'équipier choque lentement, reborde d'un coup sec dès que ça frise trop, et recommence. S'il s'effondre : <b>border franchement</b>, attendre qu'il claque, rechoquer.
    <br>En dessous de 70° d'apparent, le spi fait surtout gîter : départ au lof assuré !`},hike:{title:`Rappel`,body:`L'équipage se penche à l'extérieur, côté au vent, pour augmenter le couple de redressement. Sur un J/80, 3 équipiers au rappel représentent près de la moitié du couple de redressement total.`}},Jg=e=>e.toFixed(1).replace(`.`,`,`),Yg=45,Xg=class{above;el=document.createElement(`section`);html=``;timer=0;constructor(e,t,n){this.above=t,this.el.className=`panel mode-panel moor-bar`,this.el.setAttribute(`aria-label`,`Amarrage`),this.el.style.display=`none`,e.appendChild(this.el),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`[data-do]`);t&&(n.fire(t.dataset.do),t.blur())})}update(e,t,n){if(this.timer-=e,this.timer>0)return;this.timer=.2;let r=this.build(t,n);this.el.style.display=r?`block`:`none`,r&&r!==this.html&&(this.el.innerHTML=r),this.html=r,this.el.style.top=this.above.offsetHeight?`${this.above.offsetTop+this.above.offsetHeight+8}px`:``}build(e,t){let n=(e,t)=>`<button class="chip" data-do="${e}"><span>${t}</span>${X(e)}</button>`,r=(e,t,...n)=>`<b>${e}</b><p>${t}</p><div class="chips">${n.join(``)}</div>`,i=e.mooring,a=t.seabed;if(i?.kind===`dock`)return r(`À quai`,`Les aussières sont tournées.`,n(`moor`,`Larguer et hisser`));if(i?.kind===`buoy`)return r(`Sur coffre`,`Le bateau évite tout seul face au vent. Barre à gauche ou à droite en larguant : tu choisis ton bord.`,n(`moor`,`Larguer et hisser`));if(i&&a){if(i.raising)return r(`On lève l'ancre`,`Encore ${Math.round(i.length)} m de chaîne à remonter.`);let e=Kd(i,a,t.tide),o=i.dragging?`<span class="bad">L'ancre dérape</span> : file de la chaîne.`:i.sand<.4?`Fond de roche : elle tient mal.`:e<4?`C'est court si le vent monte.`:`Elle croche bien.`;return r(`Au mouillage`,`${i.length} m de chaîne, soit ${Jg(e)} fois la hauteur d'eau. ${o}`,i.length<90?n(`chainOut`,`Filer 5 m`):``,n(`chainIn`,`Reprendre 5 m`),n(`moor`,`Lever l'ancre`))}let o=n(`sails`,e.sailsUp?`Affaler les voiles`:`Hisser les voiles`);if(a){let i=Jg(e.tel.sog),s=Gd(e,a,t.tide),c=Math.min(...(a.moorings??[]).map(([t,n])=>Math.hypot(t-e.e,n-e.n))),l=a.pontoon&&Wd(e,a.pontoon),u=l?Math.hypot(l.gap,l.past):1/0;if(u<Yg)return r(`Accostage`,s.near===`dock`&&s.why?`${s.why}.`:`Ponton à ${Math.round(u)} m, vitesse ${i} nds. Arrive parallèle, à moins de 1,3 nœud.`,s.near===`dock`&&s.ok?n(`moor`,`S'amarrer`):``,o);if(c<Yg)return r(`Prise de coffre`,s.near===`buoy`&&s.why?`${s.why}.`:`À ${Math.round(c)} m, vitesse ${i} nds. Arrive face au vent, à moins de 2 nœuds.`,s.near===`buoy`&&s.ok?n(`moor`,`Attraper le coffre`):``,o)}return e.sailsUp?``:r(`Voiles affalées`,`Le vent pousse encore la coque et le mât.`,a&&Gd(e,a,t.tide).ok?n(`moor`,`Jeter l'ancre`):``,o)}},Zg=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.innerHTML=n),r},Qg=(e,t=1)=>Number.isFinite(e)?e.toFixed(t).replace(/^-(0(\.0+)?)$/,`$1`).replace(`.`,`,`):`–`,$g=e=>`${Math.round(jd(e)).toString().padStart(3,`0`)}°`,e_=e=>e>=0?`T`:`B`;function t_(e){let t=Math.abs(e);return t<33?`Vent debout`:t<55?`Près`:t<80?`Petit largue`:t<100?`Travers`:t<130?`Largue`:t<162?`Grand largue`:`Vent arrière`}var n_={ok:[`porte`,`good`],curl:[`frise, idéal`,`good`],fold:[`se replie, borde`,`warn`],luff:[`faseye`,`bad`],stall:[`décroche`,`warn`],collapsed:[`effondré`,`bad`],backed:[`à contre`,`bad`],down:[`affalé`,``]},r_=class{input;root;modePanel;labelLayer;inst=new Map;bars=new Map;trim;polarBar;plan={};rose;polarCv;telltales=[];coachEl;toastEl;modal;modalReturn=null;autoBtn;tools=new Map;timer=0;seaCells=[];chart;chartBox;chartCv;bigChart;bigCv;polarBox;setMore=()=>{};touch;harbour;foldTouch=()=>{};touchAuto;touchSpi;coachEnabled=!0;showTargets=!0;constructor(e,t){this.input=t,this.root=Zg(`div`,`hud`),e.appendChild(this.root),this.labelLayer=Zg(`div`,`label-layer`),this.root.appendChild(this.labelLayer);let n=Zg(`section`,`panel instruments`);n.setAttribute(`aria-label`,`Instruments`);let r=(e,t,n,r)=>{let i=Zg(`button`,`inst i-${t}`,`<span class="lbl">${n}</span><span class="val"><b>–</b>${r?`<small>${r}</small>`:``}</span>`);return i.title=`Cliquer pour comprendre`,i.addEventListener(`click`,()=>this.showInfo(t)),e.appendChild(i),this.inst.set(t,i.querySelector(`b`)),i},i=Zg(`div`,`inst-main`);r(i,`stw`,`Vitesse`,`nds`),r(i,`tws`,`Vent réel`,`nds`),r(i,`twa`,`Angle au vent`,``),r(i,`heel`,`Gîte`,`°`),this.seaCells=[r(i,`depth`,`Profondeur`,`m`),r(i,`hull`,`Coque`,`%`)];let a=Zg(`button`,`inst polar-row`,`<span class="lbl">Rendement</span><span class="meter"><i></i></span><span class="val"><b>–</b><small>%</small></span>`);a.title=`Vitesse par rapport à la vitesse théorique du bateau`,a.addEventListener(`click`,()=>this.showInfo(`polar`)),this.inst.set(`polar`,a.querySelector(`b`)),this.polarBar=a.querySelector(`i`);let o=Zg(`div`,`inst-more`);for(let[e,t,n]of[[`sog`,`Vitesse fond`,`nds`],[`vmg`,`VMG`,`nds`],[`hdg`,`Cap`,``],[`cog`,`Route fond`,``],[`aws`,`Vent apparent`,`nds`],[`awa`,`Angle apparent`,``],[`leeway`,`Dérive`,`°`],[`rudder`,`Barre`,`°`],[`current`,`Courant`,``],[`tide`,`Marée`,`m`]])r(o,e,t,n);let s=Zg(`button`,`link`,`Toutes les mesures`),c=this.setMore=e=>{n.classList.toggle(`open`,e),s.textContent=e?`Réduire`:`Toutes les mesures`,s.setAttribute(`aria-expanded`,String(e)),localStorage.setItem(`voile.hud.more`,e?`1`:``),e&&innerHeight<840&&this.setFine(!1)};s.addEventListener(`click`,()=>c(!n.classList.contains(`open`))),n.append(i,a,o,s),this.root.appendChild(n);let l=this.trim=Zg(`section`,`panel trim`);l.setAttribute(`aria-label`,`Réglages des voiles`);let u=Zg(`div`,`trim-head`,`<b>Réglages</b>`);this.autoBtn=Zg(`button`,`switch`,`<span>Auto</span>${X(`autoTrim`)}<i></i>`),this.autoBtn.setAttribute(`role`,`switch`),this.autoBtn.addEventListener(`click`,()=>t.fire(`autoTrim`)),u.appendChild(this.autoBtn),l.appendChild(u);let d=(e,t,n,r,i=!1,a=!1)=>{let o=Zg(`div`,`bar-row${i?` fine`:``}`),s=Zg(`button`,`name`,`<span>${t}</span>${a?`<em></em>`:``}`);s.title=`Cliquer pour comprendre`,s.addEventListener(`click`,()=>this.showInfo(e===`spiSheet`?`spi`:e));let c=Zg(`span`,`bar`,`<i></i><u></u>`);o.append(s,this.hold(n,`−`),c,this.hold(r,`+`)),l.appendChild(o),this.bars.set(e,{row:o,fill:c.querySelector(`i`),tick:c.querySelector(`u`),st:s.querySelector(`em`)})};d(`mainSheet`,`Grand-voile`,`mainOut`,`mainIn`,!1,!0),d(`jibSheet`,`Foc`,`jibOut`,`jibIn`,!1,!0),d(`spiSheet`,`Spi`,`spiOut`,`spiIn`,!1,!0),d(`hike`,`Rappel`,`hikeOff`,`hikeOn`);let f=(e,n,r,i)=>{let a=Zg(`div`,`bar-row plan fine`),o=Zg(`button`,`name`,`<span>${n}</span>`);o.title=`Cliquer pour comprendre`,o.addEventListener(`click`,()=>this.showInfo(`reef`));let s=(e,n)=>{let r=Zg(`button`,`key`,X(e));return r.dataset.sign=n,r.addEventListener(`click`,()=>{t.fire(e),r.blur()}),r},c=Zg(`span`,`plan-val`);a.append(o,s(r,`−`),c,s(i,`+`)),l.appendChild(a),this.plan[e]=c};f(`reef`,`Ris`,`reefOut`,`reefIn`),f(`jib`,`Voile d'avant`,`jibSmaller`,`jibBigger`),d(`traveller`,`Chariot`,`travWind`,`travLee`,!0),d(`vang`,`Hale-bas`,`vangOff`,`vangOn`,!0),d(`cunningham`,`Cunningham`,`cunnOff`,`cunnOn`,!0),d(`backstay`,`Pataras`,`backOff`,`backOn`,!0);let p=Zg(`button`,`wool`,`<span class="lbl">Penons du foc</span><span class="tt"><i></i>au vent</span><span class="tt lee"><i></i>sous le vent</span>`);p.addEventListener(`click`,()=>this.showInfo(`jibSheet`)),this.telltales=[...p.querySelectorAll(`.tt`)],l.appendChild(p);let m=Zg(`div`,`trim-foot`),h=Zg(`button`,`chip`,`${jg(`spi`)}<span>Envoyer le spi</span>${X(`spiToggle`)}`);h.addEventListener(`click`,()=>t.fire(`spiToggle`)),this.tools.set(`spi`,h);let g=Zg(`button`,`link`,`Réglages fins`);g.addEventListener(`click`,()=>this.setFine(!l.classList.contains(`open`))),this.tools.set(`fine`,g),m.append(h,g),l.appendChild(m),this.root.appendChild(l);let _=!!localStorage.getItem(`voile.hud.more`);this.setFine(!!localStorage.getItem(`voile.hud.fine`)),_&&c(!0);let v=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},y=Zg(`section`,`panel rose`);y.setAttribute(`aria-label`,`Rose des vents`),this.rose=v(420,420),y.append(this.rose,Zg(`div`,`legend`,`<span class="k-true">vent réel</span><span class="k-app">apparent</span><span class="k-cur">courant</span><span class="k-cog">route fond</span>`));let b=Zg(`button`,`panel polar`);b.title=`Vitesse théorique du bateau selon l'angle au vent`,this.polarCv=v(360,420),b.appendChild(this.polarCv),b.addEventListener(`click`,()=>this.showInfo(`vmg`)),this.polarBox=b,this.chartBox=Zg(`button`,`panel chart-mini`),this.chartBox.title=`Agrandir la carte`,this.chartBox.setAttribute(`aria-label`,`Agrandir la carte marine`),this.chartCv=v(520,520),this.chartBox.append(this.chartCv,Zg(`span`,`chart-key`,X(`chart`))),this.chartBox.addEventListener(`click`,()=>t.fire(`chart`)),this.bigChart=Zg(`section`,`panel chart-big`,`<header><b>Archipel de Kerann</b><span class="chart-tide"></span><button class="close" aria-label="Fermer la carte">${jg(`close`)}</button></header>`),this.bigChart.setAttribute(`aria-label`,`Carte marine`),this.bigCv=v(1500,1500),this.bigChart.append(this.bigCv,Zg(`footer`,``,`Sondes en mètres sous le zéro des cartes : ajoute la hauteur de marée. <i class="c-land"></i>terre <i class="c-dry"></i>découvre à basse mer <i class="c-2"></i>moins de 2 m <i class="c-5"></i>2 à 5 m`)),this.bigChart.querySelector(`.close`).addEventListener(`click`,()=>this.toggleChart(!1)),this.root.append(this.chartBox,this.bigChart),this.setChart(void 0);let x=Zg(`nav`,`panel tools`);x.setAttribute(`aria-label`,`Affichage`);for(let[e,n,r]of[[`pause`,`menu`,`Menu`],[`camera`,`camera`,`Changer de caméra`],[`windViz`,`wind`,`Voir le vent`],[`laylines`,`laylines`,`Laylines`],[`coach`,`coach`,`Coach`],[`mute`,`sound`,`Son`],[`chart`,`chart`,`Carte marine`],[`moor`,`anchor`,`S'amarrer ou jeter l'ancre`],[`mob`,`mob`,`Exercice « homme à la mer »`],[`weather`,`weather`,`Météo et heure`],[`debrief`,`debrief`,`Débriefing`]]){let i=Zg(`button`,`tool`,`${jg(n)}<span class="tip">${r} ${X(e)}</span>`);i.setAttribute(`aria-label`,r),i.addEventListener(`click`,()=>{t.fire(e),i.blur(),this.foldTouch()}),e!==`pause`&&e!==`camera`&&i.classList.add(`extra`),x.appendChild(i),this.tools.set(e,i)}let S=Zg(`button`,`tool more`,jg(`more`));S.setAttribute(`aria-label`,`Autres outils`),this.foldTouch=()=>{x.classList.remove(`open`),S.setAttribute(`aria-expanded`,`false`)},S.addEventListener(`click`,()=>S.setAttribute(`aria-expanded`,String(x.classList.toggle(`open`)))),x.appendChild(S),this.root.append(y,b,x),this.modePanel=Zg(`section`,`panel mode-panel`),this.modePanel.style.display=`none`,this.root.appendChild(this.modePanel),this.harbour=new Xg(this.root,this.modePanel,t),this.coachEl=Zg(`div`,`coach`),this.coachEl.setAttribute(`role`,`status`),this.toastEl=Zg(`div`,`toast`),this.toastEl.setAttribute(`role`,`status`),this.root.append(this.coachEl,this.toastEl);let C=(e,t)=>{let n=Zg(`button`,`panel touch-chip`,e);return n.addEventListener(`click`,t),n};this.touchAuto=C(`Auto<i></i>`,()=>t.fire(`autoTrim`)),this.touchAuto.setAttribute(`role`,`switch`),this.touchAuto.classList.add(`switch`),this.touchSpi=C(`${jg(`spi`)}<span>Spi</span>`,()=>t.fire(`spiToggle`));let w=C(jg(`tune`),()=>w.setAttribute(`aria-expanded`,String(l.classList.toggle(`pop`))));w.setAttribute(`aria-label`,`Réglages fins`),this.touch=new Kg(t,[this.touchAuto,this.touchSpi,w]),this.root.appendChild(this.touch.el),this.modal=Zg(`div`,`modal`),this.modal.setAttribute(`role`,`dialog`),this.modal.setAttribute(`aria-modal`,`true`),this.modal.addEventListener(`click`,e=>{(e.target===this.modal||e.target.closest(`.close`))&&this.closeInfo()}),e.appendChild(this.modal)}hold(e,t){let n=Zg(`button`,`key`,X(e));n.dataset.sign=t;let r=t=>{this.input.press(e,t),n.classList.toggle(`down`,t)};n.addEventListener(`pointerdown`,e=>{e.preventDefault(),n.setPointerCapture(e.pointerId),r(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(e,()=>r(!1));return n.addEventListener(`contextmenu`,e=>e.preventDefault()),n}setFine(e){e&&innerHeight<840&&this.setMore(!1),this.trim.classList.toggle(`open`,e);let t=this.tools.get(`fine`);t&&(t.textContent=e?`Réduire`:`Réglages fins`,t.setAttribute(`aria-expanded`,String(e))),localStorage.setItem(`voile.hud.fine`,e?`1`:``)}setTool(e,t,n){let r=this.tools.get(e);r&&(r.classList.toggle(`on`,t),r.setAttribute(`aria-pressed`,String(t)),n&&(r.querySelector(`svg`).outerHTML=jg(n)))}showTool(e,t){let n=this.tools.get(e);n&&(n.style.display=t?``:`none`)}showInfo(e){let t=qg[e];t&&(this.modalReturn=document.activeElement,this.modal.innerHTML=`<div class="card"><button class="close" aria-label="Fermer">${jg(`close`)}</button><h2>${t.title}</h2><div>${t.body}</div></div>`,this.modal.style.display=`flex`,this.modal.querySelector(`.close`).focus())}setChart(e){this.chart=e,this.chartBox.style.display=e?``:`none`,this.polarBox.style.display=e?`none`:``;for(let t of this.seaCells)t.style.display=e?``:`none`;this.root.classList.toggle(`charted`,!!e),this.bigChart.classList.remove(`open`)}setChartPoints(e){this.chart&&(this.chart.points=e)}get openChart(){return this.bigChart.classList.contains(`open`)?this.chart:void 0}toggleChart(e=!this.bigChart.classList.contains(`open`)){let t=this.bigChart.classList.contains(`open`);return this.bigChart.classList.toggle(`open`,e&&!!this.chart),t}activePanel(){return this.modal.style.display===`flex`?this.modal:this.modePanel.style.display!==`none`&&this.modePanel.querySelector(`.btn`)?this.modePanel:null}setChartRoute(e){this.chart&&(this.chart.route=e)}closeInfo(){return this.modal.style.display===`flex`?(this.modal.style.display=`none`,this.modalReturn?.blur(),!0):this.toggleChart(!1)}toastTimer;toast(e,t=`info`,n=3500){this.toastEl.innerHTML=e,this.toastEl.className=`toast show ${t}`,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.className=`toast`,n)}coachTimer;coach(e){this.coachEnabled&&(this.coachEl.innerHTML=`${jg(`coach`)}<p>${e}</p>`,this.coachEl.classList.add(`show`),clearTimeout(this.coachTimer),this.coachTimer=window.setTimeout(()=>this.hideCoach(),7500))}hideCoach(){this.coachEl.classList.remove(`show`)}setVisible(e){this.root.style.display=e?`block`:`none`,e||(this.hideCoach(),this.toastEl.className=`toast`)}update(e,t,n,r,i){if(this.root.classList.contains(`bare`)||(this.timer-=e,this.drawRose(t,i),this.touch.update(t),this.timer>0))return;this.timer=.12;let a=t.tel;this.chart?(this.chart.draw(this.chartCv,t,t.e,t.n,760,!1),this.bigChart.classList.contains(`open`)&&(this.chart.draw(this.bigCv,t,0,60,2950,!0),this.bigChart.querySelector(`.chart-tide`).textContent=`Marée ${Qg(n.tide.height())} m · ${n.tide.describe()}`)):this.drawPolar(t,r);let o=(e,t,n=``)=>{let r=this.inst.get(e);r.textContent!==t&&(r.textContent=t),r.className!==n&&(r.className=n)},s=r.target(a.tws,a.twa),c=s>.3?Math.max(0,a.stw)/s*100:NaN;o(`stw`,Qg(a.stw)),o(`sog`,Qg(a.sog)),o(`vmg`,Qg(a.vmg));let l=c>93?`good`:c<75?`bad`:``;o(`polar`,r.ready||s>0?t.sailsUp?Qg(c,0):`–`:`…`,t.sailsUp?l:``),this.polarBar.style.width=`${J(t.sailsUp&&c||0,0,110)/1.1}%`,this.polarBar.className=l,o(`hdg`,$g(a.hdg)),o(`cog`,$g(a.cog)),o(`tws`,Qg(a.tws,0),a.gust>1.12?`gust`:``),o(`twa`,`${Math.round(Math.abs(a.twa))}°`);let u=this.inst.get(`twa`).parentElement.previousElementSibling,d=t_(a.twa);if(u.textContent!==d&&(u.textContent=d),o(`aws`,Qg(a.aws)),o(`awa`,`${Math.round(Math.abs(a.awa))}° ${e_(a.awa)}`),o(`heel`,Qg(Math.abs(a.heel),0),Math.abs(a.heel)>(K.multihull?18:25)?`bad`:``),this.chart){o(`depth`,a.depth>99?`–`:Qg(a.depth),a.depth<2.2?`bad`:a.depth<3.5?`warn`:``);let e=Math.round((1-t.damage)*100);o(`hull`,String(e),e<40?`bad`:e<75?`warn`:``)}o(`leeway`,Qg(Math.abs(a.leeway))),o(`rudder`,`${Qg(Math.abs(a.rudder),0)}${a.rudder>.5?` T`:a.rudder<-.5?` B`:``}`),o(`current`,a.currentSpeed>.05?`${Qg(a.currentSpeed)} → ${$g(a.currentDir)}`:`nul`),o(`tide`,Qg(n.tide.height())),this.inst.get(`tide`).closest(`button`).title=n.tide.describe(),this.harbour.update(e,t,n);let f=t.controls,p=t.aero,m=null;if(this.showTargets&&!t.autoTrim){m={...f};for(let e=0;e<12;e++)rf(m,p.awa,1,a.heel*t.side,a.aws)}let h=f.spiHoist>.05;for(let[e,n]of this.bars){n.fill.style.width=`${Math.round(f[e]*100)}%`;let r=!!m&&e!==`hike`&&(e!==`spiSheet`||h)&&(e!==`jibSheet`||!h);n.tick.style.display=r?`block`:`none`,r&&(n.tick.style.left=`${Math.round(m[e]*100)}%`);let i=e===`mainSheet`?p.main:e===`jibSheet`?p.jib:e===`spiSheet`?p.spi:null;if(n.st&&i){let[a,o]=e===`jibSheet`&&h?[`roulé`,``]:e===`mainSheet`&&f.reefing?[`ris…`,`warn`]:!t.sailsUp&&i!==p.spi?[e===`mainSheet`?`affalée`:`affalé`,``]:n_[i===p.spi&&i.status===`curl`&&i.curl>.3?`fold`:i.status],s=a;n.st.textContent!==s&&(n.st.textContent=s),n.st.className=o,e!==(h?`jibSheet`:`spiSheet`)&&this.touch.setSheet(e===`mainSheet`?`main`:`front`,s,o,r?m[e]:null)}}let g=(e,t,n)=>{e.textContent!==t&&(e.textContent=t),e.classList.toggle(`busy`,n)};g(this.plan.reef,[`Aucun`,`1 ris`,`2 ris`][t.reefWanted],f.reefing),g(this.plan.jib,K.jibs[t.jibWanted].name,f.jib!==t.jibWanted||f.jibHoist<1),this.bars.get(`spiSheet`).row.classList.toggle(`off`,!h),this.bars.get(`jibSheet`).row.classList.toggle(`off`,h),this.trim.classList.toggle(`auto`,t.autoTrim),this.autoBtn.setAttribute(`aria-checked`,String(t.autoTrim)),this.touchAuto.setAttribute(`aria-checked`,String(t.autoTrim)),this.touchSpi.classList.toggle(`on`,t.spiDeployed),this.touchSpi.setAttribute(`aria-label`,t.spiDeployed?`Affaler le spi`:`Envoyer le spi`);let _=this.tools.get(`spi`).querySelector(`span`),v=t.spiDeployed?`Affaler le spi`:`Envoyer le spi`;_.textContent!==v&&(_.textContent=v),!this.trim.classList.contains(`open`)&&[`vangOn`,`vangOff`,`cunnOn`,`cunnOff`,`backOn`,`backOff`,`travWind`,`travLee`].some(e=>this.input.isHeld(e))&&this.setFine(!0),this.telltales[0].classList.toggle(`flap`,p.jib.alpha<4.5),this.telltales[1].classList.toggle(`flap`,p.jib.alpha>p.jib.alphaOpt+6)}drawRose(e,t){let n=this.rose,r=n.getContext(`2d`),i=n.width,a=i/2,o=i/2,s=i*.385;r.clearRect(0,0,i,i);let c=e.tel,l=e=>(e-c.hdg-90)*q,u=(e,t)=>[a+Math.cos(l(e))*t,o+Math.sin(l(e))*t];r.lineCap=`round`,r.fillStyle=`rgba(255,107,87,0.2)`,r.beginPath(),r.moveTo(a,o),r.arc(a,o,s,l(c.twd-35),l(c.twd+35)),r.fill(),r.textAlign=`center`,r.textBaseline=`middle`;for(let e=0;e<360;e+=10){let t=e%30==0;r.strokeStyle=t?`rgba(240,238,230,0.75)`:`rgba(240,238,230,0.3)`,r.lineWidth=t?3:2,r.beginPath(),r.moveTo(...u(e,s)),r.lineTo(...u(e,s-(t?14:8))),r.stroke()}r.fillStyle=`#f0eee6`;for(let[e,t]of[[`N`,0],[`E`,90],[`S`,180],[`O`,270]])r.font=`700 26px "Avenir Next", "Segoe UI", system-ui, sans-serif`,r.fillText(e,...u(t,s+25));if(r.setLineDash([3,10]),r.strokeStyle=`rgba(240,238,230,0.85)`,r.lineWidth=4,r.beginPath(),r.moveTo(a,o),r.lineTo(...u(c.cog,s-18)),r.stroke(),r.setLineDash([]),t){let n=Math.atan2(t.e-e.e,t.n-e.n)/q;r.fillStyle=`#ff7a4d`,r.strokeStyle=`#0c1c28`,r.lineWidth=4,r.beginPath(),r.arc(...u(n,s),13,0,Math.PI*2),r.fill(),r.stroke()}let d=(e,t,n,i,a)=>{let[o,c]=u(e,s-4),[l,d]=u(e,s-n),[f,p,m,h]=i?[o,c,l,d]:[l,d,o,c],g=Math.atan2(h-p,m-f),_=a*3.4;r.strokeStyle=r.fillStyle=t,r.lineWidth=a,r.beginPath(),r.moveTo(f,p),r.lineTo(m-Math.cos(g)*_*.8,h-Math.sin(g)*_*.8),r.stroke(),r.beginPath(),r.moveTo(m,h),r.lineTo(m-Math.cos(g-.45)*_,h-Math.sin(g-.45)*_),r.lineTo(m-Math.cos(g+.45)*_,h-Math.sin(g+.45)*_),r.fill()};c.currentSpeed>.1&&d(c.currentDir,`#4fd19a`,Math.min(s*.6,34+c.currentSpeed*28),!1,6),d(c.twd,`#5db4ff`,s*.56,!0,9),d(c.hdg+c.awa,`#ffb638`,s*.42,!0,6),r.fillStyle=`#f0eee6`,r.beginPath(),r.moveTo(a,o-44),r.bezierCurveTo(a+20,o-16,a+19,o+12,a+14,o+38),r.lineTo(a-14,o+38),r.bezierCurveTo(a-19,o+12,a-20,o-16,a,o-44),r.fill();let f=(e,t,n,i,a,o)=>{r.strokeStyle=o,r.lineWidth=a,r.beginPath(),r.moveTo(e,t),r.lineTo(e+Math.sin(n)*i,t+Math.cos(n)*i),r.stroke()};f(a,o-10,e.side*e.aero.main.angle,44,5,`#d9482b`),f(a,o+38,-e.rudder,15,5,`#f0eee6`)}drawPolar(e,t){let n=this.polarCv,r=n.getContext(`2d`),i=n.width,a=n.height,o=`"Avenir Next", "Segoe UI", system-ui, sans-serif`;r.clearRect(0,0,i,a);let s=e.tel,c=t.curve(s.tws);if(r.textBaseline=`alphabetic`,r.fillStyle=`#f0eee6`,r.font=`600 24px ${o}`,r.textAlign=`left`,r.fillText(`Polaire`,24,40),r.textAlign=`right`,r.fillStyle=`#a9bac2`,r.font=`500 21px ${o}`,!c){r.fillText(`calcul…`,i-22,40);return}r.fillText(`cible ${Qg(t.target(s.tws,s.twa))} nds`,i-22,40);let l=a/2+24,u=a/2-44,d=Math.ceil(Math.max(4,...c.speed)+.4),f=(e,t)=>[44+Math.sin(e*q)*(t/d)*u,l-Math.cos(e*q)*(t/d)*u];r.lineWidth=1.5,r.strokeStyle=`rgba(240,238,230,0.2)`,r.textAlign=`left`;for(let e=d>8?4:2;e<d;e+=d>8?4:2)r.beginPath(),r.arc(44,l,e/d*u,-Math.PI/2,Math.PI/2),r.stroke(),r.textAlign=`right`,r.font=`500 18px ${o}`,r.fillStyle=`#8ea1ab`,r.fillText(`${e}`,37,l-e/d*u+6);for(let e of[0,45,90,135,180])r.beginPath(),r.moveTo(44,l),r.lineTo(...f(e,d)),r.stroke();let p=wf.map((e,t)=>f(e,c.speed[t]));r.beginPath(),p.forEach((e,t)=>{t===0?r.moveTo(...e):t===p.length-1?r.lineTo(...e):r.quadraticCurveTo(e[0],e[1],(e[0]+p[t+1][0])/2,(e[1]+p[t+1][1])/2)}),r.strokeStyle=`#5db4ff`,r.lineWidth=5,r.lineJoin=`round`,r.stroke(),r.textAlign=`left`;for(let[e,n]of[[c.upAngle,`près`],[c.downAngle,`portant`]]){let[i,a]=f(e,t.target(s.tws,e));r.fillStyle=`#ffd34d`,r.beginPath(),r.arc(i,a,8,0,Math.PI*2),r.fill(),r.font=`600 19px ${o}`,r.fillText(`${n} ${Math.round(e)}°`,i+15,a+(e<90?-4:16))}let[m,h]=f(Math.abs(s.twa),J(s.stw,0,d));r.strokeStyle=`rgba(255,122,77,0.6)`,r.lineWidth=3,r.beginPath(),r.moveTo(44,l),r.lineTo(m,h),r.stroke(),r.fillStyle=`#ff7a4d`,r.strokeStyle=`#0c1c28`,r.beginPath(),r.arc(m,h,11,0,Math.PI*2),r.fill(),r.stroke()}},i_=[{id:`irons`,hold:3,test:e=>Math.abs(e.tel.twa)<32&&e.tel.stw<2,msg:()=>`Tu es <b>vent debout</b> (« dans le lit du vent ») : les voiles ne portent plus. Choisis un bord et abats franchement (← ou →) jusqu'à 50–60° du vent pour reprendre de la vitesse.`},{id:`spiUpwind`,hold:2,test:e=>e.controls.spiHoist>.5&&Math.abs(e.tel.awa)<52,msg:e=>`Spi trop serré (vent apparent à ${Math.round(Math.abs(e.tel.awa))}°) : il ne fait que gîter ! Abats franchement (au-delà de 110° du vent réel) ou affale-le (${X(`spiToggle`)}).`},{id:`spiCollapse`,hold:2,test:e=>e.controls.spiHoist>.9&&e.aero.spi.status===`collapsed`&&!e.autoTrim,msg:e=>Math.abs(e.tel.awa)>158?`Le spi est <b>déventé par la grand-voile</b> : lofe un peu pour lui rendre du vent.`:`Le spi s'est effondré : <b>borde franchement</b> (${X(`spiIn`)}) ou abats. Dès qu'il claque et se regonfle, <b>rechoque</b> (${X(`spiOut`)}).`},{id:`spiStall`,hold:3,test:e=>e.controls.spiHoist>.9&&e.aero.spi.status===`stall`&&Math.abs(e.tel.awa)>70&&!e.autoTrim,msg:()=>`Spi trop bordé : choque (${X(`spiOut`)}) jusqu'à voir le guindant friser, puis reborde un poil. Et recommence : le bon réglage change à chaque risée et à chaque vague.`},{id:`reef`,hold:6,test:e=>e.reefWanted<2&&Math.abs(e.tel.heel)>(K.multihull?14:24)&&e.tel.aws>24&&e.controls.hike>.8&&e.controls.spiHoist<.1,msg:e=>`Trop de toile pour ce vent : tout le monde est au rappel et le bateau gîte encore. ${e.autoTrim?``:`Choque la GV (${X(`mainOut`)}) et p`}${e.autoTrim?`P`:``}rends ${e.reefWanted?`le deuxième`:`un`} ris (${X(`reefIn`)})${e.jibWanted===0?`, puis passe au foc de brise (${X(`jibSmaller`)})`:``}.`},{id:`reefSlow`,hold:5,test:e=>e.controls.reefing&&e.aero.main.alpha>7,msg:()=>`La grand-voile est encore gonflée : elle coince. <b>Choque-la</b> (${X(`mainOut`)}) ou lofe un peu pour finir la manœuvre.`},{id:`unreef`,hold:15,test:e=>(e.reefWanted>0||e.jibWanted>0)&&!e.controls.reefing&&e.tel.tws<14&&e.controls.spiHoist<.1,msg:()=>`Le vent a molli : tu es sous-toilé. Largue un ris (${X(`reefOut`)}) et remets un foc plus grand (${X(`jibBigger`)}).`},{id:`heel`,hold:2.5,test:e=>!K.multihull&&Math.abs(e.tel.heel)>27,msg:e=>`Trop de gîte (${Math.round(Math.abs(e.tel.heel))}°) : le bateau traîne et la barre devient dure. Fais du rappel (${X(`hikeOn`)}), descends le chariot (${X(`travLee`)}), choque un peu la GV et raidis le pataras (${X(`backOn`)}).`},{id:`flying`,hold:.6,test:e=>!!K.multihull&&Math.abs(e.tel.heel)>20&&!e.capsized,msg:()=>`La coque au vent monte trop : <b>choque la grand-voile tout de suite</b> (${X(`mainOut`)}), ou lofe un peu au près. Au-delà de 40°, c'est le chavirage.`},{id:`weatherHelm`,hold:5,test:e=>Math.abs(e.tel.rudder)>9&&e.tel.stw>3&&e.rudderInput===0,msg:()=>`Barre très ardente : la GV est trop bordée ou le bateau gîte trop. Ouvre la GV / le chariot pour rééquilibrer.`},{id:`jibLuff`,hold:3,test:e=>!e.autoTrim&&e.aero.jib.status===`luff`&&Math.abs(e.tel.awa)>18&&e.controls.spiHoist<.5,msg:()=>`Le penon <b>au vent</b> du foc se soulève : le foc faseye. Borde l'écoute de foc (${X(`jibIn`)}) ou abats un peu.`},{id:`jibStall`,hold:3,test:e=>!e.autoTrim&&e.aero.jib.alpha>e.aero.jib.alphaOpt+6&&e.controls.spiHoist<.5&&Math.abs(e.tel.awa)<140,msg:()=>`Le penon <b>sous le vent</b> du foc décroche : foc trop bordé. Choque (${X(`jibOut`)}) jusqu'à ce que les penons filent à l'horizontale.`},{id:`mainStall`,hold:4,test:e=>!e.autoTrim&&e.aero.main.status===`stall`&&Math.abs(e.tel.awa)<150,msg:()=>`La GV est trop bordée (les penons de chute s'enroulent) : choque l'écoute (${X(`mainOut`)}).`},{id:`mainLuff`,hold:4,test:e=>!e.autoTrim&&e.aero.main.status===`luff`&&Math.abs(e.tel.awa)>25,msg:()=>`La GV faseye (elle « bat ») : borde l'écoute (${X(`mainIn`)}).`},{id:`pinching`,hold:8,test:(e,t)=>{let n=t.curve(e.tel.tws);return!!n&&Math.abs(e.tel.twa)<n.upAngle-6&&Math.abs(e.tel.twa)>30&&e.tel.stw>1},msg:(e,t)=>`Tu « pinces » (serres trop le vent) : à ${Math.round(Math.abs(e.tel.twa))}° le bateau ralentit. La meilleure VMG est vers ${Math.round(t.curve(e.tel.tws).upAngle)}° : abats un peu.`},{id:`deadRun`,hold:10,test:(e,t)=>!!t.curve(e.tel.tws)&&e.controls.spiHoist>.9&&Math.abs(e.tel.twa)>168,msg:(e,t)=>`Plein vent arrière sous spi asymétrique, c'est lent : lofe vers ${Math.round(t.curve(e.tel.tws)?.downAngle??145)}° et empanne pour progresser en zigzag (meilleure VMG).`},{id:`current`,hold:6,test:e=>e.tel.currentSpeed>.6&&Math.abs((e.tel.cog-e.tel.hdg+540)%360-180)>12,msg:e=>`Le courant (${e.tel.currentSpeed.toFixed(1)} nds) te déporte : ta route fond (${Math.round(e.tel.cog)}°) diffère de ton cap (${Math.round(e.tel.hdg)}°). Vise en amont du courant.`}],a_=class{timers=new Map;last=new Map;time=0;globalCooldown=0;update(e,t,n,r){this.time+=e,this.globalCooldown-=e;for(let i of i_){let a=i.test(t,n),o=a?(this.timers.get(i.id)??0)+e:0;if(this.timers.set(i.id,o),a&&o>i.hold&&this.globalCooldown<=0&&this.time-(this.last.get(i.id)??-999)>35){r.coach(i.msg(t,n)),this.last.set(i.id,this.time),this.globalCooldown=8;break}}}onEvent(e,t,n){switch(e.type){case`capsize`:n.hideCoach(),n.toast(`<b>Chaviré !</b> L'équipage monte sur la dérive pour redresser le bateau`,`bad`,5e3);break;case`righted`:n.toast(`Redressé ! Borde doucement pour repartir`,`good`,3e3);break;case`tack`:n.toast(`Virement de bord → amures <b>${t.tel.tack}</b>`,`info`,2500);break;case`gybe`:n.toast(`Empannage contrôlé → amures <b>${t.tel.tack}</b>`,`good`,2500),t.controls.spiHoist>.5&&n.coach(`Empannage sous spi : le spi passe <b>devant l'étai</b> et se dégonfle. Reborde la nouvelle écoute (${X(`spiIn`)}) pour le regonfler.`);break;case`crashGybe`:n.toast(`<b>Empannage « chinois » !</b> La bôme a traversé violemment.`,`bad`,4500),n.coach(`Pour empanner proprement : <b>borde la GV</b> (${X(`mainIn`)}) avant de passer le vent arrière, puis choque dès qu'elle est passée.`);break;case`broach`:n.toast(`<b>Départ au lof !</b> Le safran a décroché sous la gîte.`,`bad`,4e3),n.coach(`Le bateau gîtait trop : le safran est sorti de l'eau et ne tient plus. Anticipe les risées en choquant la GV / le spi et en abattant.`);break;case`knockdown`:n.toast(`<b>Couché !</b> La quille va redresser le bateau.`,`bad`,4e3);break;case`aground`:n.toast(`<b>Échoué !</b> La quille est posée sur le sable.`,`bad`,4500);break;case`crash`:n.toast(e.speedBefore>1.6?`<b>Choc violent !</b> La coque est touchée.`:`<b>Tu as touché !</b> Ralentis et dégage-toi.`,`bad`,4500);break;case`bump`:n.toast(`Tu as heurté une bouée.`,`bad`,3e3);break;case`reefed`:n.toast(t.reefWanted?`${t.reefWanted===1?`Premier ris pris`:`Deuxième ris pris`}. Reborde la grand-voile.`:`Grand-voile haute`,`good`,2500);break;case`jibChanged`:n.toast(`${[`Foc`,`Foc de brise`,`Tourmentin`][t.jibWanted]} à poste`,`good`,2500);break;case`spiUp`:n.toast(`Envoi du spi…`,`info`,2e3);break;case`spiDown`:n.toast(`Affalage du spi`,`info`,2e3)}}},o_=class{ctx;master;noise;laps=[];waves=[];surf=[];lastWash;lapAt=0;surfAt=0;scrapeAt=0;falling=!1;flapAt=0;clickAt=0;slamAt=0;lastLoad=1;flutterAt=0;active=!1;volume=.7;waterVolume=1;muted=!1;init(){if(this.ctx)this.ctx.resume();else try{let e=new AudioContext;this.ctx=e;let t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination);let n=e.sampleRate;this.noise=e.createBuffer(1,n,n);let r=this.noise.getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;for(let e=0;e<5;e++)this.laps.push(this.wash(.55+e*.09,.22,260,1900,2600)),this.waves.push(this.wash(1.3+e*.16,.3,170,2600,5200));for(let e=0;e<3;e++)this.surf.push(this.wash(3+e*.5,.38,90,1500,5200))}catch{this.ctx=void 0}}wash(e,t,n,r,i){let a=this.ctx,o=a.sampleRate,s=Math.floor(e*o),c=a.createBuffer(2,s,o),l=c.getChannelData(0),u=c.getChannelData(1),d=e=>e<t?(e/t)**2:((1-e)/(1-t))**2.4,f=[Math.random(),Math.random(),Math.random()];for(let a=0;a<i*e;a++){let e=Math.random(),i=.7+.3*Math.sin(e*17*(.6+f[0])+f[1]*6);if(Math.random()>d(e)*i)continue;let a=Math.max(0,(e-t)/(1-t)),c=n*(r/n)**+Math.min(1,Math.random()**1.7+a*.22),p=(.7+Math.random()*.5)/c,m=Math.min(s,Math.floor(p*7*o)),h=Math.sqrt(n/c)*(.25+Math.random()**3),g=.5+(Math.random()-.5)*.9,_=Math.random()*6.28,v=Math.floor(e*(s-m));for(let e=0;e<m;e++){let t=e/o,n=Math.sin(6.2832*c*t+_)*Math.exp(-t/p)*Math.min(1,t/(p*.5))*h;l[v+e]+=n*(1-g),u[v+e]+=n*g}}let p=0;for(let e=0;e<s;e+=1)p=Math.max(p,Math.abs(l[e]),Math.abs(u[e]));let m=.8/(p||1);for(let e=0;e<s;e++)l[e]*=m,u[e]*=m;return c}water(e,t,n,r=0,i=0){let a=this.ctx,o=a.currentTime+i,s=a.createBufferSource(),c=a.createBiquadFilter(),l=a.createGain(),u=a.createStereoPanner(),d=Math.floor(Math.random()*e.length);e[d]===this.lastWash&&(d=(d+1)%e.length),s.buffer=this.lastWash=e[d],s.playbackRate.value=.82+Math.random()*.36,c.type=`lowpass`,c.frequency.value=n,c.Q.value=.3,l.gain.value=t*this.waterVolume,u.pan.value=J(r,-1,1),s.connect(c).connect(l).connect(u).connect(this.master),s.start(o)}hit(e,t,n,r,i,a,o=0,s=.004){let c=this.ctx,l=c.currentTime+o,u=c.createBufferSource(),d=c.createBiquadFilter(),f=c.createGain();u.buffer=this.noise,d.type=e,d.Q.value=r,d.frequency.setValueAtTime(t,l),d.frequency.exponentialRampToValueAtTime(n,l+i),f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(a,l+s),f.gain.exponentialRampToValueAtTime(5e-4,l+i),u.connect(d).connect(f).connect(this.master),u.start(l,Math.random()*.5,i+.05)}tone(e,t,n,r,i,a=0,o=.006){let s=this.ctx,c=s.currentTime+a,l=s.createOscillator(),u=s.createGain();l.type=e,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(n,c+r),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(i,c+o),u.gain.exponentialRampToValueAtTime(5e-4,c+r),l.connect(u).connect(this.master),l.start(c),l.stop(c+r+.05)}update(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime;if(this.active=t.active,this.master.gain.setTargetAtTime(this.muted||!t.active?0:this.volume*3.2,r,.12),!t.active)return;let i=t.boat,a=Math.abs(i.tel.stw),o=J(-i.pitchRate*2.6-i.heaveRate*.6,0,1),s=Y(.8,7,a);if(o>.07&&!this.falling&&r>this.lapAt&&a>.6){this.falling=!0;let e=J(.25+o,0,1);a>3.2?this.water(this.waves,(.07+.2*s)*e,700+1500*s*e,(Math.random()-.5)*.5):this.water(this.laps,(.05+.12*s)*e,900+500*e,(Math.random()-.5)*.7),this.lapAt=r+1.1+Math.random()*.7}else o<.03&&(this.falling=!1);if(r>this.lapAt+2.2&&(this.water(this.laps,.045+.07*s,1e3,(Math.random()-.5)*.9),this.lapAt=r+Math.random()*2.4-.6),t.slam>.25&&r>this.slamAt&&(this.slamAt=r+1.2,this.hit(`lowpass`,300,70,.7,.3,.42*t.slam,0,.015),this.water(this.waves,.42*t.slam,2600,0,.04)),t.breakers&&r>this.surfAt){let e=1-Y(15,170,t.breakers.distance);e>0&&(this.water(this.surf,.34*e*e,380+1500*e,t.breakers.pan*.85),this.surfAt=r+2.1+Math.random()*1.7)}if(t.scraping>.12&&r>this.scrapeAt){this.scrapeAt=r+.09+Math.random()*.1;let e=J(t.scraping,0,1);this.hit(`bandpass`,240+Math.random()*380,170,1.6,.16,.3*e,0,.03)}let c=i.controls,l=i.aero,u=e=>1-Y(-3,4,e),d=c.spiHoist>.6?1-Y(.2,.5,c.spiFill):0,f=Math.max(u(l.main.alpha),u(l.jib.alpha)*.7*(1-c.spiHoist),d)*Y(3,14,i.tel.aws);if(f>.08&&r>this.flapAt){this.flapAt=r+(.075+Math.random()*.12)*(1.6-.5*Y(5,20,i.tel.aws));let e=260+Math.random()*420;this.hit(`bandpass`,e*1.7,e*.7,.9,.05+Math.random()*.06,f*(.2+Math.random()*.3)),Math.random()<.2&&this.hit(`highpass`,1700,1200,.5,.025,f*.12)}if(t.sheeting&&r>this.clickAt&&(t.sheeting>0?(this.clickAt=r+.085,this.hit(`bandpass`,2600,2200,5,.022,.3),this.tone(`triangle`,1250,1100,.02,.05)):(this.clickAt=r+.13,this.hit(`bandpass`,620,480,1.4,.1,.06,0,.03))),c.spiHoist>.9&&c.spiFill>.6&&c.spiFold>.05&&r>this.flutterAt){let e=Y(.05,.5,c.spiFold);this.flutterAt=r+(.15-.075*e)*(.8+Math.random()*.4);let t=900+Math.random()*500;this.hit(`bandpass`,t,t*.55,1.1,.035,(.05+.2*e)*Y(2,12,i.tel.aws))}if(this.lastLoad<1.05&&c.spiLoad>1.1){let e=J(c.spiLoad-1,.2,1);this.hit(`lowpass`,1500,160,.8,.12,.6*e),this.hit(`lowpass`,300,65,1,.35,.7*e,.02,.02)}this.lastLoad=c.spiLoad}impact(e,t){if(!this.ready)return;let n=J(t/3,.25,1);if(e===`aground`)this.tone(`sine`,85,40,.4,.5*n),this.hit(`lowpass`,380,110,.6,.7,.4*n,0,.05);else if(e===`bump`)this.tone(`sine`,190,120,.22,.4*n),this.tone(`triangle`,410,380,.6,.09*n),this.hit(`lowpass`,700,200,.8,.12,.35*n);else{this.tone(`sine`,95,34,.55,.9*n),this.hit(`lowpass`,1200,130,.8,.35,.9*n);for(let e=0;e<6;e++)this.hit(`bandpass`,700+Math.random()*1700,260,2.5,.05+Math.random()*.08,.4*n*(1-e/8),.03+e*.055+Math.random()*.03)}}chain(e){if(this.ready)for(let t=0;t<e;t+=.045+Math.random()*.02)this.hit(`bandpass`,1500+Math.random()*1300,700,3,.03,.2*(1-.6*t/e),t)}whoosh(){this.ready&&(this.hit(`bandpass`,500,2600,1.2,.35,.4),this.hit(`bandpass`,2400,500,1,.9,.25,.25))}pickup(){this.ready&&[880,1175,1568].forEach((e,t)=>this.tone(`triangle`,e,e,.16,.12,t*.055))}miss(){this.ready&&this.tone(`triangle`,260,165,.32,.2)}alarm(){if(this.ready)for(let e=0;e<3;e++)this.tone(`square`,1950,1950,.09,.05,e*.17,.004)}boom(e){if(!this.ready)return;let t=e?1:.35;this.tone(`sine`,120,48,.28,.6*t),this.hit(`lowpass`,900,160,.8,.18,.5*t),e&&this.hit(`bandpass`,1500,500,2,.12,.3,.05)}chime(){this.ready&&[659,988].forEach((e,t)=>{this.tone(`sine`,e,e,.55,.16,t*.09),this.tone(`sine`,e*2,e*2,.25,.035,t*.09)})}horn(e=.6,t=330){if(!this.ready)return;let n=this.ctx,r=n.currentTime,i=n.createBiquadFilter(),a=n.createGain();i.type=`lowpass`,i.frequency.setValueAtTime(500,r),i.frequency.linearRampToValueAtTime(1500,r+.06),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(.16,r+.04),a.gain.setValueAtTime(.16,r+e),a.gain.exponentialRampToValueAtTime(5e-4,r+e+.18);for(let a of[1,1.006,1.26]){let o=n.createOscillator();o.type=`sawtooth`,o.frequency.setValueAtTime(t*a*.94,r),o.frequency.linearRampToValueAtTime(t*a,r+.07),o.connect(i),o.start(r),o.stop(r+e+.2)}i.connect(a).connect(this.master)}get ready(){return!!this.ctx&&!this.muted&&this.active}},s_={a:0,b:1,x:2,y:3,lb:4,rb:5,lt:6,rt:7,back:8,start:9,l3:10,r3:11,up:12,down:13,left:14,right:15};function c_(e,t=.14,n=1.6){let r=J((Math.abs(e)-t)/(.96-t),0,1);return Math.sign(e)*r**+n}var l_=e=>J((e-.06)/.9,0,1)**1.4;function u_(e,t){let n=new Map,r=(e,t)=>t>.001&&n.set(e,Math.min(1,t)),i=t=>e.buttons[t]?.value??0,a=t=>+!!e.buttons[t]?.pressed,o=c_(e.axes[0]??0);r(`helmRight`,o),r(`helmLeft`,-o),r(`mainIn`,l_(i(s_.rt))),r(`mainOut`,l_(i(s_.lt)));let s=e.axes[2]??0,c=e.axes[3]??0;if(Math.abs(c)>Math.abs(s)){let e=c_(c,.2);r(t?`spiIn`:`jibIn`,e),r(t?`spiOut`:`jibOut`,-e)}return a(s_.b)||(r(`hikeOff`,a(s_.lb)),r(`hikeOn`,a(s_.rb)),r(`travWind`,a(s_.left)),r(`travLee`,a(s_.right)),r(`vangOn`,a(s_.up)),r(`vangOff`,a(s_.down))),n}var d_=[[s_.a,`spiToggle`],[s_.x,`autoTrim`],[s_.y,`camera`],[s_.back,`chart`],[s_.l3,`weather`],[s_.start,`pause`]],f_=[[s_.down,`reefIn`],[s_.up,`reefOut`],[s_.left,`jibSmaller`],[s_.right,`jibBigger`],[s_.y,`mob`],[s_.a,`moor`],[s_.x,`sails`],[s_.lb,`chainIn`],[s_.rb,`chainOut`]],p_={xbox:{a:`A`,b:`B`,x:`X`,y:`Y`,lb:`LB`,rb:`RB`,lt:`LT`,rt:`RT`,back:`⧉`,start:`☰`,l3:`L3`,r3:`R3`,up:`✚↑`,down:`✚↓`,left:`✚←`,right:`✚→`},quest:{a:`A`,b:`B`,x:`X`,y:`Y`,lb:`Poignée G`,rb:`Poignée D`,lt:`Gâchette G`,rt:`Gâchette D`,back:`Y`,start:`Appui stick G`,l3:`–`,r3:`Appui stick D`,up:`D↑`,down:`D↓`,left:`D←`,right:`D→`},ps:{a:`✕`,b:`○`,x:`□`,y:`△`,lb:`L1`,rb:`R1`,lt:`L2`,rt:`R2`,back:`Create`,start:`Options`,l3:`L3`,r3:`R3`,up:`✚↑`,down:`✚↓`,left:`✚←`,right:`✚→`}},m_=e=>e===`Meta Quest`?`quest`:/054c|playstation|dualsense|dualshock|wireless controller/i.test(e)&&!/xbox/i.test(e)?`ps`:`xbox`;function h_(e){let t=p_[e];return{helmLeft:`G←`,helmRight:`G→`,mainIn:t.rt,mainOut:t.lt,jibIn:`D↓`,jibOut:`D↑`,spiIn:`D↓`,spiOut:`D↑`,hikeOn:t.rb,hikeOff:t.lb,travWind:t.left,travLee:t.right,vangOn:t.up,vangOff:t.down,spiToggle:t.a,autoTrim:t.x,camera:e===`quest`?`–`:t.y,chart:t.back,weather:t.l3,pause:t.start,reefIn:`${t.b}+↓`,reefOut:`${t.b}+↑`,jibSmaller:`${t.b}+←`,jibBigger:`${t.b}+→`,mob:`${t.b}+${t.y}`,missions:`${t.b}+${t.y}`,moor:`${t.b}+${t.a}`,sails:`${t.b}+${t.x}`,chainIn:`${t.b}+${t.lb}`,chainOut:`${t.b}+${t.rb}`}}function g_(e=``){let t=p_[m_(e)],n=m_(e)===`quest`;return[...n?[[`Prendre la barre en main`,[t.rb]],[`Prendre l'écoute la plus proche en main`,[t.lb]]]:[],[`Barrer`,[`Stick gauche`]],[`Grand-voile : border, choquer`,[t.rt,t.lt]],[`Foc ou spi : border, choquer`,[`Stick droit ↓`,`↑`]],[`Tourner la vue, la recentrer`,[`Stick droit ← →`,t.r3]],[`Spi : envoyer ou affaler`,[t.a]],[`Auto-réglage des écoutes`,[t.x]],...n?[]:[[`Caméra`,[t.y]]],...n?[]:[[`Rappel : plus, moins`,[t.rb,t.lb]]],[`Chariot, hale-bas`,[`✚ ← →`,`✚ ↑ ↓`]],[`Prendre, larguer un ris`,[`${t.b} + ✚ ↓`,`↑`]],[`Foc plus petit, plus grand`,[`${t.b} + ✚ ←`,`→`]],[`S'amarrer, jeter l'ancre, larguer`,[`${t.b} + ${t.a}`]],[`Affaler, hisser les voiles`,[`${t.b} + ${t.x}`]],[`Chaîne : reprendre, filer`,[`${t.b} + ${t.lb}`,t.rb]],[`Exercice « homme à la mer », missions (histoire)`,[`${t.b} + ${t.y}`]],[`Carte marine, météo`,[t.back,t.l3]],[`Menu`,[t.start]],[`Dans les menus : valider, retour, onglets`,[t.a,t.b,`${t.lb} ${t.rb}`]]]}var __=`button, input, select, a[href]`,v_=class{input;hooks;rumbleOn=!0;headset=null;headsetRumble=()=>{};id=``;index=-1;was=[];repeat=0;dir=``;busyUntil=0;nextHum=0;constructor(e,t){this.input=e,this.hooks=t,window.addEventListener(`gamepadconnected`,e=>{e.gamepad.mapping===`standard`&&(this.id||=e.gamepad.id,t.connected(e.gamepad.id))}),window.addEventListener(`gamepaddisconnected`,e=>{if(e.gamepad.index!==this.index)return;let n=this.input.device===`pad`;this.index=-1,this.was=[],this.input.pad.clear(),n&&this.input.use(`keyboard`),t.lost(n)})}update(e){let t=this.headset?this.worn():this.pick();if(this.input.pad.clear(),!t)return;let n=t.buttons.map(e=>e.pressed),r=e=>n[e]&&!this.was[e],i=this.hooks.panel();if(this.hooks.sailing()){let n=u_(t,this.hooks.spi());if(i)for(let e of[`hikeOn`,`hikeOff`,`travWind`,`travLee`,`vangOn`,`vangOff`])n.delete(e);this.input.pad=n;let a=t.axes[2]??0;if(Math.abs(a)>Math.abs(t.axes[3]??0)){let t=c_(a,.2);t&&this.hooks.turnView(-t*2.2*e)}r(s_.r3)&&this.hooks.centerView()}if(i)this.browse(i,t,r,e);else{this.dir=``,r(s_.b)&&this.hooks.back();for(let[e,t]of n[s_.b]?f_:d_)r(e)&&this.input.fire(t)}this.was=n}worn(){let e=this.headset(!!this.hooks.panel()&&!this.hooks.sailing());return e&&(this.input.device!==`pad`||this.id!==`Meta Quest`)&&(this.id=`Meta Quest`,this.was=[],this.input.use(`pad`,h_(`quest`))),e}pick(){let e=(navigator.getGamepads?.()??[]).filter(e=>!!e?.connected&&e.mapping===`standard`),t=e=>e.buttons.some(e=>e.pressed||e.value>.2)||e.axes.some(e=>Math.abs(e)>.35),n=e.find(e=>e.index===this.index),r=n&&t(n)?n:e.find(t)??n;return r?(r.index!==this.index&&(this.index=r.index,this.was=[]),t(r)&&(this.input.device!==`pad`||this.id!==r.id)&&(this.id=r.id,this.input.use(`pad`,h_(m_(r.id)))),r):null}browse(e,t,n,r){if(this.input.device!==`pad`)return;let i=!this.hooks.sailing(),a=[...e.querySelectorAll(__)].filter(e=>!e.disabled&&y_(e).width>0),o=a.find(e=>e===document.activeElement);if(!o&&i&&(o=this.focus(this.first(e,a))),n(s_.b))return this.hooks.back();if(n(s_.start))return this.input.fire(`pause`);if(n(s_.lb)||n(s_.rb)){let e=a.filter(e=>e.dataset.tab),t=e.findIndex(e=>e.getAttribute(`aria-selected`)===`true`);t>=0&&(e[(t+(n(s_.rb)?1:e.length-1))%e.length].click(),document.activeElement?.blur());return}if(n(s_.a)){o?o.click():this.focus(this.first(e,a));return}if(i){let n=c_(t.axes[3]??0,.2),i=n&&[e,...e.querySelectorAll(`*`)].find(e=>e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY));i&&(i.scrollTop+=n*900*r)}let s=i?t.axes:[0,0],c=e=>t.buttons[e]?.pressed,l=c(s_.up)||s[1]<-.6?`up`:c(s_.down)||s[1]>.6?`down`:c(s_.left)||s[0]<-.6?`left`:c(s_.right)||s[0]>.6?`right`:``;if(this.repeat-=r,!(l===this.dir&&(this.repeat>0||!l))&&(this.repeat=l===this.dir?.09:.38,this.dir=l,l)){if(!o)this.focus(this.first(e,a));else if(o instanceof HTMLInputElement&&o.type===`range`&&(l===`left`||l===`right`)){let e=Math.max(1,Math.round((+o.max-o.min)/(+o.step||1)/25));l===`right`?o.stepUp(e):o.stepDown(e),o.dispatchEvent(new Event(`input`,{bubbles:!0}))}else this.focus(b_(o,a,l))}}first(e,t){let n=e.querySelector(`.resume, .go, .next, .again, .close`);return n&&t.includes(n)?n:t.find(e=>!e.dataset.tab)??t.find(e=>e.getAttribute(`aria-selected`)===`true`)??t[0]}focus(e){return e?.focus({preventScroll:!0}),(e?.closest(`label`)??e)?.scrollIntoView({block:`nearest`}),e}rumble(e,t,n){this.busyUntil=performance.now()+n,this.play(e,t,n)}hum(e,t){let n=performance.now();n<this.busyUntil||n<this.nextHum||e+t<.02||(this.nextHum=n+90,this.play(e,t,130))}play(e,t,n){if(this.rumbleOn&&this.input.device===`pad`){if(this.headset)return this.headsetRumble(e,t,n);(navigator.getGamepads?.()[this.index]?.vibrationActuator)?.playEffect?.(`dual-rumble`,{startDelay:0,duration:n,strongMagnitude:J(e,0,1),weakMagnitude:J(t,0,1)}).catch(()=>{})}}},y_=e=>(e.closest(`label`)??e).getBoundingClientRect();function b_(e,t,n){let r=y_(e),i=e,a=1/0;for(let o of t){if(o===e)continue;let t=y_(o),s=n===`up`||n===`down`,c=n===`down`?t.top-r.bottom:n===`up`?r.top-t.bottom:n===`right`?t.left-r.right:r.left-t.right;if(c<-4)continue;let l=s?Math.max(0,t.left-r.right,r.left-t.right):Math.max(0,t.top-r.bottom,r.top-t.bottom);if(!s&&l>0)continue;let u=Math.max(0,c)+l*2;u<a&&([i,a]=[o,u])}return i}var x_=e=>{let t=Wd(e.ctx.boat,e.ctx.env.seabed.pontoon);return Math.hypot(t.gap,t.past)},S_=e=>Math.abs(e.ctx.boat.tel.twa),C_=e=>{let t=e.ctx.boat.tel,n=e.ctx.polar.target(t.tws,t.twa);return n>0?t.stw/n*100:0},w_=(e,t)=>{let n=e.ctx.marks.get(t);return n?Math.hypot(n.e-e.ctx.boat.e,n.n-e.ctx.boat.n):1/0},T_=(e,t={})=>({wind:{tws:e,twd:0,gustiness:.05,shiftAmp:0,...t},sea:{swellHeight:.3,swellPeriod:8,swellDir:330,windSeaFactor:.6},tide:{currentMax:0}}),E_=[{id:`allures`,title:`1. Le vent et les allures`,summary:`Près, travers, largue, vent arrière… et la zone interdite.`,intro:`Un voilier ne peut pas remonter directement face au vent : sous ~35° du vent, les voiles <b>faseyent</b> (elles battent comme un drapeau). Les différents angles par rapport au vent s'appellent les <b>allures</b>.
      <br><br>Repère le vent avec la <b>flèche bleue</b> de la rose (en haut à droite) et la <b>girouette rouge</b> en tête de mât. Les voiles sont réglées automatiquement : concentre-toi sur la barre (<kbd>←</kbd> <kbd>→</kbd>).
      <br><br><i>Lofer</i> = tourner vers le vent. <i>Abattre</i> = s'en éloigner.`,weather:T_(10),start:{heading:90,speed:5,autoTrim:!0},steps:[{text:`Lofe jusqu'au <b>près</b> : angle du vent réel entre 38° et 55°. Tiens 5 s.`,check:e=>S_(e)>=38&&S_(e)<=55,hold:5},{text:`Continue de lofer sous 30° : tu entres dans la <b>zone de vent debout</b>. Observe les voiles faseyer et le bateau ralentir.`,check:e=>S_(e)<30,hold:2},{text:`Abats jusqu'au <b>travers</b> (vent à 80–100°, perpendiculaire au bateau). Tiens 5 s : c'est souvent l'allure la plus rapide sans spi.`,check:e=>S_(e)>=80&&S_(e)<=100,hold:5},{text:`Abats encore jusqu'au <b>grand largue</b> (130–155°). Tiens 5 s.`,check:e=>S_(e)>=130&&S_(e)<=155,hold:5},{text:`Termine <b>vent arrière</b> (165–180°). Remarque : le vent apparent faiblit, et le foc est déventé par la grand-voile.`,check:e=>S_(e)>=165,hold:5}],outro:`Tu connais les allures ! Remarque que le <b>vent apparent</b> (flèche orange) change avec la vitesse : au près il est plus fort et plus « devant » que le vent réel ; au vent arrière il est plus faible.`},{id:`penons`,title:`2. Régler les voiles avec les penons`,summary:`Lire les brins de laine pour trouver le réglage parfait.`,intro:`Les <b>penons</b> sont des brins de laine collés près du guindant du foc, de chaque côté. Ils montrent si l'air s'écoule bien sur la voile :
      <ul><li>penon <b>vert (au vent)</b> qui se soulève → voile trop choquée : elle faseye ;</li>
      <li>penon <b>rouge (sous le vent)</b> qui décroche → voile trop bordée : l'écoulement décolle ;</li>
      <li>les deux à l'horizontale → parfait.</li></ul>
      Écoute du foc : ${X(`jibIn`)} border / ${X(`jibOut`)} choquer. Grand-voile : ${X(`mainIn`)} / ${X(`mainOut`)}. Regarde le panneau « Penons du foc », dans les réglages, ou les penons sur la voile en vue ${X(`camera`)} « Réglage des voiles ».`,weather:T_(10),start:{heading:315,speed:5,autoTrim:!1},steps:[{text:`Choque le foc (${X(`jibOut`)}) jusqu'à voir les penons <b>au vent</b> (verts) se soulever.`,check:e=>e.ctx.boat.aero.jib.alpha<4.5,hold:1.5},{text:`Maintenant borde trop (${X(`jibIn`)}) : les penons <b>sous le vent</b> (rouges) décrochent.`,check:e=>e.ctx.boat.aero.jib.alpha>e.ctx.boat.aero.jib.alphaOpt+6,hold:1.5},{text:`Trouve le réglage où <b>tous les penons filent</b> à l'horizontale, au près (40–60° du vent). Tiens 6 s.`,check:e=>{let t=e.ctx.boat.aero.jib;return t.alpha>=4.5&&t.alpha<=t.alphaOpt+6&&S_(e)>36&&S_(e)<62},hold:6},{text:`Règle la grand-voile : ni faseyante, ni décrochée (penons de chute qui volent). Tiens 6 s.`,check:e=>e.ctx.boat.aero.main.status===`ok`&&e.ctx.boat.aero.jib.status===`ok`,hold:6},{text:`Atteins <b>90 % de la polaire</b> au près en barrant sans à-coups. Tiens 5 s.`,check:e=>C_(e)>=90&&S_(e)<65,hold:5}],outro:`Bravo ! Astuce de régatier : au près, on règle les voiles puis on <b>barre aux penons</b> : si les verts se lèvent, on abat un peu ; si les rouges décrochent, on lofe.`},{id:`virement`,title:`3. Virer de bord`,summary:`Passer le nez du bateau dans le vent sans s'arrêter.`,intro:`Le <b>virement de bord</b> fait passer l'avant du bateau par le lit du vent pour changer d'amures. Les voiles changent de côté.
      <br><br>Clés de la réussite : avoir de la <b>vitesse</b> avant, tourner <b>franchement</b> mais sans mettre toute la barre (un safran braqué à fond freine), et <b>abattre</b> un peu après le virement pour relancer avant de remonter au près.
      <br>Le réglage des voiles est automatique ici. L'équipage change de bord pour le rappel.`,weather:T_(12),start:{heading:315,speed:5.5,autoTrim:!0},steps:[{text:`Prends de la vitesse au près : plus de 5 nœuds.`,check:e=>e.ctx.boat.tel.stw>5&&S_(e)<65,hold:2},{text:`Vire de bord : lofe franchement (vers le vent) et laisse le bateau passer de l'autre côté. Reprends le près à plus de 3,5 nœuds.`,check:e=>e.events.some(e=>e.type===`tack`)&&S_(e)>35&&S_(e)<65&&e.ctx.boat.tel.stw>3.5},{text:`Enchaîne <b>deux virements</b> de plus en gardant de la vitesse (plus de 4 nœuds après chacun).`,check:e=>e.events.filter(e=>e.type===`tack`).length>=2&&e.ctx.boat.tel.stw>4&&S_(e)<65}],outro:`Un virement coûte en général 2 à 3 longueurs de bateau. En régate on limite donc leur nombre, sauf pour profiter d'une <b>bascule</b> de vent.`},{id:`empannage`,title:`4. Empanner en sécurité`,summary:`Passer l'arrière dans le vent sans « empannage chinois ».`,intro:`L'<b>empannage</b> fait passer l'arrière du bateau dans le vent : la bôme traverse le cockpit d'un bord à l'autre. Si la grand-voile est grande ouverte, elle traverse violemment (<b>empannage chinois</b>) : départ au lof, casse, coup de bôme…
      <br><br>Méthode : <b>border la GV</b> avant, abattre doucement jusqu'à ce que la bôme passe, puis <b>choquer</b> aussitôt sur le nouveau bord et contrer à la barre.
      <br>GV : ${X(`mainIn`)} border / ${X(`mainOut`)} choquer. Le foc reste en auto.`,weather:T_(13),start:{heading:145,speed:6,autoTrim:!1},setup:e=>{e.boat.controls.mainSheet=.15,e.boat.controls.jibSheet=.3},steps:[{text:`Navigue au grand largue (120–160°) et <b>borde la grand-voile</b> à plus de 60 % (${X(`mainIn`)}).`,check:e=>e.ctx.boat.controls.mainSheet>.6&&S_(e)>115,hold:1},{text:`Abats doucement (éloigne-toi du vent) jusqu'à ce que la bôme passe de l'autre côté.`,check:e=>e.events.some(e=>e.type===`gybe`),fail:e=>e.events.some(e=>e.type===`crashGybe`)?`Empannage chinois ! La GV était trop ouverte. Reprends l'exercice.`:null},{text:`Choque la grand-voile (${X(`mainOut`)}) sous 35 % et stabilise-toi au grand largue (120–160°).`,check:e=>e.ctx.boat.controls.mainSheet<.35&&S_(e)>115&&S_(e)<165,hold:3}],outro:`Parfait. Dans la brise, on empanne <b>à pleine vitesse</b> : le vent apparent est alors plus faible et les efforts dans la bôme réduits.`},{id:`vmg`,title:`5. Remonter au vent : la VMG`,summary:`Trouver le meilleur angle de près et tirer des bords.`,intro:`Pour atteindre un point au vent, il faut zigzaguer (<b>tirer des bords</b>). Quel angle choisir ? Plus serré = plus court mais plus lent. La <b>VMG</b> (Velocity Made Good) mesure la vitesse utile vers le vent : <code>VMG = vitesse × cos(angle)</code>.
      <br><br>Le diagramme polaire (à droite) montre la vitesse du bateau à chaque angle ; le <b>point jaune</b> marque la meilleure VMG. Les <b>laylines</b> en pointillés (touche ${X(`laylines`)}) indiquent quand virer pour atteindre la bouée sans bord inutile.`,weather:T_(12,{shiftAmp:0}),start:{heading:315,speed:5,autoTrim:!0},setup:e=>{e.marks.clear(),e.marks.add(`W`,e.boat.e+0,e.boat.n+550,`target`,`Bouée au vent`),e.marks.showLaylines=!0},steps:[{text:`Navigue au près avec une VMG ≥ 92 % de la VMG optimale (affichée sur la polaire). Tiens 10 s.`,check:e=>{let t=e.ctx.polar.curve(e.ctx.boat.tel.tws);return!!t&&e.ctx.boat.tel.vmg>=.92*t.upVmg},hold:10},{text:`Rejoins la <b>bouée verte</b> au vent (moins de 25 m). Vire sur la layline !`,check:e=>w_(e,`W`)<25}],outro:`Tu as fait du « près serré » efficace. Un J/80 remonte à ~40–42° du vent réel par 12 nœuds. Les virements sur la layline évitent de parcourir de la distance en trop.`},{id:`brise`,title:`6. Gîte et réglages dans la brise`,summary:`Rappel, pataras, cunningham, chariot : dépuissancer.`,intro:`Par 20 nœuds, le bateau a <b>trop de puissance</b> : il gîte, la barre devient dure, il dérape. Il faut réduire la puissance tout en gardant la vitesse :
      <ul><li><b>Rappel</b> (${X(`hikeOn`)}) : tout le monde au vent ;</li>
      <li><b>Pataras</b> (${X(`backOn`)}) : cintre le mât, aplatit les voiles ;</li>
      <li><b>Cunningham</b> (${X(`cunnOn`)}) : avance le creux et réduit la traînée ;</li>
      <li><b>Chariot</b> sous le vent (${X(`travLee`)}) et <b>écoute</b> choquée dans les risées.</li></ul>`,weather:{wind:{tws:20,twd:0,gustiness:.25,shiftAmp:5},sea:{swellHeight:1.2,swellPeriod:9,swellDir:340,windSeaFactor:1},tide:{currentMax:0}},start:{heading:315,speed:5,autoTrim:!1},setup:e=>{let t=e.boat.controls;t.hike=.2,t.backstay=.1,t.cunningham=.1,t.mainSheet=.8,t.jibSheet=.85,e.boat.autoHike=!1},steps:[{text:`Mets l'équipage au <b>rappel maximal</b> (${X(`hikeOn`)}).`,check:e=>e.ctx.boat.controls.hike>.95},{text:`Raidis le <b>pataras</b> au-delà de 70 % (${X(`backOn`)}).`,check:e=>e.ctx.boat.controls.backstay>.7},{text:`Raidis le <b>cunningham</b> au-delà de 60 % (${X(`cunnOn`)}).`,check:e=>e.ctx.boat.controls.cunningham>.6},{text:`Tiens 15 s au près (< 60°) avec <b>moins de 25° de gîte</b> et plus de 5,5 nœuds. Joue du chariot et de l'écoute dans les risées.`,check:e=>Math.abs(e.ctx.boat.tel.heel)<25&&e.ctx.boat.tel.stw>5.5&&S_(e)<60,hold:15}],outro:`Un bateau à plat est un bateau rapide ! Dans les risées (taches sombres sur l'eau), anticipe : choque le chariot <i>avant</i> que la gîte n'arrive.`},{id:`spi`,title:`7. Le spi asymétrique`,summary:`Envoyer, régler et affaler le spi.`,intro:`Le <b>spi asymétrique</b> (51 m², trois fois la grand-voile) s'amure au bout du <b>bout-dehors</b>. Il est très puissant au portant, mais inutilisable sous ~70° de vent apparent.
      <br><br>Réglage : <b>choquer</b> l'écoute (${X(`spiOut`)}) jusqu'à voir le guindant <b>friser</b>, puis <b>reborder</b> un poil (${X(`spiIn`)}). La vue ${X(`camera`)} « Réglage des voiles » montre le guindant de près. Le bon réglage bouge sans cesse, avec les risées et les vagues : on choque et on reborde en permanence. Si tu choques trop, le spi <b>s'effondre</b> et il faut reborder franchement pour le regonfler. Un spi trop bordé décroche et fait gîter. Envoyer / affaler : ${X(`spiToggle`)}.`,weather:{wind:{tws:13,twd:0,gustiness:.12,shiftAmp:3},sea:{swellHeight:.6,swellPeriod:9,swellDir:20,windSeaFactor:1},tide:{currentMax:0}},start:{heading:125,speed:6,autoTrim:!1},setup:e=>{e.boat.controls.mainSheet=.3,e.boat.controls.jibSheet=.4},steps:[{text:`Au largue (110–155° du vent), <b>envoie le spi</b> (${X(`spiToggle`)}).`,check:e=>e.ctx.boat.controls.spiHoist>.99&&S_(e)>100},{text:`Choque l'écoute de spi (${X(`spiOut`)}) jusqu'à voir le <b>guindant friser</b> (le bord d'attaque se replie).`,check:e=>e.ctx.boat.aero.spi.curl>.3||e.ctx.boat.aero.spi.status===`collapsed`,hold:.5},{text:`Continue de choquer : le spi <b>s'effondre</b>. Puis reborde franchement (${X(`spiIn`)}) pour le regonfler.`,check:e=>(e.ctx.boat.controls.spiFill<.5&&(e.state.collapsed=!0),!!e.state.collapsed&&e.ctx.boat.controls.spiFill>.9),onEnter:e=>e.state.collapsed=!1},{text:`Garde-le vivant : <b>choque doucement</b>, <b>reborde dès que ça frise trop</b>, et recommence. Tiens 12 s sans qu'il s'effondre ni décroche longtemps.`,check:e=>e.ctx.boat.aero.spi.alpha<36&&e.ctx.boat.controls.spiFill>.8,hold:12},{text:`Atteins <b>90 % de la polaire</b> sous spi. Tiens 5 s.`,check:e=>C_(e)>=90&&e.ctx.boat.controls.spiHoist>.99,hold:5},{text:`Affale le spi (${X(`spiToggle`)}) avant de remonter au vent.`,check:e=>e.ctx.boat.controls.spiHoist<.01}],outro:`Bravo ! Dans la brise, un spi mal réglé ou une risée mal anticipée provoque un <b>départ au lof</b> : le bateau se couche et le safran décroche. Choque le spi et abats dans les risées.`},{id:`courant`,title:`8. Courant de marée`,summary:`Compenser la dérive due au courant pour atteindre un but.`,intro:`La marée crée des courants qui portent le bateau. Vitesse <b>surface</b> (dans l'eau) et vitesse <b>fond</b> (GPS) diffèrent, comme le <b>cap</b> et la <b>route fond</b> (trait pointillé sur la rose).
      <br><br>Ici, le flot porte vers le <b>sud</b> à plus de 2 nœuds (coefficient 95, mi-marée). Pour atteindre une bouée à l'est, il faut viser <b>en amont du courant</b> (« faire du crabe »).
      <br>Le courant est maximal à mi-marée et nul à l'étale (règle des douzièmes).`,weather:{wind:{tws:11,twd:0,gustiness:.08,shiftAmp:0},sea:{swellHeight:.4,swellPeriod:8,swellDir:0,windSeaFactor:.7},tide:{currentMax:2.4,coefficient:95,hourFromHW:-3,floodDir:180,timeScale:1}},start:{heading:90,speed:5,autoTrim:!0},setup:e=>{e.marks.clear(),e.marks.add(`T`,e.boat.e+650,e.boat.n,`target`,`Bouée`);for(let t=0;t<5;t++)e.marks.add(`p${t}`,e.boat.e+120+t*110,e.boat.n+60-t%2*120,`pot`)},steps:[{text:`Observe la rose : ta <b>route fond</b> (pointillés) diffère de ton <b>cap</b> de plus de 10°. Regarde aussi le sillage des casiers.`,check:e=>Math.abs((e.ctx.boat.tel.cog-e.ctx.boat.tel.hdg+540)%360-180)>10,hold:3},{text:`Rejoins la <b>bouée verte</b> à l'est (moins de 25 m). Vise au-dessus (vers le nord) pour compenser le courant.`,check:e=>w_(e,`T`)<25}],outro:`Tu as compensé le courant ! En navigation côtière, on calcule ce « cap à suivre » avec le triangle des vitesses. Et en régate, on cherche le courant favorable (ou le moins défavorable) près des côtes.`},{id:`ris`,title:`9. Réduire la toile`,summary:`Prendre un ris, changer de foc, et renvoyer au bon moment.`,intro:`Il y a 28 nœuds. Pataras raide, équipage au rappel… et le bateau gîte toujours. Il a <b>trop de toile</b> : il dérape au lieu d'avancer.
      <br><br><b>Prendre un ris</b> (${X(`reefIn`)}), c'est descendre un peu la grand-voile et ferler le bas sur la bôme. Voile gonflée, ça coince : on <b>choque d'abord l'écoute</b> (${X(`mainOut`)}), on prend le ris, puis on reborde.
      <br><br>Devant, on remplace le foc par le <b>foc de brise</b> (${X(`jibSmaller`)}), puis par le <b>tourmentin</b> dans la tempête.`,weather:{wind:{tws:28,twd:0,gustiness:.15,shiftAmp:4},sea:{swellHeight:1.5,swellPeriod:9,swellDir:340,windSeaFactor:.9},tide:{currentMax:0},sky:{clouds:.8,haze:.4}},start:{heading:312,speed:5.5,autoTrim:!1},setup:e=>{let t=e.boat.controls;t.hike=1,t.backstay=.9,t.cunningham=.8,t.vang=.6,t.mainSheet=.75,t.jibSheet=.85,e.hud.setFine(!0)},steps:[{text:`Tiens le près quelques secondes et regarde la <b>gîte</b> et la <b>dérive</b> : le bateau est surtoilé.`,check:e=>S_(e)<65,hold:5},{text:`<b>Choque la grand-voile</b> (${X(`mainOut`)}) jusqu'à ce qu'elle faseye.`,check:e=>e.ctx.boat.aero.main.alpha<5,hold:.5},{text:`<b>Prends un ris</b> (${X(`reefIn`)}) en gardant la voile choquée.`,check:e=>e.ctx.boat.controls.reef>=1&&!e.ctx.boat.controls.reefing},{text:`Passe au <b>foc de brise</b> (${X(`jibSmaller`)}).`,check:e=>e.ctx.boat.controls.jib>=1&&e.ctx.boat.controls.jibHoist===1},{text:`Reborde (${X(`mainIn`)}) et tiens 12 s au près (< 60°) avec <b>moins de 27° de gîte</b> et plus de 5,5 nœuds.`,check:e=>Math.abs(e.ctx.boat.tel.heel)<27&&e.ctx.boat.tel.stw>5.5&&S_(e)<60,hold:12},{text:`Le vent tombe à 12 nœuds. <b>Renvoie toute la toile</b> : largue le ris (${X(`reefOut`)}) et remets le foc (${X(`jibBigger`)}).`,onEnter:e=>{e.ctx.env.wind.params.tws=12,e.ctx.refreshSea()},check:e=>{let t=e.ctx.boat.controls;return t.reef===0&&t.jib===0&&t.jibHoist===1}}],outro:`Bien joué ! Retiens l'ordre : <b>aplatir</b> d'abord (pataras, cunningham), <b>réduire</b> ensuite. Et réduis tôt : une prise de ris est facile à 20 nœuds, pénible à 30.`},{id:`mouillage`,title:`10. Coffre et mouillage`,summary:`Prendre un coffre, repartir, puis jeter l'ancre avec assez de chaîne.`,intro:`À la voile, pas de frein ni de marche arrière. Pour s'arrêter, on finit <b>face au vent</b>, voiles choquées : le bateau court sur son erre et ralentit tout seul.
      <br><br><b>Prendre un coffre</b> : arrive par-dessous (le coffre est au vent), choque tout, puis lofe pour t'arrêter dessus à moins de 2 nœuds. ${X(`moor`)} pour l'attraper.
      <br><br><b>Mouiller</b> : l'ancre ne tient que si la chaîne tire à plat. Compte <b>5 fois la hauteur d'eau</b>, plus par vent fort.`,weather:{wind:{tws:11,twd:130,gustiness:.1,shiftAmp:3},sea:{swellHeight:.2,swellPeriod:7,swellDir:300,windSeaFactor:.35},tide:{currentMax:0,coefficient:60,hourFromHW:5},sky:{hour:10.5,clouds:.3}},start:{heading:78,speed:4,autoTrim:!0},archipelago:!0,at:[310,-560],setup:e=>{e.marks.removeAll(`coffre0`),e.marks.add(`T`,428,-632,`mooring`,`Ton coffre`)},steps:[{text:`Approche du <b>coffre blanc</b>, au près, jusqu'à moins de 40 m. Il est au vent : il te faudra sans doute un virement.`,check:e=>w_(e,`T`)<40},{text:`Coupe l'auto-réglage (${X(`autoTrim`)}) et choque tout, ou affale (${X(`sails`)}). Lofe vers le coffre et attrape-le à <b>moins de 2 nœuds</b> (${X(`moor`)}). Raté ? Reprends de la vitesse et refais un tour.`,check:e=>e.ctx.boat.mooring?.kind===`buoy`},{text:`Amarré, le bateau s'aligne face au vent. Pour repartir : tiens la barre d'un côté et largue (${X(`moor`)}). Atteins <b>3 nœuds</b> (l'auto-réglage aide : ${X(`autoTrim`)}).`,check:e=>!e.ctx.boat.mooring&&e.ctx.boat.controls.mainHoist===1&&e.ctx.boat.tel.stw>3},{text:`Maintenant, l'ancre. Écarte-toi des coffres, mets-toi <b>face au vent</b>, attends d'être presque arrêté, puis jette l'ancre (${X(`moor`)}).`,check:e=>e.ctx.boat.mooring?.kind===`anchor`},{text:`File de la chaîne (${X(`chainOut`)}) jusqu'à <b>5 fois la hauteur d'eau</b>, et vérifie que l'ancre tient.`,check:e=>{let t=e.ctx.boat.mooring,n=e.ctx.env.seabed;return t?.kind===`anchor`&&!!n&&!t.dragging&&Kd(t,n,e.ctx.env.tide)>=5},hold:4}],outro:`Bonne nuit au mouillage ! En vrai, on prend un repère à terre : s'il bouge, l'ancre dérape. Et on pense à la marée : à pleine mer, la même chaîne fait moins de fois la hauteur d'eau.`},{id:`accostage`,title:`11. Accoster à la voile`,summary:`Entrer au port, casser son erre et s'amarrer au ponton.`,intro:`Le ponton est à <b>droite</b> du bassin, au fond du chenal. Le vent vient de l'avant droite : il freine le bateau et l'écarte du quai, c'est le cas le plus sûr.
      <br><br>Arrive <b>lentement et parallèle</b>. Choque pour ralentir, reborde un peu si tu t'arrêtes trop tôt. Un J/80 court encore plusieurs longueurs sur son erre une fois les voiles choquées.
      <br><br>Il faut moins de <b>1,3 nœud</b> le long du ponton pour tourner les amarres.`,weather:{wind:{tws:9,twd:5,gustiness:.08,shiftAmp:3},sea:{swellHeight:.1,swellPeriod:6,swellDir:135,windSeaFactor:.25},tide:{currentMax:0,coefficient:60,hourFromHW:-2},sky:{hour:16,clouds:.35}},start:{heading:313,speed:3.5,autoTrim:!0},archipelago:!0,at:[-436,330],steps:[{text:`Remonte le bassin au près vers le <b>ponton</b>, jusqu'à moins de 30 m. Garde-le sur ta droite.`,check:e=>x_(e)<30},{text:`Casse ton erre : coupe l'auto-réglage (${X(`autoTrim`)}) et choque tout, ou affale (${X(`sails`)}). Viens <b>parallèle au ponton</b>, à moins de 1,3 nœud, et amarre-toi (${X(`moor`)}).`,check:e=>e.ctx.boat.mooring?.kind===`dock`},{text:`Pour repartir : largue (${X(`moor`)}), laisse le vent t'écarter, puis abats à gauche pour prendre <b>2,5 nœuds</b> (auto-réglage : ${X(`autoTrim`)}).`,check:e=>!e.ctx.boat.mooring&&e.ctx.boat.controls.mainHoist===1&&e.ctx.boat.tel.stw>2.5}],outro:`Beau travail ! Accoster à la voile, c'est surtout savoir <b>renoncer</b> : trop vite ou mal placé, on repart faire un tour. Garde toujours une porte de sortie.`}],D_=`voile.lessons.done`;function O_(){try{return new Set(JSON.parse(localStorage.getItem(D_)??`[]`))}catch{return new Set}}function k_(e){let t=O_();t.add(e);try{localStorage.setItem(D_,JSON.stringify([...t]))}catch{}}var A_=class{paused;id=`lesson`;lesson;step=-1;sc;held=0;finished=!1;constructor(e,t){this.paused=t,this.lesson=E_.find(t=>t.id===e)??E_[0]}start(e){let t=this.lesson;if(e.marks.clear(),e.marks.showLaylines=!1,e.setWeather(t.weather),e.recorder.reset(),e.setArchipelago(!!t.archipelago),t.archipelago)for(let t of bp)e.marks.addNav(t,e.env.seabed.height(t.e,t.n));e.placeBoat(...t.at??[0,0],t.start.heading,t.start.speed),e.boat.autoTrim=t.start.autoTrim,e.boat.autoHike=!0,t.setup?.(e),this.sc={ctx:e,stepTime:0,events:[],state:{}},e.hud.showTargets=!1,t.id===`brise`&&e.hud.setFine(!0),this.step=-1,this.showIntro(e)}panel(e,t){let n=e.hud.modePanel;n.style.display=`block`,n.innerHTML=t}showIntro(e){this.paused(!0),this.panel(e,`<div class="lesson intro"><h3>${this.lesson.title}</h3><div>${this.lesson.intro}</div>
      <button class="btn go">C'est parti !</button></div>`);let t=e.hud.modePanel.querySelector(`.go`);t.focus({preventScroll:!0}),t.addEventListener(`click`,()=>{e.sound.init(),this.paused(!1),this.enterStep(e,0)})}enterStep(e,t){this.step=t,this.held=0,this.sc.stepTime=0,this.sc.events=[],this.sc.state={},this.lesson.steps[t]?.onEnter?.(this.sc),this.render(e)}render(e){let t=this.lesson,n=t.steps[this.step];if(!n)return;let r=t.steps.length,i=n.hold?Math.min(100,this.held/n.hold*100):0;this.panel(e,`<div class="lesson"><div class="lesson-head">${t.title} · étape ${this.step+1}/${r}</div>
      <div class="lesson-text">${n.text}</div>
      ${n.hold?`<div class="progress"><i style="width:${i}%"></i></div>`:``}</div>`)}update(e,t){if(this.step<0||this.finished)return;let n=this.lesson.steps[this.step];this.sc.stepTime+=e;let r=n.fail?.(this.sc);if(r)t.hud.toast(r,`bad`,4e3),this.enterStep(t,Math.max(0,this.step-1));else if(n.check(this.sc)?this.held+=e:this.held=0,n.hold?this.held>=n.hold:this.held>0)t.sound.chime(),this.step+1<this.lesson.steps.length?(t.hud.toast(`Étape réussie`,`good`,1500),this.enterStep(t,this.step+1)):this.finish(t);else if(n.hold){let e=t.hud.modePanel.querySelector(`.progress i`);e&&(e.style.width=`${Math.min(100,this.held/n.hold*100)}%`)}}finish(e){this.finished=!0,k_(this.lesson.id);let t=E_[E_.indexOf(this.lesson)+1];this.panel(e,`<div class="lesson intro"><h3>Leçon réussie !</h3><div>${this.lesson.outro}</div>
      <div class="row">${t?`<button class="btn next">Leçon suivante : ${t.title}</button>`:``}<button class="btn ghost stay">Continuer à naviguer</button><button class="btn ghost to-menu">Menu</button></div></div>`);let n=e.hud.modePanel;n.querySelector(`.next`)?.addEventListener(`click`,()=>{this.lesson=t,this.finished=!1,this.start(e)}),n.querySelector(`.stay`)?.addEventListener(`click`,()=>n.style.display=`none`),n.querySelector(`.to-menu`)?.addEventListener(`click`,()=>e.toMenu())}onEvent(e){this.step>=0&&this.sc.events.push(e)}target(){let e=this.sc?.ctx.marks.marks.find(e=>e.kind===`target`||e.id===`T`);return e?{e:e.e,n:e.n,label:e.label??``}:void 0}laylineMark(){return this.sc?.ctx.marks.marks.find(e=>e.kind===`target`)}stop(e){e.marks.clear(),e.setArchipelago(!1),e.marks.showLaylines=!1,e.hud.showTargets=!0,this.paused(!1)}},j_=58*q,M_=class{from;twd;clear;gates=[];seed;constructor(e,t,n,r=()=>!0){this.from=t,this.twd=n,this.clear=r,this.seed=e}rnd(){return(this.seed=this.seed*16807%2147483647)/2147483647}get(e){for(;this.gates.length<=e;)this.extend();return this.gates[e]}free(e,t,n,r){for(let i=0;i<=r+30;i+=10)for(let r of[-20,0,20])if(!this.clear(e+Math.sin(n)*i+Math.cos(n)*r,t+Math.cos(n)*i-Math.sin(n)*r))return!1;return!0}sails(e){return Math.abs(Ad(e-this.twd))>j_}exits(e,t,n){for(let r=-75;r<=75;r+=15)if(this.sails(n+r*q)&&this.free(e,t,n+r*q,125))return!0;return!1}extend(){let e=this.gates[this.gates.length-1]??this.from,t=this.gates.length<3?25:62,n;for(let r=0;r<90&&!n;r++){let i=t+Math.max(0,r-30)*2,a=Ad(e.dir+(this.rnd()*2-1)*i*q),o=95+this.rnd()*60;this.sails(a)&&this.free(e.e,e.n,a,o)&&(r<75&&!this.exits(e.e+Math.sin(a)*o,e.n+Math.cos(a)*o,a)||(n={dir:a,dist:o}))}let{dir:r,dist:i}=n??{dir:Ad(e.dir+Math.PI),dist:120},a=e.e+Math.sin(r)*i,o=e.n+Math.cos(r)*i,s=(this.rnd()<.5?-1:1)*(12+this.rnd()*7),c=i*(.45+this.rnd()*.2),l=this.gates.length>0&&this.rnd()<.7?[e.e+Math.sin(r)*c+Math.cos(r)*s,e.n+Math.cos(r)*c-Math.sin(r)*s]:null;this.gates.push({e:a,n:o,dir:r,dist:i,bonus:l})}},N_=(e,t)=>e.dist/8.5*Math.max(.5,1.25-t*.035);function P_(e,t,n){let r=([t,n])=>(t-e.e)*Math.sin(e.dir)+(n-e.n)*Math.cos(e.dir),i=r(t),a=r(n);if(i>=0||a<0)return null;let o=i/(i-a),s=t[0]+(n[0]-t[0])*o,c=t[1]+(n[1]-t[1])*o;return Math.abs((s-e.e)*Math.cos(e.dir)-(c-e.n)*Math.sin(e.dir))}var F_=class{spiClock=0;turbo=0;update(e,t,n,r){t.autoTrim=t.autoHike=!0,t.damage=0,this.turbo=Math.max(0,this.turbo-e);let i=Math.abs(t.tel.twa),a=t.tel.tws;t.reefWanted=a>32?2:+(a>24),t.jibWanted=a>34?2:+(a>26);let o=a<23&&(t.spiDeployed?i>88:i>108);this.spiClock=o===t.spiDeployed?0:this.spiClock+e,this.spiClock>.8&&(this.spiClock=0,t.setSpi(o));let s=i<42&&Math.abs(r)<.15?-(Math.sign(t.tel.twa)||1):0,c=n.target(a,Math.max(48,i));t.assist={speed:J((c>1?c:5.5)*2.2,12,20)*(i<40?.55:1)*(this.turbo>0?1.5:1)*wd,turn:r*.62+s*.4}}},I_=16738869,L_=16052970,R_=1327199,z_=class{obj=new An;skin;constructor(e){let t=new An;this.skin=new ts({color:L_,roughness:.4,clearcoat:.4,emissive:L_,emissiveIntensity:.12});let n=new W({color:R_,roughness:.6}),r=[];for(let e=0;e<=40;e++){let t=e/40*Math.PI,n=.55,i=Math.cos(t),a=Math.sin(t);r.push(new B(Math.sign(i)*Math.abs(i)**n*13,Math.abs(a)**n*19,0))}let i=new Aa(r);t.add(new U(new Wo(i,90,.85,14),this.skin));for(let e=1;e<12;e++){let r=e/12,a=new U(new Uo(.88,.09,8,22),n);a.position.copy(i.getPointAt(r)),a.quaternion.setFromUnitVectors(new B(0,0,1),i.getTangentAt(r)),t.add(a)}for(let e of[-1,1]){let r=new U(new va(1.9,2.1,1.1,24),n);r.position.set(e*13,.15,0),t.add(r)}t.rotation.y=-e,t.traverse(e=>e.castShadow=!0),this.obj.add(t)}set next(e){this.skin.color.set(e?I_:L_),this.skin.emissive.set(e?I_:L_),this.skin.emissiveIntensity=e?.45:.12}};function B_(){let e=new An,t=new ts({color:16761370,roughness:.25,metalness:.35,clearcoat:1,emissive:16753664,emissiveIntensity:.35}),n=new U(new Ho(1.35,32,22),t);n.position.y=1.5;let r=new U(new Uo(1.7,.26,12,36).rotateX(Math.PI/2),new W({color:16052970,roughness:.5}));return r.position.y=.2,e.add(n,r),e.traverse(e=>e.castShadow=!0),e}var V_=4.5,H_=1.6,U_=class{armed;reach;state={time:0,grip:0,misses:0,dist:0,done:!1};close=!1;constructor(e=!0,t=V_){this.armed=e,this.reach=t}update(e,t,n){let r=this.state;if(r.done||(r.time+=e,r.dist=t,t>15&&(this.armed=!0),!this.armed))return r;let i=t<this.reach,a=Math.abs(n)<H_;return r.grip=i&&a?r.grip+e/2:Math.max(0,r.grip-e),i&&!a&&!this.close&&r.misses++,this.close=t<this.reach+3&&(i||this.close),r.grip>=1&&(r.done=!0),r}},W_=e=>e.time<120&&e.misses===0?3:e.time<210&&e.misses<2?2:1,G_=class{ctx;o;mark;check;tip=``;tipAge=99;fromBoat;constructor(e,t){this.ctx=e,this.o=t;let n=e.boat;this.fromBoat=!t.at,this.check=new U_(!this.fromBoat,t.reach);let[r,i]=t.at??[n.e-Math.sin(n.heading)*5,n.n-Math.cos(n.heading)*5];this.mark=e.marks.add(`mob`,r,i,`mob`,t.label??`Homme à la mer`),this.fromBoat&&(n.crewAboard=K.crew.count-1),e.sound.alarm()}get state(){return this.check.state}target(){return{e:this.mark.e,n:this.mark.n,label:this.mark.label}}update(e){let{boat:t,env:n}=this.ctx,r=this.mark,i=n.tide.current(r.e,r.n),a=n.wind.sample(r.e,r.n,2),o=n.seabed,s=(i.vx+a.vx*.012)*e,c=(i.vy+a.vy*.012)*e;(!o||o.height(r.e+s*40,r.n+c*40)<n.tide.height()-1.2)&&(r.e+=s,r.n+=c);let l=this.check.update(e,this.distance(t),t.tel.stw);this.tipAge+=e;let u=this.advice(t,l);u!==this.tip&&this.tipAge>2.5&&(this.tip=u,this.tipAge=0),l.done&&(this.remove(),this.ctx.sound.chime(),this.o.done(l))}distance(e){let t=Math.sin(e.heading),n=Math.cos(e.heading),r=this.mark.e-e.e,i=this.mark.n-e.n,a=Math.max(0,Math.abs(r*t+i*n)-3.2),o=Math.max(0,Math.abs(r*n-i*t)-1.1);return Math.hypot(a,o)}advice(e,t){let n=e.tel.twd*q,r=this.mark.e-e.e,i=this.mark.n-e.n,a=r*Math.sin(n)+i*Math.cos(n),o=t.dist,s=e.tel.stw;return t.grip>0?`<b>Tiens-toi à côté</b>, on l'attrape…`:this.fromBoat&&t.time<8?`Ne le quitte pas des yeux. Éloigne-toi <b>au travers</b> quelques longueurs, puis reviens.`:o<7.5&&s>1.6?`<b>Trop vite !</b> Il faut moins de ${String(H_).replace(`.`,`,`)} nœud. Choque tout ou repasse.`:a<8&&o<200?`<b>Descends sous lui</b> : passe sous le vent pour finir face au vent, voiles choquées.`:Math.abs(Ad(Math.atan2(r,i)-e.heading))/q>40?`<b>Vire ou lofe vers lui.</b> Il est à ${Math.round(o)} m.`:o<45&&s>3?`Choque les voiles (${X(`mainOut`)} ${X(`jibOut`)}) pour <b>ralentir</b> : le bateau court encore sur son erre.`:o<45?`Finis doucement, en le gardant <b>sous le vent de ton étrave</b>.`:`Remonte vers lui <b>au près ou au bon plein</b>, prêt à choquer.`}html(e=``){let t=this.state;return`<div class="lesson"><div class="lesson-head">${this.mark.label} · ${K_(t.time)} · ${Math.round(t.dist)} m · ${Math.abs(this.ctx.boat.tel.stw).toFixed(1).replace(`.`,`,`)} nds${e}</div>
      <div class="lesson-text">${this.tip}</div><div class="progress"><i style="width:${t.grip*100}%"></i></div></div>`}remove(){this.ctx.marks.removeAll(`mob`),this.ctx.boat.crewAboard=K.crew.count}},K_=e=>`${Math.floor(e/60)}:${Math.floor(e%60).toString().padStart(2,`0`)}`,q_=e=>`<span class="stars" aria-label="${e} étoiles sur 3">${`★`.repeat(e)}<i>${`★`.repeat(3-e)}</i></span>`,J_=[{id:`alizes`,name:`Alizés`,desc:`Grand soleil, vent régulier et longues glissades sous spi.`,seed:1207,stars:[7,14,22],from:{e:0,n:0,dir:120*q},weather:{wind:{tws:16,twd:0,gustiness:.12,shiftAmp:0},sea:{swellHeight:1.2,swellPeriod:10,swellDir:0,windSeaFactor:.8},tide:{currentMax:0},sky:{hour:10.5,clouds:.25,haze:.15}}},{id:`cailloux`,name:`Rase-cailloux`,desc:`Entre les îles de l'archipel, au soleil couchant. Les roches sont vraies.`,seed:4242,stars:[5,10,16],archipelago:!0,from:{e:0,n:-120,dir:100*q},weather:{wind:{tws:14,twd:0,gustiness:.12,shiftAmp:0},sea:{swellHeight:.6,swellPeriod:9,swellDir:300,windSeaFactor:.7},tide:{currentMax:0,coefficient:70,hourFromHW:-1},sky:{hour:18,clouds:.35,haze:.3}}},{id:`tempete`,name:`Coup de vent`,desc:`30 nœuds, trois mètres de creux, toile réduite. Accroche-toi.`,seed:909,stars:[7,15,24],from:{e:0,n:0,dir:110*q},weather:{wind:{tws:30,twd:0,gustiness:.2,shiftAmp:0},sea:{swellHeight:3,swellPeriod:11,swellDir:350,windSeaFactor:.9},tide:{currentMax:0},sky:{hour:15,clouds:1,haze:.5,land:`none`}}}],Y_=`voile.arcade.best`;function X_(){try{return JSON.parse(localStorage.getItem(Y_)??`{}`)}catch{return{}}}var Z_=(e,t)=>e.stars.filter(e=>t>=e).length,Q_=3,$_=1/3,ev=2.6,tv=class{level;id=`arcade`;rush=0;track;crew=new F_;arches=new Map;idx=0;left=0;clock=0;score=0;passedCount=0;combo=1;gauge=0;prev=[0,0];over=!1;stuck=0;lastBeep=0;html=``;bar=document.createElement(`button`);taken=new Set;constructor(e){this.level=e,this.bar.className=`panel turbo`,this.bar.innerHTML=`<span>Turbo ${X(`spiToggle`)}</span><i><u></u><u></u><u></u></i>`}start(e){let t=this.level;e.marks.clear(),e.marks.showLaylines=!1,e.setWeather(t.weather),e.setArchipelago(!!t.archipelago),e.marks.removeAll(`coffre`),e.hud.showTool(`moor`,!1);let n=e.env.seabed,r=e.env.tide,i=n&&((e,t)=>Math.max(Math.abs(e),Math.abs(t))<1330&&r.height()-n.height(e,t)>3.2&&!n.obstacles.some(n=>Math.hypot(n.e-e,n.n-t)<n.r+7));this.track=new M_(t.seed,t.from,e.env.wind.params.twd*q,i),this.arches.clear(),this.taken.clear(),this.crew=new F_,this.idx=this.score=this.passedCount=this.stuck=this.rush=this.clock=0,this.combo=1,this.gauge=.34,this.left=25,this.over=!1,this.lastBeep=0;let a=this.track.get(0);e.placeBoat(t.from.e,t.from.n,a.dir/q,6),this.prev=[e.boat.e,e.boat.n],e.hud.root.classList.add(`arcade`),this.bar.onclick=()=>{this.turbo(e),this.bar.blur()},e.hud.root.appendChild(this.bar),e.hud.modePanel.style.display=`block`,this.sync(e),this.render(e),e.hud.toast(`Passe sous les arches ! ${X(`helmLeft`)} ${X(`helmRight`)} pour barrer, ${X(`spiToggle`)} pour le turbo`,`info`,4500)}control(e,t){this.crew.update(e,t.boat,t.polar,this.over?0:t.boat.rudderInput)}turbo(e){this.over||this.gauge<.3323333333333333||this.crew.turbo>.4||(this.gauge-=$_,this.crew.turbo=ev,e.sound.whoosh(),e.rumble(.35,.8,380))}sync(e){for(let t of this.arches.keys())t<this.idx-1&&(e.marks.removeAll(`gate${t}-`),e.marks.removeAll(`bonus${t}-`),this.arches.delete(t));for(let t=this.idx;t<this.idx+Q_;t++){if(!this.arches.has(t)){let n=this.track.get(t),r=new z_(n.dir);e.marks.addObject(`gate${t}-`,n.e,n.n,`gate`,r.obj,`Arche ${t+1}`),n.bonus&&e.marks.addObject(`bonus${t}-`,...n.bonus,`bonus`,B_()),this.arches.set(t,r)}this.arches.get(t).next=t===this.idx}}update(e,t){let n=t.boat,r=[n.e,n.n];if(this.rush+=(+(this.crew.turbo>0)-this.rush)*Math.min(1,e*4),!this.over){this.clock+=e,this.left-=e;let i=P_(this.track.get(this.idx),this.prev,r);i!==null&&this.gate(t,i);for(let e=this.idx-1;e<this.idx+Q_;e++){let r=e>=0?this.track.get(e).bonus:null;!r||this.taken.has(e)||Math.hypot(r[0]-n.e,r[1]-n.n)>6.5||(this.taken.add(e),t.marks.removeAll(`bonus${e}-`),this.gauge=Math.min(1,this.gauge+.34),this.score+=30,t.sound.pickup(),t.rumble(0,.5,90))}this.stuck=n.tel.sog<1.5||n.grounded>.3?this.stuck+e:0,this.stuck>2&&this.respawn(t);let a=Math.ceil(this.left);a<=5&&a>0&&a!==this.lastBeep&&t.sound.horn(.09,440),this.lastBeep=a,this.left<=0&&this.finish(t)}this.prev=[n.e,n.n],this.over||this.render(t),this.bar.style.setProperty(`--g`,String(this.gauge)),this.bar.classList.toggle(`ready`,this.gauge>=.3323333333333333),this.bar.classList.toggle(`on`,this.crew.turbo>0)}gate(e,t){let n=this.idx++,r=this.track.get(n);if(t<12.2){let i=t<4,a=N_(r,n);this.left=Math.min(45,this.left+a),this.passedCount++,this.score+=100*this.combo+(i?50:0),this.gauge=Math.min(1,this.gauge+(i?.2:.1)),i&&(this.combo=Math.min(5,this.combo+1)),e.sound.chime(),e.rumble(.2,.3,110),e.hud.toast(`${i?`<b>Plein centre !</b> `:``}+${Math.round(a)} s`,`good`,1100)}else this.combo=1,e.sound.miss(),e.hud.toast(`Arche manquée : pas de temps gagné`,`bad`,1500);this.sync(e)}respawn(e){let t=this.idx>0?this.track.get(this.idx-1):this.level.from,n=this.track.get(this.idx);e.placeBoat(t.e,t.n,n.dir/q,6),this.prev=[t.e,t.n],this.stuck=0,this.combo=1,this.left-=3,e.hud.toast(`Remis à flot : −3 s`,`bad`,1800)}render(e){let t=Math.max(0,this.left),n=`<div class="arcade-top"><span class="clock${t<6?` low`:``}">${t<10?t.toFixed(1).replace(`.`,`,`):Math.ceil(t)}</span>
      <span><b>${this.score.toLocaleString(`fr-FR`)}</b> points<br>${this.passedCount} arche${this.passedCount>1?`s`:``}${this.combo>1?` · série ×${this.combo}`:``}</span>
      <span class="kn"><b>${Math.round(Math.max(0,e.boat.u)/wd)}</b> nœuds</span></div>`;n!==this.html&&(e.hud.modePanel.innerHTML=this.html=n)}finish(e){this.over=!0,this.crew.turbo=0;let t=this.level,n=X_(),r=n[t.id],i=this.passedCount,a=Z_(t,i),o=this.score>(r?.score??0);if(o){n[t.id]={score:this.score,gates:i};try{localStorage.setItem(Y_,JSON.stringify(n))}catch{}}e.sound.horn(.9,300);let s=e.hud.modePanel;s.innerHTML=this.html=`<div class="lesson intro"><h3>Temps écoulé ${q_(a)}</h3>
      <p><b class="big">${this.score.toLocaleString(`fr-FR`)}</b> points, ${i} arche${i>1?`s`:``} en ${Math.round(this.clock)} s.</p>
      <p>${o?`<b>Nouveau record !</b>`:r?`Record : ${r.score.toLocaleString(`fr-FR`)} points.`:``}${a<3?` Prochaine étoile à ${t.stars[a]} arches.`:``}</p>
      <div class="row"><button class="btn again">Rejouer</button><button class="btn ghost to-menu">Menu</button></div></div>`,s.querySelector(`.again`).addEventListener(`click`,()=>this.start(e)),s.querySelector(`.to-menu`).addEventListener(`click`,()=>e.toMenu()),s.querySelector(`.again`).focus({preventScroll:!0})}onEvent(e){}target(){if(this.over)return;let e=this.track.get(this.idx);return{e:e.e,n:e.n,label:`Arche ${this.idx+1}`}}stop(e){e.marks.clear(),e.setArchipelago(!1),e.boat.assist=null,e.boat.reefWanted=e.boat.jibWanted=0,e.hud.root.classList.remove(`arcade`),this.bar.remove()}},nv={kind:`quai`,label:`Ponton de Kerann`,e:-530,n:426},rv={kind:`coffre`,label:`Mouillage de l'île Verte`,e:452,n:-645},iv=[[-500,362],[-180,60],[-75,-60]],av=[{id:`escale`,name:`Première escale`,desc:`De Kerann à l'île Verte par beau temps. Pars avec le courant.`,brief:`Une jolie traversée vers l'est, puis un coffre à prendre devant l'île Verte. Le <b>flot porte à l'est</b> : pars pendant que la mer monte, il te poussera. Sors du port par le chenal, bouées vertes à gauche.`,from:[-505,368,133],legs:[rv],route:[...iv,[160,-330],[400,-600],[452,-645]],depart:[8,16,14],highWater:12,coefficient:85,current:2,swell:.6,gustiness:.12,par:11.5,forecast:[{h:7,tws:9,twd:350,clouds:.25},{h:12,tws:12,twd:340,clouds:.3},{h:17,tws:14,twd:325,clouds:.35},{h:22,tws:8,twd:330,clouds:.3}]},{id:`front`,name:`Avant le coup de vent`,desc:`Rentrer de l'île Verte avant l'arrivée du front. L'heure de départ décide de tout.`,brief:`Un front arrive par l'ouest : <b>35 nœuds en soirée</b>, et le vent tournera au nord-ouest à son passage. Avant cela, le jusant porte à l'ouest et t'aide à rentrer. Trouve la bonne fenêtre, et réduis la toile avant d'en avoir besoin.`,from:[400,-600,330],legs:[nv],route:[[250,-480],[-75,-60],[-180,60],[-500,362],[-530,426]],depart:[9,18,17],highWater:11,coefficient:95,current:2.2,swell:1.2,gustiness:.18,par:8,forecast:[{h:8,tws:10,twd:190,clouds:.4},{h:13,tws:15,twd:200,clouds:.6},{h:16,tws:21,twd:215,clouds:.85},{h:18,tws:30,twd:235,clouds:1,haze:.5},{h:19,tws:36,twd:290,clouds:1,haze:.5},{h:23,tws:26,twd:310,clouds:.6}]},{id:`cormoran`,name:`Le tour du Cormoran`,desc:`Aller virer le phare du nord et revenir. Le vent monte en route.`,brief:`Passe <b>au nord du Cormoran</b>, puis rentre à Kerann. Au milieu, la <b>Basse du Milieu</b> et ses deux cardinales barrent la route directe : passe à l'est ou à l'ouest. Le courant te prendra de travers, corrige ta route.`,from:[-505,368,133],legs:[{kind:`point`,label:`Au nord du Cormoran`,e:150,n:1400,r:85},nv],route:[...iv,[-60,420],[-60,1e3],[0,1380],[150,1400],[290,1330],[270,1e3],[200,440],[-75,-60],[-180,60],[-500,362],[-530,426]],depart:[8,15,10],highWater:13,coefficient:75,current:1.8,swell:1,gustiness:.15,par:23,forecast:[{h:7,tws:9,twd:260,clouds:.2},{h:12,tws:13,twd:265,clouds:.35},{h:16,tws:20,twd:275,clouds:.6},{h:21,tws:17,twd:280,clouds:.5}]},{id:`nuit`,name:`Atterrissage de nuit`,desc:`Trouver l'entrée de Kerann aux feux, sans étiquettes.`,brief:`La nuit, les bouées n'ont plus de forme, seulement un <b>rythme</b>. Cherche d'abord le feu blanc régulier <b>« eaux saines »</b> (2 s allumé, 2 s éteint) devant le chenal. Ensuite, en entrant : <b>rouges à gauche, vertes à droite</b>. Neuf éclats groupés : cardinale ouest. Trois : cardinale est.`,from:[560,-330,300],legs:[{kind:`point`,label:`Bouée d'eaux saines`,e:-75,n:-40,r:45},nv],route:[[430,-200],[-75,-60],[-180,60],[-500,362],[-530,426]],depart:[20,26,22],highWater:23,coefficient:60,current:1.2,swell:.7,gustiness:.1,par:11,lightsOnly:!0,forecast:[{h:19,tws:12,twd:200,clouds:.2},{h:24,tws:11,twd:190,clouds:.15},{h:30,tws:8,twd:170,clouds:.3}]}];function ov(e,t){let n=0;for(;n<e.length-2&&e[n+1].h<t;)n++;let r=e[n],i=e[n+1]??r,a=i===r?0:Math.max(0,Math.min(1,(t-r.h)/(i.h-r.h))),o=(e,t)=>e+(t-e)*a,s=(i.twd-r.twd+540)%360-180;return{h:t,tws:o(r.tws,i.tws),twd:(r.twd+s*a+360)%360,clouds:o(r.clouds,i.clouds),haze:o(r.haze??.25,i.haze??.25)}}var sv=(e,t)=>{let n=(t-e.highWater)%kf;return n>12.42/2?n-kf:n<-12.42/2?n+kf:n};function cv(e,t){let n=new Mf({coefficient:e.coefficient,hourFromHW:sv(e,t),currentMax:e.current,floodDir:90,timeScale:1});return{height:n.height(),flow:e.current*(e.coefficient/95)*n.flowFactor()}}var lv=e=>{let t=Math.round((e%24+24)%24*60)%1440;return`${Math.floor(t/60)} h ${(t%60).toString().padStart(2,`0`)}`},uv=(e,t,n)=>1+ +(n<.05)+ +(t<=e.par),dv=`#f0eee6`,fv=`#a9bac2`,pv=`rgba(240,238,230,0.13)`,mv=`#3f9be8`,hv=`#e8612f`,gv=`"Avenir Next", "Segoe UI", system-ui, sans-serif`;function _v(e,t,n,r){let i=e.clientWidth,a=e.clientHeight,o=Math.min(2,devicePixelRatio||1);if(!i)return;e.width=i*o,e.height=a*o;let s=e.getContext(`2d`);s.scale(o,o);let c=t.depart[0]-.5,l=t.depart[1]+4.5,u=e=>52+(e-c)/(l-c)*(i-52-8),d=a-34,f=e=>d-e/8*(d-58);s.font=`500 11px ${gv}`,s.textBaseline=`middle`,s.fillStyle=`rgba(232,97,47,0.2)`,s.fillRect(u(n),0,u(Math.min(r,l))-u(n),a-18),s.fillStyle=hv,s.fillRect(u(n)-1,0,2,a-18),s.textAlign=`left`,s.fillStyle=fv,s.fillText(`Vent`,0,14),s.fillText(`nœuds`,0,38);let p=(l-c)/Math.max(4,Math.floor((i-52)/34))>1?2:1;for(let e=Math.ceil(c);e<l;e+=p){let n=ov(t.forecast,e),r=u(e);if(r>i-12)break;s.save(),s.translate(r,14),s.rotate(n.twd*Math.PI/180),s.strokeStyle=s.fillStyle=dv,s.lineWidth=1.8,s.beginPath(),s.moveTo(0,-9),s.lineTo(0,4),s.stroke(),s.beginPath(),s.moveTo(0,9),s.lineTo(-4,2),s.lineTo(4,2),s.fill(),s.restore(),s.textAlign=`center`,s.fillStyle=dv,s.font=`600 12.5px ${gv}`,s.fillText(String(Math.round(n.tws)),r,38),s.font=`500 11px ${gv}`,s.fillStyle=fv,s.fillText(`${e%24} h`,r,a-7)}s.lineWidth=1,s.strokeStyle=pv;for(let e of[0,4,8])s.beginPath(),s.moveTo(52,Math.round(f(e))+.5),s.lineTo(i-8,Math.round(f(e))+.5),s.stroke(),s.textAlign=`right`,s.fillStyle=fv,e&&s.fillText(e===8?`8 m`:String(e),44,f(e));s.textAlign=`left`,s.fillText(`Mer`,0,f(4));let m=()=>{s.beginPath();for(let e=c;e<=l;e+=.2)s.lineTo(u(e),f(cv(t,e).height))};m(),s.lineTo(u(l),f(0)),s.lineTo(u(c),f(0)),s.fillStyle=`rgba(63,155,232,0.12)`,s.fill(),m(),s.strokeStyle=mv,s.lineWidth=2,s.lineJoin=`round`,s.stroke(),s.fillStyle=fv,s.fillText(`Courant`,0,a-25);for(let e=Math.ceil(c);e<l;e++){let n=cv(t,e).flow,r=Math.min(13,Math.abs(n)*6.5),o=u(e),c=a-25,l=Math.sign(n);r<2.5||o>i-12||(s.strokeStyle=s.fillStyle=dv,s.lineWidth=1.8,s.beginPath(),s.moveTo(o-l*r/2,c),s.lineTo(o+l*r/2-l*3,c),s.stroke(),s.beginPath(),s.moveTo(o+l*r/2+l,c),s.lineTo(o+l*r/2-l*4,c-3.5),s.lineTo(o+l*r/2-l*4,c+3.5),s.fill())}}var vv=[{label:`Heure`,min:0,max:23.75,step:.25,get:e=>e.sky.hour,set:(e,t)=>e.sky.hour=t,fmt:e=>`${Math.floor(e)} h ${Math.round(e%1*60).toString().padStart(2,`0`)}`,sky:!0},{label:`Nuages`,min:0,max:1,step:.05,get:e=>e.sky.clouds,set:(e,t)=>e.sky.clouds=t,fmt:e=>`${Math.round(e*100)} %`,sky:!0},{label:`Brume`,min:0,max:1,step:.05,get:e=>e.sky.haze,set:(e,t)=>e.sky.haze=t,fmt:e=>`${Math.round(e*100)} %`,sky:!0},{label:`Vent moyen`,min:2,max:40,step:1,get:e=>e.env.wind.params.tws,set:(e,t)=>e.env.wind.params.tws=t,fmt:e=>`${e} nds`,sea:!0},{label:`Direction du vent`,min:0,max:355,step:5,get:e=>e.env.wind.params.twd,set:(e,t)=>e.env.wind.params.twd=t,fmt:e=>`${e}°`,sea:!0},{label:`Rafales`,min:0,max:.4,step:.05,get:e=>e.env.wind.params.gustiness,set:(e,t)=>e.env.wind.params.gustiness=t,fmt:e=>`${Math.round(e*100)} %`},{label:`Bascules`,min:0,max:20,step:1,get:e=>e.env.wind.params.shiftAmp,set:(e,t)=>e.env.wind.params.shiftAmp=t,fmt:e=>`±${e}°`},{label:`Houle (Hs)`,min:0,max:3.5,step:.1,get:e=>e.env.sea.params.swellHeight,set:(e,t)=>e.env.sea.params.swellHeight=t,fmt:e=>`${e.toFixed(1)} m`,sea:!0},{label:`Période de houle`,min:5,max:16,step:.5,get:e=>e.env.sea.params.swellPeriod,set:(e,t)=>e.env.sea.params.swellPeriod=t,fmt:e=>`${e} s`,sea:!0},{label:`Direction de houle`,min:0,max:355,step:5,get:e=>e.env.sea.params.swellDir,set:(e,t)=>e.env.sea.params.swellDir=t,fmt:e=>`${e}°`,sea:!0},{label:`Mer du vent`,min:0,max:1.5,step:.1,get:e=>e.env.sea.params.windSeaFactor,set:(e,t)=>e.env.sea.params.windSeaFactor=t,fmt:e=>`×${e.toFixed(1)}`,sea:!0},{label:`Coefficient de marée`,min:20,max:120,step:5,get:e=>e.env.tide.params.coefficient,set:(e,t)=>e.env.tide.params.coefficient=t,fmt:e=>`${e}`},{label:`Heure / pleine mer`,min:-6,max:6,step:.25,get:e=>e.env.tide.params.hourFromHW,set:(e,t)=>e.env.tide.params.hourFromHW=t,fmt:e=>Math.abs(e)<.13?`PM`:`PM ${e>0?`+`:`−`}${Math.abs(e).toFixed(2)} h`},{label:`Courant max (coef 95)`,min:0,max:4,step:.25,get:e=>e.env.tide.params.currentMax,set:(e,t)=>e.env.tide.params.currentMax=t,fmt:e=>`${e} nds`},{label:`Direction du flot`,min:0,max:355,step:5,get:e=>e.env.tide.params.floodDir,set:(e,t)=>e.env.tide.params.floodDir=t,fmt:e=>`→ ${e}°`},{label:`Accélération marée`,min:0,max:3,step:1,get:e=>[1,10,60,600].indexOf(e.env.tide.params.timeScale),set:(e,t)=>e.env.tide.params.timeScale=[1,10,60,600][t]??1,fmt:e=>`×${[1,10,60,600][e]??1}`}],yv=class{ctx;el;rows=[];constructor(e){this.ctx=e,this.el=document.createElement(`div`),this.el.className=`panel weather`,this.el.innerHTML=`<h3>Météo & marée</h3><button class="close" aria-label="Fermer">${jg(`close`)}</button>`,this.el.querySelector(`.close`).addEventListener(`click`,()=>this.toggle(!1));for(let t of vv){let n=document.createElement(`label`);n.className=`w-row`,n.innerHTML=`<span>${t.label}</span><input type="range" min="${t.min}" max="${t.max}" step="${t.step}"><output></output>`;let r=n.querySelector(`input`),i=n.querySelector(`output`);r.addEventListener(`input`,()=>{t.set(e,parseFloat(r.value)),i.textContent=t.fmt(parseFloat(r.value)).replace(`.`,`,`),t.sea&&e.refreshSea(),t.sky&&e.refreshSky()}),r.addEventListener(`change`,()=>r.blur()),this.rows.push({s:t,input:r,out:i}),this.el.appendChild(n)}let t=document.createElement(`p`);t.className=`small`,t.innerHTML=`Astuce : mets du courant et accélère la marée ×600 pour voir la règle des douzièmes en action. ${X(`windViz`)} affiche le vent, ${X(`laylines`)} les laylines.`,this.el.appendChild(t),document.body.appendChild(this.el),this.sync()}sync(){for(let e of this.rows){let t=e.s.get(this.ctx);e.input.value=String(t),e.out.textContent=e.s.fmt(t).replace(`.`,`,`)}}toggle(e){let t=e??this.el.style.display!==`block`;this.el.style.display=t?`block`:`none`,this.ctx.hud.modePanel.style.display=t?`none`:`block`,t&&this.sync()}get open(){return this.el.style.display===`block`}dispose(){this.el.remove()}},bv=[0,-120,60],xv=class{zone;id=`free`;panel;syncTimer=0;potTimer=0;look=0;alarmAt=0;stuck=0;seen=new Set;safe=[bv[0],bv[1]];wrecked=!1;rescue;rescueHtml=``;constructor(e){this.zone=e}start(e){if(e.setWeather({wind:{tws:12,twd:0,gustiness:.15,shiftAmp:6},sea:{swellHeight:.8,swellPeriod:9,swellDir:300},tide:{currentMax:1.5,coefficient:80,hourFromHW:-3,floodDir:90}}),e.recorder.reset(),e.marks.clear(),e.setArchipelago(this.zone===`archipel`),e.placeBoat(...bv,4),e.env.seabed)for(let t of bp)e.marks.addNav(t,e.env.seabed.height(t.e,t.n));this.panel=new yv(e),e.hud.modePanel.style.display=`block`,this.banner(e),this.placePots(e)}banner(e){let t=e.env.seabed?` · ${X(`chart`)} carte`:``;e.hud.modePanel.innerHTML=`<b>${e.env.seabed?`Archipel de Kerann`:`Navigation libre`}</b><span class="key-hints">${t} · ${X(`weather`)} météo · ${X(`autoTrim`)} auto-réglage · ${X(`pause`)} menu</span>`}placePots(e){e.marks.removeAll(`pot`);let t=e.boat,n=e.env.seabed;for(let r=0;r<10;r++){let i=r/10*Math.PI*2+Math.random()*.4,a=120+Math.random()*350,o=t.e+Math.cos(i)*a,s=t.n+Math.sin(i)*a;(!n||n.height(o,s)<-4)&&e.marks.add(`pot${r}`,o,s,`pot`)}}toggleRescue(e){this.wrecked||(e.boat.mooring?e.hud.toast(`Largue d'abord l'amarre`,`info`,2e3):this.rescue?(this.endRescue(e),e.hud.toast(`Exercice abandonné : on le récupère avec la vedette`,`info`,2500)):(this.panel?.toggle(!1),this.rescue=new G_(e,{done:t=>this.rescued(e,t)}),e.hud.toast(`<b>Homme à la mer !</b>`,`bad`,3e3)))}endRescue(e){this.rescue?.remove(),this.rescue=void 0,e.hud.setChartPoints([]),this.banner(e)}rescued(e,t){this.endRescue(e);let n=`voile.mob.best`,r=W_(t),i=0;try{i=+(localStorage.getItem(n)??0),(!i||t.time<i)&&localStorage.setItem(n,String(t.time))}catch{}let a=e.hud.modePanel;a.style.display=`block`,a.innerHTML=`<div class="lesson intro"><h3>Récupéré ! ${q_(r)}</h3>
      <p>En <b>${K_(t.time)}</b>${t.misses?`, après ${t.misses} passage${t.misses>1?`s`:``} trop rapide${t.misses>1?`s`:``}`:`, du premier coup`}. ${!i||t.time<i?`<b>Meilleur temps !</b>`:`Meilleur temps : ${K_(i)}.`}</p>
      <p class="small">${r<3?`Pour trois étoiles : moins de 2 minutes, sans passage trop rapide. Arrive par-dessous, au bon plein, et choque tôt.`:`Manœuvre exemplaire.`}</p>
      <div class="row"><button class="btn again">Recommencer</button><button class="btn ghost stay">Continuer à naviguer</button></div></div>`,a.querySelector(`.again`).addEventListener(`click`,()=>{this.banner(e),this.toggleRescue(e)}),a.querySelector(`.stay`).addEventListener(`click`,()=>this.banner(e))}target(){return this.rescue?.target()}update(e,t){if(this.rescue&&(this.rescue.update(e),this.rescue)){let e=this.rescue.html();e!==this.rescueHtml&&(t.hud.modePanel.innerHTML=this.rescueHtml=e),t.hud.setChartPoints([this.rescue.mark])}if(this.syncTimer-=e,this.syncTimer<0&&this.panel){this.syncTimer=2;let e=t.env.tide.params.hourFromHW;Math.abs(e)>12.42/2&&(t.env.tide.params.hourFromHW=0)}this.lookout(e,t)}lookout(e,t){this.look-=e,this.look<0&&t.env.seabed&&(this.look=.5,this.watch(t)),this.potTimer-=e,this.potTimer<0&&(this.potTimer=5,t.marks.marks.some(e=>e.kind===`pot`&&Math.hypot(e.e-t.boat.e,e.n-t.boat.n)>900)&&this.placePots(t))}watch(e){let t=e.boat,n=e.env.seabed,r=e.env.tide.height();if(!this.wrecked){for(let n of bp)if(!(this.rescue||this.seen.has(n.kind)||Math.hypot(n.e-t.e,n.n-t.n)>125)){this.seen.add(n.kind),e.hud.coach(eg[n.kind].advice);break}if(t.grounded<.02&&r-n.height(t.e,t.n)>4&&(this.safe=[t.e,t.n]),this.stuck=t.grounded>.05&&t.tel.sog<.8?this.stuck+.5:0,!this.rescue){if(this.stuck===0&&e.hud.modePanel.querySelector(`.tow`)&&this.banner(e),this.stuck===3){let t=document.createElement(`button`);t.className=`btn tow`,t.textContent=`Se faire remorquer`,t.addEventListener(`click`,()=>this.tow(e)),e.hud.modePanel.appendChild(t),e.hud.coach(`Pour te dégager : choque les voiles, fais gîter ou attends la marée. Sinon, ${X(`tow`)} appelle un remorquage.`)}if(!(t.grounded>0||e.time<this.alarmAt))for(let i=3;i<=24;i+=1.5){let a=r-n.height(t.e+t.groundVx*i,t.n+t.groundVy*i);if(a>K.draft+.5)continue;let o=Math.round(Math.hypot(t.groundVx,t.groundVy)*i/5)*5;e.hud.toast(a<0?`<b>Roches ou terre à ${o} m</b> droit devant : change de cap !`:`<b>Haut-fond à ${o} m</b> : ${a.toFixed(1).replace(`.`,`,`)} m d'eau, il t'en faut 1,5`,`bad`,3500),e.sound.alarm(),this.alarmAt=e.time+(i<10?5:10);break}}}}tow(e){if(!e.env.seabed||this.wrecked)return;let t=e.boat;if(t.grounded<.05&&t.damage<.05){e.hud.toast(`Le remorquage sert quand tu es échoué ou endommagé`,`info`,2500);return}let{damage:n,autoTrim:r}=t,i=e.env.wind.params.twd,a=(Math.atan2(this.safe[0]-t.e,this.safe[1]-t.n)*180/Math.PI-i+540)%360-180,o=t.grounded<.05?t.tel.hdg:i+(a>=0?1:-1)*Math.max(70,Math.min(140,Math.abs(a)));e.placeBoat(...this.safe,o,3),t.autoTrim=r,t.damage=n>.5?n*.5:n,this.stuck=0,this.alarmAt=e.time+6,e.hud.toast(n>.5?`Remorqué en eau profonde, coque colmatée`:`Remorqué en eau profonde`,`good`,3e3)}onEvent(e,t){if(e.type!==`wreck`)return;this.rescue?.remove(),this.rescue=void 0,this.wrecked=!0;let n=t.hud.modePanel;this.panel?.toggle(!1),n.innerHTML=`<div class="lesson intro"><h3>Naufrage</h3><p>Un choc à ${(e.speedBefore/.5144).toFixed(1).replace(`.`,`,`)} nœuds a fini d'ouvrir la coque. Le dégât grandit avec le carré de la vitesse : près des roches, ralentis en choquant les voiles.</p>
      <div class="row"><button class="btn again">Repartir</button><button class="btn ghost to-menu">Menu</button></div></div>`,n.querySelector(`.again`).addEventListener(`click`,()=>{this.wrecked=!1,this.restart(t)}),n.querySelector(`.to-menu`).addEventListener(`click`,()=>t.toMenu())}restart(e){this.safe=[bv[0],bv[1]],e.placeBoat(...bv,4),this.banner(e),this.placePots(e)}stop(e){this.rescue?.remove(),e.hud.setChartPoints([]),this.panel?.dispose(),e.marks.clear(),e.setArchipelago(!1)}},Sv=`voile.cruise.best`;function Cv(){try{return JSON.parse(localStorage.getItem(Sv)??`{}`)}catch{return{}}}var wv=class extends xv{cruise;hold;id=`cruise`;hour=0;leg=0;minutes=0;phase=`plan`;skyAt=0;html=``;warned=0;refTws=12;constructor(e,t){super(`archipel`),this.cruise=e,this.hold=t}start(e){let t=this.cruise;this.hour=t.depart[2],this.phase=`plan`,this.wrecked=!1,e.marks.clear(),e.setArchipelago(!0),this.applyHour(e,!0),e.placeBoat(...t.from,2);for(let n of e.navMarks()){let r=e.marks.addNav(n,e.env.seabed.height(n.e,n.n));t.lightsOnly&&(r.labelRange=.01)}e.boat.autoTrim=!1,this.seen=new Set(t.lightsOnly?e.navMarks().map(e=>e.kind):[]),e.hud.setChartPoints([]),this.plan(e)}applyHour(e,t){let n=this.cruise,r=ov(n.forecast,this.hour);if(t){let t=Math.max(...n.forecast.filter(e=>e.h>=this.hour-1&&e.h<=this.hour+5).map(e=>e.tws),r.tws);this.refTws=t,e.setWeather({wind:{tws:r.tws,twd:r.twd,gustiness:n.gustiness,shiftAmp:5},sea:{swellHeight:n.swell,swellPeriod:9,swellDir:290,windSeaFactor:.85},tide:{coefficient:n.coefficient,hourFromHW:sv(n,this.hour),currentMax:n.current,floodDir:90,timeScale:12},sky:{hour:this.hour%24,clouds:r.clouds,haze:r.haze}}),e.env.sea.rebuild(t,r.twd),e.syncSea(r.tws,t),this.skyAt=this.hour;return}e.env.wind.params.tws=r.tws,e.env.wind.params.twd=r.twd,e.syncSea(r.tws,this.refTws);let i=this.hour%24,a=i>18.4&&i<20.6||i>3.6&&i<5.6?2/60:5/60;this.hour-this.skyAt>a&&(this.skyAt=this.hour,Object.assign(e.sky,{hour:i,clouds:r.clouds,haze:r.haze}),e.refreshSky())}plan(e){this.hold(!0);let t=this.cruise,n=e.hud.modePanel;n.style.display=`block`,n.innerHTML=this.html=`<div class="lesson intro plan-card"><h3>${t.name}</h3><p>${t.brief}</p>
      <canvas class="forecast" aria-label="Marée et vent prévus heure par heure"></canvas>
      <label class="opt"><span>Départ à <b class="dep"></b></span><input type="range" min="${t.depart[0]}" max="${t.depart[1]}" step="0.5" value="${this.hour}"></label>
      <p class="small dep-info"></p>
      <div class="row"><button class="btn go">Appareiller</button><button class="btn ghost map">Voir la carte</button></div></div>`;let r=n.querySelector(`input`),i=n.querySelector(`canvas`),a=()=>{let e=ov(t.forecast,this.hour),r=this.hour+t.par*12/60,a=ov(t.forecast,r),o=cv(t,this.hour),s=cv(t,r),c=e=>Math.abs(e)<.3?`presque nul`:`${Math.abs(e).toFixed(1).replace(`.`,`,`)} nd vers l'${e>0?`est`:`ouest`}`;n.querySelector(`.dep`).textContent=lv(this.hour),n.querySelector(`.dep-info`).textContent=`Au départ : ${Math.round(e.tws)} nœuds, courant ${c(o.flow)}. À l'arrivée, vers ${lv(r)} : ${Math.round(a.tws)} nœuds, courant ${c(s.flow)}. Une heure de croisière dure 5 minutes.`,_v(i,t,this.hour,r)};r.addEventListener(`input`,()=>{this.hour=+r.value,a()}),r.addEventListener(`change`,()=>this.applyHour(e,!0)),a(),e.hud.setChartRoute(t.route),n.querySelector(`.map`).addEventListener(`click`,()=>e.hud.toggleChart());let o=n.querySelector(`.go`);o.focus({preventScroll:!0}),o.addEventListener(`click`,()=>{e.sound.init(),this.applyHour(e,!0),e.placeBoat(...t.from,2),e.boat.autoTrim=!0,e.recorder.reset(),this.safe=[t.from[0],t.from[1]],this.leg=this.minutes=0,this.phase=`sail`,this.placePots(e),e.hud.toggleChart(!1),e.hud.setChartPoints([t.legs[0]]),this.hold(!1)})}update(e,t){if(this.phase!==`sail`||(this.hour+=e*12/3600,this.minutes+=e/60,this.applyHour(t,!1),this.lookout(e,t),this.wrecked))return;let n=this.cruise,r=n.legs[this.leg],i=t.boat,a=Math.hypot(r.e-i.e,r.n-i.n);if(r.kind===`point`?a<(r.r??60):i.mooring?.kind===(r.kind===`quai`?`dock`:`buoy`)){if(t.sound.chime(),++this.leg>=n.legs.length)return this.finish(t);t.hud.toast(`${r.label} : fait. Cap sur <b>${n.legs[this.leg].label}</b>`,`good`,3500),t.hud.setChartPoints([n.legs[this.leg]])}let o=ov(n.forecast,this.hour+.4).tws,s=o>28?2:+(o>21);s>this.warned&&o>t.env.wind.params.tws+1&&t.hud.coach(`Le vent monte : ${Math.round(o)} nœuds d'ici cinq minutes de croisière. ${s===2?`Deux ris et le tourmentin.`:`Pense à prendre un ris`} (${X(`reefIn`)}).`),this.warned=Math.max(this.warned,s),this.banner(t)}banner(e){if(this.phase!==`sail`)return;let t=this.cruise.legs[this.leg],n=e.boat,r=cv(this.cruise,this.hour),i=Math.hypot(t.e-n.e,t.n-n.n),a=t.kind===`coffre`?`Prends un coffre`:t.kind===`quai`?`Amarre-toi au ponton`:`Passe à moins de `+(t.r??60)+` m`,o=i<1e3?`${Math.round(i/10)*10} m`:`${(i/1852).toFixed(1).replace(`.`,`,`)} mille`,s=e.hud.modePanel.querySelector(`.tow`),c=`<div class="race"><div class="small">${this.cruise.name} · ${lv(this.hour)} · mer ${r.height.toFixed(1).replace(`.`,`,`)} m, ${r.flow>.1?`monte`:r.flow<-.1?`descend`:`étale`}</div>
      <div><b>${t.label}</b> · ${o}</div><div class="small">${a}<span class="key-hints"> · ${X(`chart`)} carte</span></div></div>`;c!==this.html&&(e.hud.modePanel.innerHTML=this.html=c,s&&n.grounded>0&&e.hud.modePanel.appendChild(s))}finish(e){this.phase=`done`,e.recorder.stop();let t=this.cruise,n=e.boat.damage,r=uv(t,this.minutes,n),i=Cv(),a=i[t.id];if(!a||r>a.stars||r===a.stars&&this.minutes<a.minutes){i[t.id]={stars:r,minutes:this.minutes};try{localStorage.setItem(Sv,JSON.stringify(i))}catch{}}let o=av[av.indexOf(t)+1],s=e.hud.modePanel,c=this.minutes*12/60;e.hud.setChartPoints([]),s.innerHTML=this.html=`<div class="lesson intro"><h3>Arrivé à bon port ${q_(r)}</h3>
      <p>Traversée de <b>${lv(c)}</b>, arrivée à ${lv(this.hour)}. Coque à ${Math.round((1-n)*100)} %.</p>
      <p class="small">${n>=.05?`Une étoile pour une coque intacte. `:``}${this.minutes>t.par?`Une étoile en moins de ${lv(t.par*12/60)} : choisis mieux ton heure de départ et soigne tes réglages.`:``}${r===3?`Traversée parfaite.`:``}</p>
      <div class="row">${o?`<button class="btn next">Suivante : ${o.name}</button>`:``}<button class="btn ghost again">Refaire</button><button class="btn ghost see">Débriefing</button><button class="btn ghost to-menu">Menu</button></div></div>`,s.querySelector(`.next`)?.addEventListener(`click`,()=>{this.cruise=o,this.start(e)}),s.querySelector(`.again`).addEventListener(`click`,()=>this.start(e)),s.querySelector(`.see`).addEventListener(`click`,()=>e.showDebrief()),s.querySelector(`.to-menu`).addEventListener(`click`,()=>e.toMenu())}restart(e){this.start(e)}target(){if(!(this.phase!==`sail`||this.cruise.lightsOnly))return this.cruise.legs[this.leg]}stop(e){e.hud.setChartRoute([]),super.stop(e),this.hold(!1)}},Tv=[[-505,368],[-340,211],[-180,60],[-75,-80],[-60,420],[-60,1e3],[0,1390],[150,1420],[300,1330],[270,1e3],[200,440],[430,500],[560,505],[440,230],[420,-60],[180,-250],[180,-480],[330,-480],[400,-600],[300,-800],[520,-1060],[860,-1120],[1180,-560],[1e3,-260],[720,-240],[1200,250],[1210,900],[1e3,1290],[650,1150],[560,850],[-340,-350],[-350,-760],[-650,-830],[-940,-520],[-700,-200],[-1150,60],[-300,1200],[-800,1200]],Ev=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]);function Dv(e,t,n=14){let r=Tp(),i=Math.hypot(t[0]-e[0],t[1]-e[1])||1,a=(t[0]-e[0])/i,o=(t[1]-e[1])/i;for(let t=0;t<=i;t+=6)for(let i of[-n,0,n])if(r.height(e[0]+a*t+o*i,e[1]+o*t-a*i)>-3.1)return!1;for(let n of bp.map(e=>[e.e,e.n])){if(Ev(n,e)<30||Ev(n,t)<30)continue;let r=Math.max(0,Math.min(i,(n[0]-e[0])*a+(n[1]-e[1])*o));if(Math.hypot(e[0]+a*r-n[0],e[1]+o*r-n[1])<11)return!1}return!0}var Ov;function kv(e,t){if(Dv(e,t))return[t];Ov??=Tv.map((e,t)=>Tv.flatMap((n,r)=>t!==r&&Ev(e,n)<1100&&Dv(e,n)?[r]:[]));let n=e=>Tv.map(t=>Ev(e,t)<900&&Dv(e,t,6)),r=n(e),i=n(t),a=Tv.length,o=Tv.map((t,n)=>r[n]?Ev(e,t):1/0),s=Array(a).fill(-1),c=new Set(Tv.keys());for(;c.size;){let e=-1;for(let t of c)(e<0||o[t]<o[e])&&(e=t);c.delete(e);for(let t of Ov[e])o[e]+Ev(Tv[e],Tv[t])<o[t]&&(o[t]=o[e]+Ev(Tv[e],Tv[t]),s[t]=e)}let l=-1,u=e=>i[e]?o[e]+Ev(Tv[e],t):1/0;for(let e=0;e<a;e++)u(e)<(l<0?1/0:u(l))&&(l=e);if(l<0)return[];let d=[t];for(let e=l;e>=0;e=s[e])d.unshift(Tv[e]);return d}function Av(e,t,n,r){let i=e,a=0;for(let e of t){let t=Math.abs((Math.atan2(e[0]-i[0],e[1]-i[1])*180/Math.PI-r+540)%360-180),o=Math.min(6.2,1.2+n*.42)*(t<46?Math.cos((46-t)*Math.PI/180)*.72:1);a+=Ev(i,e)/(o*.5144)/60,i=e}return a}function jv(e,t,n){let r=e*Math.PI/180,i=Math.sin(r),a=Math.cos(r),o=Math.cos(r),s=-Math.sin(r);return[i*t+o*n,a*t+s*n]}var Mv={kerann:{name:`Port de Kerann`,at:[-530,426],out:[-505,368,133],how:`Amarre-toi au ponton`},verte:{name:`Mouillage de l'île Verte`,at:[452,-645],out:[400,-600,330],how:`Prends un coffre`}},Nv={label:`Anse de l'île Longue`,e:575,n:505,r:95},Pv=[[-330,-400],[-560,-230],[-820,-700],[120,-900],[260,180],[-160,760],[420,760],[820,-330],[-240,1080],[350,1080]],Fv=(e,t=Mv[e].name)=>({kind:`port`,port:e,label:t}),Iv=[{id:`heritage`,name:`1. Le bateau de Jos`,reward:150,hour:10,text:`Jos t'a laissé son vieux sloop et une phrase : « Il connaît le chemin. » Soizic, au chantier, veut voir si toi aussi. <b>Sors du chenal, va virer la bouée d'eaux saines, et reviens au ponton.</b>`,steps:[{kind:`point`,label:`Bouée d'eaux saines`,e:-75,n:-40,r:45},Fv(`kerann`)],forecast:[{h:8,tws:9,twd:320,clouds:.3},{h:16,tws:11,twd:310,clouds:.3}],outro:`Soizic a tout vu du quai. « La coque est sale et les voiles sont cuites, mais tu sais rentrer. Passe me voir quand tu auras de quoi. »`},{id:`courrier`,name:`2. Le courrier de l'île Verte`,reward:220,hour:9,limit:14,text:`La vedette postale est en panne et l'île Verte attend ses médicaments. <b>Prends un coffre devant l'île avant la fin du délai.</b> Le flot porte à l'est toute la matinée, profites-en.`,steps:[Fv(`verte`)],forecast:[{h:8,tws:12,twd:350,clouds:.35},{h:15,tws:14,twd:330,clouds:.4}],outro:`L'infirmière de l'île t'attend sur la cale. « Dix-huit habitants, et tous te diront merci. » La nouvelle fera le tour de l'archipel avant toi.`},{id:`casiers`,name:`3. Les casiers oubliés`,reward:260,hour:14,text:`Un pêcheur s'est cassé le bras et ses trois casiers dorment toujours au sud de Kerann. <b>Passe lentement contre chaque bouée rose, sous 2,5 nœuds</b>, puis rapporte la pêche au ponton. Attention aux Moines : les cardinales te disent de quel côté passer.`,steps:[{kind:`pot`,label:`Premier casier`,e:-330,n:-400},{kind:`pot`,label:`Deuxième casier`,e:-400,n:-230},{kind:`pot`,label:`Troisième casier`,e:-250,n:-160},Fv(`kerann`)],forecast:[{h:12,tws:11,twd:250,clouds:.4},{h:20,tws:13,twd:240,clouds:.5}],outro:`Quatre homards et un congre furieux. La moitié de la vente est pour toi.`},{id:`regate`,name:`4. La régate du 15 août`,reward:400,hour:15,par:11,text:`Tout l'archipel est sur la digue. <b>Deux tours entre la bouée au vent et la bouée sous le vent</b>, dans la rade sud. Le chronomètre part quand tu passes la première bouée ; la prime dépend de ton temps.`,steps:Lv([-60,-480],230,300,2),forecast:[{h:13,tws:13,twd:300,clouds:.25},{h:20,tws:12,twd:305,clouds:.3}],outro:`Sur la digue, quelqu'un crie « C'est le bateau de Jos ! » Pour la première fois, on ajoute ton nom.`},{id:`kite`,name:`5. Un kite à la dérive`,reward:500,hour:17,limit:8,until:0,text:`Appel du sémaphore : <b>un kitesurfeur est à l'eau au nord-est des Moines</b>, le vent fraîchit et la vedette de sauvetage est à une heure de route. L'eau est à 14 degrés. Tu es le bateau le plus proche. Réduis la toile, récupère-le, ramène-le au port.`,steps:[{kind:`mob`,label:`Kitesurfeur`,e:-330,n:-300},Fv(`kerann`)],forecast:[{h:15,tws:22,twd:240,clouds:.8,haze:.4},{h:18,tws:26,twd:245,clouds:.95,haze:.5},{h:22,tws:24,twd:260,clouds:.9,haze:.4}],outro:`Transi, vivant, et bavard. Le sémaphore a noté le nom du bateau dans son registre, à l'encre.`},{id:`convoyage`,name:`6. Convoyage de nuit`,reward:550,hour:21.5,cargo:`Lentille de phare`,text:`Le feu de l'île Longue s'est éteint. <b>Porte-lui une lentille neuve cette nuit et mouille dans l'anse, à l'ouest de l'île.</b> Le verre craint la gîte et les chocs : au-delà de 28 degrés, il s'abîme. Réduis la toile s'il le faut.`,steps:[{kind:`anchor`,...Nv}],forecast:[{h:20,tws:14,twd:230,clouds:.25},{h:27,tws:12,twd:210,clouds:.2},{h:32,tws:9,twd:200,clouds:.4}],outro:`À minuit et quart, un éclat vert toutes les cinq secondes. C'est toi qui l'as rallumé.`},{id:`tempete`,name:`7. La nuit de la tempête`,reward:900,hour:18,limit:18,text:`Un enfant est malade à Kerann, la médecin est à l'île Verte, et plus aucun hélicoptère ne vole. <b>Va la chercher au mouillage et ramène-la au port.</b> On annonce 35 nœuds. Deux ris, tourmentin, et souviens-toi : le bateau connaît le chemin.`,steps:[Fv(`verte`,`Médecin à l'île Verte`),Fv(`kerann`)],forecast:[{h:16,tws:26,twd:200,clouds:1,haze:.5},{h:19,tws:32,twd:210,clouds:1,haze:.55},{h:21,tws:35,twd:220,clouds:1,haze:.55},{h:26,tws:24,twd:280,clouds:.6}],outro:`La fièvre est tombée au matin, le vent aussi. Soizic a repeint le tableau arrière pendant ton sommeil. Sous « Brise », il y a maintenant ton nom.`}];function Lv(e,t,n,r){let i=t=>{let[r,i]=jv(n,t,0);return[e[0]+r,e[1]+i]},[a,o]=i(t),[s,c]=i(-t),l={kind:`point`,label:`Bouée au vent`,e:a,n:o,r:22,buoy:!0},u={kind:`point`,label:`Bouée sous le vent`,e:s,n:c,r:22,buoy:!0};return[{...u,label:`Départ : bouée sous le vent`},...Array.from({length:r},()=>[l,u]).flat()]}var Rv=[{id:`reach`,name:`Perche de repêchage`,desc:`Attrape une personne à l'eau de plus loin.`,price:180},{id:`hull`,name:`Carénage`,desc:`Coque propre : moins de traînée, un peu plus de vitesse.`,price:300},{id:`winch`,name:`Winchs neufs`,desc:`Ris, foc et spi manœuvrés presque deux fois plus vite.`,price:350},{id:`strength`,name:`Étrave renforcée`,desc:`Les chocs font deux fois moins de dégâts.`,price:450},{id:`sails`,name:`Voiles neuves`,desc:`Plus de puissance à toutes les allures.`,price:700}],zv={price:2400,name:`Grand Large`,boat:`cruiser`,cargo:1.4,desc:`Croiseur de 38 pieds. Colis et chargements fragiles payés 40 % de plus, bien plus stable dans la brise, mais deux mètres de tirant d'eau.`},Bv=e=>e===zv.boat?zv.name:`Brise`,Vv=`voile.story`,Hv=()=>({boat:`sloop`,other:0,fleet:!1,money:80,hour:9,damage:.12,gear:[],chapter:0,done:0,port:`kerann`});function Uv(){try{let e=JSON.parse(localStorage.getItem(Vv)??`null`);return e&&{...Hv(),...e}}catch{return null}}function Wv(e){try{localStorage.setItem(Vv,JSON.stringify(e))}catch{}}var Gv=e=>e<.01?0:Math.ceil(e*40)*10,Kv=e=>Math.floor(e/24)+1,qv=(e,t)=>e+((t-e)%24+24)%24;function Jv(...e){let t=2166136261;for(let n of e)t=Math.imul(t^Math.floor(n*97+13),16777619),t^=t>>>13;return t=Math.imul(t^t>>>15,2246822519),((t^t>>>13)>>>0)/4294967296}function Yv(e){let t=Math.floor(e/4),n=Jv(t,1),r=n>.72,i=r?21+8*Jv(t,2):8+9*n,a=e%4==2?3:e%4==0?-2:0;return{h:e*6,tws:Math.max(6,i+a+3*(Jv(e,3)-.5)),twd:(220+130*Jv(t,4)+30*(Jv(e,5)-.5))%360,clouds:r?.75+.25*Jv(e,6):.1+.5*Jv(e,6),haze:r?.4:.25}}function Xv(e,t){let n=Math.floor(e/6)-1,r=Array.from({length:12},(e,t)=>Yv(n+t));return t?.length?[...t,...r.filter(e=>e.h>t[t.length-1].h+4)]:r}function Zv(e,t){let n=Xv(e,t),r=Math.floor(e/24),i=ov(n,e);return{id:`monde`,name:`Archipel de Kerann`,desc:``,brief:``,from:Mv.kerann.out,legs:[],route:[],depart:[Math.floor(e),Math.floor(e)+6,e],highWater:12,coefficient:Math.round(75+25*Math.sin(r/14.8*2*Math.PI)),current:1.9,swell:.5+i.tws*.03,forecast:n,gustiness:.14,par:0}}var Qv=(e,t)=>e.map(e=>({...e,h:e.h+t}));function $v(e,t,n){let r=Math.floor(e.hour/6)*31+e.done,i=e=>Jv(r,e),a=e=>{let r=t,i=0;for(let t of e){let e=t.kind===`port`?Mv[t.port].at:[t.e,t.n];i+=Av(r,kv(r,e),n.tws,n.twd)+(t.kind===`point`?0:1.5),r=e}return i},o=(e,t=16)=>Math.min(480,Math.round((30+e*t*.65)/10)*10),s=e.boat===zv.boat?zv.cargo:1,c=(e,t)=>Math.round(o(e,t)*s/10)*10,l=Math.hypot(t[0]-Mv.kerann.at[0],t[1]-Mv.kerann.at[1])>700?`kerann`:`verte`;return[()=>{let e=[Fv(l)],t=a(e);return{id:`colis`,name:`Colis pour ${l===`kerann`?`Kerann`:`l'île Verte`}`,text:`Livraison rapide, payée si elle arrive à temps.`,steps:e,limit:Math.ceil(t*1.7+3),reward:c(t,20)}},()=>{let e=i(11)>.5,t=[e?{kind:`anchor`,...Nv}:Fv(l)],n=a(t),r=[`Vaisselle ancienne`,`Bouteilles de cidre`,`Miel de bruyère`,`Vitrail de la chapelle`][Math.floor(i(12)*4)];return{id:`fragile`,name:r,text:`À porter ${e?`à l'île Longue : mouille dans l'anse`:l===`kerann`?`à Kerann`:`à l'île Verte`}. Fragile : reste sous 28 degrés de gîte.`,steps:t,cargo:r,reward:c(n,23)}},()=>{let e=[...Pv],n=t,r=[0,1,2].map(t=>{e.sort((e,t)=>Math.hypot(e[0]-n[0],e[1]-n[1])-Math.hypot(t[0]-n[0],t[1]-n[1]));let[r]=e.splice(t?0:Math.floor(i(21)*3),1);return n=r,{kind:`pot`,label:`Casier ${t+1}`,e:r[0],n:r[1]}});return{id:`casiers`,name:`Relever trois casiers`,text:`Passe contre chaque bouée rose sous 2,5 nœuds.`,steps:r,reward:o(a(r),20)}},()=>{let e=Lv([-60,-560],170+60*i(31),n.twd,1),r=e[0],s=a(e)-a([e[0]]);return{id:`regate`,name:`Contre la montre`,text:`Un aller-retour au vent dans la rade sud. Temps de référence : ${ny(s*1.15)}.`,steps:e,par:s*1.15,reward:o(s+Av(t,kv(t,[r.e,r.n]),n.tws,n.twd)*.5,26)}},()=>{let[e,t]=Pv[Math.floor(i(41)*Pv.length)],n=[`Kayakiste à l'eau`,`Véliplanchiste épuisé`,`Nageur emporté par le courant`][Math.floor(i(42)*3)],r=[{kind:`mob`,label:n,e,n:t}],s=a(r);return{id:`secours`,name:n,text:`Appel du sémaphore. L'eau est froide, chaque minute compte.`,steps:r,limit:Math.ceil(s*1.5+3),reward:o(s,28)}}].map((e,t)=>({f:e,k:i(50+t)})).sort((e,t)=>e.k-t.k).slice(0,3).map(e=>e.f())}function ey(e,t){let n=e.other;return e.other=t,e.boat=e.boat===`sloop`?zv.boat:`sloop`,e.damage=n}function ty(e,t){let n=1;return e.cargo&&(n*=Math.max(.2,t.cargo)),e.par&&(n*=t.raceMinutes<=e.par?1:t.raceMinutes<=e.par*1.3?.6:.3),Math.round(e.reward*n/10)*10}var ny=e=>{let t=Math.max(0,Math.round(e*60));return`${Math.floor(t/60)}:${(t%60).toString().padStart(2,`0`)}`},ry=[{id:`lac`,name:`Lac – petit temps instable`,desc:`8 nds, nombreuses bascules et risées, eau plate. Joue les bascules : vire quand le vent te refuse.`,weather:{wind:{tws:8,twd:0,gustiness:.3,shiftAmp:12,shiftPeriod:150},sea:{swellHeight:0,windSeaFactor:.6},tide:{currentMax:0},sky:{hour:8.2,clouds:.3,haze:.5,land:`lake`}},leg:550,laps:2},{id:`cotier`,name:`Côtier – courant de marée`,desc:`12 nds, houle de 1 m, 1,8 nd de courant traversier à mi-marée. Choisis le bord qui profite du courant.`,weather:{wind:{tws:12,twd:0,gustiness:.15,shiftAmp:5,shiftPeriod:240},sea:{swellHeight:1,swellPeriod:9,swellDir:300,windSeaFactor:1},tide:{currentMax:1.8,coefficient:95,hourFromHW:3,floodDir:270,timeScale:1},sky:{hour:16.2,clouds:.35,haze:.25}},leg:650,laps:2},{id:`large`,name:`Large – brise et houle`,desc:`19 nds, rafales, houle de 2 m. Dépuissance au près, surf sous spi au portant… sans départ au lof !`,weather:{wind:{tws:19,twd:0,gustiness:.22,shiftAmp:6,shiftPeriod:200},sea:{swellHeight:2,swellPeriod:11,swellDir:340,windSeaFactor:1.1},tide:{currentMax:.6,coefficient:60,hourFromHW:-1,floodDir:90},sky:{hour:14,clouds:.85,haze:.45,land:`none`}},leg:800,laps:1}],iy=`voile.race.best`,ay=e=>e===`sloop`?iy:`${iy}.${e}`;function oy(e=K.id){try{return JSON.parse(localStorage.getItem(ay(e))??`{}`)}catch{return{}}}var sy=e=>{let t=e<0;e=Math.abs(e);let n=Math.floor(e/60),r=Math.floor(e%60);return`${t?`−`:``}${n}:${r.toString().padStart(2,`0`)}`};function cy(e,t,n,r){let i=(e,t,n,r)=>e*r-t*n,a=t[0]-e[0],o=t[1]-e[1],s=r.e-n.e,c=r.n-n.n,l=i(a,o,s,c);if(Math.abs(l)<1e-9)return 0;let u=i(n.e-e[0],n.n-e[1],s,c)/l,d=i(n.e-e[0],n.n-e[1],a,o)/l;return u<0||u>1||d<0||d>1?0:Math.sign(l)}var ly=class{course;countdown;id=`race`;phase=`prestart`;clock=0;legs=[];legIdx=0;sweep=0;lastAngle=null;prev=[0,0];ocs=!1;penalties=0;hitCooldown=0;signals=new Set;pin;committee;finishTime=0;html=``;constructor(e,t){this.course=e,this.countdown=t}start(e){let t=this.course;e.marks.clear(),e.setWeather(t.weather);let n=e.env.wind.params.twd,r=(e,t)=>jv(n,e,t);this.committee=e.marks.add(`committee`,...r(0,70),`committee`,`Comité`),this.pin=e.marks.add(`pin`,...r(0,-70),`pin`,`Viseur`),e.marks.addLine(this.committee,this.pin);let i=e.marks.add(`W`,...r(t.leg,0),`buoy`,`Bouée 1 (au vent)`),a=e.marks.add(`L`,...r(-120,0),`buoy`,`Bouée 2 (sous le vent)`);this.legs=[];for(let e=0;e<t.laps;e++)this.legs.push(i),e<t.laps-1&&this.legs.push(a);e.placeBoat(...r(-180,-30),n+90,3),e.boat.autoTrim=!0,e.marks.showLaylines=!1,this.clock=-this.countdown,this.phase=`prestart`,this.legIdx=0,this.penalties=0,this.signals.clear(),this.ocs=!1,this.sweep=0,this.lastAngle=null,this.prev=[e.boat.e,e.boat.n],e.hud.modePanel.style.display=`block`,e.hud.toast(`Procédure de départ : ${this.countdown>=60?`${this.countdown/60} min`:`${this.countdown} s`}. Franchis la ligne <b>après</b> le signal !`,`info`,5e3)}courseSide(e,t,n){let r=e.env.wind.params.twd*Math.PI/180;return(t-(this.pin.e+this.committee.e)/2)*Math.sin(r)+(n-(this.pin.n+this.committee.n)/2)*Math.cos(r)}update(e,t){let n=t.boat,r=[n.e,n.n];this.phase!==`finished`&&(this.clock+=e);let i=this.countdown>=300?[-300,-240,-60,0]:[-60,-30,-10,-5,-4,-3,-2,-1,0];for(let n of i)this.clock>=n&&!this.signals.has(n)&&this.clock-e<n&&(this.signals.add(n),t.sound.horn(n===0?1:n>=-5?.15:.5,n===0?300:440));let a=cy(this.prev,r,this.committee,this.pin);if(this.phase===`prestart`)this.clock>=0&&(this.phase=`racing`,t.recorder.reset(),this.courseSide(t,n.e,n.n)>0?(this.ocs=!0,t.hud.toast(`<b>Rappel individuel !</b> Tu étais du mauvais côté de la ligne : repasse-la par en dessous.`,`bad`,6e3)):t.hud.toast(`<b>Départ !</b>`,`good`,2e3));else if(this.phase===`racing`){if(this.ocs)this.courseSide(t,n.e,n.n)<-5&&(this.ocs=!1,t.hud.toast(`Tu es revenu sous la ligne : tu peux repartir.`,`info`,3e3));else if(this.legIdx<this.legs.length)this.updateRounding(t);else if(a!==0){this.phase=`finished`,t.recorder.stop(),this.finishTime=this.clock+this.penalties*10;let e=oy(),n=e[this.course.id],r=!n||this.finishTime<n;if(r){e[this.course.id]=this.finishTime;try{localStorage.setItem(ay(K.id),JSON.stringify(e))}catch{}}t.sound.horn(.8,520),this.showFinish(t,r,n)}}this.hitCooldown-=e;for(let e of t.marks.marks){let r=e.kind===`committee`?5:2.2;Math.hypot(e.e-n.e,e.n-n.n)<r&&this.hitCooldown<=0&&this.phase!==`finished`&&(this.hitCooldown=5,this.penalties++,t.hud.toast(`Contact avec une marque : <b>+10 s</b> de pénalité`,`bad`,3e3))}this.prev=r,this.renderPanel(t)}updateRounding(e){let t=this.legs[this.legIdx],n=e.boat;if(Math.hypot(n.e-t.e,n.n-t.n)>70){this.lastAngle=null,this.sweep=0;return}let r=Math.atan2(n.n-t.n,n.e-t.e);if(this.lastAngle!==null){let e=r-this.lastAngle;e=Math.atan2(Math.sin(e),Math.cos(e)),this.sweep+=e}if(this.lastAngle=r,this.sweep>150*Math.PI/180){this.legIdx++,this.sweep=0,this.lastAngle=null,e.sound.chime();let t=this.legs[this.legIdx];e.hud.toast(t?`Bouée passée en ${sy(this.clock)} → cap sur <b>${t.label}</b>`:`Dernière bouée ! Cap sur la <b>ligne d'arrivée</b>`,`good`,3500)}else this.sweep<-120*Math.PI/180&&(e.hud.toast(`Mauvais sens ! Les bouées se laissent à <b>bâbord</b> (à ta gauche).`,`bad`,3500),this.sweep=0)}renderPanel(e){let t=e.hud.modePanel;if(this.phase===`finished`)return;let n=this.target(),r=e.boat,i=n?Math.hypot(n.e-r.e,n.n-r.n):0,a=this.phase===`prestart`?`Départ dans <b class="big">${sy(this.clock)}</b>`:this.ocs?`<b class="bad">RAPPEL : repasse sous la ligne</b>`:`Temps <b class="big">${sy(this.clock)}</b>`,o=`<div class="race"><div class="small">${this.course.name}</div><div>${a}</div>
      <div>${n?`<b>${n.label}</b> · ${Math.round(i)} m`:``}${this.penalties?` · pénalités ${this.penalties}×10 s`:``}</div>
      <div class="small">Bouées à laisser à bâbord<span class="key-hints"> · ${X(`laylines`)} laylines · ${X(`autoTrim`)} auto-réglage</span></div></div>`;o!==this.html&&(t.innerHTML=this.html=o)}showFinish(e,t,n){let r=e.hud.modePanel;r.innerHTML=this.html=`<div class="lesson intro"><h3>Arrivée !</h3>
      <p>Temps : <b class="big">${sy(this.finishTime)}</b>${this.penalties?` (dont ${this.penalties*10} s de pénalités)`:``}</p>
      <p>${t?`<b>Nouveau record personnel !</b>`:`Record : ${sy(n)}`}</p>
      <div class="row"><button class="btn again">Recommencer</button><button class="btn ghost see">Débriefing</button><button class="btn ghost to-menu">Menu</button></div></div>`,r.querySelector(`.again`).addEventListener(`click`,()=>this.start(e)),r.querySelector(`.see`).addEventListener(`click`,()=>e.showDebrief()),r.querySelector(`.to-menu`).addEventListener(`click`,()=>e.toMenu())}onEvent(e){}target(){if(this.phase===`prestart`||this.ocs||!this.legs.length)return this.pin?{e:(this.pin.e+this.committee.e)/2,n:(this.pin.n+this.committee.n)/2,label:`Ligne de départ`}:void 0;let e=this.legs[this.legIdx];return e?{e:e.e,n:e.n,label:e.label??``}:{e:(this.pin.e+this.committee.e)/2,n:(this.pin.n+this.committee.n)/2,label:`Ligne d'arrivée`}}laylineMark(){let e=this.legs[this.legIdx];return e&&e.id===`W`&&this.phase!==`prestart`?e:void 0}stop(e){e.marks.clear()}},uy=`voile.settings`;function dy(){let e={volume:.7,quality:`auto`,coach:!0,water:1,rumble:!0};try{return{...e,...JSON.parse(localStorage.getItem(uy)??`{}`)}}catch{return e}}var fy=[[`learn`,`Leçons`],[`story`,`Histoire`],[`race`,`Régate`],[`cruise`,`Croisières`],[`arcade`,`Arcade`],[`free`,`Libre`],[`keys`,`Touches`],[`options`,`Options`]],py=[[`Barrer`,[[`Barre à gauche, à droite`,[`helmLeft`,`helmRight`]],[`Rappel : plus, moins`,[`hikeOn`,`hikeOff`]]]],[`Voiles`,[[`Grand-voile : border, choquer`,[`mainIn`,`mainOut`]],[`Foc : border, choquer`,[`jibIn`,`jibOut`]],[`Spi : envoyer ou affaler`,[`spiToggle`]],[`Spi : border, choquer`,[`spiIn`,`spiOut`]],[`Auto-réglage des écoutes`,[`autoTrim`]]]],[`Voilure`,[[`Ris : prendre, larguer`,[`reefIn`,`reefOut`]],[`Voile d'avant : plus petite, plus grande`,[`jibSmaller`,`jibBigger`]]]],[`Port et mouillage (archipel)`,[[`S'amarrer, jeter l'ancre, larguer`,[`moor`]],[`Affaler, hisser les voiles`,[`sails`]],[`Chaîne : reprendre, filer`,[`chainIn`,`chainOut`]]]],[`Réglages fins`,[[`Chariot : au vent, sous le vent`,[`travWind`,`travLee`]],[`Hale-bas : raidir, mollir`,[`vangOn`,`vangOff`]],[`Cunningham : raidir, mollir`,[`cunnOn`,`cunnOff`]],[`Pataras : raidir, mollir`,[`backOn`,`backOff`]]]],[`Affichage`,[[`Caméra`,[`camera`]],[`Laylines`,[`laylines`]],[`Voir le vent`,[`windViz`]],[`Coach`,[`coach`]],[`Son`,[`mute`]],[`Masquer l'interface`,[`hud`]],[`Météo et heure (navigation libre)`,[`weather`]],[`Carte marine (archipel)`,[`chart`]],[`Exercice « homme à la mer » (navigation libre)`,[`mob`]],[`Missions (histoire)`,[`missions`]],[`Se faire remorquer (archipel)`,[`tow`]],[`Débriefing`,[`debrief`]],[`Menu`,[`pause`]]]]],my=e=>`${Math.floor(e/60)}:${Math.floor(e%60).toString().padStart(2,`0`)}`,hy=class{act;settings;root=document.createElement(`div`);tab=`learn`;countdown=60;zone=`archipel`;boat=`sloop`;polar=``;device=()=>({pad:``,used:`keyboard`});constructor(e,t,n){this.act=t,this.settings=n,this.root.className=`menu`,e.appendChild(this.root)}get open(){return this.root.style.display!==`none`}hide(){this.root.style.display=`none`}setVr(e){this.vr=e,this.root.querySelector(`.vr-btn`)?.toggleAttribute(`hidden`,!e)}vr=!1;setPolarStatus(e){this.polar=e;let t=this.root.querySelector(`.polar-status`);t&&(t.textContent=e)}show(e,t=this.tab){this.tab=t,this.root.classList.toggle(`in-game`,e),this.root.style.display=`block`,this.root.innerHTML=`
      <div class="menu-card">
        <header>
          <h1>Brise</h1>
          <p>Apprends à barrer et à régler un voilier de sport.</p>
          ${e?`<div class="row"><button class="btn resume">Reprendre</button><button class="btn ghost debrief-btn">Débriefing</button><button class="btn ghost quit">Quitter la partie</button></div>`:``}
          <button class="btn ghost vr-btn" ${this.vr?``:`hidden`}>Entrer en réalité virtuelle</button>
        </header>
        <div class="tabs" role="tablist">${fy.map(([e,t])=>`<button role="tab" id="tab-${e}" aria-controls="tabpanel" data-tab="${e}">${t}</button>`).join(``)}</div>
        <div class="tab-body" id="tabpanel" role="tabpanel"></div>
      </div>`,this.root.querySelector(`.vr-btn`).addEventListener(`click`,()=>this.act.vr()),this.root.querySelector(`.resume`)?.addEventListener(`click`,()=>this.act.resume()),this.root.querySelector(`.debrief-btn`)?.addEventListener(`click`,()=>this.act.debrief()),this.root.querySelector(`.quit`)?.addEventListener(`click`,()=>this.act.quit()),this.root.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>this.select(e.dataset.tab))),this.select(t)}select(e){this.tab=e,this.root.querySelectorAll(`[data-tab]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.tab===e)));let t=this.root.querySelector(`.tab-body`);t.setAttribute(`aria-labelledby`,`tab-${e}`),t.scrollTop=0,t.innerHTML={learn:()=>this.learn(),story:()=>this.story(),race:()=>this.race(),cruise:()=>this.cruise(),arcade:()=>this.arcade(),free:()=>this.free(),keys:()=>this.keys(),options:()=>this.options()}[e]();let n=(e,n,r)=>t.querySelectorAll(e).forEach(e=>e.addEventListener(n,()=>r(e)));n(`[data-lesson]`,`click`,e=>this.act.lesson(e.dataset.lesson)),n(`[data-course]`,`click`,e=>this.act.race(e.dataset.course,this.countdown,this.boat)),n(`[data-story]`,`click`,e=>{e.dataset.story===`ask`?(e.dataset.story=`new`,e.textContent=`Effacer la partie et recommencer ?`):this.act.story(e.dataset.story===`new`)}),n(`[data-cruise]`,`click`,e=>this.act.cruise(e.dataset.cruise)),n(`[data-arcade]`,`click`,e=>this.act.arcade(e.dataset.arcade)),n(`.free-btn`,`click`,()=>this.act.free(this.zone,this.boat)),n(`[name=boat]`,`change`,t=>{this.boat=t.value,this.act.boat(this.boat),this.select(e),this.root.querySelector(`[name=boat][value=${this.boat}]`).focus({preventScroll:!0})}),n(`[name=zone]`,`change`,e=>this.zone=e.value),n(`[name=water]`,`input`,e=>r({water:e.value/100})),n(`[name=countdown]`,`change`,e=>this.countdown=+e.value);let r=e=>{Object.assign(this.settings,e),localStorage.setItem(uy,JSON.stringify(this.settings)),this.act.settings(this.settings)};n(`[name=volume]`,`input`,e=>r({volume:e.value/100})),n(`[name=quality]`,`change`,e=>r({quality:e.value})),n(`[name=coach]`,`change`,e=>r({coach:e.checked})),n(`[name=rumble]`,`change`,e=>r({rumble:e.checked}))}learn(){let e=O_(),t=E_.find(t=>!e.has(t.id))?.id;return`<ol class="list">${E_.map((n,r)=>`<li><button class="item lesson-btn${n.id===t?` next`:``}" data-lesson="${n.id}">
      <span class="num${e.has(n.id)?` done`:``}">${e.has(n.id)?`${jg(`check`)}<span class="sr">Réussie</span>`:r+1}</span>
      <span><b>${n.title.replace(/^\d+\.\s*/,``)}</b><span>${n.summary}</span></span></button></li>`).join(``)}</ol>`}story(){let e=Uv();return`<p class="lead">Un vieux sloop, un archipel, des gens qui ont besoin d'un bateau. Suis l'histoire ou prends les missions qui passent, et remets ton bateau en état au chantier.</p>
      ${e?`<p><b>${e.chapter<Iv.length?Iv[e.chapter].name:`Histoire terminée`}</b><br>Jour ${Kv(e.hour)} · ${e.money} € · ${e.done} mission${e.done>1?`s`:``} · ${e.gear.length}/${Rv.length} améliorations${e.fleet?` · deux bateaux`:``}</p>
        <div class="row"><button class="btn" data-story="go">Continuer</button><button class="btn ghost" data-story="ask">Nouvelle partie</button></div>`:`<div class="row"><button class="btn" data-story="new">Commencer</button></div>`}
      <p class="small">La partie s'enregistre toute seule. En quittant en mer, tu reprends au dernier port.</p>`}boats(){let e=bd[this.boat],t=e=>String(e).replace(`.`,`,`);return`<fieldset class="seg"><legend>Bateau</legend>${Object.values(bd).map(e=>`<label><input type="radio" name="boat" value="${e.id}" ${e.id===this.boat?`checked`:``}><span>${e.short}</span></label>`).join(``)}</fieldset>
      <p class="small">${e.desc} ${t(e.loa)} m, ${e.mass>=1e3?`${t(Math.round(e.mass/100)/10)} t`:`${e.mass} kg`}, ${e.crew.count} équipiers, ${t(Math.round((e.main.area+e.jib.area)*10)/10)} m² au près et ${t(e.spi.area)} m² de spi.</p>`}race(){let e=oy(this.boat),t=(e,t)=>`<label><input type="radio" name="countdown" value="${e}" ${this.countdown===e?`checked`:``}><span>${t}</span></label>`;return`<p class="lead">Parcours entre deux bouées, à laisser à bâbord. Franchis la ligne juste après le signal.</p>
      ${this.boats()}
      <fieldset class="seg"><legend>Procédure de départ</legend>${t(60,`1 minute`)}${t(300,`5 minutes`)}</fieldset>
      <ul class="list">${ry.map(t=>`<li><button class="item course-btn" data-course="${t.id}">
        <span class="num wind">${t.weather.wind.tws}<small>nds</small></span>
        <span><b>${t.name}</b><span>${t.desc}</span>${e[t.id]?`<em>Record ${my(e[t.id])}</em>`:``}</span></button></li>`).join(``)}</ul>`}cruise(){let e=Cv();return`<p class="lead">De vraies traversées dans l'archipel. Choisis ton heure de départ d'après la marée et la météo : tout évolue en route, une heure en cinq minutes.</p>
      <ul class="list">${av.map((t,n)=>{let r=e[t.id];return`<li><button class="item cruise-btn" data-cruise="${t.id}">
        <span class="num${r?` done`:``}">${r?jg(`check`):n+1}</span>
        <span><b>${t.name}</b><span>${t.desc}</span>${r?`<em>${q_(r.stars)} en ${lv(r.minutes*12/60)}</em>`:``}</span></button></li>`}).join(``)}</ul>`}arcade(){let e=X_();return`<p class="lead">L'équipage s'occupe des voiles : toi, tu barres. Passe sous les arches pour gagner du temps, attrape les ballons dorés pour remplir le turbo (${X(`spiToggle`)}).</p>
      <ul class="list">${J_.map(t=>{let n=e[t.id];return`<li><button class="item arcade-btn" data-arcade="${t.id}">
        <span class="num wind">${t.weather.wind.tws}<small>nds</small></span>
        <span><b>${t.name}</b><span>${t.desc}</span>${n?`<em>${q_(Z_(t,n.gates))} Record ${n.score.toLocaleString(`fr-FR`)} points</em>`:``}</span></button></li>`}).join(``)}</ul>
      <p class="small">Idéal à la manette. Le bateau va plus vite qu'en vrai et ne peut pas chavirer.</p>`}free(){let e=(e,t)=>`<label><input type="radio" name="zone" value="${e}" ${this.zone===e?`checked`:``}><span>${t}</span></label>`;return`<p class="lead">Navigue sans objectif et compose tes conditions : vent, rafales, houle, marée, heure du jour, nuages.</p>
      ${this.boats()}
      <fieldset class="seg"><legend>Zone de navigation</legend>${e(`archipel`,`Archipel de Kerann`)}${e(`large`,`Pleine mer`)}</fieldset>
      <p class="small">L'archipel a ses îles, ses phares et son balisage, mais aussi des roches et des hauts-fonds : surveille la carte et le sondeur. En pleine mer, aucun danger.</p>
      <button class="btn free-btn">Prendre la mer</button>
      <p class="small">Les réglages s'ouvrent avec ${X(`weather`)} une fois en mer.</p>`}keys(){let{pad:e,used:t}=this.device(),n=`<h2>Écran tactile</h2><table class="keys-table">${Wg.map(([e,t])=>`<tr><td>${e}</td><td>${t}</td></tr>`).join(``)}</table>`,r=`<h2>Manette</h2><table class="keys-table">${g_(e).map(([e,t])=>`<tr><td>${e}</td><td>${t.map(e=>`<kbd>${e}</kbd>`).join(` `)}</td></tr>`).join(``)}</table>
      <p class="small">Branche-la et appuie sur un bouton. Écoutes et barre sont progressives. À l'écran, G et D désignent les sticks gauche et droit. Le cunningham et le pataras restent au clavier.</p>`;return`${t===`touch`?n:t===`pad`?r:``}${t===`touch`?`<h2>Clavier</h2>`:``}${py.map(([e,t])=>`<h2>${e}</h2><table class="keys-table">${t.map(([e,t])=>`<tr><td>${e}</td><td>${t.map(xg).join(` `)}</td></tr>`).join(``)}</table>`).join(``)}
      <p class="small">Maintiens <kbd>Maj</kbd> pour des réglages et une barre plus fins. À la souris, glisse pour tourner la vue et utilise la molette pour zoomer. Chaque instrument est cliquable et ouvre une explication.</p>${t===`pad`?``:r}${t===`touch`?``:n}`}options(){let e=this.settings,t=(t,n)=>`<label><input type="radio" name="quality" value="${t}" ${e.quality===t?`checked`:``}><span>${n}</span></label>`;return`<label class="opt"><span>Volume</span><input type="range" name="volume" min="0" max="100" value="${Math.round(e.volume*100)}"></label>
      <label class="opt"><span>Bruit de l'eau</span><input type="range" name="water" min="0" max="150" value="${Math.round(e.water*100)}"></label>
      <fieldset class="seg"><legend>Qualité graphique</legend>${t(`auto`,`Automatique`)}${t(`high`,`Haute`)}${t(`low`,`Économe`)}</fieldset>
      <p class="small">En automatique, la résolution baisse si l'image ralentit.</p>
      <label class="opt"><span>Conseils du coach pendant la navigation</span><input type="checkbox" name="coach" ${e.coach?`checked`:``}></label>
      <label class="opt"><span>Vibrations de la manette</span><input type="checkbox" name="rumble" ${e.rumble?`checked`:``}></label>
      <p class="small polar-status">${this.polar}</p>`}},gy={pressed:!1,value:0};function _y(e,t){let n=e.find(e=>e.hand===`left`),r=e.find(e=>e.hand===`right`),i=(e,t)=>e?.buttons[t]??gy,a=Array.from({length:17},()=>gy),o=n?.axes[2]??0,s=n?.axes[3]??0,c=r?.axes[3]??0,l=r?.axes[2]??0,u=i(r,0),d=e=>e?{pressed:!0,value:1}:gy;a[0]=t&&u.pressed?u:i(r,4),a[1]=i(r,5),a[2]=i(n,4),a[t||i(r,5).pressed?3:8]=i(n,5),t?(a[4]=i(n,1),a[5]=i(r,1)):(a[6]=i(n,0),a[7]=u),a[9]=i(n,3),a[11]=i(r,3);let f=a[1].pressed;return f&&(a[12]=d(c<-.6),a[13]=d(c>.6),a[14]=d(l<-.6),a[15]=d(l>.6)),{axes:[o,s,0,f?0:c],buttons:a}}var vy=.42,yy=1.1,by=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),xy=(e,t)=>by(e,t.fore.grab)<by(e,t.main.grab)?`fore`:`main`,Sy=class{helm=null;sheet=null;release(){this.helm=this.sheet=null}update(e,t,n,r){if(e?.grip?(this.helm??={from:e.pos.x,rudder:r.rudderInput},r.rudderInput=J(this.helm.rudder-(e.pos.x-this.helm.from)/vy,-1,1)):this.helm=null,!t?.grip)return this.sheet=null,!1;let i=this.sheet?.rope??xy(t.pos,n),a=by(t.pos,n[i].block),o=i===`main`?`mainSheet`:r.spiDeployed?`spiSheet`:`jibSheet`;this.sheet?.key!==o&&(this.sheet={rope:i,key:o,from:a,trim:r.controls[o]});let s=a-this.sheet.from;return Math.abs(s)<.03?!1:(r.controls[o]=J(this.sheet.trim+s/yy,0,1),!0)}},Cy=1e3,wy=class{mesh;cv=document.createElement(`canvas`);tex;wait=0;constructor(){this.cv.width=this.cv.height=1024,this.tex=new da(this.cv),this.tex.colorSpace=ze,this.tex.anisotropy=4,this.mesh=new U(new Vo(.62,.62),new mi({map:this.tex,toneMapped:!1,fog:!1})),this.mesh.visible=!1}update(e,t,n){this.wait=this.mesh.visible?this.wait-e:0,this.mesh.visible=!!t,!t||this.wait>0||(this.wait=1,t.draw(this.cv,n,n.e,n.n,Cy,!0,1.9),this.tex.needsUpdate=!0)}},Ty=1024,Ey=640,Dy=`"Avenir Next", "Segoe UI", system-ui, sans-serif`,Oy=`#f0eee6`,ky=`#a9bac2`,Ay=`#ff7a4a`,jy=e=>e.replace(/\s+/g,` `).trim(),My=class{mesh;g;tex;wait=0;constructor(){let e=document.createElement(`canvas`);e.width=Ty,e.height=Ey,this.g=e.getContext(`2d`),this.tex=new da(e),this.tex.colorSpace=ze,this.tex.anisotropy=4,this.mesh=new U(new Vo(1,Ey/Ty),new mi({map:this.tex,toneMapped:!1,transparent:!0})),this.mesh.renderOrder=5}update(e,t,n,r,i,a){if(this.wait-=e,this.wait>0)return;this.wait=.1;let o=this.g;o.clearRect(0,0,Ty,Ey),o.fillStyle=`rgba(13, 31, 44, 0.9)`,o.beginPath(),o.roundRect(0,0,Ty,Ey,36),o.fill(),o.textBaseline=`alphabetic`,r?this.page(r):this.instruments(t,n,a);let s=i.querySelector(`.toast.show`)??(r?null:i.querySelector(`.coach.show`));s&&this.say(jy(s.innerText)),this.tex.needsUpdate=!0}lines(e,t,n){let r=[],i=``;for(let a of e.split(` `))if(i&&this.g.measureText(`${i} ${a}`).width>t){if(r.push(i),i=a,r.length===n)return[...r.slice(0,-1),`${r[n-1]}…`]}else i=i?`${i} ${a}`:a;return i?[...r,i]:r}instruments(e,t,n){let r=this.g,i=e.tel;[[`Vitesse`,`${Math.abs(i.stw).toFixed(1).replace(`.`,`,`)}`],[`Vent réel`,`${Math.round(i.tws)}`],[`Angle au vent`,`${Math.round(Math.abs(i.twa))}°`],[`Gîte`,`${Math.round(Math.abs(i.heel))}°`],[`Cap`,`${Math.round(i.hdg)}°`],Number.isFinite(i.depth)?[`Profondeur`,`${i.depth.toFixed(1).replace(`.`,`,`)}`]:[`Rendement`,`${Math.round(t*100)} %`]].forEach(([e,t],n)=>{let i=48+n%3*318,a=58+Math.floor(n/3)*142;r.fillStyle=ky,r.font=`500 30px ${Dy}`,r.fillText(e,i,a),r.fillStyle=Oy,r.font=`600 82px ${Dy}`,r.fillText(t,i,a+78)});let a=e.controls,o=e.spiDeployed,s=(t,n,i,a,o,s)=>{let c=i<.5?`affalé`+o:a===`ok`?`porte`:a===`stall`?`trop bordé`+o:`faseye`;r.font=`500 30px ${Dy}`,r.fillStyle=ky,r.fillText(n,48,t),r.fillStyle=c===`porte`?`#5fd49a`:`#ffb14a`,r.fillText(e.autoTrim?`${c} (auto)`:c,230,t),r.fillStyle=`rgba(240,238,230,0.18)`,r.fillRect(560,t-16,416,14),r.fillStyle=Oy,r.fillRect(560,t-16,416*s,14)};s(346,`Grand-voile`,a.mainHoist,e.aero.main.status,`e`,a.mainSheet),o?s(388,`Spi`,a.spiHoist,e.aero.spi.status,``,a.spiSheet):s(388,`Foc`,a.jibHoist,e.aero.jib.status,``,a.jibSheet);let c=n.style.display===`none`?``:jy(n.innerText);r.fillStyle=Oy,r.font=`500 32px ${Dy}`,this.lines(c,928,3).forEach((e,t)=>r.fillText(e,48,442+t*42))}page(e){let t=this.g,n=e.querySelector(`h3, h2, h1`),r=e=>e.getClientRects().length>0,i=[...e.querySelectorAll(`button, input, select`)].filter(e=>r(e.closest(`label`)??e)),a=i.filter(e=>e.dataset.tab),o=i.filter(e=>!e.dataset.tab),s=66;if(t.fillStyle=Oy,t.font=`600 44px ${Dy}`,t.fillText(this.lines(jy(n?.innerText??``),928,1)[0]??``,48,s),a.length){t.font=`500 25px ${Dy}`;let e=48;s+=46;for(let n of a){let r=jy(n.innerText),i=n.getAttribute(`aria-selected`)===`true`;t.fillStyle=n===document.activeElement?Ay:i?Oy:ky,t.fillText(r,e,s);let a=t.measureText(r).width;i&&t.fillRect(e,s+9,a,4),e+=a+24}}t.font=`500 28px ${Dy}`,t.fillStyle=ky;let c=[...e.querySelectorAll(`p`)].filter(e=>r(e)&&!e.closest(`button`)).slice(0,2).map(e=>jy(e.innerText)).join(` `);for(let e of this.lines(c,928,a.length?2:5))t.fillText(e,48,s+=38);let l=Math.max(2,Math.floor((600-s)/56)),u=Math.max(0,o.indexOf(document.activeElement)),d=Math.max(0,Math.min(u-Math.floor(l/2),o.length-l));s+=20;for(let e of o.slice(d,d+l)){let n=e===document.activeElement,r=e instanceof HTMLInputElement?e:null,i=jy((e.querySelector(`b`)??e.closest(`label`)??e).textContent??``)||e.getAttribute(`aria-label`)||``,a=r?r.type===`range`?` : ${r.value}`:r.checked?` ✓`:``:``;t.fillStyle=n?Ay:`rgba(240,238,230,0.1)`,t.beginPath(),t.roundRect(40,s,944,48,12),t.fill(),t.fillStyle=n?`#14222c`:Oy,t.font=`600 28px ${Dy}`,t.fillText(this.lines(i+a,894,1)[0]??``,62,s+34),s+=56}}say(e){let t=this.g;t.font=`500 30px ${Dy}`;let n=this.lines(e,914,3),r=n.length*38+26;t.fillStyle=`#f0eee6`,t.beginPath(),t.roundRect(28,Ey-r-22,968,r,18),t.fill(),t.fillStyle=`#14222c`,n.forEach((e,n)=>t.fillText(e,54,Ey-r+18+n*38))}},Ny=.12,Py={main:new B(-.42,-.5,-.2),fore:new B(-.12,-.42,-.52)},Fy=new B(.06,-.42,-.78),Iy=new B(0,1,0),Ly=class{group=new An;mat=new W({color:15262936,roughness:.8});tag=new qh(.04);constructor(){this.tag.sprite.position.y=.07,this.group.add(new U(new ga(.018,.08,6,12),this.mat),this.tag.sprite)}update(e,t){this.mat.color.set(t?16742986:15262936),this.tag.update(e,t)}},Ry=class{renderer;scene;camera;seat=new An;panel=new My;chart=new wy;hands=new Sy;grips=[];lines;ends={main:new Ly,fore:new Ly};near=null;session=null;home={pos:new B,yaw:0};settle=0;onStart=()=>{};onEnd=()=>{};onSheet=()=>{};constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n;let r=e.xr;r.setReferenceSpaceType(`local`),r.setFoveation(1),r.setFramebufferScaleFactor(.85);let i=new W({color:2306106,roughness:.8}),a=new W({color:14239787,roughness:.8});for(let e=0;e<2;e++){let t=r.getControllerGrip(e),n={obj:t,pad:null},o=new U(new Ho(.045,16,12).scale(.85,.8,1.25),i),s=new U(new va(.032,.038,.07,14).rotateX(Math.PI/2).translate(0,0,.075),a);t.add(o,s),t.addEventListener(`connected`,e=>{let t=e.data;n.pad=t.gamepad&&t.handedness!==`none`?{hand:t.handedness,buttons:t.gamepad.buttons,axes:t.gamepad.axes}:null,n.obj.userData.source=t}),t.addEventListener(`disconnected`,()=>n.pad=null),this.grips.push(n),this.seat.add(t)}let o=new W({color:15262936,roughness:.9});this.lines={main:Xm(new B,Iy,.007,o),fore:Xm(new B,Iy,.007,o)},this.seat.add(this.lines.main,this.lines.fore,this.ends.main.group,this.ends.fore.group),this.showRopes(!1),r.addEventListener(`sessionend`,()=>{this.session=null,this.scene.remove(this.seat,this.panel.mesh,this.chart.mesh),this.seat.remove(this.camera),this.onEnd()})}static supported=async()=>{try{return!!await navigator.xr?.isSessionSupported(`immersive-vr`)}catch{return!1}};get active(){return!!this.session}async enter(){if(this.session)return;let e=await navigator.xr.requestSession(`immersive-vr`,{optionalFeatures:[`local-floor`]});this.session=e,this.scene.add(this.seat,this.panel.mesh,this.chart.mesh),this.seat.add(this.camera),await this.renderer.xr.setSession(e),this.recenter(),this.onStart()}recenter(){this.settle=8}pad(e){let t=this.grips.flatMap(e=>{let t=e.obj.userData.source;return e.pad&&t?.gamepad?[{hand:e.pad.hand,buttons:t.gamepad.buttons,axes:t.gamepad.axes}]:[]});return this.session&&t.length?_y(t,e):null}rumble(e,t,n,r){for(let i of this.grips)r&&i.pad?.hand!==r||(i.obj.userData.source?.gamepad)?.hapticActuators?.[0]?.pulse(Math.min(1,e*.7+t*.5),n)}fromHead(e){return e.clone().sub(this.home.pos).applyAxisAngle(new B(0,1,0),-this.home.yaw)}toHead(e){return e.clone().applyAxisAngle(Iy,this.home.yaw).add(this.home.pos)}showRopes(e){for(let t of[`main`,`fore`])this.lines[t].visible=this.ends[t].group.visible=e;e||this.hands.release()}steer(e,t){let n=e=>{let t=this.grips.find(t=>t.pad?.hand===e),n=t?.obj.userData.source;return t&&n?.gamepad?{grip:!!n.gamepad.buttons[1]?.pressed,pos:this.fromHead(t.obj.position)}:null},r=n(`left`),i={main:{grab:Py.main,block:new B(-t*.4,-1.4,-.95)},fore:{grab:Py.fore,block:new B(-t*.9,-1.25,-1.5)}};this.hands.update(n(`right`),r,i,e)&&e.autoTrim&&(e.autoTrim=!1,this.onSheet()),this.showRopes(!0);let a=this.hands.sheet?.rope??null,o=a??(r?xy(r.pos,i):null);o!==this.near&&o&&!a&&this.rumble(0,.3,25,`left`),this.near=o;let s=this.grips.find(e=>e.pad?.hand===`left`)?.obj;for(let t of[`main`,`fore`]){let n=this.ends[t],r=a===t&&s?s.position.clone():this.toHead(i[t].grab);n.group.position.copy(r),n.group.visible=a!==t,n.update(t===`main`?`Grand-voile`:e.spiDeployed?`Spi`:`Foc`,o===t),Qm(this.lines[t],this.toHead(i[t].block),r)}}place(e,t,n,r,i){this.settle>0&&(this.settle--,this.home.pos.copy(this.camera.position),this.home.yaw=new fn().setFromQuaternion(this.camera.quaternion,`YXZ`).y),this.seat.rotation.set(t.pitch*Ny,-t.heading,-t.heel*Ny,`YXZ`),this.seat.quaternion.multiply(new jt().setFromAxisAngle(new B(0,1,0),-this.home.yaw)),this.seat.position.copy(this.home.pos).negate().applyQuaternion(this.seat.quaternion).add(e),this.seat.updateMatrixWorld(!0);let a=this.panel.mesh;n.localToWorld(a.position.copy(r)),a.scale.setScalar(i),a.lookAt(e),this.seat.localToWorld(this.chart.mesh.position.copy(this.toHead(Fy))),this.chart.mesh.lookAt(e)}},zy=e=>e.kind===`port`?Mv[e.port].at:[e.e,e.n],By=e=>e<1e3?`${Math.round(e/10)*10} m`:`${(e/1852).toFixed(1).replace(`.`,`,`)} mille`,Vy=28,Hy=class extends wv{id=`story`;save;mission=null;story=!1;step=0;clock=0;race=0;cargo=1;mob;port=null;waiting=!1;docked=0;last=``;routeAt=0;back=null;constructor(e,t){let n=!e&&Uv()||Hv();super(Zv(n.hour),t),this.save=n,Wv(n)}get boat(){return this.save.boat}start(e){this.hour=this.save.hour,this.phase=`sail`,e.marks.clear(),e.setArchipelago(!0),this.weather(e);for(let t of e.navMarks())e.marks.addNav(t,e.env.seabed.height(t.e,t.n));e.recorder.reset(),this.arrive(e,this.save.port)}arrive(e,t){this.put(e,...Mv[t].out,this.save.damage),this.placePots(e),this.port=t,this.openPort(e)}put(e,t,n,r,i){let a=e.boat.autoTrim;e.placeBoat(t,n,r,2),e.boat.autoTrim=a,e.boat.damage=i,this.safe=[t,n],this.stuck=0,this.equip(e)}equip(e){let t=e=>this.save.gear.includes(e);e.boat.gear={drag:t(`hull`)?.93:1,sails:t(`sails`)?1.07:1,strength:t(`strength`)?.5:1,winch:t(`winch`)?1.8:1}}weather(e,t){let n=Math.floor(this.hour/24)*24;this.cruise=Zv(this.hour,t?.forecast&&Qv(t.forecast,n)),this.applyHour(e,!0)}openPort(e){if(this.wrecked)return;if(this.mission)return this.confirmDrop(e);this.wait(!0);let t=this.save,n=e.hud.modePanel,r=e.boat;t.hour=this.hour,this.port&&(t.port=this.port,t.damage=r.damage,Wv(t));let i=this.port?[Mv[this.port].out[0],Mv[this.port].out[1]]:[r.e,r.n],a=ov(this.cruise.forecast,this.hour+.5),o=$v(t,i,a),s=Iv[t.chapter],c=(e,t,n)=>`<li><button class="btn item offer${n?` main`:``}" data-go="${t}"><span><b>${e.name}</b><span>${e.text}</span></span><em>${e.reward} €</em></button></li>`,l=Gv(r.damage),u=this.port===`kerann`,d=Rv.map(e=>{let n=t.gear.includes(e.id);return`<li class="${n?`own`:``}"><span><b>${e.name}</b><span>${e.desc}</span></span>${n?`<em>à bord</em>`:`<button class="btn ghost" data-buy="${e.id}" ${t.money<e.price?`disabled`:``}>${e.price} €</button>`}</li>`}).join(``),f=Bv(t.boat===`sloop`?zv.boat:`sloop`),p=t.fleet?`<li><span><b>Prendre ${f}</b><span>Il t'attend à quai, coque à ${Math.round((1-t.other)*100)} %. Tes améliorations suivent.</span></span><button class="btn ghost" data-swap>Changer</button></li>`:`<li><span><b>Acheter ${zv.name}</b><span>${zv.desc} Tu gardes Brise.</span></span><button class="btn ghost" data-boat ${t.money<zv.price?`disabled`:``}>${zv.price} €</button></li>`;n.style.display=`block`,n.innerHTML=this.last=`<div class="lesson intro plan-card port">
      <h3>${this.port?Mv[this.port].name:`En mer`}<b class="purse">${t.money} €</b></h3>
      <p class="small">Jour ${Kv(this.hour)}, ${lv(this.hour)} · ${Math.round(a.tws)} nœuds · ${Bv(t.boat)}, coque à ${Math.round((1-r.damage)*100)} %</p>
      <canvas class="forecast" aria-label="Marée et vent prévus heure par heure"></canvas>
      <h4>Histoire</h4>
      ${s?u?`<ul class="offers">${c(s,`story`,!0)}</ul>`:`<p class="small">Prochain chapitre à Kerann : ${s.name.replace(/^\d+\. /,``)}.</p>`:`<p class="small">L'histoire est terminée. L'archipel, lui, a toujours besoin de toi.</p>`}
      <h4>À la demande</h4>
      <ul class="offers">${o.map((e,t)=>c(e,String(t),!1)).join(``)}</ul>
      ${u?`<h4>Chantier de Soizic</h4><ul class="shop">${l?`<li><span><b>Réparer la coque</b><span>Retour à 100 %. Une petite somme répare une partie.</span></span><button class="btn ghost" data-fix ${t.money<10?`disabled`:``}>${Math.min(l,t.money)} €</button></li>`:``}${d}${p}</ul>`:``}
      <div class="row">${this.port?`<button class="btn ghost" data-wait="3">Attendre 3 h</button><button class="btn ghost" data-wait="n">Dormir jusqu'à 8 h</button>`:``}<button class="btn ghost go">${this.port?`Naviguer sans mission`:`Reprendre la barre`}</button></div></div>`,_v(n.querySelector(`canvas`),this.cruise,this.hour,this.hour);let m=(e,t)=>n.querySelectorAll(e).forEach(e=>e.addEventListener(`click`,()=>t(e)));m(`[data-go]`,t=>this.accept(e,t.dataset.go===`story`?s:o[+t.dataset.go],t.dataset.go===`story`)),m(`[data-buy]`,n=>{let r=Rv.find(e=>e.id===n.dataset.buy);t.money<r.price||(t.money-=r.price,t.gear.push(r.id),this.equip(e),e.sound.chime(),this.refresh(e))}),m(`[data-boat]`,()=>{t.fleet||t.money<zv.price||(t.money-=zv.price,t.fleet=!0,e.sound.chime(),this.change(e))}),m(`[data-swap]`,()=>this.change(e)),m(`[data-fix]`,()=>{let n=Math.min(l,t.money);t.money-=n,r.damage=n>=l?0:r.damage*(1-n/l),this.refresh(e)}),m(`[data-wait]`,t=>{this.hour=t.dataset.wait===`n`?qv(this.hour+.1,8):this.hour+3,this.weather(e),this.refresh(e)}),m(`.go`,()=>this.sail(e)),n.querySelector(`.lesson`).scrollTop=0,n.querySelector(`.offer`).focus({preventScroll:!0})}change(e){let t=this.save,n=ey(t,e.boat.damage);Wv(t),e.useBoat(t.boat),this.put(e,...Mv.kerann.out,n),this.refresh(e)}wait(e){this.waiting=e,this.hold(e)}refresh(e){let t=e.hud.modePanel.querySelector(`.lesson`)?.scrollTop??0;this.openPort(e),e.hud.modePanel.querySelector(`.lesson`).scrollTop=t}sail(e){this.docked=99,e.sound.init(),this.wait(!1),this.banner(e)}accept(e,t,n){let r=e.boat;this.story=n,t.hour!==void 0&&(this.hour=qv(this.hour,t.hour));let i=this.port?Mv[this.port].out:null;this.back={e:i?.[0]??r.e,n:i?.[1]??r.n,hdg:i?.[2]??r.tel.hdg,hour:this.hour,damage:r.damage,port:this.port},this.begin(e,t)}begin(e,t){let n=this.back;this.clearMission(e),this.hour=n.hour,this.weather(e,t),this.put(e,n.e,n.n,n.hdg,n.damage),this.mission=t,this.step=this.clock=this.race=0,this.cargo=1,this.port=null,t.steps.forEach((t,n)=>{t.kind===`pot`?e.marks.add(`but${n}`,t.e,t.n,`pot`,t.label):t.kind===`point`&&t.buoy&&!e.marks.marks.some(e=>e.id.startsWith(`but`)&&e.e===t.e&&e.n===t.n)&&e.marks.add(`but${n}`,t.e,t.n,`buoy`,t.label.replace(/^.*: b/,`B`))}),e.recorder.reset(),this.aim(e),this.sail(e),this.docked=0}aim(e){let t=this.mission.steps[this.step],[n,r]=zy(t);t.kind===`mob`&&(this.mob=new G_(e,{at:[n,r],label:t.label,reach:this.save.gear.includes(`reach`)?V_+2.5:V_,done:()=>{this.mob=void 0,this.advance(e)}})),e.hud.setChartPoints([{e:n,n:r}]),this.routeAt=0}clearMission(e){this.mob?.remove(),this.mob=void 0,this.mission=null,e.marks.removeAll(`but`),e.hud.setChartPoints([]),e.hud.setChartRoute([])}advance(e){let t=this.mission,n=t.steps[this.step];if(e.sound.chime(),n.kind===`pot`&&e.marks.removeAll(`but${this.step}`),++this.step>=t.steps.length)return this.complete(e);e.hud.toast(`${n.label} : fait. Cap sur <b>${t.steps[this.step].label}</b>`,`good`,3500),this.aim(e)}complete(e){let t=this.mission,n=this.save,r=t.steps[t.steps.length-1],i=ty(t,{cargo:this.cargo,raceMinutes:this.race});n.money+=i,n.done++,this.story&&n.chapter++,n.hour=this.hour,n.damage=e.boat.damage,r.kind===`port`&&(this.port=n.port=r.port),Wv(n);let a=[t.par?`Temps : <b>${ny(this.race)}</b> pour ${ny(t.par)} de référence.`:``,t.cargo?`${t.cargo} : arrivée à ${Math.round(this.cargo*100)} %.`:``,i<t.reward?`Prime réduite : ${i} € sur ${t.reward}.`:`Prime : <b>${i} €</b>.`].filter(Boolean).join(` `);this.clearMission(e),this.wait(!0);let o=e.hud.modePanel;o.innerHTML=this.last=`<div class="lesson intro"><h3>${t.name.replace(/^\d+\. /,``)}</h3>${t.outro?`<p>${t.outro}</p>`:``}<p>${a}</p>
      ${n.chapter===Iv.length&&this.story?`<p><b>Fin de l'histoire.</b> Le monde reste ouvert : missions à la demande, chantier et navigation libre.</p>`:``}
      <div class="row"><button class="btn next">${this.port?`Au port`:`Nouvelle mission`}</button><button class="btn ghost stay">Reprendre la barre</button></div></div>`,o.querySelector(`.next`).addEventListener(`click`,()=>this.openPort(e)),o.querySelector(`.stay`).addEventListener(`click`,()=>this.sail(e))}failed(e,t){let n=this.mission;this.clearMission(e),this.wait(!0),e.sound.alarm(),this.choice(e,`<h3>Mission manquée</h3><p>${t}</p>`,`Réessayer`,()=>this.begin(e,n),`Laisser tomber`,()=>this.giveUp(e))}confirmDrop(e){let t=this.mission;this.wait(!0),this.choice(e,`<h3>${t.name}</h3><p>${t.text}</p>`,`Continuer`,()=>this.sail(e),`Abandonner la mission`,()=>{this.clearMission(e),this.giveUp(e)})}choice(e,t,n,r,i,a){let o=e.hud.modePanel;o.style.display=`block`,o.innerHTML=this.last=`<div class="lesson intro">${t}<div class="row"><button class="btn yes">${n}</button><button class="btn ghost no">${i}</button></div></div>`,o.querySelector(`.yes`).addEventListener(`click`,r),o.querySelector(`.no`).addEventListener(`click`,a)}giveUp(e){this.weather(e),this.sail(e),this.docked=0}update(e,t){let n=t.boat;if(this.hour+=e/300,this.hour>this.cruise.forecast[this.cruise.forecast.length-1].h-6&&(this.cruise=Zv(this.hour)),this.applyHour(t,!1),this.lookout(e,t),!this.wrecked){if(this.mission)this.play(e,t);else{let r=n.mooring?.kind;if(!r)this.docked=0;else if(r!==`anchor`&&this.docked<90&&(this.docked+=e)>1.5)return this.port=r===`dock`?`kerann`:`verte`,this.openPort(t);this.port&&!n.mooring&&Math.hypot(n.e-Mv[this.port].out[0],n.n-Mv[this.port].out[1])>60&&(this.port=null)}!this.waiting&&t.boat.damage<1&&this.banner(t)}}play(e,t){let n=this.mission,r=t.boat,i=n.steps[this.step];if(this.clock+=e/60,n.par&&this.step>0&&(this.race+=e/60),n.cargo){let i=Math.abs(r.heel)/q-Vy,a=this.cargo;i>0&&(this.cargo=Math.max(0,this.cargo-e*.012*(1+i/6))),Math.floor(a*10)>Math.floor(this.cargo*10)&&t.hud.toast(`${n.cargo} : ça glisse à bord ! Réduis la gîte`,`bad`,2500)}if(n.limit&&this.step<=(n.until??n.steps.length)&&this.clock>n.limit)return this.failed(t,i.kind===`mob`?`La vedette de sauvetage est arrivée avant toi : la personne est saine et sauve, mais elle a eu très froid.`:`Le délai est passé.`);if(this.mob?.update(e),this.mission!==n||n.steps[this.step]!==i)return;let[a,o]=zy(i),s=Math.hypot(a-r.e,o-r.n);this.routeAt-=e,this.routeAt<0&&(this.routeAt=12,t.hud.setChartRoute([[r.e,r.n],...kv([r.e,r.n],[a,o])]));let c=r.mooring?.kind;(i.kind===`point`&&s<i.r||i.kind===`pot`&&s<8&&r.tel.stw<2.5||i.kind===`anchor`&&c===`anchor`&&s<i.r&&!r.mooring.dragging||i.kind===`port`&&c===(i.port===`kerann`?`dock`:`buoy`))&&this.advance(t)}banner(e){let t=e.hud.modePanel,n=cv(this.cruise,this.hour),r=this.mission,i=`Jour ${Kv(this.hour)}, ${lv(this.hour)} · mer ${n.height.toFixed(1).replace(`.`,`,`)} m, ${n.flow>.1?`monte`:n.flow<-.1?`descend`:`étale`}`,a;if(r&&this.mob)a=this.mob.html(r.limit?` · reste ${ny(r.limit-this.clock)}`:``);else if(r){let t=r.steps[this.step],[n,o]=zy(t),s=Math.hypot(n-e.boat.e,o-e.boat.n),c=t.kind===`port`?Mv[t.port].how:t.kind===`anchor`?`Jette l'ancre à moins de ${t.r} m`:t.kind===`pot`?`Passe contre la bouée, sous 2,5 nœuds`:t.kind===`mob`?``:`Passe à moins de ${t.r} m`,l=r.limit&&this.step<=(r.until??99)?` · reste ${ny(r.limit-this.clock)}`:r.par&&this.step?` · ${ny(this.race)} / ${ny(r.par)}`:``;a=`<div class="race"><div class="small">${i}</div><div><b>${t.label}</b> · ${By(s)}${l}</div><div class="small">${c}${r.cargo?` · chargement ${Math.round(this.cargo*100)} %`:``}<button class="mission-link missions">Mission</button></div></div>`}else a=`<div class="race"><div class="small">${i}</div><div><b>Archipel de Kerann</b> · ${this.save.money} €</div><div class="small">Amarre-toi pour aller au port<button class="mission-link missions">Missions<span class="key-hints"> ${X(`missions`)}</span></button></div></div>`;if(a===this.last)return;let o=t.querySelector(`.tow`);t.style.display=`block`,t.innerHTML=this.last=a,t.querySelector(`.missions`)?.addEventListener(`click`,()=>this.openPort(e)),o&&e.boat.grounded>0&&t.appendChild(o)}onEvent(e,t){e.type===`crash`&&this.mission?.cargo&&(this.cargo=Math.max(0,this.cargo-.25)),e.type===`wreck`&&this.clearMission(t),super.onEvent(e,t)}restart(e){let t=this.save,n=Math.min(120,t.money);t.money-=n,t.damage=.35,this.hour+=5,this.weather(e),this.arrive(e,`kerann`),e.hud.toast(`Renfloué et remorqué à Kerann${n?` : ${n} €`:``}`,`info`,4e3)}target(){if(!this.mission)return;if(this.mob)return this.mob.target();let e=this.mission.steps[this.step],[t,n]=zy(e);return{e:t,n,label:e.label}}stop(e){this.save.hour=this.hour,this.save.damage=Math.min(.9,e.boat.damage),Wv(this.save),this.clearMission(e),e.boat.gear={drag:1,sails:1,strength:1,winch:1},super.stop(e)}};await vg();var Uy=dy(),Wy=new Lf(If()),Gy=new Ff(Nf()),Ky=new Mf(Of()),qy={wind:Wy,sea:Gy,tide:Ky};Gy.rebuild(Wy.params.tws,Wy.params.twd);var Z=new mf(qy),Jy=new Df,Q=new rp(document.getElementById(`app`)),Yy=ep(),Xy=new Mp(Q.renderer),Zy=new zp(Q.scene,Xy,Q.reflection);Zy.syncWaves(Gy);var Qy=new Yp(Q.scene),$y=new Wh(Q.scene),eb=new hm(Q.scene),tb=new Qp(Q.scene),nb=new gm(Q.scene),rb=new _m(Q.scene),ib=new Cg,$=new r_(document.body,ib),ab=new dg(Q.scene,$.labelLayer);Q.noReflect=[Zy.mesh,eb.points,nb.lines,ab.aids];var ob=new a_,sb=new o_,cb=!1,lb=null,ub=!1,db=!1,fb=new Hg(document.body);fb.onClose=()=>cb=db;var pb;function mb(){Q.setSky(Yy),Zy.setLight(Q.light),Qy.setSky(Yy,Q.light),eb.setLight(Q.light),pb?.view.setLight(Q.light),ab.lights=Q.dim,$y.navLights.visible=Q.dim}var hb={env:qy,sky:Yy,boat:Z,polar:Jy,marks:ab,hud:$,sound:sb,time:0,recorder:new Dg,showDebrief(){db=cb,cb=!0,fb.show(this.recorder,{chart:qy.seabed&&pb?(e,t,n,r)=>pb.chart.drawBase(e,t,n,r):void 0,marks:ab.marks,twd:Wy.params.twd})},setWeather(e){Object.assign(Wy.params,If(),e.wind),Object.assign(Gy.params,Nf(),e.sea),Object.assign(Ky.params,Of(),e.tide),Object.assign(Yy,ep(),e.sky),Wy.time=0,this.refreshSea(),mb()},refreshSea(){Gy.rebuild(Wy.params.tws,Wy.params.twd),Zy.syncWaves(Gy)},syncSea(e,t){Gy.scaleWind(e,t),Zy.syncWaves(Gy)},useBoat:gb,navMarks:()=>bp,refreshSky:mb,setArchipelago(e){if(e&&!pb){let e=Tp();pb={view:new um(Q.scene,e),chart:new mm(e)},pb.view.setLight(Q.light)}let t=e?Tp():void 0;qy.seabed=t,Gy.depthAt=t&&((e,n)=>Ky.height()-t.height(e,n)),Gy.shelter=e?pp:void 0,pb&&(pb.view.group.visible=e),t?t.moorings.forEach(([e,t],n)=>ab.add(`coffre${n}`,e,t,`mooring`)):ab.removeAll(`coffre`),Zy.setGround(e?pb.view.texture:null),Qy.showIsle=!e,$.setChart(e?pb.chart:void 0),$.showTool(`chart`,e),$.showTool(`moor`,e)},placeBoat(e,t,n,r){Z.reset(e,t,n,qy,r),Z.autoHike=!0,Xy.reset(),Q.snap()},toMenu(){Fb(!1)},rumble:(...e)=>Tb.rumble(...e)};function gb(e){K.id!==e&&(Cd(e),$y.dispose(),$y=new Wh(Q.scene),$y.navLights.visible=Q.dim,Jy.ready||zb())}function _b(e,t=`sloop`){lb?.stop?.(hb),gb(t),lb=e,wb.hide(),Q.attract=!1,$.setVisible(!0),$.showTool(`chart`,!1),$.showTool(`moor`,!1),$.showTool(`weather`,e.id===`free`),$.showTool(`mob`,e.id===`free`);for(let t of[`coach`,`laylines`,`debrief`])$.showTool(t,!(e instanceof tv));$.closeInfo(),cb=!1,sb.init(),e.start(hb),vb()}function vb(){$.setTool(`windViz`,nb.visible),$.setTool(`laylines`,ab.showLaylines),$.setTool(`coach`,$.coachEnabled),$.setTool(`mute`,!sb.muted,sb.muted?`muted`:`sound`)}var yb=new Set([`camera`,`mute`,`hud`,`windViz`,`chart`]),bb=(e,t)=>ib.on(e,()=>{wb.open||fb.open||(lb instanceof tv&&!yb.has(e)?e===`spiToggle`&&!cb&&lb.turbo(hb):(t(),vb()))});bb(`spiToggle`,()=>{Z.capsized||(Z.sailsUp?Z.setSpi(!Z.spiDeployed):$.toast(`Hisse d'abord les voiles (${X(`sails`)})`,`info`,2e3))}),bb(`autoTrim`,()=>{Z.autoTrim=!Z.autoTrim,Z.autoTrim&&(Z.autoHike=!0),$.toast(Z.autoTrim?`Auto-réglage activé`:`Réglage manuel : à toi de jouer avec les écoutes`,`info`,2500)});var xb=e=>{let t=Math.max(0,Math.min(2,Z.reefWanted+e));if(t===Z.reefWanted)return $.toast(e>0?`Deux ris : la grand-voile est au plus petit`:`Grand-voile déjà haute`,`info`,1800);Z.reefWanted=t,$.toast(e>0?`Prise du ${t===1?`premier`:`deuxième`} ris…`:`On renvoie de la toile…`,`info`,2500)},Sb=e=>{let t=Math.max(0,Math.min(2,Z.jibWanted+e));if(t===Z.jibWanted)return $.toast(e>0?`Le tourmentin est la plus petite voile d'avant`:`Le foc est la plus grande voile d'avant`,`info`,1800);Z.jibWanted=t,$.toast(`Changement de voile d'avant : ${K.jibs[t].name.toLowerCase()}…`,`info`,2500)};bb(`reefIn`,()=>xb(1)),bb(`reefOut`,()=>xb(-1)),bb(`jibSmaller`,()=>Sb(1)),bb(`jibBigger`,()=>Sb(-1)),bb(`moor`,()=>{if(Z.mooring)return Z.unmoor();if(Z.crewAboard<K.crew.count)return $.toast(`Récupère d'abord la personne à l'eau`,`info`,2500);let e=Z.moor(qy);e&&$.toast(e,`info`,3500)}),bb(`sails`,()=>{if(Z.mooring)return $.toast(`Largue d'abord l'amarre (${X(`moor`)}) : les voiles se hissent toutes seules`,`info`,3e3);Z.sailsUp=!Z.sailsUp,Z.sailsUp||Z.setSpi(!1),$.toast(Z.sailsUp?`On hisse les voiles…`:`On affale les voiles…`,`info`,2e3)});var Cb=e=>{if(Z.mooring?.kind!==`anchor`)return $.toast(`La chaîne sert quand tu es au mouillage`,`info`,2e3);Z.veer(e)&&sb.chain(.5)};bb(`chainIn`,()=>Cb(-5)),bb(`chainOut`,()=>Cb(5)),bb(`camera`,()=>$.toast(`Caméra : ${$f[Q.cycleCamera()]}`,`info`,1500)),bb(`laylines`,()=>{ab.showLaylines=!ab.showLaylines,$.toast(ab.showLaylines?`Laylines affichées`:`Laylines masquées`,`info`,1500)}),bb(`windViz`,()=>{nb.visible=!nb.visible,$.toast(nb.visible?`Vent réel affiché`:`Vent masqué`,`info`,1500)}),bb(`coach`,()=>{$.coachEnabled=!$.coachEnabled,$.coachEnabled||$.hideCoach(),$.toast($.coachEnabled?`Coach activé`:`Coach désactivé`,`info`,1500)}),bb(`mute`,()=>{sb.muted=!sb.muted,$.toast(sb.muted?`Son coupé`:`Son activé`,`info`,1500)}),bb(`hud`,()=>$.root.classList.toggle(`bare`)),bb(`weather`,()=>{lb instanceof xv&&lb.panel?lb.panel.toggle():$.toast(`La météo se règle en navigation libre`,`info`,2e3)}),bb(`chart`,()=>{qy.seabed?$.toggleChart():$.toast(`La carte marine sert dans l'archipel (navigation libre)`,`info`,2e3)}),ib.on(`debrief`,()=>{lb&&!fb.close()&&hb.showDebrief()}),bb(`missions`,()=>{lb instanceof Hy&&!cb?lb.openPort(hb):lb instanceof Hy||$.toast(`Les missions sont dans le mode Histoire`,`info`,2e3)}),bb(`mob`,()=>{lb instanceof Hy&&!cb&&lb.openPort(hb),lb instanceof xv&&lb.id===`free`&&lb.toggleRescue(hb)}),bb(`tow`,()=>{lb instanceof xv&&lb.tow(hb)}),ib.on(`pause`,()=>{fb.close()||$.closeInfo()||(wb.open?lb&&Pb():Fb(!0))}),ib.on(`help`,()=>Fb(!!lb,!0));var wb=new hy(document.body,{lesson:e=>_b(new A_(e,e=>cb=e)),race:(e,t,n)=>_b(new ly(ry.find(t=>t.id===e),t),n),free:(e,t)=>_b(new xv(e),t),boat(e){lb||(gb(e),Ib())},cruise:e=>_b(new wv(av.find(t=>t.id===e),e=>cb=e)),story(e){let t=new Hy(e,e=>cb=e);_b(t,t.boat)},arcade:e=>_b(new tv(J_.find(t=>t.id===e))),vr:()=>void Eb.enter().catch(()=>$.toast(`Le casque a refusé la session de réalité virtuelle`,`bad`,4e3)),resume:Pb,quit:()=>Fb(!1),debrief:()=>hb.showDebrief(),settings:Nb},Uy),Tb=new v_(ib,{panel:()=>fb.open?fb.root:wb.open?wb.root:$.activePanel()??(lb instanceof xv&&lb.panel?.open?lb.panel.el:null),sailing:()=>!!lb&&!wb.open&&!cb,spi:()=>Z.spiDeployed,back(){fb.close()||(wb.open?lb&&Pb():!$.closeInfo()&&lb instanceof xv&&lb.panel?.open&&lb.panel.toggle(!1))},turnView:e=>Q.turnView(e),centerView:()=>Eb.active?Eb.recenter():Q.centerView(),connected:()=>$.toast(`Manette connectée`,`info`,2e3),lost(e){e&&lb&&!wb.open&&Fb(!0)}}),Eb=new Ry(Q.renderer,Q.scene,Q.camera);Eb.onStart=()=>{ab.headset=!0,Q.setVr(!0),wb.setVr(!1),document.body.classList.add(`vr`),Tb.headset=e=>Eb.pad(e),Tb.headsetRumble=(...e)=>Eb.rumble(...e)},Eb.onEnd=()=>{ab.headset=!1,Q.setVr(!1),wb.setVr(!0),document.body.classList.remove(`vr`),Tb.headset=null,ib.use(`keyboard`),lb&&!wb.open&&Fb(!0)},Eb.onSheet=()=>$.toast(`Écoute en main : réglage manuel. ${X(`autoTrim`)} pour repasser en automatique`,`info`,3500),Ry.supported().then(e=>wb.setVr(e));var Db=new B,Ob=new B;wb.device=()=>({pad:Tb.id,used:ib.device}),matchMedia(`(pointer: coarse)`).matches&&ib.use(`touch`,Ug),window.addEventListener(`pointerup`,e=>{e.pointerType===`touch`&&ib.device!==`touch`&&setTimeout(()=>ib.use(`touch`,Ug),60)},!0),document.addEventListener(`gesturestart`,e=>e.preventDefault());function kb(){let e=Z.controls;!Z.spiDeployed||e.spiHoist<.9||(e.spiFill<.45?Tb.hum(.12,.35):!Z.autoTrim&&e.spiFold>.3&&Tb.hum(0,.3*e.spiFold))}var Ab=0;function jb(){let e=Z.mooring;e?.kind!==`anchor`||!e.dragging||hb.time<Ab||(Ab=hb.time+8,sb.alarm(),$.toast(`<b>L'ancre dérape !</b> File de la chaîne (${X(`chainOut`)})`,`bad`,4e3))}var Mb={crash:[1,.8,450],aground:[.8,.4,500],bump:[.4,.3,160],gybe:[.35,.2,140],crashGybe:[.9,.7,320],knockdown:[.7,.4,500],capsize:[1,.7,700],broach:[.5,.4,400],spiFull:[.5,.7,170]};function Nb(){Tb.rumbleOn=Uy.rumble,sb.volume=Uy.volume,sb.waterVolume=Uy.water,$.coachEnabled=Uy.coach,Q.setQuality(Uy.quality)}function Pb(){wb.hide(),$.setVisible(!0),cb=ub,$.modePanel.querySelector(`.go`)?.focus({preventScroll:!0}),vb()}function Fb(e,t=!1){e&&!wb.open&&(ub=cb),e||(lb?.stop?.(hb),lb=null,Q.attract=!0,$.root.style.display===`none`&&Z.autoTrim||Ib()),cb=e,$.setVisible(!1),wb.show(e,t?`keys`:void 0)}function Ib(){hb.setWeather({wind:{tws:13,gustiness:.1,shiftAmp:0},sea:{swellHeight:.7},tide:{},sky:{hour:17.1,clouds:.4,haze:.3}}),hb.placeBoat(0,0,58,6),Z.autoTrim=!0}function Lb(){let e=(58-Z.tel.hdg+540)%360-180;Z.rudderInput=Math.max(-1,Math.min(1,e*.05-Z.r*1.5))}var Rb=0;function zb(){clearTimeout(Rb);let e=Jy.computeNext();wb.setPolarStatus(Jy.ready?``:`Calcul des polaires du bateau : ${Jy.curves.size}/10`),e&&(Rb=window.setTimeout(zb,30))}var Bb=1/120,Vb=0,Hb=performance.now(),Ub=new B;function Wb(e){let t=Math.max(0,e-Hb)/1e3,n=Math.min(.1,t);if(Hb=e,Q.adapt(t),Tb.update(n),cb)Vb=0;else{for(lb?(ib.apply(Z,n),Eb.active&&Eb.steer(Z,Z.crewSide),lb.control?.(n,hb)):Lb(),Vb+=n;Vb>=Bb;)Wy.update(Bb),Gy.update(Bb),Ky.update(Bb),Z.step(Bb,qy),Vb-=Bb;let e=Z.events.splice(0);if(lb){hb.time+=n;for(let t of e){if(Z.mooring&&(t.type===`tack`||t.type===`gybe`||t.type===`crashGybe`))continue;if(t.type===`moored`){let e=Z.mooring?.kind;$.toast(e===`dock`?`Amarré à quai`:e===`buoy`?`Coffre attrapé`:`Ancre au fond : file assez de chaîne`,`good`,3e3),e===`anchor`?sb.chain(1.6):sb.chime()}t.type===`castOff`&&$.toast(`Largué ! Prends de la vitesse`,`info`,2200),lb instanceof tv||ob.onEvent(t,Z,$),hb.recorder.onEvent(t,Z);let e=Mb[t.type];e&&Tb.rumble(...e),(t.type===`crash`||t.type===`aground`||t.type===`bump`)&&(sb.impact(t.type,t.speedBefore),t.type!==`bump`&&Q.shake(t.speedBefore/3)),(t.type===`gybe`||t.type===`crashGybe`)&&sb.boom(t.type===`crashGybe`),lb.onEvent?.(t,hb)}jb(),kb(),hb.recorder.update(n,Z,Jy),lb.update(n,hb),Z.grounded===0&&Z.damage<1&&!Z.capsized&&!Z.mooring&&Z.controls.mainHoist===1&&!(lb instanceof tv)&&ob.update(n,Z,Jy,$)}}let r=cb?0:n,i=Gy.time,a=lb?.target?.();if($y.helmView=Eb.active||Q.cameraMode===`helm`&&!Q.attract,$y.sails.seeThrough=Q.cameraMode===`trim`&&!Q.attract&&Z.controls.spiHoist<.5,$y.update(r,Z,i),Ub.set(Z.e,Z.heave,-Z.n),Q.rush=lb instanceof tv?lb.rush:0,Eb.active){(cb||!lb)&&Eb.showRopes(!1);let e=!!K.multihull;Eb.place($y.helmPosition(),Z,$y.body,K.id===`cruiser`?Db.set(-3.6,1.75,0):e?Db.set(.35,1.05,0):Db.set(-1.12,1.36,0),e?1.25:K.id===`cruiser`?.6:.85),Q.followVr(Ub,Ob.setFromMatrixPosition(Q.camera.matrixWorld),Z.side,i),Eb.chart.update(n,lb&&!wb.open&&!fb.open?$.openChart:void 0,Z),Eb.panel.update(n,Z,Z.tel.stw/Math.max(.5,Jy.target(Z.tel.tws,Z.tel.twa)),fb.open?fb.root:wb.open?wb.root:$.activePanel(),$.root,$.modePanel)}else Q.updateCamera(n,Ub,Z.heading,Z.heel,Z.side,Z.tel.stw,$y.helmPosition(),$y.trimPoint(Q.leeSide,Z.controls.spiHoist),Z.controls.spiHoist,i);let o=Ky.current(Z.e,Z.n);Xy.update(r,Z,o.vx,o.vy),Zy.update(n,Gy,Wy,Eb.active?Ob:Q.camera.position,Z,$y.body.matrixWorld,Ky.height()),pb?.view.update(Ky.height(),i),tb.update(Z,$y.body,qy.seabed?Ky.height()-qy.seabed.height(Z.e,Z.n):5,qy.seabed?.pontoon),Qy.update(Z.e,Z.n,i),eb.update(r,Z,Wy,Q.renderer.domElement.height),nb.update(r,Wy,Z.e,Z.n),rb.update(r,Ub.x,Ub.z,i),ab.update(Gy,Ky,i,Q.camera,Wy,Z,a);let s=Jy.curve(Z.tel.tws);ab.setLaylines(lb?.laylineMark?.(),Wy.params.twd+Wy.shift()*180/Math.PI,s?.upAngle??42),lb&&!wb.open&&$.update(n,Z,qy,Jy,a),sb.update(n,{boat:Z,slam:eb.slam,sheeting:ib.sheeting,scraping:Z.grounded*Math.min(1,Z.tel.sog/1.5),breakers:qb(),active:!!lb&&!cb}),Q.render(Z.wave.heave)}var Gb,Kb=0;function qb(){if(!qy.seabed)return;if(Hb<Kb)return Gb;Kb=Hb+400,Gb=void 0;let e=Ky.height();for(let t=10;t<=170&&!Gb;t+=10)for(let n=0;n<24;n++){let r=n*Math.PI/12;if(qy.seabed.height(Z.e+Math.sin(r)*t,Z.n+Math.cos(r)*t)>e-.6){Gb={distance:t,pan:Math.sin(r-Z.heading)};break}}return Gb}Nb(),Ib(),$.setVisible(!1),wb.show(!1),Rb=window.setTimeout(zb,200),Q.renderer.setAnimationLoop(Wb);