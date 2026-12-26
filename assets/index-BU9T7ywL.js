(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var nr=`attached`,gi=1e3,ts=1001,ru=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,M=1033,N=33776,P=33777,F=33778,I=33779,L=35840,R=35841,z=35842,B=35843,V=36196,H=37492,ee=37496,te=37488,ne=37489,U=37490,re=37491,ie=37808,ae=37809,oe=37810,se=37811,ce=37812,le=37813,ue=37814,de=37815,fe=37816,pe=37817,me=37818,he=37819,ge=37820,_e=37821,ve=36492,ye=36494,be=36495,xe=36283,Se=36284,Ce=36285,we=36286,Te=2300,Ee=2301,et=2302,W=2303,tt=2400,nt=2401,rt=2402,G=2500,it=3200,at=`srgb`,ot=`srgb-linear`,st=`linear`,ct=`srgb`,lt=7680,ut=35044,dt=2e3;function ft(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var pt={};function mt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ht(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function gt(...e){e=ht(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function _t(...e){e=ht(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vt(...e){let t=e.join(` `);t in pt||(pt[t]=!0,gt(...e))}var yt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},bt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),St=1234567,Ct=Math.PI/180,wt=180/Math.PI;function Tt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xt[e&255]+xt[e>>8&255]+xt[e>>16&255]+xt[e>>24&255]+`-`+xt[t&255]+xt[t>>8&255]+`-`+xt[t>>16&15|64]+xt[t>>24&255]+`-`+xt[n&63|128]+xt[n>>8&255]+`-`+xt[n>>16&255]+xt[n>>24&255]+xt[r&255]+xt[r>>8&255]+xt[r>>16&255]+xt[r>>24&255]).toLowerCase()}function Et(e,t,n){return Math.max(t,Math.min(n,e))}function en(e,t){return(e%t+t)%t}function tn(e,t,n){return(1-n)*e+n*t}function nn(e){return 2**Math.floor(Math.log2(e))}function rn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function an(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function on(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var K={DEG2RAD:Ct,RAD2DEG:wt,generateUUID:Tt,clamp:Et,euclideanModulo:en,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:tn,damp:function(e,t,n,r){return tn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(en(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(St=e);let t=St+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Ct},radToDeg:function(e){return e*wt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:nn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:gt(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:on,denormalize:an},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:gt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ln.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ln.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cn.copy(this).projectOnVector(e),this.sub(cn)}reflect(e){return this.sub(cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cn=new J,ln=new sn,un=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dn.makeScale(e,t)),this}rotate(e){return vt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dn.makeRotation(-e)),this}translate(e,t){return vt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dn=new un,fn=new un().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pn=new un().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mn=function(){let e={enabled:!0,workingColorSpace:ot,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?st:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ot]:{primaries:t,whitePoint:r,transfer:st,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:at},outputColorSpaceConfig:{drawingBufferColorSpace:at}},[at]:{primaries:t,whitePoint:r,transfer:ct,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:at}}}),e}();function hn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _n,vn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_n===void 0&&(_n=ft(`canvas`)),_n.width=e.width,_n.height=e.height;let t=_n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ft(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hn(t[e]/255)*255):t[e]=hn(t[e]);return{data:t,width:e.width,height:e.height}}return gt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yn=0,bn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=Tt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xn(r[t].image)):e.push(xn(r[t]))}else e=xn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(gt(`Texture: Unable to serialize Texture.`),{})}var Sn=0,Cn=new J,wn=class e extends bt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ts,i=ts,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=Tt(),this.name=``,this.source=new bn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new un,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cn).x}get height(){return this.source.getSize(Cn).y}get depth(){return this.source.getSize(Cn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?gt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x-=Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y-=Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null,wn.DEFAULT_MAPPING=300,wn.DEFAULT_ANISOTROPY=1;var Tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},En=class extends bt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tn(0,0,e,t),this.scissorTest=!1,this.viewport=new Tn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends En{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ir.setFromMatrixColumn(e,0).length(),i=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(or,e,sr)}lookAt(e,t,n){let r=this.elements;return ur.subVectors(e,t),ur.lengthSq()===0&&(ur.z=1),ur.normalize(),cr.crossVectors(n,ur),cr.lengthSq()===0&&(Math.abs(n.z)===1?ur.x+=1e-4:ur.z+=1e-4,ur.normalize(),cr.crossVectors(n,ur)),cr.normalize(),lr.crossVectors(ur,cr),r[0]=cr.x,r[4]=lr.x,r[8]=ur.x,r[1]=cr.y,r[5]=lr.y,r[9]=ur.y,r[2]=cr.z,r[6]=lr.z,r[10]=ur.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ir.set(r[0],r[1],r[2]).length(),o=ir.set(r[4],r[5],r[6]).length(),s=ir.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ar.copy(this);let c=1/a,l=1/o,u=1/s;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=l,ar.elements[5]*=l,ar.elements[6]*=l,ar.elements[8]*=u,ar.elements[9]*=u,ar.elements[10]*=u,t.setFromRotationMatrix(ar),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=dt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=dt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new J,ar=new rr,or=new J(0,0,0),sr=new J(1,1,1),cr=new J,lr=new J,ur=new J,dr=new rr,fr=new sn,pr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Et(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:gt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fr.setFromEuler(this),this.setFromQuaternion(fr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pr.DEFAULT_ORDER=`XYZ`;var mr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hr=0,gr=new J,_r=new sn,vr=new rr,yr=new J,br=new J,xr=new J,Sr=new sn,Cr=new J(1,0,0),wr=new J(0,1,0),Tr=new J(0,0,1),Er={type:`added`},ei={type:`removed`},ti={type:`childadded`,child:null},ni={type:`childremoved`,child:null},ri=!0,ii=!0,ai=class e extends bt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=Tt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new pr,r=new sn,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rr},normalMatrix:{value:new un}}),this.matrix=new rr,this.matrixWorld=new rr,this.matrixAutoUpdate=ri,this.matrixWorldAutoUpdate=ii,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Cr,e)}rotateY(e){return this.rotateOnAxis(wr,e)}rotateZ(e){return this.rotateOnAxis(Tr,e)}translateOnAxis(e,t){return gr.copy(e).applyQuaternion(this.quaternion),this.position.add(gr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cr,e)}translateY(e){return this.translateOnAxis(wr,e)}translateZ(e){return this.translateOnAxis(Tr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(br,yr,this.up):vr.lookAt(yr,br,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(vr),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?_t(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Er),ti.child=e,this.dispatchEvent(ti),ti.child=null):_t(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Er),ti.child=e,this.dispatchEvent(ti),ti.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,xr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Sr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ri}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ri=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ii=e}};ai.DEFAULT_UP=new J(0,1,0);var oi=class extends ai{constructor(){super(),this.isGroup=!0,this.type=`Group`}},si={type:`move`},ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(si)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},li={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ui={h:0,s:0,l:0},di={h:0,s:0,l:0};function fi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var pi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mn.workingColorSpace){return this.r=e,this.g=t,this.b=n,mn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mn.workingColorSpace){if(e=en(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fi(i,r,e+1/3),this.g=fi(i,r,e),this.b=fi(i,r,e-1/3)}return mn.colorSpaceToWorking(this,r),this}setStyle(e,t=at){function n(t){t!==void 0&&parseFloat(t)<1&&gt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:gt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);gt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=li[e.toLowerCase()];return n===void 0?gt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return mn.workingToColorSpace(mi.copy(this),e),Math.round(Et(mi.r*255,0,255))*65536+Math.round(Et(mi.g*255,0,255))*256+Math.round(Et(mi.b*255,0,255))}getHexString(e=at){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=at){mn.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(di),ui.s===0&&(ui.h=di.h),di.s===0&&(di.h=ui.h);let n=tn(ui.h,di.h,t),r=tn(ui.s,di.s,t),i=tn(ui.l,di.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new pi;pi.NAMES=li;var hi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new pi(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},t=class extends ai{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pr,this.environmentIntensity=1,this.environmentRotation=new pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new J,vi=new J,yi=new J,bi=new J,xi=new J,Si=new J,Ci=new J,wi=new J,Ti=new J,Ei=new J,ea=new Tn,ta=new Tn,na=new Tn,ra=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new J,new J,new J,new J,new J,new J,new J,new J],oa=new J,sa=new ia,ca=new J,la=new J,ua=new J,da=new J,fa=new J,pa=new J,ma=new J,ha=new J,ga=new J,_a=new J,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new J,xa=new q,Sa=0,Ca=class extends bt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ut,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:rn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?an(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=new ia,eo=new J,to=new J,no=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ea.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(eo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(to)),this.expandByPoint(eo.copy(e.center).sub(to)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ro=0,io=new rr,ao=new ai,oo=new J,so=new ia,co=new ia,lo=new J,uo=new J,fo=new J,po=class e extends bt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=Tt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new un().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return io.makeRotationFromQuaternion(e),this.applyMatrix4(io),this}rotateX(e){return io.makeRotationX(e),this.applyMatrix4(io),this}rotateY(e){return io.makeRotationY(e),this.applyMatrix4(io),this}rotateZ(e){return io.makeRotationZ(e),this.applyMatrix4(io),this}translate(e,t,n){return io.makeTranslation(e,t,n),this.applyMatrix4(io),this}scale(e,t,n){return io.makeScale(e,t,n),this.applyMatrix4(io),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&gt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)_t(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,so.min),fo.addVectors(this.boundingBox.max,so.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(so.min),this.boundingBox.expandByPoint(so.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)_t(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(so.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(so.min,co.min),fo.addVectors(so.max,co.max),so.expandByPoint(uo),so.expandByPoint(fo)):(so.expandByPoint(co.min),so.expandByPoint(co.max))}so.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lo.fromBufferAttribute(a,t),o&&(oo.fromBufferAttribute(e,t),lo.add(oo)),r=Math.max(r,n.distanceToSquared(lo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&_t(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lo.fromBufferAttribute(e,t),lo.normalize(),e.setXYZ(t,lo.x,lo.y,lo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return gt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ut,this.updateRanges=[],this.version=0,this.uuid=Tt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ho(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ho(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ho(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Tt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var go=new J,_o=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:rn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix4(e),this.setXYZ(t,go.x,go.y,go.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyNormalMatrix(e),this.setXYZ(t,go.x,go.y,go.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.transformDirection(e),this.setXYZ(t,go.x,go.y,go.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){mt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ca(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?an(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?on(e,this.data.array):Math.round(e*t)}},vo=new J,yo=new J,bo=new un,xo=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(yo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bo.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},So=0,Co=class extends bt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=Tt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lt,this.stencilZFail=lt,this.stencilZPass=lt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?gt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wo=new J,To=new J,Eo=new J,es=new J,n=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){To.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(To);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=es.dot(this.direction),s=-es.dot(Eo),c=es.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(To).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let n=wo.dot(this.direction),r=wo.dot(wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,V=j-P*N,H=M-F*N,ee=V*B-H*z,te=L*H-R*V,ne=z*R-B*L;if(r){if(ee<0||te<0||ne<0)return null}else if((ee<0||te<0||ne<0)&&(ee>0||te>0||ne>0))return null;let U=ee+te+ne;if(U===0)return null;let re=I*(ee*D+te*A+ne*N);return(U>0?re<0:re>0)?null:this.at(re/U,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new pi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=new rr,is=new n,as=new no,os=new J,ss=new J,cs=new J,ls=new J,us=new J,ds=new J,fs=new J,ps=new q,ms=new q,hs=new q,gs=new Tn,_s=new Tn,vs=new J,ys=new J,X=class extends ai{constructor(e=new po,t=new ns){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_s.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gs.fromBufferAttribute(a[e],t),o?_s.addScaledVector(gs,r):_s.addScaledVector(gs.sub(n),r))}n.add(_s)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),is.copy(e.ray).recast(e.near),as.containsPoint(is.origin)===!1&&(is.intersectSphere(as,os)===null||is.origin.distanceToSquared(os)>(e.far-e.near)**2)||(rs.copy(i).invert(),is.copy(e.ray).applyMatrix4(rs),(n.boundingBox===null||is.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ss),e.getVertexAttribute(`position`,c,cs),e.getVertexAttribute(`position`,l,ls);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ys.copy(s),ys.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ys);return c<n.near||c>n.far?null:{distance:c,point:ys.clone(),object:e}}(e,t,n,r,ss,cs,ls,vs);if(u){let t=new J;ra.getBarycoord(vs,ss,cs,ls,t),i&&(e.getVertexAttribute(`uv`,s,ps),e.getVertexAttribute(`uv`,c,ms),e.getVertexAttribute(`uv`,l,hs),u.uv=new q().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ps),e.getVertexAttribute(`uv1`,c,ms),e.getVertexAttribute(`uv1`,l,hs),u.uv1=new q().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),o&&(e.getVertexAttribute(`normal`,s,us),e.getVertexAttribute(`normal`,c,ds),e.getVertexAttribute(`normal`,l,fs),u.normal=new J().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};ra.getNormal(ss,cs,ls,n.normal),u.face=n,u.barycoord=t}return u}var xs=new Tn,Ss=new Tn,Cs=new Tn,ws=new Tn,Ts=new Tn,Es=new J,ec=new no,tc=new rr,nc=new n,rc=class extends X{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=nr,this.bindMatrix=new rr,this.bindMatrixInverse=new rr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ia),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Es),this.boundingBox.expandByPoint(Es)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new no),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Es),this.boundingSphere.expandByPoint(Es)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(r),e.ray.intersectsSphere(ec)!==!1&&(tc.copy(r).invert(),nc.copy(e.ray).applyMatrix4(tc),this.boundingBox===null||nc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,nc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Ts.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ts),n.x=Ts.x,n.y=Ts.y,n.z=Ts.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():gt(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ss.fromBufferAttribute(r.attributes.skinIndex,e),Cs.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(xs.copy(t),t.set(0,0,0,0)):(xs.set(t.x,t.y,t.z,1),t.set(0,0,0)),xs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Cs.getComponent(e);if(r!==0){let i=Ss.getComponent(e);ws.copy(xs).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ws,r)}}return t.isVector4&&(t.w=xs.w),t.applyMatrix4(this.bindMatrixInverse)}},ic=class extends ai{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ac=class extends wn{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oc=new rr,sc=new rr,cc=class e{constructor(e=[],t=[]){this.uuid=Tt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){gt(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new rr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new rr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:sc;oc.multiplyMatrices(i,t[r]),oc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ac(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(gt(`Skeleton: No bone found with UUID:`,r),i=new ic),this.bones.push(i),this.boneInverses.push(new rr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},lc=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uc=new rr,dc=new rr,fc=[],pc=new ia,mc=new rr,hc=new X,gc=new no,_c=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,mc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uc),pc.copy(e.boundingBox).applyMatrix4(uc),this.boundingBox.union(pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new no),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uc),gc.copy(e.boundingSphere).applyMatrix4(uc),this.boundingSphere.union(gc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hc.geometry=this.geometry,hc.material=this.material,hc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(n),e.ray.intersectsSphere(gc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,uc),dc.multiplyMatrices(n,uc),hc.matrixWorld=dc,hc.raycast(e,fc);for(let e=0,n=fc.length;e<n;e++){let n=fc[e];n.instanceId=i,n.object=this,t.push(n)}fc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vc=new no,yc=new q(.5,.5),bc=new J,xc=class{constructor(e=new xo,t=new xo,n=new xo,r=new xo,i=new xo,a=new xo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vc)}intersectsSprite(e){return vc.center.set(0,0,0),vc.radius=.7071067811865476+yc.distanceTo(e.center),vc.applyMatrix4(e.matrixWorld),this.intersectsSphere(vc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bc.x=r.normal.x>0?e.max.x:e.min.x,bc.y=r.normal.y>0?e.max.y:e.min.y,bc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sc=new rr,Cc=class e{constructor(){this.coordinateSystem=dt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Sc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xc),n[e].setFromProjectionMatrix(Sc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},wc=class extends Co{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new pi(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tc=new J,Ec=new J,el=new rr,tl=new n,nl=new no,rl=new J,il=new J,al=class extends ai{constructor(e=new po,t=new wc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Tc.fromBufferAttribute(t,e-1),Ec.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Tc.distanceTo(Ec);e.setAttribute(`lineDistance`,new Y(n,1))}else gt(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),nl.radius+=i,e.ray.intersectsSphere(nl)===!1)return;el.copy(r).invert(),tl.copy(e.ray).applyMatrix4(el);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ol(this,e,tl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ol(this,e,tl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ol(this,e,tl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ol(this,e,tl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ol(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Tc.fromBufferAttribute(s,i),Ec.fromBufferAttribute(s,a),n.distanceSqToSegment(Tc,Ec,rl,il)>r)return;rl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(rl);if(!(c<t.near||c>t.far))return{distance:c,point:il.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var sl=new J,cl=new J,ll=class extends al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)sl.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+sl.distanceTo(cl);e.setAttribute(`lineDistance`,new Y(n,1))}else gt(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ul=class extends al{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},dl=class extends Co{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new pi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fl=new rr,pl=new n,ml=new no,hl=new J,gl=class extends ai{constructor(e=new po,t=new dl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),ml.radius+=i,e.ray.intersectsSphere(ml)===!1)return;fl.copy(r).invert(),pl.copy(e.ray).applyMatrix4(fl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);hl.fromBufferAttribute(l,n),_l(hl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)hl.fromBufferAttribute(l,a),_l(hl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _l(e,t,n,r,i,a,o){let s=pl.distanceSqToPoint(e);if(s<n){let n=new J;pl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vl=class extends wn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends wn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bl=class extends wn{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xl=class extends bl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sl=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cl=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wl=class e extends po{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new J,l=new q;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`normal`,new Y(o,3)),this.setAttribute(`uv`,new Y(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tl=class e extends po{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class e extends po{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},eu=class e extends El{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new rr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Et(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Et(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nu=class extends tu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},r=class extends nu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function iu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var au=new J,ou=new J,su=new iu,cu=new iu,lu=new iu,uu=class extends tu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ou.subVectors(n[0],n[1]).add(n[0]),s=ou);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(au.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=au),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),su.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),cu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),lu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(su.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),cu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),lu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(su.calc(o),cu.calc(o),lu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function du(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function pu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var mu=class extends tu{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(pu(e,n.x,r.x,i.x,a.x),pu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends tu{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(pu(e,n.x,r.x,i.x,a.x),pu(e,n.y,r.y,i.y,a.y),pu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends tu{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends tu{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends tu{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(fu(e,n.x,r.x,i.x),fu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends tu{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(fu(e,n.x,r.x,i.x),fu(e,n.y,r.y,i.y),fu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends tu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(du(a,o.x,s.x,c.x,l.x),du(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:r,CatmullRomCurve3:uu,CubicBezierCurve:mu,CubicBezierCurve3:hu,EllipseCurve:nu,LineCurve:gu,LineCurve3:_u,QuadraticBezierCurve:vu,QuadraticBezierCurve3:yu,SplineCurve:bu}),Su=class extends tu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Cu=class extends Su{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gu(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vu(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new mu(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wu=class extends Cu{constructor(e){super(e),this.uuid=Tt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cu().fromJSON(n))}return this}};function Tu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Eu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Eu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ud(o))}i.sort(od);for(let e=0;e<i.length;e++)n=sd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return td(a,o,n,s,c,l,0),o}function Eu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=xd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=xd(i/r|0,e[i],e[i+1],a);return a&&hd(a,a.next)&&(Sd(a),a=a.next),a}function ed(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(hd(n,n.next)||md(n.prev,n,n.next)===0)){if(Sd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function td(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ld(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?rd(e,r,i,a):nd(e))t.push(c.i,e.i,l.i),Sd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=id(ed(e),t),td(e,t,n,r,i,a,2)):o===2&&ad(e,t,n,r,i,a):td(ed(e),t,n,r,i,a,1);break}}}function nd(e){let t=e.prev,n=e.next;if(md(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&fd(r,o,i,s,a,c,p.x,p.y)&&md(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rd(e,t,n,r){let i=e.prev,a=e.next;if(md(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ld(f,p,t,n,r),_=ld(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&fd(o,l,s,u,c,d,v.x,v.y)&&md(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&fd(o,l,s,u,c,d,y.x,y.y)&&md(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&fd(o,l,s,u,c,d,v.x,v.y)&&md(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&fd(o,l,s,u,c,d,y.x,y.y)&&md(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function id(e,t){let n=e;do{let r=n.prev,i=n.next.next;!hd(r,i)&&gd(r,n,n.next,i)&&yd(r,i)&&yd(i,r)&&(t.push(r.i,n.i,i.i),Sd(n),Sd(n.next),n=e=i),n=n.next}while(n!==e);return ed(n)}function ad(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&pd(o,e)){let s=bd(o,e);o=ed(o,o.next),s=ed(s,s.next),td(o,t,n,r,i,a,0),td(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function od(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function sd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(hd(e,n))return n;do{if(hd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&dd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);yd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&cd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=bd(n,e);return ed(r,r.next),ed(n,n.next)}function cd(e,t){return md(e.prev,e,t.prev)<0&&md(t.next,e,e.next)<0}function ld(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ud(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function dd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function fd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&dd(e,t,n,r,i,a,o,s)}function pd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&gd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(yd(e,t)&&yd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(md(e.prev,e,t.prev)||md(e,t.prev,t))||hd(e,t)&&md(e.prev,e,e.next)>0&&md(t.prev,t,t.next)>0)}function md(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function hd(e,t){return e.x===t.x&&e.y===t.y}function gd(e,t,n,r){let i=vd(md(e,t,n)),a=vd(md(e,t,r)),o=vd(md(n,r,e)),s=vd(md(n,r,t));return!!(i!==a&&o!==s||i===0&&_d(e,n,t)||a===0&&_d(e,r,t)||o===0&&_d(n,e,r)||s===0&&_d(n,t,r))}function _d(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vd(e){return e>0?1:e<0?-1:0}function yd(e,t){return md(e.prev,e,e.next)<0?md(e,t,e.next)>=0&&md(e,e.prev,t)>=0:md(e,t,e.prev)<0||md(e,e.next,t)<0}function bd(e,t){let n=Cd(e.i,e.x,e.y),r=Cd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function xd(e,t,n,r){let i=Cd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Sd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Cd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var wd=class{static triangulate(e,t,n=2){return Tu(e,t,n)}},Td=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ed(e),ef(n,e);let a=e.length;t.forEach(Ed);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ef(n,t[e]);let o=wd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ed(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ef(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var tf=class e extends po{constructor(e=new wu([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?nf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Td.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Td.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||_t(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Td.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);z(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);z(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Td.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),z(x.x,x.y,x.z)):z(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),z(x.x,x.y,x.z)):z(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);z(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?z(i.x,i.y+g[s-1].y,g[s-1].x+n):z(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];B(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];B(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;R(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);V(t+r+n,t+i+n,t+i+a,t+r+a)}}}function z(e,t,n){a.push(e),a.push(t),a.push(n)}function B(e,t,i){H(e),H(t),H(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ee(o[0]),ee(o[1]),ee(o[2])}function V(e,t,i,a){H(e),H(t),H(a),H(t),H(i),H(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ee(s[0]),ee(s[1]),ee(s[3]),ee(s[1]),ee(s[2]),ee(s[3])}function H(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ee(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xu[i.type]().fromJSON(i)),new e(r,t.options)}},nf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}},rf=class e extends po{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},af=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},of=class e extends po{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sf=class e extends po{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},cf=class e extends po{constructor(e=new yu(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new xu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(df(i))i.isRenderTargetTexture?(gt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(df(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function uf(e){let t={};for(let n=0;n<e.length;n++){let r=lf(e[n]);for(let e in r)t[e]=r[e]}return t}function df(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ff(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var pf={clone:lf,merge:uf},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gf=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new pi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new un().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_f=class extends gf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Z=class extends Co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new pi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vf=class extends Z{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pi(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pi(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pi(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},yf=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=it,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bf=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Cf(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function wf(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var Tf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ef=class extends Tf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tt,endingEnd:tt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nt:i=e,o=2*t-n;break;case rt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case nt:a=e,s=2*n-t;break;case rt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ep=class extends Tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tp=class extends Tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},np=class extends Tf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ap(n,t,g,y,r);i[p]=rp(x,o,_,b,m)}return i}};function rp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ip(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ap(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ip(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var op=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xf(t,this.TimeBufferType),this.values=xf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xf(e.times,Array),values:xf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sf(e.settings)&&(n.settings={inTangents:xf(e.settings.inTangents,Array),outTangents:xf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new np(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Te:t=this.InterpolantFactoryMethodDiscrete;break;case Ee:t=this.InterpolantFactoryMethodLinear;break;case et:t=this.InterpolantFactoryMethodSmooth;break;case W:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return gt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Te;case this.InterpolantFactoryMethodLinear:return Ee;case this.InterpolantFactoryMethodSmooth:return et;case this.InterpolantFactoryMethodBezier:return W}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sf(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sf(this.settings)&&(cp(this.settings.inTangents,e),cp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(_t(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){_t(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){_t(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){_t(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===et,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}op.prototype.ValueTypeName=``,op.prototype.TimeBufferType=Float32Array,op.prototype.ValueBufferType=Float32Array,op.prototype.DefaultInterpolation=Ee;var lp=class extends op{constructor(e,t,n){super(e,t,n)}};lp.prototype.ValueTypeName=`bool`,lp.prototype.ValueBufferType=Array,lp.prototype.DefaultInterpolation=Te,lp.prototype.InterpolantFactoryMethodLinear=void 0,lp.prototype.InterpolantFactoryMethodSmooth=void 0;var up=class extends op{constructor(e,t,n,r){super(e,t,n,r)}};up.prototype.ValueTypeName=`color`;var dp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}};dp.prototype.ValueTypeName=`number`;var fp=class extends Tf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fp(this.times,this.values,this.getValueSize(),e)}};pp.prototype.ValueTypeName=`quaternion`,pp.prototype.InterpolantFactoryMethodSmooth=void 0;var mp=class extends op{constructor(e,t,n){super(e,t,n)}};mp.prototype.ValueTypeName=`string`,mp.prototype.ValueBufferType=Array,mp.prototype.DefaultInterpolation=Te,mp.prototype.InterpolantFactoryMethodLinear=void 0,mp.prototype.InterpolantFactoryMethodSmooth=void 0;var hp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}};hp.prototype.ValueTypeName=`vector`;var gp=class{constructor(e=``,t=-1,n=[],r=G){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Tt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(_p(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(op.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Cf(o);o=wf(o,1,c),s=wf(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new dp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _p(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return dp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return hp;case`color`:return up;case`quaternion`:return pp;case`bool`:case`boolean`:return lp;case`string`:return mp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Sf(e.settings)&&(n.settings={inTangents:xf(e.settings.inTangents,Float32Array),outTangents:xf(e.settings.outTangents,Float32Array)}),n}var vp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(yp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!yp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function yp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var bp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},xp=class{constructor(e){this.manager=e===void 0?bp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Sp={},Cp=class extends Error{constructor(e,t){super(e),this.response=t}},wp=class extends xp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=vp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Sp[e]!==void 0){Sp[e].push({onLoad:t,onProgress:n,onError:r});return}Sp[e]=[],Sp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&gt(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Sp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Cp(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{vp.add(`file:${e}`,t);let n=Sp[e];delete Sp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Sp[e];if(n===void 0)throw this.manager.itemError(e),t;delete Sp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Tp=new WeakMap,Ep=class extends xp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Tp.get(a);e===void 0&&(e=[],Tp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ft(`img`);function s(){l(),t&&t(this);let n=Tp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Tp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),vp.remove(`image:${e}`);let n=Tp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Tp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},em=class extends xp{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new ac,o=new wp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?_t(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new ac;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?ts:t.wrapS,e.wrapT=t.wrapT===void 0?ts:t.wrapT,e.magFilter=t.magFilter===void 0?s:t.magFilter,e.minFilter=t.minFilter===void 0?s:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=l),t.mipmapCount===1&&(e.minFilter=s),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},tm=class extends xp{constructor(e){super(e)}load(e,t,n,r){let i=new wn,a=new Ep(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nm=class extends ai{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new pi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=class extends nm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},im=new rr,am=new J,om=new J,sm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new rr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){im.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(im,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(im)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cm=new J,lm=new sn,um=new J,dm=class extends ai{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rr,this.projectionMatrix=new rr,this.projectionMatrixInverse=new rr,this.coordinateSystem=dt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fm=new J,pm=new q,mm=new q,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ct*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wt*2*Math.atan(Math.tan(Ct*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ct*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends sm{constructor(){super(new hm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_m=class extends nm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new gm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vm=class extends sm{constructor(){super(new hm(90,1,.5,500)),this.isPointLightShadow=!0}},ym=class extends nm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new vm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xm=class extends sm{constructor(){super(new bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new xm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cm=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},wm=new WeakMap,Tm=class extends xp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&gt(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&gt(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{wm.has(a)===!0?(r&&r(wm.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return vp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),wm.set(s,t),vp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});vp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Em=-90,eh=1,th=class extends ai{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(Em,eh,e,t);r.layers=this.layers,this.add(r);let i=new hm(Em,eh,e,t);i.layers=this.layers,this.add(i);let a=new hm(Em,eh,e,t);a.layers=this.layers,this.add(a);let o=new hm(Em,eh,e,t);o.layers=this.layers,this.add(o);let s=new hm(Em,eh,e,t);s.layers=this.layers,this.add(s);let c=new hm(Em,eh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nh=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ih.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ih(){this._document.hidden===!1&&this.reset()}var ah=RegExp(`[\\[\\]\\.:\\/]`,`g`),oh=`[^\\[\\]\\.:\\/]`,sh=`((?:WC+[\\/:])*)`.replace(`WC`,oh),ch=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,oh),lh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,oh),uh=RegExp(`^`+sh+`([^\\[\\]:\\/]+)?`+ch+lh+`$`),dh=[`material`,`materials`,`bones`,`map`],fh=[`__proto__`,`constructor`,`prototype`],ph=class{constructor(e,t,n){let r=n||mh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ah,``)}static parseTrackName(e){let t=uh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);dh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){gt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(fh.includes(r)||fh.includes(n.objectIndex)||fh.includes(i)||fh.includes(a)){_t(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){_t(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){_t(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){_t(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){_t(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){_t(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){_t(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){_t(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){_t(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){_t(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){_t(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){_t(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mh.Composite=ph,mh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mh.prototype.GetterByBindingType=[mh.prototype._getValue_direct,mh.prototype._getValue_array,mh.prototype._getValue_arrayElement,mh.prototype._getValue_toArray],mh.prototype.SetterByBindingTypeAndVersioning=[[mh.prototype._setValue_direct,mh.prototype._setValue_direct_setNeedsUpdate,mh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_array,mh.prototype._setValue_array_setNeedsUpdate,mh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_arrayElement,mh.prototype._setValue_arrayElement_setNeedsUpdate,mh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mh.prototype._setValue_fromArray,mh.prototype._setValue_fromArray_setNeedsUpdate,mh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var hh=new q,gh=class{constructor(e=new q(1/0,1/0),t=new q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_h=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),vh=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&gt(`DataUtils.toHalfFloat(): Value out of range.`),e=Et(e,-65504,65504),_h.floatView[0]=e;let t=_h.uint32View[0],n=t>>23&511;return _h.baseTable[n]+((t&8388607)>>_h.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return _h.uint32View[0]=_h.mantissaTable[_h.offsetTable[t]+(e&1023)]+_h.exponentTable[t],_h.floatView[0]}(e)}};function yh(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case M:return e*t*4/i.components*i.byteLength;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case F:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case R:case B:return Math.max(e,16)*Math.max(t,8)/4;case L:case z:return Math.max(e,8)*Math.max(t,8)/2;case V:case H:case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ee:case U:case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case oe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case le:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case fe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ge:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _e:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ve:case ye:case be:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xe:case Se:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?gt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function bh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Sh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},Ch=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cl(5,5,5),i=new gf({name:`CubemapFromEquirect`,uniforms:lf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new th(1,10,null),this._boxMesh=new X(new Cl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Th(e,t,n){return new Ch(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ot,depthBuffer:n})}function Eh(e,t,n){return new gf({name:e,uniforms:t,vertexShader:Sh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function eg(e){return Eh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function tg(e){return Eh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ng=256,rg=256,ig=512,ag=class{constructor(e){this._cubeMapGenerator=new wh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(nn(6/i),16),ng),o=Math.min(2*a,rg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Th(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Eh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nn(n),rg),ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new pi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new un},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new un}},envmap:{envMap:{value:null},envMapRotation:{value:new un},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new un}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new un}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new un},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new un},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new un},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new un}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new un}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new un}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0},uvTransform:{value:new un}},sprite:{diffuse:{value:new pi(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new un},alphaMap:{value:null},alphaMapTransform:{value:new un},alphaTest:{value:0}}},og={basic:{uniforms:uf([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Sh.meshbasic_vert,fragmentShader:Sh.meshbasic_frag},lambert:{uniforms:uf([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new pi(0)},envMapIntensity:{value:1}}]),vertexShader:Sh.meshlambert_vert,fragmentShader:Sh.meshlambert_frag},phong:{uniforms:uf([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new pi(0)},specular:{value:new pi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Sh.meshphong_vert,fragmentShader:Sh.meshphong_frag},standard:{uniforms:uf([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new pi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sh.meshphysical_vert,fragmentShader:Sh.meshphysical_frag},toon:{uniforms:uf([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new pi(0)}}]),vertexShader:Sh.meshtoon_vert,fragmentShader:Sh.meshtoon_frag},matcap:{uniforms:uf([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Sh.meshmatcap_vert,fragmentShader:Sh.meshmatcap_frag},points:{uniforms:uf([Q.points,Q.fog]),vertexShader:Sh.points_vert,fragmentShader:Sh.points_frag},dashed:{uniforms:uf([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sh.linedashed_vert,fragmentShader:Sh.linedashed_frag},depth:{uniforms:uf([Q.common,Q.displacementmap]),vertexShader:Sh.depth_vert,fragmentShader:Sh.depth_frag},normal:{uniforms:uf([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Sh.meshnormal_vert,fragmentShader:Sh.meshnormal_frag},sprite:{uniforms:uf([Q.sprite,Q.fog]),vertexShader:Sh.sprite_vert,fragmentShader:Sh.sprite_frag},background:{uniforms:{uvTransform:{value:new un},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sh.background_vert,fragmentShader:Sh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new un}},vertexShader:Sh.backgroundCube_vert,fragmentShader:Sh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sh.cube_vert,fragmentShader:Sh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sh.equirect_vert,fragmentShader:Sh.equirect_frag},distance:{uniforms:uf([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sh.distance_vert,fragmentShader:Sh.distance_frag},shadow:{uniforms:uf([Q.lights,Q.fog,{color:{value:new pi(0)},opacity:{value:1}}]),vertexShader:Sh.shadow_vert,fragmentShader:Sh.shadow_frag}};og.physical={uniforms:uf([og.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new un},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new un},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new un},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new un},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new un},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new un},sheen:{value:0},sheenColor:{value:new pi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new un},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new un},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new un},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new un},attenuationDistance:{value:0},attenuationColor:{value:new pi(0)},specularColor:{value:new pi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new un},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new un},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new un}}]),vertexShader:Sh.meshphysical_vert,fragmentShader:Sh.meshphysical_frag};var sg={r:0,b:0,g:0},cg=new rr,lg=new un;lg.set(-1,0,0,0,1,0,0,0,1);function ug(e,t,n,r,i,a){let o=new pi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ag(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(sg,ff(e)),n.buffers.color.setClear(sg.r,sg.g,sg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new Cl(1,1,1),new gf({name:`BackgroundCubeMaterial`,uniforms:lf(og.backgroundCube.uniforms),vertexShader:og.backgroundCube.vertexShader,fragmentShader:og.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lg),l.material.toneMapped=mn.getTransfer(i.colorSpace)!==ct,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new af(2,2),new gf({name:`BackgroundMaterial`,uniforms:lf(og.background.uniforms),vertexShader:og.background.vertexShader,fragmentShader:og.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mn.getTransfer(i.colorSpace)!==ct,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function dg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function fg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(gt(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&gt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&gt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xo,s=new un,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hg=256,gg=3,_g=20,vg=256,yg=16,bg=3,xg=new J,Sg=new pi,Cg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sg));let h=new th(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hg,nn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Th(e,!1,!1),n=Math.log2(e)-gg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vg}u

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
	`),this._integrationMaterial=Eh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yg}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/yg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function wg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Cg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Ch(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Eg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function e_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function t_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:_t(`WebGLInfo: Unknown draw mode:`,r)}}}}function n_(e,t,n){let r=new WeakMap,i=new Tn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new tr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function r_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var i_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function a_(e,t,n,r,i,a){let o=new er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new _f({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new bm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new er(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new er(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new bl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=i_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var o_=new wn,s_=new bl(1,1),c_=new xl(1),l_=new tr,u_=new e,d_=new vl,f_=[],p_=[],m_=new Float32Array(16),h_=new Float32Array(9),g_=new Float32Array(4);function __(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=f_[i];if(a===void 0&&(a=new Float32Array(i),f_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function v_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function y_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function b_(e,t){let n=p_[t];n===void 0&&(n=new Int32Array(t),p_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function x_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2fv(this.addr,t),y_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(v_(n,t))return;e.uniform3fv(this.addr,t),y_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4fv(this.addr,t),y_(n,t)}}function T_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;g_.set(r),e.uniformMatrix2fv(this.addr,!1,g_),y_(n,r)}}function E_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;h_.set(r),e.uniformMatrix3fv(this.addr,!1,h_),y_(n,r)}}function e1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),y_(n,t)}else{if(v_(n,r))return;m_.set(r),e.uniformMatrix4fv(this.addr,!1,m_),y_(n,r)}}function t1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2iv(this.addr,t),y_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v_(n,t))return;e.uniform3iv(this.addr,t),y_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4iv(this.addr,t),y_(n,t)}}function a1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v_(n,t))return;e.uniform2uiv(this.addr,t),y_(n,t)}}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v_(n,t))return;e.uniform3uiv(this.addr,t),y_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v_(n,t))return;e.uniform4uiv(this.addr,t),y_(n,t)}}function l1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?l1(s_):o_,n.setTexture2D(t||a,i)}function d1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||u_,i)}function f1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?l1(c_):d_,n.setTextureCube(t||a,i)}function p1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||l_,i)}function m1(e,t){e.uniform1fv(this.addr,t)}function h1(e,t){let n=__(t,this.size,2);e.uniform2fv(this.addr,n)}function g1(e,t){let n=__(t,this.size,3);e.uniform3fv(this.addr,n)}function _1(e,t){let n=__(t,this.size,4);e.uniform4fv(this.addr,n)}function v1(e,t){let n=__(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function y1(e,t){let n=__(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function b1(e,t){let n=__(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function x1(e,t){e.uniform1iv(this.addr,t)}function S1(e,t){e.uniform2iv(this.addr,t)}function C1(e,t){e.uniform3iv(this.addr,t)}function w1(e,t){e.uniform4iv(this.addr,t)}function T1(e,t){e.uniform1uiv(this.addr,t)}function E1(e,t){e.uniform2uiv(this.addr,t)}function e0(e,t){e.uniform3uiv(this.addr,t)}function t0(e,t){e.uniform4uiv(this.addr,t)}function n0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i),o;v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?l1(s_):o_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i);v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||u_,a[e])}function i0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i),o;v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?l1(c_):d_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function a0(e,t,n){let r=this.cache,i=t.length,a=b_(n,i);v_(r,a)||(e.uniform1iv(this.addr,a),y_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||l_,a[e])}var o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return x_;case 35664:return S_;case 35665:return C_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return r1;case 35669:case 35673:return i1;case 5125:return a1;case 36294:return o1;case 36295:return s1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return p1}}(t.type)}},s0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return m1;case 35664:return h1;case 35665:return g1;case 35666:return _1;case 35674:return v1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return x1;case 35667:case 35671:return S1;case 35668:case 35672:return C1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return E1;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return a0}}(t.type)}},c0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l0=/(\w+)(\])?(\[|\.)?/g;function u0(e,t){e.seq.push(t),e.map[t.id]=t}function d0(e,t,n){let r=e.name,i=r.length;for(l0.lastIndex=0;;){let a=l0.exec(r),o=l0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u0(n,l===void 0?new o0(s,e,t):new s0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c0(s),u0(n,e)),n=e}}}var f0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m0=37297,h0=0,g0=new un;function _0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var v0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},y0=new J;function b0(e){return e!==``}function x0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function S0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function w0(e){return e.replace(C0,T0)}function T0(e,t){let n=Sh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return w0(n)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(e){return e.replace(E0,tv)}function tv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var rv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},iv={302:`ENVMAP_MODE_REFRACTION`},av={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ov(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return rv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:iv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:av[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(b0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b0).join(`
`)).length>0&&(g+=`
`)):(h=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(b0).join(`
`),g=[nv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Sh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=v0[t];return n===void 0?(gt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Sh.colorspace_pars_fragment,function(e,t){let n=function(e){mn._getMatrix(g0,mn.workingColorSpace,e);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(e)){case st:return[t,`LinearTransferOETF`];case ct:return[t,`sRGBTransferOETF`];default:return gt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mn.getLuminanceCoefficients(y0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y0.x.toFixed(4)}, ${y0.y.toFixed(4)}, ${y0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(b0).join(`
`)),o=w0(o),o=x0(o,n),o=S0(o,n),s=w0(s),s=x0(s,n),s=S0(s,n),o=ev(o),s=ev(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p0(i,i.VERTEX_SHADER,v),x=p0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_0(i,b,`vertex`),n=_0(i,x,`fragment`);_t(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):gt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sv=0,cv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lv(e),t.set(e,n)),n}},lv=class{constructor(e){this.id=sv++,this.code=e,this.usedTimes=0}};function uv(e,t,n,r,i,a){let o=new mr,s=new cv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&gt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=og[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,V=!!i.bumpMap&&i.wireframe===!1,H=!!i.normalMap,ee=!!i.displacementMap,te=!!i.emissiveMap,ne=!!i.metalnessMap,U=!!i.roughnessMap,re=i.anisotropy>0,ie=i.clearcoat>0,ae=i.diffuseRoughness>0,oe=i.dispersion>0,se=i.retroreflectivity>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=re&&!!i.anisotropyMap,fe=ie&&!!i.clearcoatMap,pe=ie&&!!i.clearcoatNormalMap,me=ie&&!!i.clearcoatRoughnessMap,he=ae&&!!i.diffuseRoughnessMap,ge=ce&&!!i.iridescenceMap,_e=ce&&!!i.iridescenceThicknessMap,ve=le&&!!i.sheenColorMap,ye=le&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=ue&&!!i.transmissionMap,we=ue&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,W=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,G={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?rt.length-1:null,envMapSize:R?rt[0].width:null,aoMap:z,lightMap:B,bumpMap:V,normalMap:H,displacementMap:ee,emissiveMap:te,normalMapObjectSpace:H&&i.normalMapType===1,normalMapTangentSpace:H&&i.normalMapType===0,packedNormalMap:H&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ne,roughnessMap:U,anisotropy:re,anisotropyMap:de,clearcoat:ie,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,diffuseRoughness:ae,diffuseRoughnessMap:he,dispersion:oe,retroreflection:se,iridescence:ce,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:le,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:ue,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:W,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:V&&p(i.bumpMap.channel),normalMapUv:H&&p(i.normalMap.channel),displacementMapUv:ee&&p(i.displacementMap.channel),emissiveMapUv:te&&p(i.emissiveMap.channel),metalnessMapUv:ne&&p(i.metalnessMap.channel),roughnessMapUv:U&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(H||re),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&H===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&mn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:te&&i.emissiveMap.isVideoTexture===!0&&mn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=og[t];n=pf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ov(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function dv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function fv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||fv),r.length>1&&r.sort(t||pv),i.length>1&&i.sort(t||pv)}}}function hv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new mv,e.set(t,[i])):n>=r.length?(i=new mv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function gv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new pi};break;case`SpotLight`:n={position:new J,direction:new J,color:new pi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new pi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new pi,groundColor:new pi};break;case`RectAreaLight`:n={color:new pi,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var _v=0;function vv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function yv(e){let t=new gv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new rr,o=new rr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(vv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_v++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function bv(e){let t=new yv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function xv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new bv(e),t.set(n,[a])):r>=i.length?(a=new bv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wv=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Tv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Ev=new rr,ey=new J,ty=new J;function ny(e,t,n){let r=new xc,a=new q,o=new q,c=new Tn,l=new yf,u=new bf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new gf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:Sv,fragmentShader:Cv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new po;y.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new X(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(gt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){gt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){gt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new er(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new bl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Ch(a.x),p.map.depthTexture=new xl(a.x,h)):(p.map=new er(a.x,a.y),p.map.depthTexture=new bl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ey.setFromMatrixPosition(d.matrixWorld),e.position.copy(ey),ty.copy(e.position),ty.add(wv[t]),e.up.copy(Tv[t]),e.lookAt(ty),e.updateMatrixWorld(),n.makeTranslation(-ey.x,-ey.y,-ey.z),Ev.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ev,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new er(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ry(e,t){let n=new function(){let t=!1,n=new Tn,r=null,i=new Tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Tn().fromArray(F),R=new Tn().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),V(e.DEPTH_TEST),r.setFunc(3),U(!1),re(1),V(e.CULL_FACE),ne(0);function V(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function H(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ee={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ee[103]=e.MIN,ee[104]=e.MAX;let te={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(H(e.BLEND),p=!1);else if(p===!1&&(V(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:_t(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:_t(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:_t(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:_t(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ee[n],ee[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(te[r],te[i],te[o],te[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function U(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function re(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ie(t,n,i){t?(V(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):H(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:V,disable:H,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let o=t.side===1;a&&(o=!o),U(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ie(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:re,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ie,setScissorTest:function(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){_t(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){_t(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function iy(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new q,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):ft(`canvas`)}function w(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),gt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&gt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];gt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||gt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?st:mn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,gt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function P(e){I(e.target)}function F(e){L(e.target)}function I(e){e.removeEventListener(`dispose`,P),N(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&R(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function L(t){t.removeEventListener(`dispose`,F),N(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&I(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function R(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let z=0;function B(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)gt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)gt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ie(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function V(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=U(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=fe(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(ne(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?gt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let H={[gi]:e.REPEAT,[ts]:e.CLAMP_TO_EDGE,[ru]:e.MIRRORED_REPEAT},ee={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&vt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,H[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,H[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,H[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function U(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,P),M(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&R(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function re(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ie(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=U(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=fe(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ne(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=re(n.start,r.width,4),c=re(t.start,r.width,4);n.start<=i+1&&a===c&&re(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=yh(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else gt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?gt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=yh(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=pe(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ae(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ue(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);de(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?V(i.depthTexture,0):B(i.depthTexture,0);let l=s.__webglTexture,u=ue(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)de(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(u.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&gt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):_t(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=z;return e>=u.maxTextures&&gt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=B,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=V,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ae(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,F),M(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&de(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ae(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ae(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ne(l,o),ae(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ae(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ae(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=de,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?L(t):I(t))}b.clear(),_.clear()}}function ay(e,t){return{convert:function(n,r=``){let i,a=mn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,cy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gf({vertexShader:oy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new af(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ly=class extends bt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new cy,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new q,k=null,A=null,j=new hm;j.viewport=new Tn;let M=new hm;M.viewport=new Tn;let N=[j,M],P=new nh,F=null,I=null;function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,z);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&gt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&gt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,z),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new er(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new bl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new er(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),H.setContext(r),H.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;B(P,i);for(let e=0;e<a.length;e++)B(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let V=null,H=new bh;H.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new Tn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Sl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}V&&V(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){V=e},this.dispose=function(){}}},uy=new rr,dy=new un;dy.set(-1,0,0,0,1,0,0,0,1);function fy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ff(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function py(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?gt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):gt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hy=null,gy=class{constructor(e={}){let{canvas:t=function(){let e=ft(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([M,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,F=[],I=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,B=null,V=null,H=null,ee=null;this._outputColorSpace=at;let te=0,ne=0,U=null,re=-1,ie=null,ae=new Tn,oe=new Tn,se=null,ce=new pi(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new Tn(0,0,ue,de),ge=new Tn(0,0,ue,de),_e=!1,ve=new xc,ye=new Cc,be=!1,xe=!1,Se=new rr,Ce=new J,we=new Tn,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function et(){return U===null?fe:1}let W=n;function tt(e,n){return t.getContext(e,n)}let nt,rt,G,it,ot,st,ct,lt,ut,pt,ht,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,K,!1),t.addEventListener(`webglcontextcreationerror`,q,!1),W===null){let t=`webgl2`;if((W=tt(t,e))===null)throw tt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,K,!1),t.removeEventListener(`webglcontextcreationerror`,q,!1),_t(`WebGLRenderer: `+e.message),e}function rn(){nt=new Tg(W),nt.init(),en=new ay(W,nt),rt=new pg(W,nt,e,en),G=new ry(W,nt),rt.reversedDepthBuffer&&g&&G.buffers.depth.setReversed(!0),V=W.createFramebuffer(),H=W.createFramebuffer(),ee=W.createFramebuffer(),it=new t_(W),ot=new dv,st=new iy(W,nt,G,ot,rt,en,it),ct=new wg(R),lt=new xh(W),tn=new dg(W,lt),ut=new Eg(W,lt,it,tn),pt=new r_(W,ut,lt,tn,it),wt=new n_(W,rt,st),xt=new mg(ot),ht=new uv(R,ct,nt,rt,tn,xt),vt=new fy(R,ot),yt=new hv,bt=new xv(nt),Ct=new ug(R,ct,G,pt,S,c),St=new ny(R,pt,rt),nn=new py(W,it,rt,G),Tt=new fg(W,nt,it),Et=new e_(W,nt,it),it.programs=ht.programs,R.capabilities=rt,R.extensions=nt,R.properties=ot,R.renderLists=yt,R.shadowMap=St,R.state=G,R.info=it}C!==1009&&(L=new a_(C,t.width,t.height,o,r,i));let an=new ly(R,W);function on(e){e.preventDefault(),mt(`WebGLRenderer: Context Lost.`),z=!0}function K(){mt(`WebGLRenderer: Context Restored.`),z=!1;let e=it.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;rn(),it.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function q(e){_t(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sn(e){let t=e.target;t.removeEventListener(`dispose`,sn),function(e){(function(e){let t=ot.get(e).programs;t!==void 0&&(t.forEach(function(e){ht.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ht.releaseShaderCache(e)})(e),ot.remove(e)}(t)}function cn(e,t,n,r){B!==null&&e.isNodeMaterial&&B.setObject(r,e),be===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.xr=an,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&e!==fe&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){an.isPresenting?gt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)_t(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){gt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}L.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),G.viewport(ae.copy(he).multiplyScalar(et()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),G.scissor(oe.copy(ge).multiplyScalar(et()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){G.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(U!==null){let t=U.texture.format;e=w.has(t)}if(e){let e=U.texture.type,t=T.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,W.clearBufferuiv(W.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,W.clearBufferiv(W.COLOR,0,D))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),B=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,K,!1),t.removeEventListener(`webglcontextcreationerror`,q,!1),L!==null&&L.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),st.dispose(),ot.dispose(),ct.dispose(),pt.dispose(),ut.dispose(),tn.dispose(),nn.dispose(),ht.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,un),an.removeEventListener(`sessionend`,dn),fn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=Te),st.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:mn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ct.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(g=R.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ot.get(r),x=P.state.lights;if(be===!0&&(xe===!0||e!==ie)){let t=e===ie&&r.id===re;xt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===yn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ot.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):bn(r,t,i),B&&r.isNodeMaterial&&B.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(G.useProgram(w.program)&&(D=E=T=!0),r.id!==re&&(re=r.id,E=!0),T||ie!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(W,`projectionMatrix`,e.projectionMatrix),k.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(W,Ce.setFromMatrixPosition(e.matrixWorld)),rt.logarithmicDepthBuffer&&k.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(W,`sunShadowMap`,x.state.sunShadowMap,st),x.state.directionalShadowMap.length>0&&k.setValue(W,`directionalShadowMap`,x.state.directionalShadowMap,st),x.state.spotShadowMap.length>0&&k.setValue(W,`spotShadowMap`,x.state.spotShadowMap,st),x.state.pointShadowMap.length>0&&k.setValue(W,`pointShadowMap`,x.state.pointShadowMap,st)),i.isSkinnedMesh){k.setOptional(W,i,`bindMatrix`),k.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(W,`boneTexture`,e.boneTexture,st))}i.isBatchedMesh&&(k.setOptional(W,i,`batchingTexture`),k.setValue(W,`batchingTexture`,i._matricesTexture,st),k.setOptional(W,i,`batchingIdTexture`),k.setValue(W,`batchingIdTexture`,i._indirectTexture,st),k.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(W,`batchingColorTexture`,i._colorsTexture,st));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&wt.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(hy===null&&(hy=new ac(my,16,16,A,_),hy.name=`DFG_LUT`,hy.minFilter=s,hy.magFilter=s,hy.wrapS=ts,hy.wrapT=ts,hy.generateMipmaps=!1,hy.needsUpdate=!0),hy)),E){if(k.setValue(W,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&vt.refreshFogUniforms(j,a),vt.refreshMaterialUniforms(j,r,fe,de,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}f0.upload(W,xn(b),j,st)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f0.upload(W,xn(b),j,st),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(W,`center`,i.center),k.setValue(W,`modelViewMatrix`,i.modelViewMatrix),k.setValue(W,`normalMatrix`,i.normalMatrix),k.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,w),nn.bind(n,w)}}return w}(e,t,n,r,i);G.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ut.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;tn.setup(i,r,c,n,l);let g,v=Tt;if(l!==null&&(g=lt.get(l),(v=Et).setIndex(g)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*et()),v.setMode(W.LINES)):v.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*et()),i.isLineSegments?v.setMode(W.LINES):i.isLineLoop?v.setMode(W.LINE_LOOP):v.setMode(W.LINE_STRIP)}else i.isPoints?v.setMode(W.POINTS):i.isSprite&&v.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(nt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?lt.get(l).bytesPerElement:1,o=ot.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),B!==null&&B.renderStart(e,t,n),P=bt.get(n),P.init(t),I.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),B!==null&&B.updateLights(P.state.lightsArray),xe=this.localClippingEnabled,(be=xt.init(this.clippingPlanes,xe))===!0&&xt.setGlobalState(this.clippingPlanes,t),B!==null&&St.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];cn(o,n,t,e),r.add(o)}else cn(i,n,t,e),r.add(i)}}),P=I.pop(),B!==null&&B.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ot.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){fn.stop()}function dn(){fn.start()}let fn=new bh;function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=pt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ye:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,we.z,s,t)}}else a.visible&&N.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),be===!0&&xt.setGlobalState(R.clippingPlanes,n),r&&G.viewport(ae.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=nt.has(`EXT_color_buffer_half_float`)||nt.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,rt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),c=R.getActiveCubeFace(),d=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(ce),(le=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),Ee&&Ct.render(n);let f=R.toneMapping;R.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),be===!0&&xt.setGlobalState(R.clippingPlanes,r),_n(e,n,r),st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a),nt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(st.updateMultisampleRenderTarget(a),st.updateRenderTargetMipmap(a))}R.setRenderTarget(s,c,d),R.setClearColor(ce,le),p!==void 0&&(r.viewport=p),R.toneMapping=f}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vn(o,t,n,s,l,c)}}function vn(e,t,n,r,i,a){B!==null&&i.isNodeMaterial&&B.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=Te);let r=ot.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=ht.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=ht.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=ht.getUniforms(e),B!==null&&e.isNodeMaterial&&B.build(e,n,s),e.onBeforeCompile(s,R),d=ht.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=ot.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e){let t=ot.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=rt.textureFormatReadable(e.format),t.__typeReadable=rt.textureTypeReadable(e.type)),t}fn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&fn.setContext(self),this.setAnimationLoop=function(e){ln=e,an.setAnimationLoop(e),e===null?fn.stop():fn.start()},an.addEventListener(`sessionstart`,un),an.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){_t(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(z===!0)return;B!==null&&B.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=L!==null&&(U===null||n)&&L.begin(R,U);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,U),P=bt.get(e,I.length),P.init(t),P.state.textureUnits=st.getTextureUnits(),I.push(P),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ye.setFromArrayCamera(t):ve.setFromProjectionMatrix(Se,dt,t.reversedDepth),xe=this.localClippingEnabled,be=xt.init(this.clippingPlanes,xe),N=yt.get(e,F.length),N.init(),F.push(N),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,R.sortObjects)}pn(e,t,0,R.sortObjects),N.finish(),B!==null&&B.updateLights(P.state.lightsArray),R.sortObjects===!0&&N.sort(pe,me),(Ee=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&Ct.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),be===!0&&xt.beginShadows();let i=P.state.shadowsArray;if(St.render(i,e,t),be===!0&&xt.endShadows(),(r&&L.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);Ee&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(N,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),Ee&&Ct.render(e),hn(N,e,t)}U!==null&&ne===0&&(st.updateMultisampleRenderTarget(U),st.updateRenderTargetMipmap(U)),r&&L.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),tn.resetDefaultState(),re=-1,ie=null,I.pop(),I.length>0?(P=I[I.length-1],st.setTextureUnits(P.state.textureUnits),be===!0&&xt.setGlobalState(R.clippingPlanes,P.state.camera)):P=null,F.pop(),N=F.length>0?F[F.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(e,t,n){let r=ot.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ot.get(e.texture).__webglTexture=t,ot.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ot.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){U=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=ot.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,G.viewport(ae),G.scissor(oe),G.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)st.setupRenderTarget(e);else if(o.__hasExternalTextures)st.rebindTextures(e,ot.get(e.texture).__webglTexture,ot.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ot.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);st.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ot.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&st.useMultisampledRTT(e)===!1?ot.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).round(),oe.copy(ge).multiplyScalar(fe).round(),se=_e;if(n!==0&&(r=V),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(ae),G.scissor(oe),G.setScissorTest(se),i){let r=ot.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ot.get(e.textures[r]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ot.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}re=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ot.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=G.getBoundFramebuffer(W.READ_FRAMEBUFFER);G.bindFramebuffer(W.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=Cn(o);if(u.__formatReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){_t(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{G.bindFramebuffer(W.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ot.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=G.getBoundFramebuffer(W.READ_FRAMEBUFFER);G.bindFramebuffer(W.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let f=Cn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,p),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,en.convert(u),en.convert(d),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),G.bindFramebuffer(W.READ_FRAMEBUFFER,o);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,p),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(p),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;st.setTexture2D(e,0),G.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(st.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(st.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(st.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ot.get(e),r=ot.get(t),h=ot.get(n.__renderTarget),g=ot.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ot.has(e)){let n=ot.get(e),r=ot.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,H),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){ot.get(e).__webglFramebuffer===void 0&&st.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?st.setTextureCube(e,0):e.isData3DTexture?st.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?st.setTexture2DArray(e,0):st.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){te=0,ne=0,U=null,G.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}};function _y(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new po;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=vy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=vy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function vy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ca(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function yy(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function by(e){let t=new Map,n=new Map,r=e.clone();return xy(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function xy(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)xy(e.children[r],t.children[r],n)}var Sy=class extends xp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new n2(e)}),this.register(function(e){return new r2(e)}),this.register(function(e){return new i2(e)}),this.register(function(e){return new p2(e)}),this.register(function(e){return new m2(e)}),this.register(function(e){return new h2(e)}),this.register(function(e){return new o2(e)}),this.register(function(e){return new s2(e)}),this.register(function(e){return new c2(e)}),this.register(function(e){return new l2(e)}),this.register(function(e){return new t2(e)}),this.register(function(e){return new u2(e)}),this.register(function(e){return new a2(e)}),this.register(function(e){return new f2(e)}),this.register(function(e){return new d2(e)}),this.register(function(e){return new Ey(e)}),this.register(function(e){return new g2(e,Ty.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new g2(e,Ty.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _2(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Cm.extractUrlBase(e);a=Cm.resolveURL(t,this.path)}else a=Cm.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new wp(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===v2){try{a[Ty.KHR_BINARY_GLTF]=new x2(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Ty.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new v4(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Ty.KHR_MATERIALS_UNLIT:a[t]=new e2;break;case Ty.KHR_DRACO_MESH_COMPRESSION:a[t]=new S2(i,this.dracoLoader);break;case Ty.KHR_TEXTURE_TRANSFORM:a[t]=new C2;break;case Ty.KHR_MESH_QUANTIZATION:a[t]=new w2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Cy(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function wy(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Ty={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ey=class{constructor(e){this.parser=e,this.name=Ty.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new pi(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ot);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new Sm(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ym(s),o.distance=c;break;case`spot`:o=new _m(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),f4(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},e2=class{constructor(){this.name=Ty.KHR_MATERIALS_UNLIT}getMaterialType(){return ns}extendParams(e,t,n){let r=[];e.color=new pi(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ot),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,at))}return Promise.all(r)}},t2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},n2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new q(e,e)}return Promise.all(r)}},r2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},i2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},a2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},o2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_SHEEN}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new pi(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ot)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,at)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},s2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},c2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_VOLUME}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new pi().setRGB(i[0],i[1],i[2],ot),Promise.all(r)}},l2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_IOR}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},u2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new pi().setRGB(i[0],i[1],i[2],ot),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,at)),Promise.all(r)}},d2=class{constructor(e){this.parser=e,this.name=Ty.EXT_MATERIALS_BUMP}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},f2=class{constructor(e){this.parser=e,this.name=Ty.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wy(this.parser,e,this.name)===null?null:vf}extendMaterialParams(e,t){let n=wy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},p2=class{constructor(e){this.parser=e,this.name=Ty.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},m2=class{constructor(e){this.parser=e,this.name=Ty.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},h2=class{constructor(e){this.parser=e,this.name=Ty.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},g2=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},_2=class{constructor(e){this.name=Ty.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==t4.TRIANGLES&&e.mode!==t4.TRIANGLE_STRIP&&e.mode!==t4.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new rr,n=new J,a=new sn,s=new J(1,1,1),c=new _c(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new lc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new po,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new lc(t.array,t.itemSize,t.normalized))}ai.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},v2=`glTF`,y2=12,b2={JSON:0x4e4f534a,BIN:5130562},x2=class{constructor(e){this.name=Ty.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,y2),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==v2)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-y2,i=new DataView(e,y2),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===b2.JSON){let r=new Uint8Array(e,y2+a,t);this.content=n.decode(r)}else if(r===b2.BIN){let n=y2+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},S2=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Ty.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=o4[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=o4[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=n4[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ot,n)})})}},C2=class{constructor(){this.name=Ty.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},w2=class{constructor(){this.name=Ty.KHR_MESH_QUANTIZATION}},T2=class extends Tf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},E2=new sn,e4=class extends T2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return E2.fromArray(i).normalize().toArray(i),i}},t4={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},n4={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},r4={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},i4={33071:ts,33648:ru,10497:gi},a4={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},o4={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},s4={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},c4={CUBICSPLINE:void 0,LINEAR:Ee,STEP:Te},l4={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function u4(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Z({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function d4(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function f4(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function p4(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function m4(e){let t,n=e.extensions&&e.extensions[Ty.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+h4(n.attributes):e.indices+`:`+h4(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+h4(e.targets[n]);return t}function h4(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function g4(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var _4=new rr,v4=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new tm(this.options.manager):new Tm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return d4(i,a,r),f4(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ty.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Cm.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=a4[r.type],t=n4[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ca(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=a4[r.type],o=n4[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new mo(f,u/s),t.cache.add(n,c)),p=new _o(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ca(f,a,d);if(r.sparse!==void 0){let t=a4.SCALAR,n=n4[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ca(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=r4[n.magFilter]||1006,t.minFilter=r4[n.minFilter]||1008,t.wrapS=i4[n.wrapS]||1e3,t.wrapT=i4[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new wn(e);t.needsUpdate=!0,n(t)}),t.load(Cm.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),f4(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Ty.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Ty.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Ty.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new dl,Co.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new wc,Co.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Z}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Ty.KHR_MATERIALS_UNLIT]){let e=r[Ty.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new pi(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ot),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,at)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||l4.OPAQUE;if(l===l4.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===l4.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ns&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new q(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ns&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ns){let e=i.emissiveFactor;o.emissive=new pi().setRGB(e[0],e[1],e[2],ot)}return i.emissiveTexture!==void 0&&a!==ns&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,at)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),f4(n,i),t.associations.set(n,{materials:e}),i.extensions&&d4(r,n,i),n})}createUniqueName(e){let t=mh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Ty.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return y4(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=m4(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Ty.KHR_DRACO_MESH_COMPRESSION]?i(o):y4(new po,o,t),o.mode===t4.TRIANGLE_STRIP?e=e.then(e=>yy(e,1)):o.mode===t4.TRIANGLE_FAN&&(e=e.then(e=>yy(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?u4(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===t4.TRIANGLES||u.mode===t4.TRIANGLE_STRIP||u.mode===t4.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new rc(l,f):new X(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===t4.LINES)d=new ll(l,f);else if(u.mode===t4.LINE_STRIP)d=new al(l,f);else if(u.mode===t4.LINE_LOOP)d=new ul(l,f);else if(u.mode===t4.POINTS)d=new gl(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&p4(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),f4(d,i),u.extensions&&d4(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&d4(r,c[0],i),c[0];let l=new oi;i.extensions&&d4(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new hm(K.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new bm(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),f4(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new rr;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new cc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new gp(i,void 0,l);return f4(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,_4)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new J().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new ic:t.length>1?new oi:t.length===1?t[0]:new ai)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),f4(o,i),i.extensions&&d4(n,o,i),i.matrix!==void 0){let e=new rr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new oi;n.name&&(i.name=r.createUniqueName(n.name)),f4(i,n),n.extensions&&d4(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(by(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Co||e instanceof wn)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(s4[i.path]===s4.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),s4[i.path]){case s4.weights:c=dp;break;case s4.rotation:c=pp;break;case s4.translation:case s4.scale:c=hp;break;default:c=n.itemSize===1?dp:hp}let u=r.interpolation===void 0?Ee:c4[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+s4[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=g4(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof pp?e4:T2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y4(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=o4[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return mn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mn.workingColorSpace}" not supported.`),f4(e,t),function(e,t,n){let r=t.attributes,i=new ia;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new J(t[0],t[1],t[2]),new J(a[0],a[1],a[2])),e.normalized){let t=g4(n4[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new J,t=new J;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=g4(n4[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new no;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var b4=[.55,.7,.85,1,1.18,1.36,1.56],x4=.65,S4=.025,C4=.35,w4=3,T4=[{name:`Skuldelev Kirke`,minX:-28,maxX:35,minZ:-25,maxZ:28},{name:`Dagli'Brugsen Skuldelev`,minX:-166,maxX:-134,minZ:31,maxZ:90},{name:`Skuldelev Skole`,minX:-70,maxX:20,minZ:500,maxZ:602},{name:`Skuldelev Hallen`,minX:-133,maxX:-71,minZ:595,maxZ:650},{name:`Fodboldbane`,minX:-152,maxX:-48,minZ:446,maxZ:525}],E4=16;function e3(e,t){return e+512<<12|t+512}function t3(e,t,n,r,i){let a=n-e,o=r-t,s=Math.hypot(a,o)||1,c=-o/s*i,l=a/s*i;return[[e+c,t+l],[n+c,r+l],[n-c,r-l],[e-c,t-l],[e+c,t+l]]}function n3(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of e)a<t&&(t=a),o<n&&(n=o),a>r&&(r=a),o>i&&(i=o);return{minX:t,minZ:n,maxX:r,maxZ:i}}function r3(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function i3(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c<1e-8){let i=e-n,a=t-r;return[n,r,i*i+a*a]}let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c)),u=n+l*o,d=r+l*s,f=e-u,p=t-d;return[u,d,f*f+p*p]}var a3=class{colliderGrid=new Map;roadGrid=new Map;pavedPolygons=[];heightFn;reverseHold=0;state={x:0,z:0,yaw:0,speed:0,steerAngle:0,bank:0,tripMetres:0,gear:3,cadenceRpm:0,gradePct:0,pedaling:!1};constructor(e,t,n){this.heightFn=t,this.buildColliderGrid(e.buildings),this.buildRoadGrid(e.roads,!1),e.paths?.length&&this.buildRoadGrid(e.paths,!0);let r=n??e.junctions??[];for(let e of r)e.length>=3&&this.pavedPolygons.push({points:e,aabb:n3(e)})}addCollider(e){if(e.length<3)return;let t=n3(e),n={points:e,aabb:t},r=Math.floor((t.minX-x4)/E4),i=Math.floor((t.maxX+x4)/E4),a=Math.floor((t.minZ-x4)/E4),o=Math.floor((t.maxZ+x4)/E4);for(let e=r;e<=i;e++)for(let t=a;t<=o;t++){let r=e3(e,t),i=this.colliderGrid.get(r);i||(i=[],this.colliderGrid.set(r,i)),i.push(n)}}buildColliderGrid(e){for(let t of e)this.addCollider(t.points);this.addCollider(function(e,t,n,r){return[[e,n],[t,n],[t,r],[e,r],[e,n]]}(-16,18,-14,14)),this.addCollider(t3(-28.73,29.13,-6.65,27.54,.48)),this.addCollider(t3(1.2,27.28,47.49,26.64,.48))}buildRoadGrid(e,t){for(let n of e){let e=(n.width||(t?2:4.5))*.5+.6,r=n.points,i=(n.name||``).trim();for(let n=1;n<r.length;n++){let[a,o]=r[n-1],[s,c]=r[n],l=s-a,u=c-o,d=l*l+u*u;if(d<1e-6)continue;let f={ax:a,az:o,bx:s,bz:c,lenSq:d,name:i,halfWidth:e,isPath:t},p=Math.max(e,12),m=Math.floor((Math.min(a,s)-p)/E4),h=Math.floor((Math.max(a,s)+p)/E4),g=Math.floor((Math.min(o,c)-p)/E4),_=Math.floor((Math.max(o,c)+p)/E4);for(let e=m;e<=h;e++)for(let t=g;t<=_;t++){let n=e3(e,t),r=this.roadGrid.get(n);r||(r=[],this.roadGrid.set(n,r)),r.push(f)}}}}reset(e,t,n,r=3){this.state.x=K.clamp(e,-950,950),this.state.z=K.clamp(t,-950,950),this.state.yaw=n,this.state.speed=0,this.state.steerAngle=0,this.state.bank=0,this.state.tripMetres=0,this.state.gear=K.clamp(Math.round(r),1,7),this.state.cadenceRpm=0,this.state.gradePct=0,this.state.pedaling=!1,this.reverseHold=0}shiftGear(e,t=!1){let n=this.state.gear+e;return t?n>7?n=1:n<1&&(n=7):n=K.clamp(n,1,7),this.state.gear=n,n}isOnPavedRoad(e=this.state.x,t=this.state.z){let n=Math.floor(e/E4),r=Math.floor(t/E4),i=this.roadGrid.get(e3(n,r));if(i)for(let n of i){let[,,r]=i3(e,t,n.ax,n.az,n.bx,n.bz);if(r<=n.halfWidth*n.halfWidth)return!0}for(let n of this.pavedPolygons){let{aabb:r,points:i}=n;if(!(e<r.minX||e>r.maxX||t<r.minZ||t>r.maxZ)&&r3(e,t,i))return!0}return!1}lookupLocation(e=this.state.x,t=this.state.z){for(let n of T4)if(e>=n.minX&&e<=n.maxX&&t>=n.minZ&&t<=n.maxZ)return n.name;let n=1/0,r=``,i=1/0,a=Math.floor(e/E4),o=Math.floor(t/E4),s=new Set;for(let c=-2;c<=2;c++)for(let l=-2;l<=2;l++){let u=this.roadGrid.get(e3(a+c,o+l));if(u)for(let a of u){if(s.has(a))continue;s.add(a);let[,,o]=i3(e,t,a.ax,a.az,a.bx,a.bz);o<i&&(i=o),a.name&&o<n&&(n=o,r=a.name)}}return r&&n<=2025?r:i<=2025?`Skuldelev`:`Skuldelev · Off-road`}resolveCollisions(e,t){for(let n=0;n<w4;n++){let n=!1,r=Math.floor(this.state.x/E4),i=Math.floor(this.state.z/E4),a=new Set;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=this.colliderGrid.get(e3(r+o,i+s));if(c)for(let r of c){if(a.has(r))continue;a.add(r);let{aabb:i,points:o}=r;if(this.state.x<i.minX-.65||this.state.x>i.maxX+.65||this.state.z<i.minZ-.65||this.state.z>i.maxZ+.65)continue;let s=1/0,c=0,l=0;for(let e=1;e<o.length;e++){let[t,n]=o[e-1],[r,i]=o[e],[a,u,d]=i3(this.state.x,this.state.z,t,n,r,i);d<s&&(s=d,c=a,l=u)}let u=r3(this.state.x,this.state.z,o);if(!u&&s>=.65*.65)continue;let d=Math.sqrt(s),f,p,m;u?(f=d>1e-5?(c-this.state.x)/d:1,p=d>1e-5?(l-this.state.z)/d:0,m=d+x4):(f=d>1e-5?(this.state.x-c)/d:1,p=d>1e-5?(this.state.z-l)/d:0,m=x4-d),this.state.x+=f*m,this.state.z+=p*m,n=!0;let h=e*f+t*p;h<0&&(e-=h*f,t-=h*p)}}if(!n)break}return this.state.x<-950?(this.state.x=-950,e<0&&(e=0)):this.state.x>950&&(this.state.x=950,e>0&&(e=0)),this.state.z<-950?(this.state.z=-950,t<0&&(t=0)):this.state.z>950&&(this.state.z=950,t>0&&(t=0)),[e,t]}step(e,t){let n=K.clamp(e,0,C4);if(n<=0)return;let r=Math.max(1,Math.ceil(n/S4)),i=n/r;for(let e=0;e<r;e++)this.stepSub(i,t)}stepSub(e,t){let n=this.state,r=b4[n.gear-1],i=Math.sin(n.yaw),a=-Math.cos(n.yaw),o=this.heightFn(n.x,n.z),s=(this.heightFn(n.x+i*2,n.z+a*2)-o)/2;n.gradePct=Math.round(s*1e3)/10;let c=-9.81*Math.sin(Math.atan(s)),l=this.isOnPavedRoad(n.x,n.z)?.0055:.022,u=Math.abs(n.speed)>.01?-l*9.81*Math.sign(n.speed):0,d=-.0022*n.speed*Math.abs(n.speed),f=8.9*r+.55*r*r,p=!1;if(t.brake){if(n.speed>.05)this.reverseHold=0,n.speed=Math.max(0,n.speed-9*t.brake*e);else if(n.speed<=-.05?this.reverseHold=.25:this.reverseHold+=e,this.reverseHold>=.25){let r=-2.4*t.brake;n.speed+=K.clamp(r-n.speed,-3.6*e,3.6*e)}else n.speed=0}else{this.reverseHold=0;let i=0,a=Math.min(5.6,8.5*r),o=K.clamp((a-n.speed)*1.4,-.5,2.2);if(t.pedal){let e=.35+.65*t.pedal,s=2.35/r**1.35*e,c=Math.max(0,n.speed)/(f*e),l=K.clamp((r-.85)/.71,0,1),u=K.lerp(1-.48*l,1,K.clamp(Math.max(0,n.speed)/f/.35,0,1)),d=K.clamp(1-c**3,0,1);i=s*u*d,p=i>.02,t.cruise&&t.pedal<1&&(i=Math.max(i,o),p||=n.speed<a+.15)}else t.cruise?(i=o,p=n.speed<a+.15):n.speed<0&&(n.speed=Math.min(0,n.speed+4.5*e));let l=i+c+u+d;n.speed+=l*e,!t.pedal&&!t.cruise&&Math.abs(n.speed)<.08&&Math.abs(s)<.04&&(n.speed=0),t.pedal&&n.speed<0&&(n.speed=0),n.speed=K.clamp(n.speed,-2.4,15.5)}let m=K.lerp(.55,.18,K.clamp(Math.abs(n.speed)/14,0,1)),h;if(n.steerAngle=K.damp(n.steerAngle,t.steerInput*m,9,e),n.speed>=0){if(h=n.speed/1.05*Math.tan(n.steerAngle),n.speed<1.8&&Math.abs(t.steerInput)>.01){let e=1-n.speed/1.8;h+=t.steerInput*.85*e}}else h=n.speed/1.05*Math.tan(n.steerAngle);n.yaw+=h*e;let g=n.speed>.3?K.clamp(h*Math.min(n.speed,10)*.032,-.22,.22):0;n.bank=K.damp(n.bank,g,8,e);let _=Math.sin(n.yaw),v=-Math.cos(n.yaw),y=n.x,b=n.z,x=_*n.speed,S=v*n.speed;n.x+=x*e,n.z+=S*e,[x,S]=this.resolveCollisions(x,S);let C=Math.hypot(n.x-y,n.z-b);n.tripMetres+=C;let w=x*_+S*v;if(Math.abs(w)<Math.abs(n.speed)&&(n.speed=w),n.pedaling=p&&n.speed>.05&&n.speed<=f*1.02,n.pedaling){let e=n.speed/(6*r)*60;n.cadenceRpm=Math.round(K.clamp(e,18,115))}else n.cadenceRpm=0}};function o3(e,t=[]){let n=new Set;for(let e of t)e.traverse(e=>n.add(e));e.updateMatrixWorld(!0);let r=e.matrixWorld.clone().invert(),i=new rr,a=[];e.traverse(e=>{n.has(e)||e.isMesh&&a.push(e)});let o=new Map,s=new Map,c=1;for(let e of a){if(Array.isArray(e.material))continue;let t=e.material,n=s.get(t);n||(n=c++,s.set(t,n));let a=`${n}:${+!!e.castShadow}:${+!!e.receiveShadow}`,l=o.get(a);l||(l={material:t,castShadow:e.castShadow,receiveShadow:e.receiveShadow,geometries:[]},o.set(a,l));let u=e.geometry,d=u.index?u.toNonIndexed():u.clone();for(let e of Object.keys(d.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&d.deleteAttribute(e);if(d.attributes.normal||d.computeVertexNormals(),!d.attributes.uv){let e=d.attributes.position.count;d.setAttribute(`uv`,new Ca(new Float32Array(e*2),2))}i.multiplyMatrices(r,e.matrixWorld),d.applyMatrix4(i),l.geometries.push(d),e.parent?.remove(e),u.dispose()}for(let t of o.values()){if(!t.geometries.length)continue;let n=t.geometries.length===1?t.geometries[0]:_y(t.geometries,!1);if(!n)throw Error(`Failed to merge cockpit geometries`);if(t.geometries.length>1)for(let e of t.geometries)e.dispose();let r=new X(n,t.material);r.castShadow=t.castShadow,r.receiveShadow=t.receiveShadow,e.add(r)}let l=e=>{for(let t=e.children.length-1;t>=0;t--){let r=e.children[t];n.has(r)||(l(r),!r.isMesh&&r.children.length===0&&e.remove(r))}};l(e)}function s3(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}function c3(e,t,n=1,r=1){let i=new yl(e);return i.wrapS=gi,i.wrapT=gi,i.repeat.set(n,r),i.colorSpace=t?at:``,i.anisotropy=4,i.needsUpdate=!0,i}function l3(e,t,n){let r=document.createElement(`canvas`);r.width=t,r.height=t;let i=r.getContext(`2d`),a=i.createImageData(t,t),o=a.data;for(let r=0;r<t;r++){let i=(r-1+t)%t,a=(r+1)%t;for(let s=0;s<t;s++){let c=(s-1+t)%t,l=(s+1)%t,u=(e[r*t+l]-e[r*t+c])*n,d=(e[i*t+s]-e[a*t+s])*n,f=-u,p=-d,m=1/Math.hypot(f,p,1),h=(r*t+s)*4;o[h]=Math.round((f*m*.5+.5)*255),o[h+1]=Math.round((p*m*.5+.5)*255),o[h+2]=Math.round((m*.5+.5)*255),o[h+3]=255}}return i.putImageData(a,0,0),r}function u3(e,t,n){let r=s3(n),i=document.createElement(`canvas`),a=document.createElement(`canvas`);i.width=a.width=256,i.height=a.height=256;let o=i.getContext(`2d`),s=a.getContext(`2d`),c=o.createImageData(256,256),l=s.createImageData(256,256),u=new Float32Array(65536),d=new Float32Array(65536);for(let e=0;e<d.length;e++)d[e]=r()-.5;for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=n*256+r,a=d[(n>>2)%64*256+(r>>2)%64],o=d[i],s=a*.65+o*.35;u[i]=.5+s*.16;let f=i*4;c.data[f]=Math.max(0,Math.min(255,Math.round(e[0]+s*10))),c.data[f+1]=Math.max(0,Math.min(255,Math.round(e[1]+s*10))),c.data[f+2]=Math.max(0,Math.min(255,Math.round(e[2]+s*10))),c.data[f+3]=255;let p=Math.max(40,Math.min(230,Math.round((t+s*.08)*255)));l.data[f]=p,l.data[f+1]=p,l.data[f+2]=p,l.data[f+3]=255}o.putImageData(c,0,0),s.putImageData(l,0,0);let f=l3(u,256,1.3);return{map:c3(i,!0,3,3),normalMap:c3(f,!1,3,3),roughnessMap:c3(a,!1,3,3)}}function d3(e,t,n,r){let i=new oi,a=new X(new Tl(e,e*.96,t,16),n);i.add(a);let o=new X(new Tl(e*.52,e*.52,t*.25,6),r);return o.position.y=t*.44,i.add(o),i}function f3(e,t){let n=new oi,r=new wu;r.moveTo(0,-.006),r.bezierCurveTo(e*.022,-.014,e*.048,-.036,e*.088,-.029),r.bezierCurveTo(e*.106,-.026,e*.119,-.022,e*.125,-.017),r.quadraticCurveTo(e*.131,-.012,e*.124,-.007),r.bezierCurveTo(e*.114,-.011,e*.098,-.017,e*.084,-.019),r.bezierCurveTo(e*.049,-.024,e*.024,-.004,0,.006),r.closePath();let i=new tf(r,{depth:.0085,bevelEnabled:!0,bevelThickness:.0024,bevelSize:.0018,bevelSegments:3,curveSegments:16});i.rotateX(Math.PI/2),i.translate(0,.00425,0);let a=new X(i,t);n.add(a);let o=new X(new of(.0068,16,12),t);return o.scale.set(1,1.12,1),o.position.set(e*.124,0,-.0125),n.add(o),n}var p3={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},m3=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},h3=new bm(-1,1,1,-1,0,1),g3=new class extends po{constructor(){super(),this.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Y([0,2,0,0,2,0],2))}},_3=class{constructor(e){this._mesh=new X(g3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},v3=class extends m3{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gf?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pf.clone(e.uniforms),this.material=new gf({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _3(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},y3=class extends m3{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},b3=class extends m3{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},x3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new q);this._width=n.width,this._height=n.height,t=new er(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new v3(p3),this.copyPass.material.blending=0,this.timer=new rh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}y3!==void 0&&(r instanceof y3?n=!0:r instanceof b3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},S3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},C3=class extends m3{constructor(){super(),this.isOutputPass=!0,this.uniforms=pf.clone(S3.uniforms),this.material=new _f({name:S3.name,uniforms:this.uniforms,vertexShader:S3.vertexShader,fragmentShader:S3.fragmentShader}),this._fsQuad=new _3(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},w3=class extends m3{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pi}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},T3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pi(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},E3=class e extends m3{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new q(256,256):new q(e.x,e.y),this.clearColor=new pi(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new er(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new er(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new er(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=T3;this.highPassUniforms=pf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gf({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pf.clone(p3.uniforms),this.blendMaterial=new gf({uniforms:this.copyUniforms,vertexShader:p3.vertexShader,fragmentShader:p3.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pi,this._oldClearAlpha=1,this._basic=new ns,this._fsQuad=new _3(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new gf({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new gf({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};E3.BlurDirectionX=new q(1,0),E3.BlurDirectionY=new q(0,1);var e6=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,t6=`
uniform sampler2D tDepth;
uniform mat4 uProjInv;
uniform vec2 uHalfRes;
uniform vec2 uFullRes;
uniform float uProjY;

varying vec2 vUv;

const float PI = 3.14159265359;

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

vec3 viewPosFromDepth(vec2 uv, float d) {
  vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 view = uProjInv * clip;
  return view.xyz / view.w;
}

void main() {
  float d0 = texture2D(tDepth, vUv).r;
  if (d0 >= 0.99995) {
    gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0);
    return;
  }

  vec3 P = viewPosFromDepth(vUv, d0);
  float viewZ = -P.z;
  float depthEncoded = clamp(viewZ / 120.0, 0.0, 1.0);
  float distFade = 1.0 - smoothstep(46.0, 76.0, viewZ);
  if (distFade <= 0.001) {
    gl_FragColor = vec4(1.0, depthEncoded, 0.0, 1.0);
    return;
  }

  // Edge-preserving view-space normal reconstruction using smallest depth slope.
  vec2 fullTexel = 1.0 / uFullRes;
  vec3 pL = viewPosFromDepth(vUv - vec2(fullTexel.x, 0.0), texture2D(tDepth, vUv - vec2(fullTexel.x, 0.0)).r);
  vec3 pR = viewPosFromDepth(vUv + vec2(fullTexel.x, 0.0), texture2D(tDepth, vUv + vec2(fullTexel.x, 0.0)).r);
  vec3 pD = viewPosFromDepth(vUv - vec2(0.0, fullTexel.y), texture2D(tDepth, vUv - vec2(0.0, fullTexel.y)).r);
  vec3 pU = viewPosFromDepth(vUv + vec2(0.0, fullTexel.y), texture2D(tDepth, vUv + vec2(0.0, fullTexel.y)).r);

  vec3 ddx = abs(pR.z - P.z) < abs(P.z - pL.z) ? (pR - P) : (P - pL);
  vec3 ddy = abs(pU.z - P.z) < abs(P.z - pD.z) ? (pU - P) : (P - pD);
  vec3 N = normalize(cross(ddx, ddy));
  if (dot(N, -P) < 0.0) N = -N;

  // Tight radius on the bicycle cockpit, architectural contact radius in village.
  float cockpitBlend = smoothstep(0.9, 1.8, viewZ);
  float worldRadius = mix(
    mix(0.055, 0.13, smoothstep(0.32, 1.05, viewZ)),
    mix(0.34, 1.05, smoothstep(1.8, 28.0, viewZ)),
    cockpitBlend
  );

  float ssRadius = clamp((worldRadius / max(viewZ, 0.08)) * (uProjY * 0.5) * uHalfRes.y, 2.5, 42.0);
  vec2 halfTexel = 1.0 / uHalfRes;

  float baseAngle = ign(gl_FragCoord.xy) * (PI * 0.25);
  float stepJitter = ign(gl_FragCoord.xy + vec2(17.0, 31.0));
  float occ = 0.0;
  float totalWeight = 0.0;

  for (int i = 0; i < 4; i++) {
    float angle = baseAngle + float(i) * (PI * 0.25);
    vec2 dir = vec2(cos(angle), sin(angle));

    for (int side = 0; side < 2; side++) {
      vec2 sDir = side == 0 ? dir : -dir;
      float maxHorizon = 0.0;

      for (int s = 1; s <= 3; s++) {
        float frac = (float(s) - 0.35 + stepJitter * 0.45) / 3.0;
        vec2 sampleUv = vUv + sDir * (frac * ssRadius * halfTexel);
        if (sampleUv.x <= 0.001 || sampleUv.x >= 0.999 || sampleUv.y <= 0.001 || sampleUv.y >= 0.999) continue;

        float sd = texture2D(tDepth, sampleUv).r;
        if (sd >= 0.99995) continue;

        vec3 Q = viewPosFromDepth(sampleUv, sd);
        vec3 V = Q - P;
        float distSq = dot(V, V);
        float maxR = worldRadius * 1.25;
        if (distSq <= 1e-6 || distSq >= maxR * maxR) continue;

        float dist = sqrt(distSq);
        float ndotv = dot(N, V / dist);
        // Smooth radial falloff prevents dark halos around silhouettes.
        float rNorm = dist / maxR;
        float falloff = clamp(1.0 - rNorm * rNorm, 0.0, 1.0);
        float contrib = max(ndotv - 0.14, 0.0) * falloff;
        maxHorizon = max(maxHorizon, contrib);
      }

      occ += maxHorizon;
      totalWeight += 1.0;
    }
  }

  float aoRaw = occ / max(totalWeight, 1.0);
  float strength = mix(1.25, 1.65, cockpitBlend);
  float ao = 1.0 - clamp(aoRaw * strength * distFade, 0.0, 0.68);
  gl_FragColor = vec4(ao, depthEncoded, 0.0, 1.0);
}
`,n6=`
uniform sampler2D tInput;
uniform vec2 uDirection;
uniform vec2 uTexelSize;

varying vec2 vUv;

void main() {
  vec2 center = texture2D(tInput, vUv).rg;
  float ao0 = center.r;
  float z0 = center.g;
  if (z0 >= 0.999) {
    gl_FragColor = vec4(1.0, z0, 0.0, 1.0);
    return;
  }

  float sum = ao0 * 0.26;
  float weightSum = 0.26;
  float zThresh = z0 * 0.022 + 0.0025;

  float weights[3];
  weights[0] = 0.21;
  weights[1] = 0.11;
  weights[2] = 0.05;

  for (int i = 1; i <= 3; i++) {
    vec2 offset = uDirection * uTexelSize * float(i);
    float spW = weights[i - 1];

    vec2 sPos = texture2D(tInput, vUv + offset).rg;
    float wPos = spW * exp(-abs(sPos.g - z0) / zThresh);
    sum += sPos.r * wPos;
    weightSum += wPos;

    vec2 sNeg = texture2D(tInput, vUv - offset).rg;
    float wNeg = spW * exp(-abs(sNeg.g - z0) / zThresh);
    sum += sNeg.r * wNeg;
    weightSum += wNeg;
  }

  gl_FragColor = vec4(sum / max(weightSum, 1e-4), z0, 0.0, 1.0);
}
`,r6=`
uniform sampler2D tDiffuse;
uniform sampler2D tDepth;
uniform sampler2D tAO;
uniform mat4 uProjInv;
uniform mat4 uCamMatrixWorld;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec2 uHalfRes;

varying vec2 vUv;

vec3 viewPosFromDepth(vec2 uv, float d) {
  vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 view = uProjInv * clip;
  return view.xyz / view.w;
}

void main() {
  vec4 base = texture2D(tDiffuse, vUv);
  float d = texture2D(tDepth, vUv).r;
  if (d >= 0.99995) {
    gl_FragColor = base;
    return;
  }

  vec3 viewPos = viewPosFromDepth(vUv, d);
  float viewZ = -viewPos.z;
  float zNorm = clamp(viewZ / 120.0, 0.0, 1.0);

  // Depth-aware bilateral upsample from half-res AO to prevent edge bleeding.
  vec2 halfTexel = 1.0 / uHalfRes;
  vec2 fCoord = vUv * uHalfRes - 0.5;
  vec2 baseCoord = (floor(fCoord) + 0.5) * halfTexel;
  vec2 frac = fract(fCoord);

  float zThresh = zNorm * 0.025 + 0.002;
  float aoSum = 0.0;
  float wSum = 0.0;

  vec2 s00 = texture2D(tAO, baseCoord).rg;
  float w00 = (1.0 - frac.x) * (1.0 - frac.y) * exp(-abs(s00.g - zNorm) / zThresh);
  aoSum += s00.r * w00; wSum += w00;

  vec2 s10 = texture2D(tAO, baseCoord + vec2(halfTexel.x, 0.0)).rg;
  float w10 = frac.x * (1.0 - frac.y) * exp(-abs(s10.g - zNorm) / zThresh);
  aoSum += s10.r * w10; wSum += w10;

  vec2 s01 = texture2D(tAO, baseCoord + vec2(0.0, halfTexel.y)).rg;
  float w01 = (1.0 - frac.x) * frac.y * exp(-abs(s01.g - zNorm) / zThresh);
  aoSum += s01.r * w01; wSum += w01;

  vec2 s11 = texture2D(tAO, baseCoord + halfTexel).rg;
  float w11 = frac.x * frac.y * exp(-abs(s11.g - zNorm) / zThresh);
  aoSum += s11.r * w11; wSum += w11;

  float ao = wSum > 1e-4 ? (aoSum / wSum) : texture2D(tAO, vUv).r;
  ao = clamp(ao, 0.44, 1.0);

  vec3 color = base.rgb;

  // Luminance-aware multi-bounce colored AO: rich cool-tinted contact occlusion
  // without darkening direct sunlit highlights or crushing deep vegetation bases.
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  float directSoften = mix(1.0, 0.54, smoothstep(0.45, 2.1, luma));
  float darkProtect = mix(0.45, 1.0, smoothstep(0.015, 0.085, luma));
  float effAo = mix(1.0, ao, directSoften * darkProtect);
  vec3 coolShadowTint = mix(vec3(0.81, 0.87, 0.96), vec3(1.0), effAo);
  color *= mix(vec3(effAo), coolShadowTint * effAo, 0.42);

  // Aerial perspective & warm solar Mie in-scattering horizon haze.
  vec3 worldPos = (uCamMatrixWorld * vec4(viewPos, 1.0)).xyz;
  vec3 camToWorld = worldPos - uCamPos;
  float dist = length(camToWorld);
  vec3 rayDir = camToWorld / max(dist, 1e-4);

  float distEff = max(dist - 32.0, 0.0);
  float heightScale = mix(1.0, 0.46, smoothstep(5.0, 48.0, worldPos.y));
  float opticalHaze = 1.0 - exp(-distEff * 0.00068 * heightScale);
  // Smooth far-edge sky blend so Hornsherred hills merge seamlessly into the horizon.
  float farBlend = smoothstep(480.0, 1100.0, dist) * 0.78;
  float fogAmt = clamp(max(opticalHaze, farBlend), 0.0, 0.88);

  float sunCos = max(dot(rayDir, uSunDir), 0.0);
  float mie = pow(sunCos, 5.0) * 0.46 + pow(sunCos, 16.0) * 0.28;
  vec3 rayleighMist = vec3(0.56, 0.72, 0.91);
  vec3 mieWarmth = vec3(1.08, 0.89, 0.66);
  vec3 hazeColor = mix(rayleighMist, mieWarmth, clamp(mie, 0.0, 0.72));
  hazeColor *= mix(0.86, 1.12, smoothstep(-0.04, 0.14, rayDir.y));

  color = mix(color, hazeColor, fogAmt);
  gl_FragColor = vec4(color, base.a);
}
`,i6={name:`FilmicGradeCASShader`,uniforms:{tDiffuse:{value:null},uTexelSize:{value:new q(1/1920,1/1080)},uSharpness:{value:.36},uSunScreen:{value:new q(.5,.5)},uSunAlign:{value:0},uAspect:{value:16/9}},vertexShader:e6,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uTexelSize;
    uniform float uSharpness;
    uniform vec2 uSunScreen;
    uniform float uSunAlign;
    uniform float uAspect;

    varying vec2 vUv;

    void main() {
      vec4 centerSample = texture2D(tDiffuse, vUv);
      vec3 cC = max(centerSample.rgb, vec3(0.0));
      vec3 cN = max(texture2D(tDiffuse, vUv + vec2(0.0, uTexelSize.y)).rgb, vec3(0.0));
      vec3 cS = max(texture2D(tDiffuse, vUv - vec2(0.0, uTexelSize.y)).rgb, vec3(0.0));
      vec3 cE = max(texture2D(tDiffuse, vUv + vec2(uTexelSize.x, 0.0)).rgb, vec3(0.0));
      vec3 cW = max(texture2D(tDiffuse, vUv - vec2(uTexelSize.x, 0.0)).rgb, vec3(0.0));

      // Perceptual-space CAS avoids HDR ringing on high-contrast rooflines & foliage.
      vec3 pC = sqrt(cC);
      vec3 pN = sqrt(cN);
      vec3 pS = sqrt(cS);
      vec3 pE = sqrt(cE);
      vec3 pW = sqrt(cW);

      vec3 mn = min(pC, min(min(pN, pS), min(pE, pW)));
      vec3 mx = max(pC, max(max(pN, pS), max(pE, pW)));
      float mnL = dot(mn, vec3(0.2126, 0.7152, 0.0722));
      float mxL = dot(mx, vec3(0.2126, 0.7152, 0.0722));

      float amp = sqrt(clamp(min(mnL, max(1.6 - mxL, 0.0)) / max(mxL, 1e-4), 0.0, 1.0));
      float w = -amp * (uSharpness * 0.16);
      vec3 pSharp = clamp((pC + (pN + pS + pE + pW) * w) / (1.0 + 4.0 * w), mn * 0.92, mx * 1.06);
      vec3 color = pSharp * pSharp;

      // Subtle atmospheric directional sun-glare veil when facing the sun azimuth.
      if (uSunAlign > 0.001) {
        vec2 delta = (vUv - uSunScreen) * vec2(uAspect, 1.0);
        float d = length(delta);
        float veil = exp(-d * 2.4) * 0.048 + exp(-d * 6.8) * 0.036;
        color += vec3(1.0, 0.89, 0.68) * veil * uSunAlign;
      }

      // Nordic summer daylight color grade: cool sky-filled shadows, warm golden sunlit highlights.
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      float shadowMask = 1.0 - smoothstep(0.02, 0.28, luma);
      float highlightMask = smoothstep(0.30, 1.30, luma);
      color *= mix(vec3(1.0), vec3(0.955, 0.99, 1.055), shadowMask * 0.65);
      color *= mix(vec3(1.0), vec3(1.04, 1.012, 0.962), highlightMask * 0.65);

      // Gentle vibrance (lifts muted tones without over-saturating grass or red brick).
      float mxC = max(color.r, max(color.g, color.b));
      float mnC = min(color.r, min(color.g, color.b));
      float sat = (mxC - mnC) / max(mxC, 1e-4);
      float l2 = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(vec3(l2), color, 1.0 + 0.06 * (1.0 - sat));

      // Subtle micro-contrast around 18% middle grey.
      color = max(color, vec3(0.0));
      color = pow(color / 0.18, vec3(1.032)) * 0.18;

      // Optical lens vignette baked into WebGL (replaces CSS radial overlay).
      vec2 vp = (vUv - vec2(0.5, 0.48)) * vec2(1.12, 1.0);
      float vignette = 1.0 - smoothstep(0.38, 1.08, length(vp)) * 0.14;
      color *= vignette;

      gl_FragColor = vec4(color, centerSample.a);
    }
  `},a6=class extends m3{camera;sunDir;aoTargetA;aoTargetB;gtaoMat;blurMat;compMat;fsQuad;fullWidth;fullHeight;halfWidth;halfHeight;constructor(e,t,n,r){super(),this.camera=e,this.sunDir=t.clone().normalize(),this.fullWidth=Math.max(2,Math.floor(n)),this.fullHeight=Math.max(2,Math.floor(r)),this.halfWidth=Math.max(2,Math.floor(this.fullWidth/2)),this.halfHeight=Math.max(2,Math.floor(this.fullHeight/2)),this.needsSwap=!0;let i={type:_,minFilter:s,magFilter:s,depthBuffer:!1,stencilBuffer:!1};this.aoTargetA=new er(this.halfWidth,this.halfHeight,i),this.aoTargetB=new er(this.halfWidth,this.halfHeight,i),this.gtaoMat=new gf({vertexShader:e6,fragmentShader:t6,uniforms:{tDepth:{value:null},uProjInv:{value:new rr},uHalfRes:{value:new q(this.halfWidth,this.halfHeight)},uFullRes:{value:new q(this.fullWidth,this.fullHeight)},uProjY:{value:1}},depthTest:!1,depthWrite:!1}),this.blurMat=new gf({vertexShader:e6,fragmentShader:n6,uniforms:{tInput:{value:null},uDirection:{value:new q(1,0)},uTexelSize:{value:new q(1/this.halfWidth,1/this.halfHeight)}},depthTest:!1,depthWrite:!1}),this.compMat=new gf({vertexShader:e6,fragmentShader:r6,uniforms:{tDiffuse:{value:null},tDepth:{value:null},tAO:{value:null},uProjInv:{value:new rr},uCamMatrixWorld:{value:new rr},uCamPos:{value:new J},uSunDir:{value:this.sunDir},uHalfRes:{value:new q(this.halfWidth,this.halfHeight)}},depthTest:!1,depthWrite:!1}),this.fsQuad=new _3(this.gtaoMat)}setSize(e,t){this.fullWidth=Math.max(2,Math.floor(e)),this.fullHeight=Math.max(2,Math.floor(t)),this.halfWidth=Math.max(2,Math.floor(this.fullWidth/2)),this.halfHeight=Math.max(2,Math.floor(this.fullHeight/2)),this.aoTargetA.setSize(this.halfWidth,this.halfHeight),this.aoTargetB.setSize(this.halfWidth,this.halfHeight),this.gtaoMat.uniforms.uHalfRes.value.set(this.halfWidth,this.halfHeight),this.gtaoMat.uniforms.uFullRes.value.set(this.fullWidth,this.fullHeight),this.blurMat.uniforms.uTexelSize.value.set(1/this.halfWidth,1/this.halfHeight),this.compMat.uniforms.uHalfRes.value.set(this.halfWidth,this.halfHeight)}render(e,t,n){let r=n.depthTexture;if(!r)return;this.camera.updateMatrixWorld();let i=this.camera.projectionMatrixInverse;this.gtaoMat.uniforms.tDepth.value=r,this.gtaoMat.uniforms.uProjInv.value.copy(i),this.gtaoMat.uniforms.uProjY.value=this.camera.projectionMatrix.elements[5],this.fsQuad.material=this.gtaoMat,e.setRenderTarget(this.aoTargetA),this.fsQuad.render(e),this.fsQuad.material=this.blurMat,this.blurMat.uniforms.tInput.value=this.aoTargetA.texture,this.blurMat.uniforms.uDirection.value.set(1,0),e.setRenderTarget(this.aoTargetB),this.fsQuad.render(e),this.blurMat.uniforms.tInput.value=this.aoTargetB.texture,this.blurMat.uniforms.uDirection.value.set(0,1),e.setRenderTarget(this.aoTargetA),this.fsQuad.render(e),this.compMat.uniforms.tDiffuse.value=n.texture,this.compMat.uniforms.tDepth.value=r,this.compMat.uniforms.tAO.value=this.aoTargetA.texture,this.compMat.uniforms.uProjInv.value.copy(i),this.compMat.uniforms.uCamMatrixWorld.value.copy(this.camera.matrixWorld),this.compMat.uniforms.uCamPos.value.copy(this.camera.position),this.fsQuad.material=this.compMat,e.setRenderTarget(this.renderToScreen?null:t),this.fsQuad.render(e)}dispose(){this.aoTargetA.dispose(),this.aoTargetB.dispose(),this.gtaoMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.fsQuad.dispose()}};function o6(e,t,n){return e.some(e=>{let r=!1;for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i];o>n!=c>n&&t<a+(s-a)*(n-o)/(c-o)&&(r=!r)}return r})}var s6=[[[-100.3,125.35],[-100.43,122.78],[-99.41,121.84],[-98.25,121.07],[-96.49,120.23],[-95.53,119.92],[-94.56,119.71],[-93.11,119.66],[-91.76,119.92],[-90.44,120.38],[-88.84,121.2],[-87.73,121.99],[-83.9,125.4],[-84.4,126.6],[-100.3,125.35]]];function c6(e,t,n,r){let i=[];if(!e.length)return i;let[a,o]=e[e.length-1],s=t*a+n*o-r;for(let[c,l]of e){let e=t*c+n*l-r;if(s*e<0){let t=s/(s-e);i.push([a+t*(c-a),o+t*(l-o)])}e<=0&&i.push([c,l]),a=c,o=l,s=e}return i}function l6(e,t,n,r,i,a=[]){let o=[],s=[],c=[],l=[],u=new Map,d=new J;function f(e,n,a,f){if(e.length<3)return;let p=t(n,a),m=(t(n+f,a)-p)/f,h=(t(n,a+f)-p)/f,g=e.map(([e,l])=>{let f=Math.fround(e),g=Math.fround(l),_=f+`,`+g,v=u.get(_);if(v!==void 0)return v;let y=o.length/3;return o.push(f,p+m*(f-n)+h*(g-a)+r,g),c.push(f/i,g/i),d.set(t(f-5,g)-t(f+5,g),10,t(f,g-5)-t(f,g+5)).normalize(),s.push(d.x,d.y,d.z),u.set(_,y),y});for(let e=2;e<g.length;e++){let t=g[0]*3,n=g[e-1]*3,r=g[e]*3;(o[n+2]-o[t+2])*(o[r]-o[t])-(o[n]-o[t])*(o[r+2]-o[t+2])>0&&l.push(g[0],g[e-1],g[e])}}function p(e){let t=e=>Math.max(-1200,Math.floor(Math.min(...e)/5)*5),n=e.map(e=>e[1]),r=Math.min(1200,Math.max(...n));for(let i=t(n);i<r;i+=5){let n=c6(c6(e,0,-1,-i),0,1,i+5),r=n.map(e=>e[0]),a=Math.min(1200,Math.max(...r));for(let e=t(r);e<a;e+=5){let t=c6(c6(n,-1,0,-e),1,0,e+5),r=e+i+5;f(c6(t,1,1,r),e,i,5),f(c6(t,-1,-1,-r),e+5,i+5,-5)}}}for(let e of a){let t=e.slice(0,-1).map(([e,t])=>new q(e,t));for(let[n,r,i]of Td.triangulateShape(t,[]))p([e[n],e[i],e[r]])}let m=Array.from({length:16},(e,t)=>{let n=-t*Math.PI/8;return[Math.cos(n),Math.sin(n)]});for(let{points:t,width:r}of e){let e=r/2+n;t.forEach(([n,r],i)=>{if(p(m.map(([t,i])=>[n+e*t,r+e*i])),!i)return;let[a,o]=t[i-1],s=Math.hypot(n-a,r-o);if(!s)return;let c=e*(r-o)/s,l=-e*(n-a)/s;p([[a+c,o+l],[a-c,o-l],[n-c,r-l],[n+c,r+l]])})}let h=new po;return h.setAttribute(`position`,new Y(o,3)),h.setAttribute(`normal`,new Y(s,3)),h.setAttribute(`uv`,new Y(c,2)),h.setIndex(l),h}var u6=new URLSearchParams(location.search).get(`touch`),d6=u6===`1`||u6!==`0`&&matchMedia(`(pointer: coarse)`).matches;function f6(e){return document.body.classList.contains(`rotated`)?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY]}function p6(e,t){let n=e.querySelector(`.stick`),r=n.querySelector(`.knob`),i=null,a=0,o=0,s=0;function c(){i=null,s=0,e.classList.remove(`held`),n.style.left=n.style.top=n.style.bottom=``,n.style.right=``,r.style.transform=``}e.addEventListener(`pointerdown`,t=>{i===null&&(t.preventDefault(),i=t.pointerId,e.setPointerCapture(t.pointerId),[a,o]=f6(t),e.classList.add(`held`),n.style.left=a-e.offsetLeft-n.offsetWidth/2+`px`,n.style.top=o-e.offsetTop-n.offsetHeight/2+`px`,n.style.right=n.style.bottom=`auto`)}),e.addEventListener(`pointermove`,function(e){if(e.pointerId!==i)return;let[n,c]=f6(e),l=t===`x`?n-a:c-o,u=t===`x`?a:o,d=t===`x`?document.body.clientWidth:document.body.clientHeight,f=l<0?u:d-u,p=Math.max(24,Math.min(56,f-8)),m=Math.max(-p,Math.min(p,l));r.style.transform=t===`x`?`translate(${m}px, 0)`:`translate(0, ${m}px)`,s=function(e){let t=Math.abs(e);return t<=.12?0:Math.sign(e)*Math.min(1,(t-.12)/.88)}((t===`x`?m:-m)/p)});let l=e=>{e.pointerId===i&&c()};return e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),e.addEventListener(`lostpointercapture`,l),{release:c,read:()=>s}}var m6=-1/0;async function h6(){if(document.fullscreenEnabled&&!document.fullscreenElement)try{await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock?.(`landscape`)}catch{}}function g6(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}function _6(e,t,n=1,r=1){let i=new yl(e);return i.wrapS=i.wrapT=gi,i.repeat.set(n,r),i.colorSpace=t?at:``,i.anisotropy=4,i.needsUpdate=!0,i}function v6(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=t;let i=r.getContext(`2d`),a=i.createImageData(t,t),o=a.data;for(let r=0;r<t;r++){let i=(r-1+t)%t,a=(r+1)%t;for(let s=0;s<t;s++){let c=(s-1+t)%t,l=(s+1)%t,u=(e[r*t+l]-e[r*t+c])*n,d=(e[i*t+s]-e[a*t+s])*n,f=1/Math.hypot(-u,-d,1),p=(r*t+s)*4;o[p]=Math.round((-u*f*.5+.5)*255),o[p+1]=Math.round((-d*f*.5+.5)*255),o[p+2]=Math.round((f*.5+.5)*255),o[p+3]=255}}return i.putImageData(a,0,0),r}var y6=Math.PI*2,b6=[[-18.25,141.55],[-89,109],[-248,722],[92,731]],x6=new J(.554,.743,.375).normalize(),S6={value:0},C6={value:x6};function w6(e,t,n=e){let r=document.createElement(`canvas`);r.width=r.height=e;let i=r.getContext(`2d`);if(n!==e){let t=e/n;i.scale(t,t)}return t(i),r}function T6(e,t=!0,n=4){let r=new yl(e);return r.colorSpace=t?at:``,r.anisotropy=n,r}function E6(e,t){let n=e.getContext(`2d`),r=e.width,i=e.height,a=n.getImageData(0,0,r,i),o=a.data,[s,c,l]=t,u=r*4;for(let e=0;e<i;e++){let t=e*u;for(let n=0;n<r;n++){let a=t+n*4;if(o[a+3]>24)continue;let d=0,f=0,p=0,m=0;n>0&&o[a-1]>24&&(d+=o[a-4],f+=o[a-3],p+=o[a-2],m++),n+1<r&&o[a+7]>24&&(d+=o[a+4],f+=o[a+5],p+=o[a+6],m++),e>0&&o[a-u+3]>24&&(d+=o[a-u],f+=o[a-u+1],p+=o[a-u+2],m++),e+1<i&&o[a+u+3]>24&&(d+=o[a+u],f+=o[a+u+1],p+=o[a+u+2],m++),m>0?(o[a]=d/m|0,o[a+1]=f/m|0,o[a+2]=p/m|0):(o[a]=s,o[a+1]=c,o[a+2]=l)}}n.putImageData(a,0,0)}function eb(e,t,n=e.width,r=!0){let i=e;n!==e.width&&(i=document.createElement(`canvas`),i.width=i.height=n,i.getContext(`2d`).drawImage(e,0,0,n,n));let a=n,o=i.getContext(`2d`).getImageData(0,0,a,a).data,s=new Float32Array(a*a);for(let e=0;e<a*a;e++){let t=e*4,n=o[t+3]/255;s[e]=(o[t]*.299+o[t+1]*.587+o[t+2]*.114)/255*n}let c=document.createElement(`canvas`);c.width=c.height=a;let l=c.getContext(`2d`),u=l.createImageData(a,a),d=u.data,f=(e,t)=>{let n=r?(e%a+a)%a:Math.max(0,Math.min(a-1,e)),i=r?(t%a+a)%a:Math.max(0,Math.min(a-1,t));return s[i*a+n]};for(let e=0;e<a;e++)for(let n=0;n<a;n++){let r=(f(n+1,e)-f(n-1,e))*t,i=(f(n,e+1)-f(n,e-1))*t,o=-r,s=1/Math.hypot(o,i,1),c=(e*a+n)*4;d[c]=Math.round((o*s*.5+.5)*255),d[c+1]=Math.round((i*s*.5+.5)*255),d[c+2]=Math.round((s*.5+.5)*255),d[c+3]=255}l.putImageData(u,0,0);let p=T6(c,!1,4);return r&&(p.wrapS=p.wrapT=gi),p}function tb(e,t){return T6(w6(e,t),!0,4)}function nb(e,t){let n={value:t.windAmp},r={value:t.windFreq},i={value:t.anchorMode},a={value:t.heightScale??1},o={value:new pi(t.translucencyColor??9224736)},s={value:t.translucencyStrength??.36},c={value:t.wrapDiffuse??.45},l={value:t.gradientBottom??.78},u={value:t.gradientTop??1.12},d=t.instancedTileUv!==void 0,f={value:t.instancedTileUv??1};return e.customProgramCacheKey=()=>d?`skuldelev-foliage-pbr-tileuv-v4`:`skuldelev-foliage-pbr-v3`,e.onBeforeCompile=e=>{e.uniforms.uWindTime=S6,e.uniforms.uSunDir=C6,e.uniforms.uWindAmp=n,e.uniforms.uWindFreq=r,e.uniforms.uWindAnchorMode=i,e.uniforms.uHeightScale=a,e.uniforms.uTranslucencyColor=o,e.uniforms.uTranslucencyStrength=s,e.uniforms.uWrapDiffuse=c,e.uniforms.uGradientBottom=l,e.uniforms.uGradientTop=u,d&&(e.uniforms.uTileUvScale=f);let t=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWindTime;
uniform float uWindAmp;
uniform float uWindFreq;
uniform float uWindAnchorMode;
uniform float uHeightScale;
${d?`attribute vec2 aTileUv;
uniform float uTileUvScale;`:``}
varying vec3 vFolWorldPos;
varying float vFolHeight;`);d&&(t=t.replace(`#include <uv_vertex>`,`#include <uv_vertex>
#ifdef USE_MAP
  vMapUv = vMapUv * uTileUvScale + aTileUv;
#endif
#ifdef USE_NORMALMAP
  vNormalMapUv = vNormalMapUv * uTileUvScale + aTileUv;
#endif`)),e.vertexShader=t.replace(`#include <project_vertex>`,`vec4 folWorldPos = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  folWorldPos = batchingMatrix * folWorldPos;
#endif
#ifdef USE_INSTANCING
  folWorldPos = instanceMatrix * folWorldPos;
#endif
folWorldPos = modelMatrix * folWorldPos;

float folAnchor = 0.0;
float folHeightVal = 0.75;
if ( uWindAnchorMode < 0.5 ) {
  folAnchor = clamp( position.y / max( uHeightScale, 0.01 ), 0.0, 1.0 );
  folHeightVal = folAnchor;
} else if ( uWindAnchorMode < 1.5 ) {
  folAnchor = clamp( length( position.xyz ) * 1.1 + 0.22, 0.0, 1.0 );
  folHeightVal = clamp( position.y * 0.85 + 0.54, 0.0, 1.0 );
} else if ( uWindAnchorMode < 2.5 ) {
  #ifdef USE_UV
    folAnchor = clamp( ( fract( uv.y * 4.0 ) - 0.014 ) / 0.972, 0.0, 1.0 );
  #else
    folAnchor = 0.5;
  #endif
  folHeightVal = folAnchor;
} else {
  folAnchor = 0.0;
  folHeightVal = 0.78;
}

if ( uWindAmp > 0.0001 && folAnchor > 0.0001 ) {
  float folWeight = folAnchor * folAnchor;
  float gustPhase = uWindTime * uWindFreq + folWorldPos.x * 0.13 + folWorldPos.z * 0.10;
  float crossPhase = uWindTime * ( uWindFreq * 1.57 ) + folWorldPos.x * 0.36 - folWorldPos.z * 0.29;
  float flutterPhase = uWindTime * ( uWindFreq * 3.15 ) + folWorldPos.x * 1.65 + folWorldPos.y * 2.1 + folWorldPos.z * 1.45;
  float swayX = ( sin( gustPhase ) * 0.64 + cos( crossPhase ) * 0.27 + sin( flutterPhase ) * 0.09 ) * uWindAmp * folWeight;
  float swayZ = ( cos( gustPhase * 0.86 + 0.7 ) * 0.56 + sin( crossPhase * 1.13 ) * 0.31 + cos( flutterPhase ) * 0.13 ) * uWindAmp * folWeight;
  folWorldPos.x += swayX;
  folWorldPos.z += swayZ;
  folWorldPos.y -= ( swayX * swayX + swayZ * swayZ ) * 0.35;
}
vFolWorldPos = folWorldPos.xyz;
vFolHeight = folHeightVal;

vec4 mvPosition = viewMatrix * folWorldPos;
gl_Position = projectionMatrix * mvPosition;`).replace(`#include <worldpos_vertex>`,`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
  vec4 worldPosition = folWorldPos;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uSunDir;
uniform vec3 uTranslucencyColor;
uniform float uTranslucencyStrength;
uniform float uWrapDiffuse;
uniform float uGradientBottom;
uniform float uGradientTop;
varying vec3 vFolWorldPos;
varying float vFolHeight;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix( uGradientBottom, uGradientTop, clamp( vFolHeight, 0.0, 1.0 ) );`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
// Preserve authored upward/outward volumetric foliage normals on backfaces
// instead of flipping them straight down into the ground (prevents black cards).
#ifdef DOUBLE_SIDED
  if ( !gl_FrontFacing ) {
    normal = -normal;
    nonPerturbedNormal = -nonPerturbedNormal;
  }
#endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
vec3 folViewDir = normalize( cameraPosition - vFolWorldPos );
float folBack = pow( clamp( dot( -folViewDir, uSunDir ), 0.0, 1.0 ), 2.6 );
vec3 folSunView = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz );
float folWrap = clamp( ( dot( normal, folSunView ) + 0.68 ) / 1.68, 0.0, 1.0 );
float folTip = mix( 0.56, 1.14, clamp( vFolHeight, 0.0, 1.0 ) );
// Warm saturated chlorophyll transmission (never desaturates sunlit foliage toward white)
vec3 folSss = diffuseColor.rgb * uTranslucencyColor * ( folBack * 0.85 + folWrap * uWrapDiffuse + 0.11 ) * uTranslucencyStrength * folTip;
reflectedLight.directDiffuse += folSss;`)},e}function rb(e,t){return e?[Math.min(e[0],t[0]),Math.max(e[1],t[1]),Math.min(e[2],t[2]),Math.max(e[3],t[3])]:[t[0],t[1],t[2],t[3]]}var ib=class{cellSize;buckets=new Map;constructor(e){this.cellSize=e}add(e,t,n,r,i,a){let o=i??(this.cellSize>0?`${Math.floor(e/this.cellSize)},${Math.floor(t/this.cellSize)}`:`0`),s=this.buckets.get(o);s?(e<s.minX&&(s.minX=e),e>s.maxX&&(s.maxX=e),t<s.minZ&&(s.minZ=t),t>s.maxZ&&(s.maxZ=t)):(s={m:[],c:[],t:[],minX:e,maxX:e,minZ:t,maxZ:t},this.buckets.set(o,s));let c=n.elements;for(let e=0;e<16;e++)s.m.push(c[e]);r&&s.c.push(r.r,r.g,r.b),a&&s.t.push(a[0],a[1])}buildMap(e,t,n,r){let i=new Map,a=new rr,o=new pi;for(let[s,{m:c,c:l,t:u,minX:d,maxX:f,minZ:p,maxZ:m}]of this.buckets){let h=c.length/16,g=u.length?t.clone():t;u.length&&g.setAttribute(`aTileUv`,new lc(new Float32Array(u),2));let _=new _c(g,n,h);for(let e=0;e<h;e++)a.fromArray(c,e*16),_.setMatrixAt(e,a),l.length&&(o.setRGB(l[e*3],l[e*3+1],l[e*3+2]),_.setColorAt(e,o));_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),_.computeBoundingBox(),_.computeBoundingSphere(),r&&r(_),e.add(_),i.set(s,{mesh:_,bounds:[d,f,p,m]})}return this.buckets.clear(),i}build(e,t,n,r){this.buildMap(e,t,n,r)}};function ab(e,t,n,r){return e.some(({a:e,b:i,dx:a,dz:o,length:s,margin:c})=>{let l=K.clamp(((t-e)*a+(n-i)*o)/(s||1),0,1);return(t-e-l*a)**2+(n-i-l*o)**2<(c+r)**2})}function ob(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s||1e-9)+o&&(r=!r)}return r}function sb(e,t,n,r,i,a,o,s){e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=o,e.beginPath(),e.moveTo(-i*.48,0),e.bezierCurveTo(-i*.16,-a,i*.28,-a*.85,i*.56,0),e.bezierCurveTo(i*.28,a*.85,-i*.16,a,-i*.48,0),e.fill(),e.strokeStyle=s,e.lineWidth=Math.max(.8,a*.13),e.beginPath(),e.moveTo(-i*.42,0),e.lineTo(i*.44,0);for(let t=-.18;t<=.22;t+=.19)e.moveTo(i*t,0),e.lineTo(i*(t+.16),-a*.55),e.moveTo(i*t,0),e.lineTo(i*(t+.16),a*.55);e.stroke(),e.restore()}function cb(e,t,n,r,i,a,o,s){e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=o,e.beginPath(),e.moveTo(-i*.5,0),e.quadraticCurveTo(-i*.34,-a*.65,-i*.18,-a*.35),e.quadraticCurveTo(-i*.04,-a*1.05,i*.12,-a*.55),e.quadraticCurveTo(i*.28,-a*.95,i*.4,-a*.38),e.quadraticCurveTo(i*.58,-a*.22,i*.58,0),e.quadraticCurveTo(i*.58,a*.22,i*.4,a*.38),e.quadraticCurveTo(i*.28,a*.95,i*.12,a*.55),e.quadraticCurveTo(-i*.04,a*1.05,-i*.18,a*.35),e.quadraticCurveTo(-i*.34,a*.65,-i*.5,0),e.fill(),e.strokeStyle=s,e.lineWidth=Math.max(.8,a*.12),e.beginPath(),e.moveTo(-i*.44,0),e.lineTo(i*.46,0),e.stroke(),e.restore()}function lb(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=o,e.beginPath(),e.moveTo(-i*.45,0),e.quadraticCurveTo(-i*.2,-a*.95,i*.08,-a*.48),e.lineTo(i*.58,0),e.lineTo(i*.08,a*.48),e.quadraticCurveTo(-i*.2,a*.95,-i*.45,0),e.fill(),e.strokeStyle=`rgba(218,238,118,0.28)`,e.lineWidth=Math.max(.7,a*.12),e.beginPath(),e.moveTo(-i*.38,0),e.lineTo(i*.46,0),e.stroke(),e.restore()}function ub(e,t){let n=w6(256,n=>{if(n.fillStyle=`#808080`,n.fillRect(0,0,512,512),t){for(let t=0;t<260;t++){let t=e()*512,r=e()*512,i=14+e()*58;n.strokeStyle=e()<.6?`rgba(42,42,42,${.25+e()*.4})`:`rgba(210,210,210,${.2+e()*.25})`,n.lineWidth=1.4+e()*2.8,n.beginPath(),n.moveTo(t,r),n.lineTo(t+i,r+(e()-.5)*3),n.stroke()}for(let t=0;t<120;t++){let t=e()*512,r=390+e()*122;n.strokeStyle=`rgba(18,18,18,${.4+e()*.45})`,n.lineWidth=2.8+e()*6,n.beginPath(),n.moveTo(t,r),n.lineTo(t+(e()-.5)*10,r+25+e()*55),n.stroke()}}else for(let t=0;t<420;t++){let t=e()*512,r=e()*560-48,i=36+e()*130,a=1.6+e()*5.2;n.strokeStyle=e()<.56?`rgba(26,26,26,${.22+e()*.45})`:`rgba(218,218,218,${.18+e()*.35})`,n.lineWidth=a,n.beginPath(),n.moveTo(t,r),n.quadraticCurveTo(t+(e()-.5)*14,r+i*.5,t+(e()-.5)*12,r+i),n.stroke()}},512),r=T6(w6(256,n=>{if(t){let t=n.createLinearGradient(0,0,0,512);t.addColorStop(0,`#e6e2d6`),t.addColorStop(.72,`#dad4c5`),t.addColorStop(.86,`#857c70`),t.addColorStop(1,`#35302a`),n.fillStyle=t,n.fillRect(0,0,512,512);for(let t=0;t<180;t++)n.fillStyle=`rgba(182,166,142,${.06+e()*.1})`,n.fillRect(e()*512,e()*420,20+e()*80,4+e()*14);for(let t=0;t<320;t++){let t=e()*512,r=e()*440,i=10+e()*48;n.strokeStyle=`rgba(38,34,30,${.48+e()*.42})`,n.lineWidth=1.2+e()*2.4,n.beginPath(),n.moveTo(t,r),n.lineTo(t+i,r+(e()-.5)*2.5),n.stroke()}for(let t=0;t<30;t++){let t=e()*512,r=120+e()*340;n.fillStyle=`rgba(36,31,27,0.82)`,n.beginPath(),n.ellipse(t,r,8+e()*16,4+e()*8,(e()-.5)*.2,0,y6),n.fill()}for(let t=0;t<140;t++){let t=e()*512,r=395+e()*117;n.strokeStyle=`rgba(26,23,20,${.55+e()*.4})`,n.lineWidth=2.2+e()*5.5,n.beginPath(),n.moveTo(t,r),n.lineTo(t+(e()-.5)*12,r+25+e()*60),n.stroke()}}else{n.fillStyle=`#625345`,n.fillRect(0,0,512,512);for(let t=0;t<950;t++){let t=e()*512,r=e()*560-48,i=26+e()*115,a=e();n.strokeStyle=a<.48?`rgba(38,29,22,${.25+e()*.45})`:a<.86?`rgba(138,124,108,${.18+e()*.34})`:`rgba(98,108,74,${.16+e()*.24})`,n.lineWidth=1.2+e()*4.5,n.beginPath(),n.moveTo(t,r),n.quadraticCurveTo(t+(e()-.5)*12,r+i*.5,t+(e()-.5)*10,r+i),n.stroke()}let t=n.createLinearGradient(0,360,0,512);t.addColorStop(0,`rgba(44,54,28,0)`),t.addColorStop(1,`rgba(38,44,24,0.42)`),n.fillStyle=t,n.fillRect(0,360,512,152)}},512),!0,8);return r.wrapS=r.wrapT=gi,{map:r,normalMap:eb(n,t?2.4:3.4,256,!0)}}function db(e,t,n,r){let i=[],a=[],o=[],s=[];for(let c=0;c<e;c++){let l=c*Math.PI/e,u=Math.cos(l),d=Math.sin(l),f=i.length/3;for(let[e,s]of[[0,0],[1,0],[1,1],[0,1]]){let l=(e-.5)*t,f=r+s*n,p=s*.06*t*(c%2?1:-1),m=l*u-p*d,h=l*d+p*u;i.push(m,f,h);let g=m*.25,_=h*.25,v=1/Math.hypot(g,.94,_);a.push(g*v,.94*v,_*v),o.push(e,s)}s.push(f,f+1,f+2,f,f+2,f+3)}let c=new po;return c.setAttribute(`position`,new Y(i,3)),c.setAttribute(`normal`,new Y(a,3)),c.setAttribute(`uv`,new Y(o,2)),c.setIndex(s),c}var fb=[[0,.5],[.5,.5],[0,0],[.5,0]];function pb(e,t,n,r){(function(e,t,n,r){if(!t.fields?.length)return;let i=3921,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=2048,s=o/2400,c=[0xc4b258,0xb5a84c,0x9ca250,0xc4a454,9608008],l=w6(o,e=>{e.fillStyle=`black`,e.fillRect(0,0,o,o),e.scale(s,s),e.translate(1200,1200);function n(t){e.beginPath();for(let[n,r]of t)e.lineTo(n,r)}for(let r of t.fields)n(r),e.fillStyle=`rgb(${32+Math.floor(a()*c.length)*44},255,0)`,e.fill();e.fillStyle=e.strokeStyle=`black`,e.lineJoin=e.lineCap=`round`;for(let{points:r,width:i}of t.roads)n(r),e.lineWidth=i+3.4,e.stroke();for(let r of t.junctions??[])n(r),e.fill(),e.lineWidth=3.4,e.stroke()}),u=T6(l,!1,4);u.channel=1;let d=l.getContext(`2d`).getImageData(0,0,o,o).data;function f(e,t){if(Math.abs(e)>=1200||Math.abs(t)>=1200)return-1;let n=4*(Math.floor((t+1200)*s)*o+Math.floor((e+1200)*s));return d[n+1]>230?Math.round((d[n]-32)/44):-1}let p=w6(256,e=>{e.fillStyle=`#d8d1a6`,e.fillRect(0,0,512,512);for(let t=0;t<512;t+=4)e.fillStyle=`rgba(104,88,38,${.06+a()*.13})`,e.fillRect(t,0,1.6+a()*1.1,512);for(let t of[222,272])e.fillStyle=`rgba(96,80,44,0.38)`,e.fillRect(t,0,9,512),e.fillStyle=`rgba(250,240,185,0.22)`,e.fillRect(t-3,0,3,512),e.fillRect(t+9,0,3,512);for(let t=0;t<14e3;t++){let t=a();e.fillStyle=t<.36?`rgba(116,98,44,0.26)`:t<.78?`rgba(246,232,166,0.55)`:`rgba(174,172,92,0.38)`,e.fillRect(a()*512,a()*512,1.8+a()*2,2.2+a()*4.2)}},512),m=T6(p,!0,8);m.wrapS=m.wrapT=gi;let h=eb(p,1.8,256,!0),g=new af(2400,2400,240,240).rotateX(-Math.PI/2),_=g.attributes.position,v=new pi,y=new pi(0x9e9558),b=new Float32Array(_.count*3);g.setAttribute(`uv1`,g.attributes.uv.clone());let x=new Uint8Array(_.count);for(let e=0;e<_.count;e++){let t=_.getX(e),r=_.getZ(e),i=f(t,r);x[e]=Number(i>=0);let o=0;if(i>=0)for(let[e,n]of[[-6,0],[6,0],[0,-6],[0,6],[-11,-11],[11,11]])f(t+e,r+n)>=0&&o++;let s=o/6,l=.92+.08*Math.sin(t*.14+r*.035)+.08*Math.cos(t*.052-r*.088)+a()*.1;v.setHex(i<0?9733708:c[i]).multiplyScalar(l),i>=0&&s<1&&v.lerp(y,(1-s)*.22),v.toArray(b,e*3),_.setY(e,n(t,r)+K.lerp(.014,.38*l,s*s)),g.attributes.uv.setXY(e,(t*.946+r*.324)/19,(r*.946-t*.324)/19)}let S=g.index.array,C=[];for(let e=0;e<S.length;e+=3){let t=S[e],n=S[e+1],r=S[e+2];(x[t]||x[n]||x[r])&&C.push(t,n,r)}g.setIndex(C),g.setAttribute(`color`,new Ca(b,3)),g.computeVertexNormals();let w=new X(g,nb(new Z({map:m,normalMap:h,normalScale:new q(.55,.55),roughness:.88,metalness:0,envMapIntensity:.2,alphaMap:u,alphaTest:.48,vertexColors:!0}),{windAmp:0,windFreq:1,anchorMode:3,translucencyColor:0xd4b632,translucencyStrength:.28,wrapDiffuse:.4,gradientBottom:1,gradientTop:1}));w.receiveShadow=!0,e.add(w);let T=w6(256,e=>{for(let t=0;t<165;t++){let t=16+a()*480,n=52+a()*150,r=(a()-.35)*68,i=t+r;if(e.strokeStyle=a()<.38?`hsl(${66+a()*14} 38% ${48+a()*14}%)`:`hsl(${46+a()*12} 46% ${56+a()*14}%)`,e.lineWidth=3+a()*2.4,e.beginPath(),e.moveTo(t,512),e.quadraticCurveTo(t-r*.25,(n+512)*.52,i,n),e.stroke(),a()<.72){let n=220+a()*200,i=a()<.5?-1:1;e.strokeStyle=`hsl(${60+a()*18} 40% ${48+a()*14}%)`,e.lineWidth=3.2+a()*2,e.beginPath(),e.moveTo(t+r*.25,n),e.quadraticCurveTo(t+i*(22+a()*22),n-34,t+i*(42+a()*30),n+14),e.stroke()}let o=Math.atan2(r,512-n)+(a()-.4)*.36;e.save(),e.translate(i,n),e.rotate(o),e.strokeStyle=`rgba(244,228,154,0.62)`,e.lineWidth=1.2;for(let t=-2;t<=2;t++)e.beginPath(),e.moveTo(t*1.4,-10),e.lineTo(t*3.6,-32-a()*14),e.stroke();for(let t=0;t<6;t++){let n=-15+t*6.2;e.fillStyle=t<2?`#ebd782`:a()<.5?`#dcc36c`:`#c6ad58`,e.beginPath(),e.ellipse(-2.4,n,3.1,4.4,-.32,0,y6),e.ellipse(2.4,n+1.4,3.1,4.4,.32,0,y6),e.fill()}e.restore()}e.globalCompositeOperation=`source-atop`;let t=e.createLinearGradient(0,320,0,512);t.addColorStop(0,`rgba(130,114,48,0)`),t.addColorStop(1,`rgba(116,100,42,0.22)`),e.fillStyle=t,e.fillRect(0,320,512,192)},512);E6(T,[196,180,96]);let E=T6(T,!0,4),D=eb(T,1.5,256,!1),O=w6(256,e=>{for(let t=0;t<120;t++){let t=24+a()*464,n=110+a()*200,r=t+(a()-.5)*92;e.strokeStyle=`hsl(${68+a()*22} 42% ${48+a()*18}%)`,e.lineWidth=2.8+a()*2.4,e.beginPath(),e.moveTo(t,512),e.quadraticCurveTo(t,n+72,r,n),e.stroke();let i=a();if(i<.08){e.fillStyle=`#d93c2c`;for(let t=0;t<4;t++){let i=t*Math.PI/2+a()*.4;e.beginPath(),e.ellipse(r+Math.cos(i)*5,n+Math.sin(i)*4,6.5,5.2,i,0,y6),e.fill()}e.fillStyle=`#241a14`,e.beginPath(),e.arc(r,n,2.8,0,y6),e.fill()}else if(i<.16){e.fillStyle=`#faf6e6`;for(let t=0;t<6;t++){let i=t/6*y6;e.beginPath(),e.ellipse(r+Math.cos(i)*5,n+Math.sin(i)*4,4.2,2.2,i,0,y6),e.fill()}e.fillStyle=`#e6b830`,e.beginPath(),e.arc(r,n,3,0,y6),e.fill()}else i<.22&&(e.fillStyle=`#f2cc3a`,e.beginPath(),e.arc(r,n,4.8,0,y6),e.fill())}},512);E6(O,[142,152,68]);let k=T6(O,!0,4),A=new Float32Array(_.count).fill(48);for(let[e,n]of t.route){let t=Math.round(e/10)+120,r=Math.round(n/10)+120;for(let i=Math.max(0,r-5);i<=Math.min(240,r+5);i++)for(let r=Math.max(0,t-5);r<=Math.min(240,t+5);r++){let t=i*241+r;A[t]=Math.min(A[t],Math.hypot(r*10-1200-e,i*10-1200-n))}}let j=t.roads.flatMap(({points:e,width:t})=>e.slice(1).map(([n,r],i)=>{let[a,o]=e[i],s=n-a,c=r-o;return{a,b:o,dx:s,dz:c,length:s*s+c*c,margin:t/2+.52}})),M=new ib(220),N=new ib(220),P=new ib(220),F=new ai;for(let e=0;e<240;e++)for(let r=0;r<240;r++){let i=e*241+r;if(A[i]>=35||!(x[i]||x[i+1]||x[i+241]||x[i+242]))continue;let o=A[i]<19?6:4;for(let s=0;s<o;s++)for(let l=0;l<o;l++){let u=(l+.14+a()*.72)/o,d=(s+.14+a()*.72)/o,p=(r+u)*10-1200,m=(e+d)*10-1200,h=e=>K.lerp(A[e],A[e+1],u),g=K.lerp(h(i),h(i+241),d);if(g>33||o6(t.junctions??[],p,m))continue;let _=f(p,m);if(_<0){if(g<17&&a()<.45&&(f(p-1.4,m)>=0||f(p+1.4,m)>=0||f(p,m-1.4)>=0||f(p,m+1.4)>=0)&&!ab(j,p,m,.25)){let e=n(p,m);F.position.set(p,e,m),F.rotation.set(0,a()*y6,(a()-.5)*.1);let t=1.15+a()*.65;F.scale.set(t,.3+a()*.24,t),F.updateMatrix(),P.add(p,m,F.matrix,v.setHSL(.19+a()*.05,.28,.8+a()*.16))}continue}let y=2*Math.sin(p*.21+m*.14)+2.4*Math.cos(m*.18-p*.09),b=1-K.smoothstep(g+y,18,33);if(g>18&&a()>b*.85+.12)continue;let x=Number(f(p-1.5,m)<0)+Number(f(p+1.5,m)<0)+Number(f(p,m-1.5)<0)+Number(f(p,m+1.5)<0),S=1-K.smoothstep(g,15,33)*.42,C=x?.68+a()*.26:1,w=(.62+a()*.24)*S*C,T=(2.05+a()*.65)*(g>18?1.2:1),E=n(p,m);F.position.set(p,E,m),F.rotation.set((a()-.5)*.06,a()*y6,(a()-.5)*.08),F.scale.set(T,w,T),F.updateMatrix(),((l+s+r+e)%3==0?M:N).add(p,m,F.matrix,v.setHex(c[_]).multiplyScalar(.96+a()*.18))}}let I=db(3,1,1,-.05),L=nb(new Z({map:E,normalMap:D,normalScale:new q(.35,.35),roughness:.86,metalness:0,envMapIntensity:.2,alphaTest:.34,alphaToCoverage:!0,side:2}),{windAmp:.085,windFreq:1.65,anchorMode:0,heightScale:.95,translucencyColor:0xdab834,translucencyStrength:.34,wrapDiffuse:.62,gradientBottom:.92,gradientTop:1.08}),R=M.buildMap(e,I,L,e=>{e.receiveShadow=!0,e.userData.noShadow=!0}),z=N.buildMap(e,I,L,e=>{e.receiveShadow=!0,e.userData.noShadow=!0}),B=db(2,1,1,-.04),V=nb(new Z({map:k,roughness:.86,metalness:0,envMapIntensity:.18,alphaTest:.34,alphaToCoverage:!0,side:2}),{windAmp:.055,windFreq:1.9,anchorMode:0,heightScale:.95,translucencyColor:0xa4c636,translucencyStrength:.32,wrapDiffuse:.56,gradientBottom:.88,gradientTop:1.1}),H=P.buildMap(e,B,V,e=>{e.receiveShadow=!0,e.userData.noShadow=!0});if(r){let e=new Set([...R.keys(),...z.keys(),...H.keys()]);for(let t of e){let e=R.get(t),n=z.get(t),i=H.get(t),a,o=[],s=[];if(e&&(o.push(e.mesh),s.push(e.mesh),a=rb(a,e.bounds)),n&&(o.push(n.mesh),a=rb(a,n.bounds)),i&&(o.push(i.mesh),a=rb(a,i.bounds)),!a)continue;let c=(a[0]+a[1])*.5,l=(a[2]+a[3])*.5,u=[{maxDist:75,objects:o,allowShadow:!1}];s.length&&u.push({maxDist:210,objects:s,allowShadow:!1}),r.register(c,l,u,{bounds:a,category:`crops`})}}(function(e,t,n,r,i){if(!t.fields?.length)return;let a=t.roads.flatMap(({points:e,width:t})=>e.slice(1).map(([n,r],i)=>{let[a,o]=e[i],s=n-a,c=r-o;return{a,b:o,dx:s,dz:c,length:s*s+c*c,margin:t/2+9}})),o=t.buildings.map(e=>new gh().setFromPoints(e.points.map(([e,t])=>new q(e,t))).expandByScalar(10)),s=w6(256,e=>{for(let t=0;t<240;t++){let t=r()*y6,n=Math.sqrt(r())*190,i=256+Math.cos(t)*n,a=264+Math.sin(t)*n*.92,o=24+r()*18-(a-256)*.04,s=78+r()*24;sb(e,i,a,t+(r()-.5),22+r()*16,12+r()*9,`hsl(${s} ${42+r()*12}% ${o}%)`,`hsla(${s-8} 48% ${Math.min(62,o+16)}%, 0.24)`)}},512);E6(s,[60,92,36]);let c=T6(s,!0,4),l=db(2,1,1,-.15),u=new Tl(.18,.38,1,4,1,!0).translate(0,.45,0),d=new ib(1200),f=new ib(400),p=[],m=new ai,h=new pi,g=new q;for(let e of t.fields)for(let i=1;i<e.length;i++){let[s,c]=e[i-1],[l,u]=e[i],_=Math.hypot(l-s,u-c);if(_<30)continue;let v=(s+l)*.5,y=(c+u)*.5;if(Math.abs(v)>1080||Math.abs(y)>1080||t.route.reduce((e,[t,n])=>Math.min(e,(v-t)**2+(y-n)**2),1/0)<2704)continue;let b=y>200||Math.abs(v)>165;if(r()>(b?.84:.45))continue;let x=6.2+r()*2.6;for(let e=5;e<_-5;e+=x){if(r()<.08){e+=9;continue}let i=e/_,v=s+(l-s)*i+(r()-.5)*2.2,y=c+(u-c)*i+(r()-.5)*2.2;if(t.route.some(([e,t])=>(v-e)**2+(y-t)**2<2304)||ab(a,v,y,0)||(g.set(v,y),o.some(e=>e.containsPoint(g)))||p.some(([e,t])=>(v-e)**2+(y-t)**2<20))continue;p.push([v,y]);let b=n(v,y),x=r()<.65,S=x?8.6+r()*5.8:3.8+r()*3,C=S*(.78+r()*.34);m.position.set(v,b+S*(x?.24:.04),y),m.rotation.set(0,r()*y6,(r()-.5)*.1),m.scale.set(C,S*(x?.82:.94),C),m.updateMatrix(),d.add(v,y,m.matrix,h.setHSL(.22+r()*.05,.34+r()*.1,.5+r()*.16)),x&&(m.position.set(v,b-.2,y),m.rotation.set(0,r()*y6,0),m.scale.set(.68+r()*.34,S*.44,.68+r()*.34),m.updateMatrix(),f.add(v,y,m.matrix))}}let _=nb(new Z({map:c,roughness:.85,metalness:0,envMapIntensity:.22,alphaTest:.34,side:2}),{windAmp:.09,windFreq:1.1,anchorMode:0,heightScale:1,translucencyColor:9224226,translucencyStrength:.3,wrapDiffuse:.45,gradientBottom:.72,gradientTop:1.12}),v=d.buildMap(e,l,_,e=>{e.userData.noShadow=!0}),y=f.buildMap(e,u,new Z({color:5851194,roughness:.94}),e=>{e.userData.noShadow=!0});if(i){for(let e of v.values())i.register((e.bounds[0]+e.bounds[1])*.5,(e.bounds[2]+e.bounds[3])*.5,[{maxDist:1200,objects:[e.mesh],allowShadow:!1}],{bounds:e.bounds,category:`windbreaks`});for(let e of y.values())i.register((e.bounds[0]+e.bounds[1])*.5,(e.bounds[2]+e.bounds[3])*.5,[{maxDist:350,objects:[e.mesh],allowShadow:!1}],{bounds:e.bounds,category:`windbreaks-trunks`})}})(e,t,n,a,r)})(e,t,n,r),function(e,t,n,r){let i=81221,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=[...s6,...t.junctions??[],...t.buildings.map(e=>e.points)].map(e=>({points:e,bounds:new gh().setFromPoints(e.map(([e,t])=>new q(e,t)))})),s=[...t.roads,...t.paths??[]].flatMap(({points:e,width:t})=>e.slice(1).map(([n,r],i)=>{let[a,o]=e[i],s=n-a,c=r-o;return{a,b:o,dx:s,dz:c,length:s*s+c*c,margin:t/2+(t>=3?.55:.16)}})),c=(t.fields??[]).map(e=>({points:e,bounds:new gh().setFromPoints(e.map(([e,t])=>new q(e,t))).expandByScalar(2)})),l=new Map,u=new ib(220),d=[],f=new pi,p=new J(0,1,0);function m(e,t,r,i,o,s,c=!0){let d=`${Math.floor(e/220)},${Math.floor(r/220)}`,m=l.get(d);m?(e<m.minX&&(m.minX=e),e>m.maxX&&(m.maxX=e),r<m.minZ&&(m.minZ=r),r>m.maxZ&&(m.maxZ=r)):(m={border:[],uv:[],indices:[],colors:[],minX:e,maxX:e,minZ:r,maxZ:r},l.set(d,m));let{border:h,uv:g,indices:_,colors:v}=m,y=a()*y6;f.setRGB(.88+a()*.18,.92+a()*.14,.84+a()*.16);for(let n=0;n<2;n++){let a=y+Math.PI*.5*n,c=Math.cos(a),l=Math.sin(a),u=h.length/3;for(let[n,a]of[[0,0],[1,0],[1,1],[0,1]]){let u=(n-.5)*i,d=a*.04*i;h.push(e+c*u-l*d,t-.045+a*o,r+l*u+c*d),g.push((s%4+.014+.972*n)/4,1-(Math.floor(s/4)+.986-.972*a)/4),v.push(f.r,f.g,f.b)}_.push(u,u+1,u+2,u,u+2,u+3)}if(c){let a=new J(n(e-.4,r)-n(e+.4,r),.8,n(e,r-.4)-n(e,r+.4)).normalize();u.add(e,r,new rr().makeRotationFromQuaternion(new sn().setFromUnitVectors(p,a)).scale(new J(i*1.15,1,i*1.15)).setPosition(e,t+.019,r))}}function h(e,n,r){if(b6.some(([t,i])=>(e-t)**2+(n-i)**2<(2.5+r)**2)||ab(s,e,n,r)||o6(t.junctions??[],e,n)||o6(s6,e,n))return!1;let i=new q(e,n);for(let{points:t,bounds:a}of o)if(a.clone().expandByScalar(r).containsPoint(i)&&(ob(t,e,n)||t.slice(1).some(([i,a],o)=>{let[s,c]=t[o],l=i-s,u=a-c,d=K.clamp(((e-s)*l+(n-c)*u)/(l*l+u*u||1),0,1);return(e-s-d*l)**2+(n-c-d*u)**2<r*r})))return!1;return!c.some(({points:t,bounds:r})=>r.containsPoint(i)&&ob(t,e,n))}let g=[];for(let{points:e,kind:r}of t.buildings){if(r===`church`||e.length<4)continue;let i=e.slice(0,-1).map(([e,t])=>new q(e,t)),c=Td.area(i);if(Math.abs(c)<46||Math.abs(c)>520)continue;let l=new gh().setFromPoints(i);if(l.containsPoint(new q(-97,128)))continue;let f=l.getCenter(new q),_=t.route.filter(([e,t])=>Math.abs(f.x-e)<52&&Math.abs(f.y-t)<52);if(!_.length)continue;let v=s.filter(({a:e,b:t,dx:n,dz:r,margin:i})=>Math.abs(f.x-e-n*.5)<Math.abs(n*.5)+i+42&&Math.abs(f.y-t-r*.5)<Math.abs(r*.5)+i+42),y=o.filter(e=>l.clone().expandByScalar(2.4).intersectsBox(e.bounds)).map(e=>e.points),b=l.containsPoint(new q(-23,134)),x=Math.floor(a()*4),S=.58+a()*.4;for(let e=0;e<i.length;e++){let t=i[e],r=i[(e+1)%i.length],o=t.distanceTo(r);if(o<3.6)continue;let l=(r.x-t.x)/o,C=(r.y-t.y)/o,w=C*Math.sign(c),T=-l*Math.sign(c),E=t.clone().lerp(r,.5);if(o>=5&&_.some(([e,t])=>Math.hypot(e-E.x,t-E.y)<46)){let e=o>11?3:2;for(let r=0;r<e;r++){let i=o*((r+.5)/e+(a()-.5)*.14),c=4.2+r%2*4.4+a()*6.5,f=t.x+i*l+w*c,_=t.y+i*C+T*c;if(g.some(([e,t])=>(f-e)**2+(_-t)**2<28)||!h(f,_,2.2))continue;g.push([f,_]);let v=n(f,_),y=new J(n(f-.5,_)-n(f+.5,_),1,n(f,_-.5)-n(f,_+.5)).normalize();u.add(f,_,new rr().makeRotationFromQuaternion(new sn().setFromUnitVectors(p,y)).scale(new J(3+a()*1.1,1,3+a()*1.1)).setPosition(f,v+.019,_));let b=!ab(s,f,_,3.4)&&a()<.55;d.push({x:f,y:v,z:_,r:b?1.1+a()*.5:.72+a()*.34,blossom:a()<.5?1+Math.floor(a()*3):0});let S=5+Math.floor(a()*3);for(let e=0;e<S;e++){let t=e/S*y6+a()*.5,r=.72+a()*.9,i=f+Math.cos(t)*r,o=_+Math.sin(t)*r,s=n(i,o),c=a()<.75,l=c?8+(x+e)%8:Math.floor(a()*8);m(i,s,o,.58+a()*.32,(c?.54:.42)+a()*.34,l,!1)}}}if(!_.some(([e,t])=>{let n=Math.hypot(e-E.x,t-E.y);return n<23&&(e-E.x)*w+(t-E.y)*T>.49*n}))continue;let D=Math.max(1,Math.floor(o/(b?2.45:2.55+.72*Math.abs(Math.sin(f.x))))),O=o*(Math.floor(D/(b?3:2))+.5)/D,k=a()*y6;for(let e=.38+a()*.39;e<o-.18;e+=.25+a()*.2){let r=Math.sin(e*.89+k);if(a()>S+.26*r)continue;let i=a()<.62,o=i?.48+a()*.23:.89+a()*.29+r*.14,s=t.x+e*l+w*o,c=t.y+e*C+T*o,u=(i?.66:.44)+a()*.26,d=u*.51;if(Math.abs(e-O)<.81+d||v.some(({a:e,b:t,dx:n,dz:r,length:i,margin:a})=>{let o=K.clamp(((s-e)*n+(c-t)*r)/(i||1),0,1);return(s-e-o*n)**2+(c-t-o*r)**2<(a+d)**2})||o6(y,s,c)||y.some(e=>e.slice(1).some(([t,n],r)=>{let[i,a]=e[r],o=t-i,l=n-a,u=K.clamp(((s-i)*o+(c-a)*l)/(o*o+l*l||1),0,1);return(s-i-u*o)**2+(c-a-u*l)**2<d*d})))continue;let f=n(s,c),p=Math.sin(e*1.93+k)>.1&&a()<.72,h=p?(i?8:12)+x:Math.floor(a()*8);m(s,f,c,u,(i?.58:.34)*(1+.28*r+a()*.42)*(p?1.2:1),h,!0)}}}let _=new Map,v=new Map;if(l.size){let{map:t,normalMap:n}=function(e){let t=w6(512,t=>{let n=[`#8d72be`,`#d480a0`,`#f0e8d8`,`#e8b442`],r=[`#709cd4`,`#df91ac`,`#f0eae8`,`#efb440`];for(let i=0;i<16;i++){t.save(),t.translate(i%4*256,Math.floor(i/4)*256),t.beginPath(),t.rect(4,4,248,248),t.clip();let a=i>=4&&i<8,o=i>=8,s=80+e()*34;for(let n=0;n<(a?115:46);n++){let n=128+(e()-.5)*72,r=22+e()*212,i=(o?94:28)+e()*92+Math.abs(r-128)*.28;if(t.strokeStyle=`hsl(${s} 42% ${32+e()*20}%)`,t.lineWidth=a?2.2+e()*2.6:3.2,t.beginPath(),t.moveTo(n,254),t.quadraticCurveTo(n,i-20,r,i),t.stroke(),!a)for(let a=0;a<5;a++){let o=a/5,c=a%2?-1:1,l=r+(n-r)*o,u=i+(248-i)*o,d=28+e()*18-6*o;sb(t,l+c*8,u,c*.85,18+e()*10,8+e()*5,`hsl(${s+e()*14} ${42+e()*14}% ${d}%)`,`hsla(${s-8} 48% ${Math.min(64,d+18)}%, 0.24)`)}}if(o){if(i<12)for(let r=0;r<10;r++){let r=36+e()*184,a=28+e()*72+.16*Math.abs(r-128);t.strokeStyle=`#567434`,t.lineWidth=2.2,t.beginPath(),t.moveTo(128+(r-128)*.45,200),t.quadraticCurveTo(r,126,r,a),t.stroke();for(let e=0;e<14;e++){let o=e*y6/7,s=2.2+e*.34;t.fillStyle=n[i%4],t.beginPath(),t.ellipse(r+Math.cos(o)*s,a+e*3.1,5.2,3.2,o,0,y6),t.fill()}}else{let n=i%2==0,a=n?8:15;for(let o=0;o<a;o++){let a=36+e()*184,o=36+e()*82+.16*Math.abs(a-128);if(t.strokeStyle=`#527030`,t.lineWidth=2.4,t.beginPath(),t.moveTo(128+(a-128)*.42,198),t.quadraticCurveTo(a,132,a,o),t.stroke(),n)for(let n=0;n<15;n++){let n=e()*y6,s=Math.sqrt(e())*16;t.fillStyle=r[i%4],t.beginPath(),t.arc(a+Math.cos(n)*s,o+Math.sin(n)*s,5+e()*2.2,0,y6),t.fill()}else{for(let e=0;e<6;e++){let n=e*y6/6;t.fillStyle=r[i%4],t.beginPath(),t.ellipse(a+Math.cos(n)*6.2,o+Math.sin(n)*6.2,6,4.2,n,0,y6),t.fill()}t.fillStyle=`#e0a228`,t.beginPath(),t.arc(a,o,3.6,0,y6),t.fill()}}}}t.globalCompositeOperation=`source-atop`;let c=t.createLinearGradient(0,128,0,255);c.addColorStop(0,`rgba(32,42,14,0)`),c.addColorStop(1,`rgba(26,38,12,0.40)`),t.fillStyle=c,t.fillRect(0,128,256,128),t.restore()}},1024);return E6(t,[74,110,42]),{map:T6(t,!0,4),normalMap:eb(t,1.5,256,!1)}}(a),r=nb(new Z({side:2,vertexColors:!0,map:t,normalMap:n,normalScale:new q(.4,.4),roughness:.82,metalness:0,envMapIntensity:.2,alphaTest:.36,alphaToCoverage:!0}),{windAmp:.04,windFreq:1.85,anchorMode:2,translucencyColor:0x9ac82e,translucencyStrength:.34,wrapDiffuse:.5,gradientBottom:.82,gradientTop:1.12});for(let[t,n]of l){let i=new po;i.setAttribute(`position`,new Y(n.border,3)),i.setAttribute(`uv`,new Y(n.uv,2)),i.setAttribute(`color`,new Y(n.colors,3)),i.setIndex(n.indices),i.computeVertexNormals();let a=new X(i,r);a.receiveShadow=!0,a.userData.noShadow=!0,e.add(a),_.set(t,{mesh:a,bounds:[n.minX,n.maxX,n.minZ,n.maxZ]})}let i=tb(64,e=>{let t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,`#24180ac8`),t.addColorStop(.58,`#30201072`),t.addColorStop(1,`#30241100`),e.fillStyle=t,e.fillRect(0,0,64,64)});v=u.buildMap(e,new af().rotateX(-Math.PI/2),new ns({map:i,transparent:!0,depthWrite:!1}),e=>{e.userData.noShadow=!0})}let y=new Map,b=new Map;if(d.length){let t=w6(256,e=>{let t=[`#efc6d4`,`#8db0e0`,`#f2ecda`,`#b894d6`];for(let n=0;n<4;n++){e.save(),e.translate(128+n%2*256,128+Math.floor(n/2)*256);for(let t=0;t<95;t++){let t=a()*y6,n=Math.sqrt(a())*90,r=Math.cos(t)*n,i=Math.sin(t)*n*.92,o=10+a()*8,s=25+a()*16-i*.04,c=82+a()*22;sb(e,r,i,t+(a()-.5),o,o*.54,`hsl(${c} ${46+a()*14}% ${s}%)`,`hsla(${c-6} 50% ${Math.min(62,s+16)}%, 0.26)`)}if(n>0)for(let r=0;r<5;r++){let r=a()*y6,i=16+a()*58,o=Math.cos(r)*i,s=Math.sin(r)*i*.85-6;for(let r=0;r<9;r++){let r=a()*y6,i=Math.sqrt(a())*12;e.fillStyle=t[n],e.beginPath(),e.arc(o+Math.cos(r)*i,s+Math.sin(r)*i,3.4+a()*2,0,y6),e.fill()}}e.restore()}},512);E6(t,[66,102,38]);let n=T6(t,!0,4),r=eb(t,1.8,256,!1),i=new ib(220),o=new ib(220),s=new ai,c=[0xffffff,0xf8e8ec,0xe8eeff,0xf5f2e4];for(let{x:e,y:t,z:n,r,blossom:l}of d){let u=r*(r>1.05?2.1:1.2);for(let o=0;o<2;o++){let c=o/2*y6+a()*.6;s.position.set(e+Math.cos(c)*r*.1,t+u*.22-.12,n+Math.sin(c)*r*.1),s.rotation.set((a()-.5)*.22,c,(a()-.5)*.22),s.scale.set(r*.085,u*.56,r*.085),s.updateMatrix(),i.add(e,n,s.matrix)}let d=r>1.05?5:4;for(let i=0;i<d;i++){let p=i/d*y6+a()*.55,m=i===0?0:r*(.34+a()*.16);s.position.set(e+Math.cos(p)*m,t+u*(i===0?.66:.42+a()*.26),n+Math.sin(p)*m),s.rotation.set(a()*.44-.22,p,a()*.44-.22);let h=r*(.82+a()*.3);s.scale.set(h,h*.84,h),s.updateMatrix(),l>0&&i%2==0?f.setHex(c[l]).multiplyScalar(.9+a()*.1):f.setHSL(.24+a()*.05,.36,.62+a()*.14),o.add(e,n,s.matrix,f)}}y=i.buildMap(e,new Tl(.42,.92,1,5,1,!0),new Z({color:6048313,roughness:.94}),e=>{e.userData.noShadow=!0});let l=nb(new Z({map:n,normalMap:r,normalScale:new q(.5,.5),roughness:.82,metalness:0,envMapIntensity:.22,side:2,alphaTest:.34,alphaToCoverage:!0}),{windAmp:.04,windFreq:1.7,anchorMode:1,translucencyColor:9487396,translucencyStrength:.34,wrapDiffuse:.5,gradientBottom:.76,gradientTop:1.12});b=o.buildMap(e,mb(),l,e=>{e.receiveShadow=!0,e.userData.noShadow=!0})}if(r){let e=new Set([..._.keys(),...v.keys(),...y.keys(),...b.keys()]);for(let t of e){let e=_.get(t),n=v.get(t),i=y.get(t),a=b.get(t),o,s=[],c=[];if(e&&(s.push(e.mesh),o=rb(o,e.bounds)),n&&(s.push(n.mesh),o=rb(o,n.bounds)),i&&(s.push(i.mesh),o=rb(o,i.bounds)),a&&(s.push(a.mesh),c.push(a.mesh),o=rb(o,a.bounds)),!o)continue;let l=[{maxDist:65,objects:s,allowShadow:!1}];c.length&&l.push({maxDist:150,objects:c,allowShadow:!1}),r.register((o[0]+o[1])*.5,(o[2]+o[3])*.5,l,{bounds:o,category:`borders`})}}}(e,t,n,r);let i=7831,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=[...t.roads,...t.paths??[]].flatMap(({points:e,width:t})=>e.slice(1).map(([n,r],i)=>{let[a,o]=e[i],s=n-a,c=r-o;return{a,b:o,dx:s,dz:c,r:t/2,l:s*s+c*c}})),s=new ib(200),c=new ai,l=new pi;for(let[e,[r,i,u]]of t.route.entries()){let d=o.filter(({a:e,b:t,dx:n,dz:a,r:o})=>Math.abs(r-e-n*.5)<Math.abs(n*.5)+o+13&&Math.abs(i-t-a*.5)<Math.abs(a*.5)+o+13),[f,p]=t.route[(e+1)%t.route.length],m=Math.hypot(f-r,p-i),h=Math.atan2(p-i,f-r),g=t.roads.find(e=>e.name===u&&e.width>4)?.width;if(!g)continue;let _=u===`Sølvkærvej`||i>430&&r<-150,v=_?5.2:3.4;for(let e=0;e<m*v;e++){let e=a(),o=a()<.5?-1:1,u=g/2+.36+a()**1.45*(_?1.25:.78),m=r+(f-r)*e-o*u*Math.sin(h),v=i+(p-i)*e+o*u*Math.cos(h);if(o6(t.junctions??[],m,v)||o6(s6,m,v)||b6.some(([e,t])=>(m-e)**2+(v-t)**2<1.55*1.55)||d.some(({a:e,b:t,dx:n,dz:r,l:i,r:a})=>{let o=K.clamp(((m-e)*n+(v-t)*r)/(i||1),0,1);return(m-e-n*o)**2+(v-t-r*o)**2<(a+.28)**2}))continue;let y=.5+.5*Math.sin(m*.19+v*.13)*Math.cos(v*.23-m*.11),b=a(),x=0;_?b<.14*y?x=1:b<.24*y?x=2:b<.35&&(x=3):b<.12?x=3:b<.16&&u>g/2+.65&&(x=1);let S=_?(x===1?.42:.24)+a()*(x===1?.32:.24):.13+a()*.14,C=(_?.5:.4)+a()*.32;c.position.set(m,n(m,v),v),c.rotation.set((a()-.5)*.08,a()*y6,(a()-.5)*.08),c.scale.set(C,S,C),c.updateMatrix(),x===0?l.setHSL(.19+a()*.045,.26+a()*.1,.82+a()*.16):l.setRGB(.92+a()*.12,.95+a()*.1,.88+a()*.12),s.add(m,v,c.matrix,l,void 0,fb[x])}}let{map:u,normalMap:d}=function(e){let t=w6(256,t=>{for(let n=0;n<4;n++){t.save(),t.translate(n%2*256,Math.floor(n/2)*256),t.beginPath(),t.rect(2,2,252,252),t.clip();let r=n===0?74:58;for(let i=0;i<r;i++){let r=26+e()*204,i=(e()-.5)*90,a=(n===0?48:76)+e()*98,o=70+e()*20,s=44+e()*20;t.strokeStyle=`hsl(${o} ${40+e()*14}% ${s}%)`,t.lineWidth=2.2+e()*2.2,t.lineCap=`round`,t.beginPath(),t.moveTo(r,256),t.quadraticCurveTo(r+i*.25,(256+a)*.5,r+i,a),t.stroke(),n===0&&e()<.22&&(t.fillStyle=`rgba(226,214,146,0.84)`,t.beginPath(),t.ellipse(r+i,a+6,3,10,i*.008,0,y6),t.fill())}if(n===1)for(let n=0;n<5;n++){let r=42+n*42+(e()-.5)*18,i=28+e()*48;t.strokeStyle=`#769440`,t.lineWidth=2,t.beginPath(),t.moveTo(128+(r-128)*.4,256),t.quadraticCurveTo(r,150,r,i+10),t.stroke();for(let n=0;n<20;n++){let n=r+(e()-.5)*36,a=i+(e()-.5)*14;t.fillStyle=e()<.78?`#faf8f0`:`#edf0dc`,t.beginPath(),t.arc(n,a,1.9+e()*1.5,0,y6),t.fill()}}else if(n===2)for(let n=0;n<5;n++){let r=42+n*42+(e()-.5)*20,i=38+e()*60;t.strokeStyle=`#728e3e`,t.lineWidth=1.8,t.beginPath(),t.moveTo(128+(r-128)*.45,256),t.quadraticCurveTo(r-6,150,r,i+6),t.stroke(),t.fillStyle=e()<.5?`#df3a28`:`#c82d20`;for(let n=0;n<4;n++){let a=n*Math.PI/2+e()*.4;t.beginPath(),t.ellipse(r+Math.cos(a)*5.5,i+Math.sin(a)*4.5,7,5.2,a,0,y6),t.fill()}t.fillStyle=`#241812`,t.beginPath(),t.arc(r,i,2.6,0,y6),t.fill()}else if(n===3)for(let n=0;n<8;n++){let r=34+e()*188,i=44+e()*86;if(t.strokeStyle=`#72923c`,t.lineWidth=1.6,t.beginPath(),t.moveTo(128+(r-128)*.5,256),t.lineTo(r,i+4),t.stroke(),n<6){t.fillStyle=`#f5d038`;for(let e=0;e<5;e++){let n=e/5*y6;t.beginPath(),t.arc(r+Math.cos(n)*4,i+Math.sin(n)*4,3.5,0,y6),t.fill()}t.fillStyle=`#cf8c14`,t.beginPath(),t.arc(r,i,2.2,0,y6),t.fill()}else{t.fillStyle=`#4874d4`;for(let e=0;e<7;e++){let n=e/7*y6;t.beginPath(),t.ellipse(r+Math.cos(n)*4.8,i+Math.sin(n)*4.8,4.2,1.9,n,0,y6),t.fill()}}}t.globalCompositeOperation=`source-atop`;let i=t.createLinearGradient(0,170,0,256);i.addColorStop(0,`rgba(68,80,30,0)`),i.addColorStop(1,`rgba(64,76,28,0.22)`),t.fillStyle=i,t.fillRect(0,170,256,86),t.restore()}},512);return E6(t,[122,146,62]),{map:T6(t,!0,4),normalMap:eb(t,1.4,256,!1)}}(a),f=nb(new Z({map:u,normalMap:d,normalScale:new q(.32,.32),roughness:.86,metalness:0,envMapIntensity:.18,side:2,alphaTest:.34,alphaToCoverage:!0}),{windAmp:.052,windFreq:2.05,anchorMode:0,heightScale:.95,translucencyColor:0xa6cc34,translucencyStrength:.32,wrapDiffuse:.58,gradientBottom:.9,gradientTop:1.1,instancedTileUv:1}),p=function(){let e=[],t=[],n=[],r=[];for(let i=0;i<2;i++){let a=Math.PI*.5*i+.22,o=Math.cos(a),s=Math.sin(a),c=e.length/3;for(let[r,a]of[[0,0],[1,0],[1,1],[0,1]]){let c=r-.5,l=-.04+a,u=a*.08*(i===0?1:-1),d=c*o-u*s,f=c*s+u*o;e.push(d,l,f);let p=d*.2,m=f*.2,h=1/Math.hypot(p,.96,m);t.push(p*h,.96*h,m*h),n.push(K.lerp(.01,.49,r),K.lerp(.01,.49,a))}r.push(c,c+1,c+2,c,c+2,c+3)}let i=new po;return i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`normal`,new Y(t,3)),i.setAttribute(`uv`,new Y(n,2)),i.setIndex(r),i}(),m=s.buildMap(e,p,f,e=>{e.receiveShadow=!0,e.userData.noShadow=!0});if(p.dispose(),r)for(let{mesh:e,bounds:t}of m.values())r.register((t[0]+t[1])*.5,(t[2]+t[3])*.5,[{maxDist:65,objects:[e],allowShadow:!1}],{bounds:t,category:`verge`})}function mb(){let e=[],t=[],n=[],r=[],i=[{yaw:0,pitch:.24,roll:.12,ox:0,oy:.03,oz:0,tile:0},{yaw:Math.PI*.34,pitch:-.2,roll:-.14,ox:.04,oy:-.02,oz:.03,tile:1},{yaw:Math.PI*.68,pitch:.32,roll:.16,ox:-.04,oy:.05,oz:-.03,tile:2}],a=new sn,o=new pr,s=new J,c=new J;for(let l of i){o.set(l.pitch,l.yaw,l.roll),a.setFromEuler(o);let i=e.length/3,u=l.tile%2,d=Math.floor(l.tile/2);for(let[r,i]of[[0,0],[1,0],[1,1],[0,1]]){let o=r-.5,f=i-.5,p=(o*o+f*f)*-.14;s.set(o,f,p).applyQuaternion(a),s.x+=l.ox,s.y+=l.oy,s.z+=l.oz,e.push(s.x,s.y,s.z),c.set(s.x*1.15,s.y*1.15+.36,s.z*1.15).normalize(),t.push(c.x,c.y,c.z),n.push((u+.015+r*.97)*.5,(d+.015+i*.97)*.5)}r.push(i,i+1,i+2,i,i+2,i+3)}let l=new po;return l.setAttribute(`position`,new Y(e,3)),l.setAttribute(`normal`,new Y(t,3)),l.setAttribute(`uv`,new Y(n,2)),l.setIndex(r),l}function hb(e=6,t=4){let n=[],r=[],i=[],a=e+1;for(let i=0;i<=t;i++){let a=i/t,o=-.24+a*1.24,s=Math.exp(-a*6.5)*.58,c=K.lerp(.95,.34,a)+s,l=Math.sin(a*Math.PI)*.15,u=Math.sin(a*Math.PI*1.35)*.08;for(let t=0;t<=e;t++){let i=t/e*y6,s=c*(1+Math.exp(-a*7.2)*.22*Math.cos(i*5+.4));n.push(l+Math.cos(i)*s,o,u+Math.sin(i)*s),r.push(t/e*2,a)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*a+t,r=e+1,o=e+a,s=o+1;i.push(e,o,r,r,o,s)}let o=new po;return o.setAttribute(`position`,new Y(n,3)),o.setAttribute(`uv`,new Y(r,2)),o.setIndex(i),o.computeVertexNormals(),o}function gb(e=4,t=2){let n=[],r=[],i=[],a=e+1;for(let i=0;i<=t;i++){let a=i/t,o=a-.5,s=K.lerp(1,.28,a),c=Math.sin(a*Math.PI)*.11;for(let t=0;t<=e;t++){let i=t/e*y6;n.push(c+Math.cos(i)*s,o,Math.sin(i)*s),r.push(t/e,.28+a*.68)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*a+t,r=e+1,o=e+a,s=o+1;i.push(e,o,r,r,o,s)}let o=new po;return o.setAttribute(`position`,new Y(n,3)),o.setAttribute(`uv`,new Y(r,2)),o.setIndex(i),o.computeVertexNormals(),o}var _b=1.12,vb=64,yb=85,bb=class{groups=[];finalized=!1;hasUpdated=!1;lastX=0;lastZ=0;register(e,t,n,r){if(!n.length)return;let i=[],a=new Set,o=[];for(let e=0;e<n.length;e++){let t=n[e],r=Math.max(0,t.maxDist),s=r*_b;i.push({inSq:r*r,outSq:s*s,objects:t.objects,allowShadow:t.allowShadow??e===0});for(let e=0;e<t.objects.length;e++){let n=t.objects[e];a.has(n)||(a.add(n),o.push(n))}}let s=e,c=e,l=t,u=t;r?.bounds?[s,c,l,u]=r.bounds:r?.radius&&r.radius>0&&(s=e-r.radius,c=e+r.radius,l=t-r.radius,u=t+r.radius);let d=r?.shadowDist??vb,f=d*_b,p={minX:s,maxX:c,minZ:l,maxZ:u,tiers:i,allObjects:o,shadowMeshes:[],shadowInSq:d*d,shadowOutSq:f*f,neverCull:r?.neverCull??!1,category:r?.category??(r?.hero?`hero`:`other`),hero:r?.hero??!1,currentTier:-1,shadowActive:!0,shadowInitialized:!1};this.finalized&&(this.collectShadowMeshes(p),this.hasUpdated&&this.updateGroup(p,this.lastX,this.lastZ)),this.groups.push(p)}registerHero(e,t,n,r){n.length&&this.register(e,t,[{maxDist:r?.maxDist??1200,objects:n,allowShadow:!0}],{bounds:r?.bounds,radius:r?.radius,shadowDist:r?.shadowDist??yb,neverCull:!0,hero:!0,category:r?.category??`hero`})}collectShadowMeshes(e){let t=[],n=new Set;for(let r=0;r<e.allObjects.length;r++)e.allObjects[r].traverse(e=>{e instanceof X&&e.castShadow&&!e.userData.noShadow&&!e.userData.road&&!n.has(e)&&(n.add(e),t.push(e))});e.shadowMeshes=t}finalize(){this.finalized=!0;for(let e=0;e<this.groups.length;e++)this.collectShadowMeshes(this.groups[e])}updateGroup(e,t,n){let r=t<e.minX?e.minX-t:t>e.maxX?t-e.maxX:0,i=n<e.minZ?e.minZ-n:n>e.maxZ?n-e.maxZ:0,a=r*r+i*i,o=e.tiers,s=o.length,c=e.neverCull?s-1:s,l=e.currentTier;if(l<0){l=c;for(let e=0;e<s;e++)if(a<=o[e].inSq){l=e;break}}else{for(;l>0&&a<=o[l-1].inSq;)l--;for(;l<c&&a>o[l].outSq;)l++}if(l!==e.currentTier){let t=e.allObjects;for(let e=0;e<t.length;e++)t[e].visible=!1;if(l<s){let e=o[l].objects;for(let t=0;t<e.length;t++)e[t].visible=!0}e.currentTier=l}let u=e.shadowMeshes;if(u.length>0){let t=l<s&&o[l].allowShadow&&(e.shadowActive?a<=e.shadowOutSq:a<=e.shadowInSq);if(!e.shadowInitialized||t!==e.shadowActive){for(let e=0;e<u.length;e++)u[e].castShadow=t;e.shadowActive=t,e.shadowInitialized=!0}}}update(e){let t=e.x,n=e.z;this.lastX=t,this.lastZ=n,this.hasUpdated=!0;let r=this.groups,i=r.length;for(let e=0;e<i;e++)this.updateGroup(r[e],t,n)}getStats(e=!1){let t=0,n=0,r=0,i=0,a=0,o=0,s=0,c=e?{}:void 0,l=this.groups;for(let e=0;e<l.length;e++){let u=l[e],d=u.currentTier,f;u.hero&&(a++,d===0&&o++),u.shadowMeshes.length>0&&u.shadowActive&&s++,c&&((f=c[u.category])||(f={lod0:0,lod1:0,lod2:0,culled:0},c[u.category]=f)),d<0||d>=u.tiers.length?(i++,f&&f.culled++):d===0?(t++,f&&f.lod0++):d===1?(n++,f&&f.lod1++):(r++,f&&f.lod2++)}return c?{totalGroups:l.length,activeLod0:t,activeLod1:n,activeLod2:r,culled:i,heroGroups:a,heroLod0:o,activeShadowGroups:s,byCategory:c}:{totalGroups:l.length,activeLod0:t,activeLod1:n,activeLod2:r,culled:i,heroGroups:a,heroLod0:o,activeShadowGroups:s}}},xb=class extends em{constructor(e){super(e),this.type=_}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=vh.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=vh.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=vh.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=vh.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,h;switch(this.type){case g:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=g;break;case _:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=_;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:ot,minFilter:s,magFilter:s,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},Sb=[[`skole-main`,[-36,555]],[`skole-south`,[-10,578]],[`skole-east`,[11,557]],[`skole-west-n`,[-59,551]],[`skole-west-s`,[-62,578]],[`hallen`,[-100,620]],[`brugsen`,[-150,70]]];function Cb(e){if(e.length<4)return null;for(let[t,[n,r]]of Sb)if(o6([e],n,r))return t;return null}var wb=[[-163.44,31.83],[-141.19,34.29],[-135.29,44.79],[-136.32,57.6],[-163.2,57.6],[-165.32,53.28],[-163.44,31.83]],Tb=[[[-32.5,546.1],[5.2,539.5],[8.2,565.8],[-28.6,568.3],[-32.5,546.1]],[[-58.2,575.5],[-28,578.2],[-26.16,590.65],[18.86,582.8],[17.5,589],[-37.8,599.2],[-59.2,596.8],[-58.2,575.5]],[[-55.8,542.6],[-46.2,544],[-45.8,575.5],[-57.2,575.5],[-55.8,542.6]],[[-35,488.5],[-12.5,484.6],[-10.1,498.5],[-32.6,502.4],[-35,488.5]],[[-72.2,605.4],[-67.2,606.2],[-70.2,647.2],[-79,648.1],[-77.8,639.1],[-73.8,615],[-72.2,605.4]]],Eb=[[-7.96,545.79],[-11.4,548.74]];function e8(e,t){for(let[n,r]of Eb)if(Math.hypot(e-n,t-r)<=1.25)return!1;return o6(Tb,e,t)||o6([wb],e,t)}var $={skole:{yellowBrick:0xdfcea5,accentYellowBrick:0xd6c69e,plinthColor:6118230,roofFeltColor:3488061,redTileColor:0xb44f2e,westRoofColor:4343628,bargeboardColor:0xebe7de,fasciaColor:2896182,windowFrameColor:0xe8e4da,mullionColor:0xd9d5cb,canopyColor:3093819,eaveMain:3.8,eaveSouth:4.15,eavePavilion:3.35},hallen:{lowerWallColor:0xd4d0c5,upperCladdingColor:3883335,timberAccentColor:9859148,mainRoofColor:0xb2b8be,lowRoofColor:4343371,fasciaColor:2764596,frameColor:0xe8e4db,plinthColor:6315609,mainWallHeight:7.75,mainArchRise:1.45,lowWingHeight:3.85},brugsen:{yellowBrick:0xe2d1a8,upperFasciaColor:2764339,brandRed:0xc42026,roofColor:3619648,frameColor:3290941,plinthColor:6184023,defaultHeight:4.75}};function t8(e,t,n){let r=Math.floor(e/5)*5,i=Math.floor(t/5)*5,a=e-r,o=t-i;if(a+o<=5){let e=n(r,i),t=(n(r+5,i)-e)/5,s=(n(r,i+5)-e)/5;return e+t*a+s*o}let s=r+5,c=i+5,l=n(s,c),u=(n(r,c)-l)/-5,d=(n(s,i)-l)/-5;return l+u*(e-s)+d*(t-c)}function n8(e,t,n,r){let i=[];if(!e.length)return i;let[a,o]=e[e.length-1],s=t*a+n*o-r;for(let[c,l]of e){let e=t*c+n*l-r;if(s*e<0){let t=s/(s-e);i.push([a+t*(c-a),o+t*(l-o)])}e<=0&&i.push([c,l]),a=c,o=l,s=e}return i}function r8(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[],u=!!(i&&i.length>0),d=new Map,f=new J,p=new pi,m=0xffffff;function h(e,i,h,g){if(e.length<3)return;let _=t(i,h),v=(t(i+g,h)-_)/g,y=(t(i,h+g)-_)/g,b=e.map(([e,l])=>{let g=Math.fround(e),b=Math.fround(l),x=u?`${g},${b},${m}`:`${g},${b}`,S=d.get(x);if(S!==void 0)return S;let C=a.length/3;a.push(g,_+v*(g-i)+y*(b-h)+n,b);let[w,T]=r(g,b);return s.push(w,T),u&&(p.setHex(m),c.push(p.r,p.g,p.b)),f.set(t(g-5,b)-t(g+5,b),10,t(g,b-5)-t(g,b+5)).normalize(),o.push(f.x,f.y,f.z),d.set(x,C),C});for(let e=2;e<b.length;e++){let t=b[0]*3,n=b[e-1]*3,r=b[e]*3;(a[n+2]-a[t+2])*(a[r]-a[t])-(a[n]-a[t])*(a[r+2]-a[t+2])>0&&l.push(b[0],b[e-1],b[e])}}function g(e){let t=e=>Math.max(-1200,Math.floor(Math.min(...e)/5)*5),n=e.map(e=>e[1]),r=Math.min(1200,Math.max(...n));for(let i=t(n);i<r;i+=5){let n=n8(n8(e,0,-1,-i),0,1,i+5);if(n.length<3)continue;let r=n.map(e=>e[0]),a=Math.min(1200,Math.max(...r));for(let e=t(r);e<a;e+=5){let t=n8(n8(n,-1,0,-e),1,0,e+5);if(t.length<3)continue;let r=e+i+5;h(n8(t,1,1,r),e,i,5),h(n8(t,-1,-1,-r),e+5,i+5,-5)}}}for(let t=0;t<e.length;t++){let n=e[t];if(n.length<4)continue;u&&(m=i[t]??0xffffff);let r=n[0][0]===n[n.length-1][0]&&n[0][1]===n[n.length-1][1]?n.slice(0,-1):n,a=r.map(([e,t])=>new q(e,t));for(let[e,t,n]of Td.triangulateShape(a,[]))g([r[e],r[n],r[t]])}let _=new po;return _.setAttribute(`position`,new Y(a,3)),_.setAttribute(`normal`,new Y(o,3)),_.setAttribute(`uv`,new Y(s,2)),u&&_.setAttribute(`color`,new Y(c,3)),_.setIndex(l),_}function i8(e,t){let n=1/0;for(let r=1;r<e.length;r++){let[i,a]=e[r-1],[o,s]=e[r],c=Math.max(1,Math.ceil(Math.hypot(o-i,s-a)/.5));for(let e=0;e<=c;e++){let r=e/c,l=i+(o-i)*r,u=a+(s-a)*r;n=Math.min(n,t(l,u),t8(l,u,t))}}return n-.85}function a8(e,t){let n=0,r=0;for(let i=0;i<e.length-1;i++)n+=t(e[i][0],e[i][1]),r++;return r?n/r:0}function o8(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`);r.clearRect(0,0,128,128),r.strokeStyle=e,r.lineWidth=t,r.lineCap=`square`,r.beginPath();for(let e=-128;e<=256;e+=32)r.moveTo(e,0),r.lineTo(e+128,128),r.moveTo(e,128),r.lineTo(e+128,0);r.stroke();let i=new yl(n);return i.wrapS=i.wrapT=gi,i.colorSpace=at,i.anisotropy=4,i}var s8=class{positions=[];colors=[];uv=[];tmpColor=new pi;addQuad(e,t,n,r,i,...a){this.tmpColor.setHex(e);for(let e=2;e<a.length;e++)for(let o of[a[0],a[e-1],a[e]]){this.positions.push(o[0],o[1],o[2]);let e=1;if(i){let[t,n]=i,r=o[1]-t;r<.8&&(e*=.86+.14*K.clamp(r/.8,0,1));let a=n-o[1];a>=0&&a<.5&&(e*=.93+.07*K.clamp(a/.5,0,1))}this.colors.push(this.tmpColor.r*e,this.tmpColor.g*e,this.tmpColor.b*e);let a=o[0]*t.x+o[2]*t.y;this.uv.push(a/n,o[1]/r)}}addSlopedQuad(e,t,n,r,i,a,o,...s){this.tmpColor.setHex(e);let[c,l,u]=n,[d,f]=o,p=Math.max(.05,f-d);for(let e=2;e<s.length;e++)for(let n of[s[0],s[e-1],s[e]]){this.positions.push(n[0],n[1],n[2]);let e=K.clamp((n[1]-d)/p,0,1),o=.9+.12*Math.sin(e*Math.PI*.82+.14);this.colors.push(this.tmpColor.r*o,this.tmpColor.g*o,this.tmpColor.b*o);let s=n[0]*t.x+n[2]*t.y,f=(n[0]-c)*r.x+(n[1]-l)*r.y+(n[2]-u)*r.z;this.uv.push(s/i,f/a)}}addFlatCap(e,t,n,r,i,a){this.tmpColor.setHex(e);for(let[e,o,s]of Td.triangulateShape(i,[])){let c=i[e],l=i[o],u=i[s],d=(l.y-c.y)*(u.x-c.x)-(l.x-c.x)*(u.y-c.y)>=0?[c,l,u]:[c,u,l];for(let e of d)this.positions.push(e.x,a,e.y),this.colors.push(this.tmpColor.r,this.tmpColor.g,this.tmpColor.b),this.uv.push(e.dot(t)/r,e.dot(n)/r)}}toMesh(e){if(!this.positions.length)return null;let t=new po;return t.setAttribute(`position`,new Y(this.positions,3)),t.setAttribute(`color`,new Y(this.colors,3)),t.setAttribute(`uv`,new Y(this.uv,2)),t.computeVertexNormals(),new X(t,e)}};function c8(e,t,n,r,i,a=8){let o=new J().subVectors(r,n),s=o.length();if(s<1e-4)return;o.divideScalar(s);let c=Math.abs(o.y)<.9?new J(0,1,0):new J(1,0,0),l=new J().crossVectors(c,o).normalize(),u=new J().crossVectors(o,l).normalize(),d=[],f=[],p=[];for(let e=0;e<=a;e++){let t=e/a*Math.PI*2,o=Math.cos(t),s=Math.sin(t),c=new J().addScaledVector(l,o).addScaledVector(u,s).normalize();p.push(c),d.push(n.clone().addScaledVector(c,i)),f.push(r.clone().addScaledVector(c,i))}for(let n=0;n<a;n++){let r=d[n],i=d[n+1],a=f[n],o=f[n+1],s=p[n],c=p[n+1];for(let[n,l]of[[r,s],[a,s],[o,c],[r,s],[o,c],[i,c]])e.push(n.x,n.y,n.z),t.push(l.x,l.y,l.z)}}function l8(e,t,n,r,i,a,o,s,c,l,u){let d=new J().subVectors(i,r).cross(new J().subVectors(a,r)).normalize();for(let[f,p,m]of[[r,s,c],[i,l,c],[a,l,u],[r,s,c],[a,l,u],[o,s,u]])e.push(f.x,f.y,f.z),t.push(d.x,d.y,d.z),n.push(p,m)}function u8(e,t,n,r){let i=e.map((t,n)=>{let r=e[(n+1)%e.length].clone().sub(t);return{a:t,ab:r,len:r.lengthSq(),axis:r.clone().normalize()}}),a=new q;function o(e){let n=1/0,r=i[0].axis;for(let t of i){let i=K.clamp(a.subVectors(e,t.a).dot(t.ab)/t.len,0,1),o=a.copy(t.a).addScaledVector(t.ab,i).distanceToSquared(e);o<n&&(n=o,r=t.axis)}return{axis:r,vertex:[e.x,t+Math.sqrt(n)*.68,e.y]}}for(let[t,i,a]of Td.triangulateShape(e,[])){let s=e[i].clone().sub(e[t]),c=e[a].clone().sub(e[t]),l=Array.from({length:n+1},(r,i)=>Array.from({length:n+1-i},(r,a)=>o(e[t].clone().addScaledVector(s,i/n).addScaledVector(c,a/n))));for(let e=0;e<n;e++)for(let t=0;t<n-e;t++){let i=l[e][t],a=l[e+1][t],o=l[e][t+1];r(i.axis,i.vertex,a.vertex,o.vertex),t<n-e-1&&r(a.axis,a.vertex,l[e+1][t+1].vertex,o.vertex)}}}function d8(e,t,n,r,i,a,o,s,c=[],l){let u=1935,d=[];function f(){return(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296}let p=e=>e[Math.floor(f()*e.length)],m=new Map,h=null,g=(e,t)=>(e+95)**2+(t-125)**2<2704?`hero:4a`:(e+25)**2+(t-142)**2<2704?`hero:kirkevej`:e>=-360&&e<=240&&t>=-120&&t<=880?`c:${Math.floor(e/240)},${Math.floor(t/240)}`:`o:${Math.floor(e/480)},${Math.floor(t/480)}`,_=(e,t)=>{let n=h??g(e,t),r=m.get(n);return r||(r={key:n,hero:n.startsWith(`hero:`),minX:e,maxX:e,minZ:t,maxZ:t,surfaces:new Map,lod2Surfaces:new Map,boxes:[],trimBoxes:[],panes:[],chimneyPots:[],planters:[],planterFoliage:[],lamps:[],extras:[]},m.set(n,r)),e<r.minX&&(r.minX=e),e>r.maxX&&(r.maxX=e),t<r.minZ&&(r.minZ=t),t>r.maxZ&&(r.maxZ=t),r},v=`boxes`,y=`trimBoxes`,b=`panes`,x=`chimneyPots`,S=[],C=[],w=[],T=[];function E(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new rr().makeRotationY(-c);l&&d.multiply(new rr().makeRotationX(l)),u&&d.multiply(new rr().makeRotationZ(u)),d.scale(new J(a,o,s)).setPosition(n,r,i),typeof e==`string`?_(n,i)[e].push([d,t]):e.push([d,t])}let D=new pi,O=!1;function k(e,t,n,...r){A(e,t,n,void 0,...r)}function A(e,t,n,r,...i){if(i.length<3)return;O&&j(e,t,...i);let a=i[0],o=_(a[0],a[2]),s=o.surfaces.get(e);s||(s={positions:[],colors:[],uv:[]},o.surfaces.set(e,s));let{positions:c,colors:l,uv:u}=s;D.setHex(t);for(let t=2;t<i.length;t++)for(let a of[i[0],i[t-1],i[t]]){a[0]<o.minX&&(o.minX=a[0]),a[0]>o.maxX&&(o.maxX=a[0]),a[2]<o.minZ&&(o.minZ=a[2]),a[2]>o.maxZ&&(o.maxZ=a[2]),c.push(...a);let t=1;if(r){let[e,n]=r,i=a[1]-e;if(i<.75){let e=K.clamp(i/.75,0,1);t*=.84+.16*e}let o=n-a[1];if(o>=0&&o<.45){let e=K.clamp(o/.45,0,1);t*=.93+.07*e}}l.push(D.r*t,D.g*t,D.b*t);let i=a[0]*n.x+a[2]*n.y;if(e===`tile`)u.push(i/6.4,a[1]/2.25);else{let t=e===`brick`?1.55:e===`cornerPlaster`?4.2:2.8;u.push(i/t,a[1]/t)}}}function j(e,t,...n){if(n.length<3)return;let r=n[0],i=_(r[0],r[2]),a=i.lod2Surfaces.get(e);a||(a={positions:[],colors:[]},i.lod2Surfaces.set(e,a));let{positions:o,colors:s}=a;D.setHex(t);for(let e=2;e<n.length;e++)for(let t of[n[0],n[e-1],n[e]])o.push(...t),s.push(D.r,D.g,D.b)}let M=new Set,N=new Set,P=(e,t)=>e*1e5+t;function F(e,t,n,r){for(let i=Math.floor(e/2);i<=Math.floor(n/2);i++)for(let e=Math.floor(t/2);e<=Math.floor(r/2);e++)M.add(P(i,e))}let I=(e,t)=>!M.has(P(Math.floor(e/2),Math.floor(t/2)));function L(e,t){if(e.length<4)return;let n=1/0,r=-1/0,i=1/0,a=-1/0;for(let[t,o]of e)t<n&&(n=t),t>r&&(r=t),o<i&&(i=o),o>a&&(a=o);let o=(n,r)=>{for(let i=1;i<e.length;i++){let[a,o]=e[i-1],[s,c]=e[i],l=s-a,u=c-o,d=l*l+u*u||1,f=K.clamp(((n-a)*l+(r-o)*u)/d,0,1);if((n-(a+l*f))**2+(r-(o+u*f))**2<=t*t)return!0}return!1};for(let s=Math.floor(n-t);s<=Math.ceil(r+t);s++)for(let n=Math.floor(i-t);n<=Math.ceil(a+t);n++)(o6([e],s,n)||t>0&&o(s,n))&&(M.add(P(Math.floor(s/2),Math.floor(n/2))),N.add(P(s,n)))}for(let e of c)L(e.points,4.5);for(let e of Tb)L(e,1.5);L(wb,1.5);for(let{points:e,width:t}of n){let n=t/2+1.6;e.slice(1).forEach(([r,i],a)=>{let[o,s]=e[a],c=Math.ceil(Math.hypot(r-o,i-s)/2);for(let e=0;e<=c;e++){let a=o+(r-o)*e/(c||1),l=s+(i-s)*e/(c||1);F(a-n,l-n,a+n,l+n);let u=t/2+1.15;for(let e=Math.floor(a-u);e<=Math.ceil(a+u);e++)for(let t=Math.floor(l-u);t<=Math.ceil(l+u);t++)(e-a)**2+(t-l)**2<u**2&&N.add(P(e,t))}})}let R=(e,t,n)=>a.some(([r,i])=>(e-r)**2+(t-i)**2<n*n);function z(e,r,i){let a=13,o;for(let{points:t,width:s}of n)if(!(s<3))for(let n=1;n<t.length;n++){let[c,l]=t[n-1],[u,d]=t[n],f=u-c,p=d-l,m=K.clamp(((e.x-c)*f+(e.y-l)*p)/(f*f+p*p||1),0,1),h=c+f*m-e.x,g=l+p*m-e.y,_=Math.hypot(h,g);if(_>a||_<=s/2+.64||h*r+g*i<.72*_)continue;a=_;let v=1-(s/2-.15)/_;o=[e.x+v*h,e.y+v*g]}if(!o)return;let[s,c]=o,l=Math.ceil(a*2);for(let n=1;n<l;n++){let r=e.x+(s-e.x)*n/l,i=e.y+(c-e.y)*n/l;if(t.some(({points:e})=>Math.abs(e[0][0]-r)<70&&Math.abs(e[0][1]-i)<70&&o6([e],r,i)))return}d.push({points:[[e.x,e.y],o],width:1.28,name:``});for(let t=0;t<=l;t++){let n=Math.round(e.x+(s-e.x)*t/l),r=Math.round(e.y+(c-e.y)*t/l);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)N.add(P(n+e,r+t))}}for(let{points:n,kind:i,eave:o}of t){if(n.length<4)continue;let t=n.slice(0,-1).map(([e,t])=>new q(e,t)),s=new gh().setFromPoints(t);F(s.min.x-1,s.min.y-1,s.max.x+1,s.max.y+1);let c=Math.abs(Td.area(t));for(let e=Math.floor(s.min.x-.6);e<=Math.ceil(s.max.x+.6);e++)for(let t=Math.floor(s.min.y-.6);t<=Math.ceil(s.max.y+.6);t++)N.add(P(e,t));if(c<2)continue;let l=s.getCenter(new q),u=r(l.x,l.y);if(i===`church`||s.containsPoint(new q(-14,40))||Cb(n)!==null)continue;let d=R(l.x,l.y,85)||l.length()<90,m=d||R(l.x,l.y,155),T=Math.hypot(l.x+46,l.y-137)<85?S:b,D=s.containsPoint(new q(-97,128)),M=s.containsPoint(new q(-23,134));h=D?`hero:4a`:M?`hero:kirkevej`:g(l.x,l.y);let I=c<46,L=I&&f()<.42?`timber`:f()<.55?`brick`:`plaster`,B=p(L===`brick`?[0xc8886e,0xb8765d,0xd8cec0,0x9f7261,0xd9a88b,0xa8644c]:L===`timber`?[8153180,0x9e7a5e,6771527,5392449]:[0xdcc492,0xd2b384,0xe4dfd1,0xe2d5ba,0xcfc8bc]),V=p(I?[3882562,4540750,5391420,7031614]:[0xc25d3c,0xd16c47,8016198,4541782,9324339,3883080]);(D||M)&&(L=D?`cornerPlaster`:`plaster`,B=D?0xeed48c:0xe4d7c0,V=D?0xd27044:7228225);let H=o??u+(I?2.45:c>360?3.65:3.15+f()*.55),ee=Math.min(u,...n.map(([e,t])=>r(e,t)))-.6,te=e=>t[(e+1)%t.length],ne=t.reduce((e,n,r)=>n.distanceToSquared(te(r))>t[e].distanceToSquared(te(e))?r:e,0),U=te(ne).clone().sub(t[ne]).normalize();U.x<0&&U.negate();let re=new q(-U.y,U.x);if(D){O=!0;let n=(e,n)=>{let r=new q(e,n);return t.reduce((e,t)=>e.distanceToSquared(r)<t.distanceToSquared(r)?e:t)},i=n(-99.76,124.99),a=n(-85.24,126.09).clone().sub(i).normalize(),o=new q(-a.y,a.x),s=Math.atan2(a.y,a.x),c=r(i.x,i.y),l=(e,t,n)=>[i.x+a.x*e+o.x*t,c+n,i.y+a.y*e+o.y*t];function u(e,t,n,r,i,a,o,c=!1,u=!1){let[d,f,p]=l(e,t,n);E(c?C:u?y:v,o,d,f,p,r,a,i,s)}for(let e of[0,9.5])A(`cornerPlaster`,B,a,[c,c+3.55],l(0,e,-1.7),l(9.2,e,-1.7),l(9.2,e,3.55),l(6.7,e,5.98),l(2.5,e,5.98),l(0,e,3.55)),k(`tile`,V,a,l(2.42,e,5.98),l(6.78,e,5.98),l(4.6,e===0?2:7.5,7.53)),u(4.6,e,5.98,4.52,.38,.16,0xdedbc9);for(let e of[0,9.2]){A(`cornerPlaster`,B,o,[c,c+3.55],l(e,0,-1.7),l(e,9.5,-1.7),l(e,9.5,3.55),l(e,0,3.55));let t=e?9.38:-.18,n=e?6.78:2.42;k(`tile`,V,o,l(t,-.1,3.54),l(n,0,5.98),l(4.6,2,7.53),l(4.6,7.5,7.53),l(n,9.5,5.98),l(t,9.6,3.54)),u(e,4.75,3.52,.36,9.82,.17,0xf2ede2),u(e+(e?.2:-.2),4.75,3.45,.11,9.84,.1,5724506);for(let t of[1.7,4.75,7.8]){for(let n of[-1,1]){let[r,i,a]=l(e+(e?.04:-.04),t+n*.7,1.9);E(y,0xf4efe4,r,i,a,.12,1.48,.08,s)}for(let n of[-1,1]){let[r,i,a]=l(e+(e?.04:-.04),t,1.9+n*.7);E(y,0xf4efe4,r,i,a,.12,.08,1.32,s)}let[n,r,i]=l(e+(e?.03:-.03),t,1.9);E(y,1316892,n,r,i,.02,1.34,1.32,s);let[a,o,c]=l(e+(e?.06:-.06),t,1.9);E(S,4740702,a,o,c,.02,1.34,1.32,s);let[u,d,f]=l(e+(e?.085:-.085),t,1.9);E(y,0xf2ede2,u,d,f,.035,1.34,.06,s);let[p,m,h]=l(e+(e?.1:-.1),t,1.11);E(y,9274747,p,m,h,.22,.08,1.62,s)}}for(let[e,t,n,r]of[[11.14,4.75,3.88,9.5],[10.61,12.37,7.28,5.74]])u(e,t,.92,n,r,4.45,0xebd393),t===4.75&&A(`cornerPlaster`,B,a,[c,c+3.14],l(e-n/2,-.01,-1.7),l(e+n/2,-.01,-1.7),l(e+n/2,-.01,3.14),l(e-n/2,-.01,3.14)),u(e,t,3.19,n+.34,r+.32,.2,0xf3efe4),u(e,t,3.3,n+.38,r+.36,.05,6053469);u(13.82,5.25,.78,1.48,8.5,4.05,0xf2da99),u(13.82,5.2,2.84,1.64,8.73,.19,0xf2eee6),u(13.8,.97,1.59,1.13,.14,2.26,0xf8f8ef),u(13.8,.91,2.07,.91,.02,1.06,1316892);let[d,f,p]=l(13.8,.88,2.07);E(S,4938595,d,f,p,.91,1.06,.02,s),u(13.8,.72,.26,1.28,.6,.51,0xa59c8d),u(6.54,-.04,-.22,13.1,.12,1.52,8288625,!1,!0),u(6.54,-.055,.555,13.14,.15,.045,6972765,!1,!0);for(let e of[.16,9.04,13.02]){let t=e>10?3.12:3.48;u(e,-.09,(t-.15)/2,.085,.085,t+.25,5527644,!1,!0),u(e,-.11,.06,.105,.11,.14,4540749,!1,!0);for(let t of[.9,2.2])u(e,-.06,t,.12,.08,.05,4145991,!1,!0)}for(let e of[-1,1]){let[t,n,r]=l(4.6+e*3.35,-.1,4.76),i=new rr().makeRotationY(-s).multiply(new rr().makeRotationZ(-e*.785));i.scale(new J(3.55,.13,.16)).setPosition(t,n,r),_(t,r).trimBoxes.push([i,0xf5eee0]),u(4.6+e*4.12,-.078,3.55,.95,.15,.13,0xeee7d8,!1,!0)}for(let[e,t,n,r]of[[1.32,1.61,1.15,2.56],[3.57,1.76,2.1,1.97],[6.06,1.84,1.24,1.48],[7.98,1.84,1.24,1.48],[3.59,4.72,1.17,1.48],[5.65,4.72,1.17,1.48],[10.37,1.68,1.18,2.18],[12.03,1.85,1.12,1.31]]){let i=e<4&&t<3,a=e===1.32||e===10.37,o=i?4404520:0xe8e2d3,c=i?.075:.06;for(let i of[-1,1])u(e+i*(n/2+c/2),-.075,t,c,.12,r+c*2,o,!1,!0);for(let i of[-1,1])u(e,-.075,t+i*(r/2+c/2),n,.12,c,o,!1,!0);if(u(e,-.045,t,n,.02,r,1448994,!1,!0),e===3.57&&(u(e,-.064,t+.08,n-.16,.015,r-.22,3878948,!1,!0),u(e,-.078,t-r/2+.28,n-.1,.04,.48,2500910,!1,!0),u(e-.45,-.082,t-.08,.36,.035,.96,5654326,!1,!0),u(e+.42,-.082,t-.16,.42,.035,.78,4668206,!1,!0)),i)u(e,-.102,t,n,.02,r,3358789,!0);else{let[i,a,o]=l(e,-.092,t);E(S,5398890,i,a,o,n,r,.02,s)}if(a){let a=i?4404520:0xeae5d9,o=t-r/2;u(e,-.132,t+r/2-.45,n,.05,.09,a,!1,!0),u(e,-.135,o+.28,n,.05,.54,a,!1,!0),u(e,-.162,o+.1,n-.08,.02,.18,i?8747106:7105125,!1,!0),u(e,-.15,o-.02,n+.16,.2,.06,6051922,!1,!0),u(e+.42,-.168,t-.12,.045,.02,.2,0xb29e74,!1,!0),u(e+.4,-.2,t-.1,.11,.045,.028,0xc2af84,!1,!0);let s=o-.03;for(let t=0;t<2;t++)u(e,-.28-t*.27,s-.38-t*.13,1.61+t*.12,.54,.76,0xa09b8e)}else if(!i)u(e,-.125,t,.045,.035,r,0xe8e2d3,!1,!0);else{u(e,-.125,t+r*.24,n,.04,.055,4404520,!1,!0);for(let n of[-.42,.42])u(e+n,-.122,t-r*.13,.04,.035,r*.72,4404520,!1,!0);u(e,-.13,t-r/2+.18,n,.05,.34,3878692,!1,!0)}u(e,-.13,t-r/2-.075,n+.25,.28,.1,8221805,!1,!0)}for(let e of[2.28,5.05,7.05])u(e,-.1,2.38,.09,.04,.24,3945257,!1,!0),u(e,-.22,2.37,.12,.18,.26,5062445),u(e,-.24,2.51,.16,.2,.04,3945257,!1,!0),u(e,-.27,2.41,.09,.14,.14,0xf7dca0);u(4.6,4.75,7.55,.25,5.8,.17,0xa85032),u(4.5,6.45,7.96,.79,.64,1.8,9324342),u(4.5,6.45,8.81,.9,.75,.08,8076333),u(4.5,6.45,8.89,.94,.79,.1,4801596);for(let e of[-.18,.18]){let[t,n,r]=l(4.5+e,6.45,9.1);E(x,9325624,t,n,r,1,1,1,s)}let[m,,h]=l(-.98,-.46,0),g=r(m,h);E(v,9673114,m,g+1.52,h,.072,3.3,.072);for(let[t,n,r]of[[.395,0,0xb5442f],[.353,-.045,9213844]]){let i=new X(new of(t,24,12),new Z({color:r,roughness:.21,metalness:n?.86:.22}));i.position.set(m+n*.7,g+2.69,h+n*.72),i.scale.z=.22,i.rotation.y=.78,e.add(i),_(m,h).extras.push(i)}for(let e=0;e<4;e++){let[t,,n]=l(-.52,.45+e*.69,0);w.push([t,r(t,n),n,s+Math.PI/2])}O=!1;continue}let ie=Td.isClockWise(t)?1:-1,ae=ne,oe=1/0;m&&!I&&t.forEach((e,t)=>{let n=te(t);if(e.distanceTo(n)<3.2)return;let r=e.clone().lerp(n,.5),i=n.clone().sub(e).normalize().rotateAround(new q,ie*Math.PI/2);for(let[e,n]of a){let a=e-r.x,o=n-r.y,s=Math.hypot(a,o),c=(a*i.x+o*i.y)/s;if(s>45||c<.55)continue;let l=s+12*(1-c);l<oe&&(oe=l,ae=t)}});let se=t.map(e=>e.dot(re)),ce=(Math.max(...se)-Math.min(...se))/2;if(ce<.1)continue;let le=Math.min(...se)+ce,ue=t.map(e=>e.dot(U)),de=c>65&&c<1100&&c<1.82*ce*(Math.max(...ue)-Math.min(...ue))&&(R(l.x,l.y,55)||Math.hypot(l.x+25,l.y-145)<135),fe=e=>e.dot(re)-le,pe=Math.min(ce*(I?.39:.65),I?1.5:3.9),me=e=>[e.x,H+(de?0:pe*(1-Math.abs(fe(e))/ce)),e.y],he=de?Math.min(ce*.45,2.8):pe,ge=e=>[e.x,H+he*Math.max(0,1-Math.abs(fe(e))/ce),e.y],_e=(e,t)=>e.clone().lerp(t,fe(e)/(fe(e)-fe(t))),ve=c>=24;if(de){if(u8(t,H,d?8:4,(e,...t)=>k(`tile`,V,e,...t)),ve)for(let e of Td.triangulateShape(t,[]))j(`tile`,V,ge(t[e[0]]),ge(t[e[1]]),ge(t[e[2]]))}else for(let e of Td.triangulateShape(t,[]))for(let n of[-1,1]){let r=[];e.forEach((i,a)=>{let o=t[i],s=t[e[(a+1)%3]];n*fe(o)>=0&&r.push(me(o)),fe(o)*fe(s)<0&&r.push(me(_e(o,s)))}),k(`tile`,V,U,...r),ve&&j(`tile`,V,...r)}let ye=p(L===`brick`?[0xe6dfd0,0xddd6c7,3885634,4603188]:[0xe4ddd0,3951426,4865331,0xd9d1c2]),be=p([2966328,3820116,6768177,6565416,0xdfd8ca]),xe=L===`timber`?4076589:ye===3885634?3819071:0xe5dfd1,Se=V===4541782||V===3883080||V===3882562||V===4540750?3290684:8012339;if(t.forEach((e,t)=>{let n=te(t),i=e.distanceTo(n);if(i<.01)return;let a=[me(e),me(n)];if(fe(e)*fe(n)<0&&a.splice(1,0,me(_e(e,n))),A(L,B,n.clone().sub(e).normalize(),[u,H],[e.x,ee,e.y],...a,[n.x,ee,n.y]),ve){let t=de?[ge(e),ge(n)]:a;j(L,B,[e.x,ee,e.y],...t,[n.x,ee,n.y])}if(!m)return;let o=Math.atan2(n.y-e.y,n.x-e.x),s=-Math.sin(o)*ie,c=Math.cos(o)*ie,f=e.clone().lerp(n,.5),p=L===`brick`?5654592:L===`timber`?4932670:6379856,h=Math.max(.85,u-Math.min(r(e.x,e.y),r(n.x,n.y))+.95);if(E(y,p,f.x,u+.34-h/2,f.y,i,h,.13,o),d&&E(y,7958629,f.x,u+.35,f.y,i+.04,.045,.16,o),I&&d&&(E(y,4602417,e.x,(u+H)/2,e.y,.11,H-u+.4,.11,o),t===ae&&i>=2.2)){let e=r(f.x,f.y);E(v,5522487,f.x+s*.06,e+.98,f.y+c*.06,.88,1.92,.05,o),E(y,3878951,f.x+s*.09,e+.98,f.y+c*.09,.94,1.98,.03,o)}if((de||Math.abs(fe(e)-fe(n))<.35)&&(E(v,4076847,f.x,H-.03,f.y,i+.18,.12,.42,o),d&&!I&&E(y,xe,f.x+s*.19,H-.01,f.y+c*.19,i+.2,.14,.05,o)),d&&!I&&!de&&fe(e)*fe(n)<0){let t=_e(e,n);for(let r of[e,n]){let n=r.distanceTo(t);if(n<.5)continue;let i=Math.hypot(n,pe),a=r.clone().lerp(t,.5),l=r===e?Math.atan2(pe,n):-Math.atan2(pe,n);E(y,xe,a.x+s*.065,H+pe/2,a.y+c*.065,i+.16,.13,.11,o,0,l)}}if(I||i<2.8)return;if(d&&i>3.5&&(de||Math.abs(fe(e)-fe(n))<.35)){let t=e.x*.97+n.x*.03+s*.15,a=e.y*.97+n.y*.03+c*.15,l=r(t,a);E(y,5988452,t,(l+H)/2,a,.085,H-l+.12,.085,o),E(y,4540749,t,l+.12,a,.105,.14,.105,o);for(let e of[.95,2.15])l+e<H-.3&&E(y,4080198,t-s*.03,l+e,a-c*.03,.115,.045,.09,o);E(y,6514539,f.x+s*.225,H-.07,f.y+c*.225,i+.04,.1,.12,o)}let g=Math.max(1,Math.floor(i/(M?2.45:2.55+.72*Math.abs(Math.sin(l.x))))),_=Math.abs(Math.floor(l.x*13.7+l.y*7.3+t*19));for(let a=0;a<g;a++){let f=e.clone().lerp(n,(a+.5)/g),p=r(f.x,f.y),m=t===ae&&a===Math.floor(g/(M?3:2))&&H-p>2.42;if(!m&&!M&&g>=5){let e=(a+_)%g;if(e===Math.floor(g*.35)||g>=8&&e===Math.floor(g*.78))continue}let h=!m&&!M&&g>=5&&(a+_)%g===Math.floor(g*.62),b=Math.max(.56,Math.min(1.02,u+.92-p))+(h?.18:0);if(!m&&H-p<1.78)continue;let x=m?2.25:Math.min(H-p-b-.27,(1.14+.24*Math.abs(Math.sin(l.y)))*(h?.78:1)),S=m?p+1.08:p+b+x/2,C=m?1.01:Math.min(i/g-.52,M?1.52:1+.45*Math.abs(Math.cos(l.x)))*(h?.62:1),w=(e,t,n,r,i,a=v,l=.055)=>E(a,e,f.x+s*t,S+n,f.y+c*t,r,i,l,o),D=Math.sin(f.x*23.37+f.y*8.15),O=m?be:D<-.33?5398890:D>.57?6379854:5005161;if(!d){w(O,.055,0,C,x,m?v:T,.03);continue}let k=m?.065:.055,A=ye,j=Math.cos(o),N=Math.sin(o);for(let e of[-1,1])E(y,A,f.x+s*.075+j*e*(C/2+k/2),S,f.y+c*.075+N*e*(C/2+k/2),k,x+k*2,.1,o);for(let e of[-1,1])w(A,.075,e*(x/2+k/2),C,k,y,.1);if(w(L===`brick`?8078131:0xcbc3b5,.052,x/2+k+.065,C+k*2+.08,.12,y,.065),w(1712424,.035,0,C,x,y,.02),w(O,.058,0,C,x,m?v:T,.018),!m)h||w(A,.082,0,.042,x,y,.03),!M&&l.x%3<1&&w(A,.084,x*.17,C,.04,y,.03),!M&&i>9&&R(f.x,f.y,65)&&w(A,.084,-x*.17,C,.032,y,.03),w(L===`brick`&&D>.2?8211516:9340540,.115,-x/2-.075,C+.24,.08,y,.22);else{R(f.x,f.y,34)&&z(f,s,c),w(5398890,.084,.48,C-.26,.72,T,.02),w(2761759,.08,-.45,C-.28,.74,y,.015),w(be,.088,-.45,C-.36,.64,y,.02),w(0xc9a959,.108,-.04,.14,.032,y,.032),w(0xb39449,.095,-.06,.04,.16,y,.02),w(6906973,.14,-1.04,C+.28,.055,y,.22),w(9012348,.28,-1.08,C+.52,.16,v,.62),w(0xe8e2d4,.06,.45,.15,.11,y,.02),H-p>2.72&&w(4801602,.35,1.31,C+.5,.105,v,.77);let e=C/2+.24;if(E(y,3881012,f.x+s*.14+j*e,S+.65,f.y+c*.14+N*e,.11,.18,.14,o),E(y,0xf6dfa4,f.x+s*.16+j*e,S+.63,f.y+c*.16+N*e,.075,.11,.09,o),R(f.x,f.y,45)){let e=f.x+s*.38-j*(C/2+.32),t=f.y+c*.38-N*(C/2+.32),n=r(e,t);E(`planters`,0xa6583d,e,n+.14,t,1,1,1,o),E(`planterFoliage`,5008187,e,n+.31,t,1,1,1,o)}}}}),!I&&!de&&d){let e=[];for(let n=0;n<t.length;n++){let r=t[n],i=te(n),a=fe(r),o=fe(i);if(a<=0&&o>0||o<=0&&a>0){let t=a/(a-o),n=(r.x+(i.x-r.x)*t)*U.x+(r.y+(i.y-r.y)*t)*U.y;e.push(n)}}e.sort((e,t)=>e-t);let r=Math.atan2(U.y,U.x),i=0,a=null;for(let t=0;t+1<e.length;t+=2){let n=e[t],o=e[t+1],s=o-n;if(s<.4)continue;let c=s+.16,l=U.clone().multiplyScalar((n+o)*.5).addScaledVector(re,le);E(y,Se,l.x,H+pe+.04,l.y,c,.13,.22,r),c>i&&(i=c,a=l)}if(a&&pe>1.8&&ce>3.2&&i>10&&f()<.38){let e=Math.atan2(pe,ce),t=i>18?2:1;for(let o=0;o<t;o++){let s=t===1?.42:.28+o*.44,c=a.clone().addScaledVector(U,(s-.5)*(i-3)).addScaledVector(re,ce*.45);if(!o6([n],c.x,c.y))continue;let l=H+pe*.55;E(y,3882304,c.x,l,c.y,.92,.09,1.12,r,e),E(b,3951444,c.x,l+.035,c.y,.78,.04,.96,r,e)}}}if(!I&&(f()<.65||c>140)){if(de)m&&(E(v,9588029,l.x,H+1.8,l.y,.66,2,.66),E(v,8273970,l.x,H+2.75,l.y,.74,.09,.74),E(v,4538685,l.x,H+2.83,l.y,.78,.09,.78),d&&E(x,9325624,l.x,H+3.03,l.y,1,1,1));else{let e=c>320?[.24,.72]:[.32];for(let n of e){let e=t[ne].clone().lerp(te(ne),n);e.addScaledVector(re,-fe(e)*.82),E(v,9588029,e.x,H+pe,e.y,.68,2.1,.68),E(v,8273970,e.x,H+pe+.99,e.y,.76,.09,.76),E(v,4538685,e.x,H+pe+1.08,e.y,.8,.09,.8),d&&(E(x,9325624,e.x-.15,H+pe+1.28,e.y,1,1,1),E(x,9325624,e.x+.15,H+pe+1.28,e.y,1,1,1))}}}}h=null;function B(e,t,n){T.push([e,r(e,t),t,n]),F(e-1,t-1,e+1,t+1),N.add(P(Math.round(e),Math.round(t)))}let V=c.map(e=>e.points);for(let[e,t]of i.trees)V.length&&o6(V,e,t)||e8(e,t)||(R(e,t,330)||Math.hypot(e,t)<90)&&(t>0&&t<38&&Math.abs(e)<8?t<32&&B(e,t,1.1+f()*.55):B(e,t,1.8+f()*1.75));F(-31,-22,46,34);for(let[e,t]of i.groups)if(R(e,t,350))for(let n=0;n<6;n++){let n=e+f()*16-8,r=t+f()*16-8;I(n,r)&&!e8(n,r)&&B(n,r,2.1+f()*2)}for(let e of i.woods){let t=new gh().setFromPoints(e.map(([e,t])=>new q(e,t)));for(let n=t.min.y;n<t.max.y;n+=7){let t=[];e.slice(1).forEach(([r,i],a)=>{let[o,s]=e[a];s>n!=i>n&&t.push(o+(r-o)*(n-s)/(i-s))}),t.sort((e,t)=>e-t);for(let e=1;e<t.length;e+=2)for(let r=t[e-1];r<t[e];r+=7){let e=r+f()*4,t=n+f()*4;R(e,t,440)&&I(e,t)&&!e8(e,t)&&B(e,t,3+f()*2.5)}}}for(let{points:e}of t)if(e.length&&R(...e[0],190))for(let t=0;t<2;t++){let[t,n]=e[Math.floor(f()*e.length)],r=t+f()*30-15,i=n+f()*30-15;I(r,i)&&!e8(r,i)&&B(r,i,1.45+f()*2.2)}let H=[{post:0xb6afa0,cap:0xd0cab9,rail:0xbdb6a7,planks:[0xc9c2b2,0xc3bcac,0xcec7b8]},{post:7757385,cap:9072728,rail:8349264,planks:[9401436,8743764,9927522]},{post:3484968,cap:4405554,rail:3747882,planks:[4076847,3616553,4537140]},{post:5661269,cap:7043177,rail:6122076,planks:[6714213,6187869,7240557]}];for(let e of[...i.hedges,...i.fences]){let t=i.hedges.includes(e),n=!t&&f()<.24;if(n){let t=0;for(let n=1;n<e.length;n++){let[r,i]=e[n-1],[a,s]=e[n],c=Math.hypot(a-r,s-i),l=Math.max(1,Math.ceil(c));if(R((r+a)/2,(i+s)/2,26+c/2))for(let e=0;e<l;e++){let n=(e+.5)/l,u=r+(a-r)*n,d=i+(s-i)*n;!o6(o,u,d)&&!N.has(P(Math.round(u),Math.round(d)))&&!(d<34&&Math.abs(u)<35)&&R(u,d,22)&&(t+=c/l)}}t<1.5&&(n=!1)}let s=H[Math.floor(f()*H.length)],c=!t&&f()<.56;for(let i=1;i<e.length;i++){let[l,u]=e[i-1],[d,m]=e[i],h=Math.hypot(d-l,m-u),g=Math.atan2(m-u,d-l),_=Math.max(1,Math.ceil(h));if(R((l+d)/2,(u+m)/2,(t?170:26)+h/2))for(let e=0;e<_;e++){let i=(e+.5)/_,b=l+(d-l)*i,x=u+(m-u)*i;if(o6(o,b,x)||N.has(P(Math.round(b),Math.round(x)))||x<34&&Math.abs(b)<35)continue;let S=r(b,x);if(t&&e%5==1&&I(b,x)&&B(b,x,1.8+f()*1.6),R(b,x,t?55:22)){if(n){for(let e of[-1,1]){let t=e*(h/_-.11)*.5,n=b+t*Math.cos(g),i=x+t*Math.sin(g),a=r(n,i);E(v,s.post,n,a+.34,i,.102,1.14,.106,g),E(y,s.cap,n,a+.924,i,.128,.055,.132,g)}for(let e=-2;e<=2;e++){let t=e*.2*h/_;E(v,p(s.planks),b+t*Math.cos(g),S+.38,x+t*Math.sin(g),.124,.89+(f()-.5)*.02,.044,g)}for(let e of[.2,.62])E(v,s.rail,b,S+e,x,h/_+.02,.068,.068,g)}else w.push([b,S,x,g]),e%3==0&&R(b,x,18)&&f()<.22&&E(y,8090989,b,S+.04,x,h/_,.14,.18,g);if(c&&R(b,x,8)){let e=a.reduce((e,t)=>(e[0]-b)**2+(e[1]-x)**2<(t[0]-b)**2+(t[1]-x)**2?e:t),t=Math.sign(Math.sin(g)*(e[0]-b)-Math.cos(g)*(e[1]-x)),n=Math.sin(g)*t*.63,r=-Math.cos(g)*t*.63,i=f()<.5?7304568:3554110,o=p([9344409,9319211,3097656,3554110]),s=b+n,l=x+r;E(v,i,s,S+.56,l,.048,1.22,.048,g),E(y,i,s,S+.03,l,.14,.06,.14,g),E(v,o,s,S+1.07,l,.36,.39,.18,g),E(y,o===9344409?0x9fa6aa:o,s+n*.02,S+1.28,l+r*.02,.39,.055,.22,g,t*.22),E(y,2369579,s+n*.145,S+1.18,l+r*.145,.28,.045,.025,g),E(y,0xe5e0d4,s+n*.145,S+1.02,l+r*.145,.14,.045,.02,g),c=!1}}}}}let ee=[[-18.25,141.55],[-89,109],[-248,722],[92,731]],te=(e,t)=>{let r=1/0;for(let{points:i,width:a}of n)for(let n=1;n<i.length;n++){let[o,s]=i[n-1],[c,l]=i[n],u=c-o,d=l-s,f=u*u+d*d||1,p=K.clamp(((e-o)*u+(t-s)*d)/f,0,1),m=Math.hypot(o+u*p-e,s+d*p-t)-a/2;m<r&&(r=m)}return r},ne=(e,t,n)=>ee.some(([r,i])=>(r-e)**2+(i-t)**2<n*n),U=t.filter(e=>e.points.length>=4).map(e=>new gh().setFromPoints(e.points.map(([e,t])=>new q(e,t))).getCenter(new q)),re=[],ie=0;for(let{points:e,width:t,name:i}of n){if(t<3||i!==`Østergade`&&i!==`Vestergade`)continue;let n=18;for(let i=1;i<e.length;i++){let[a,s]=e[i-1],[c,l]=e[i],u=Math.hypot(c-a,l-s);if(u<.5)continue;let d=(c-a)/u,f=(l-s)/u;for(;n<=u;){let e=a+d*n,i=s+f*n;if(U.some(t=>(t.x-e)**2+(t.y-i)**2<1764)){let n=ie%2==0?1:-1;for(let a of[n,-n]){let n=t/2+1.42,s=e-f*n*a,c=i+d*n*a;if(I(s,c)&&!o6(o,s,c)&&te(s,c)>=1.15&&!ne(s,c,4.2)&&!re.some(e=>(e.x-s)**2+(e.z-c)**2<784)){let t=Math.atan2(i-c,e-s);re.push({x:s,y:r(s,c),z:c,yaw:t}),ie++;break}}}n+=40}n-=u}}let ae=[];for(let e of o){if(e.length<4)continue;let t=0,n=0;for(let[r,i]of e)t+=r,n+=i;if(t/=e.length,n/=e.length,!(Math.hypot(t+95,n-123)<25))for(let i=0;i<e.length&&!(ae.length>=10);i+=Math.max(1,Math.floor(e.length/4))){let[a,s]=e[i],c=a-t,l=s-n,u=Math.hypot(c,l)||1,d=a+c/u*1.55,f=s+l/u*1.55;if(I(d,f)&&!o6(o,d,f)&&te(d,f)>=1.3&&!ne(d,f,3.5)&&!re.some(e=>(e.x-d)**2+(e.z-f)**2<9)&&!ae.some(([e,t])=>(e-d)**2+(t-f)**2<12.25)){let e=r(d,f);E(v,8091762,d,e+.14,f,.18,1.05,.18),E(v,6446938,d,e+.68,f,.2,.06,.2),ae.push([d,f])}}}let oe=0;for(let{points:e,kind:n}of t){if(n===`church`||Cb(e)!==null||e.length<4||oe>=8)continue;let t=e[0][0],i=e[0][1];if(!R(t,i,28)||f()>.25)continue;let s=a.reduce((e,n)=>(e[0]-t)**2+(e[1]-i)**2<(n[0]-t)**2+(n[1]-i)**2?e:n),c=s[0]-t,l=s[1]-i,u=Math.hypot(c,l)||1,d=t+c/u*2.2,m=i+l/u*2.2;if(I(d,m)&&!o6(o,d,m)&&te(d,m)>=2.2&&!ne(d,m,3.5)){let e=r(d,m),t=Math.atan2(l,c)+Math.PI/2,n=p([8019783,6113850,6779492]);E(y,n,d,e+.44,m,1.35,.05,.42,t),E(y,n,d-Math.sin(t)*.19,e+.72,m+Math.cos(t)*.19,1.35,.28,.045,t);for(let n of[-.55,.55]){let r=d+Math.cos(t)*n,i=m+Math.sin(t)*n;E(y,3882302,r,e+.22,i,.05,.44,.38,t)}oe++}}(function(e,t,n,r){let i=19327,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=function(e){let t=w6(512,t=>{for(let n=0;n<4;n++){t.save(),t.translate(256+n%2*512,256+Math.floor(n/2)*512);for(let n=0;n<8;n++){let r=-Math.PI*.5+(n/7-.5)*2.75+(e()-.5)*.25,i=128+e()*44,a=Math.cos(r)*i,o=Math.sin(r)*i*.92;t.strokeStyle=`#483a26`,t.lineWidth=3.2,t.lineCap=`round`,t.beginPath(),t.moveTo(0,72),t.quadraticCurveTo(a*.42,o*.42+32,a,o),t.stroke();for(let n=0;n<10;n++){let i=.16+n/10*.82,s=a*i,c=72*(1-i)*(1-i)+(o*.42+32)*2*(1-i)*i+o*i*i;for(let n of[-1,1]){let a=r+n*(.55+e()*.5),o=(18+e()*12)*(1.06-i*.25),l=s+Math.cos(a)*o*.48,u=c+Math.sin(a)*o*.48;if(Math.hypot(l,u)>192)continue;let d=24+i*14+e()*12-u*.03,f=84+e()*18-i*5,p=46+e()*14;sb(t,l,u,a,o,o*(.45+e()*.12),`hsl(${f} ${p}% ${d}%)`,`hsla(${f-8} 54% ${Math.min(62,d+18)}%, 0.30)`)}}}for(let n=0;n<82;n++){let n=e()*y6,r=Math.sqrt(e())*155,i=Math.cos(n)*r,a=Math.sin(n)*r*.94,o=16+e()*14,s=24+e()*16-a*.036,c=80+e()*22;sb(t,i,a,n+(e()-.5)*1.1,o,o*.48,`hsl(${c} ${46+e()*14}% ${s}%)`,`hsla(${c-10} 54% ${Math.min(62,s+18)}%, 0.28)`)}t.restore()}},1024);return E6(t,[64,102,34]),{map:T6(t,!0,4),normalMap:eb(t,2,256,!1)}}(a),s=function(e){let t=w6(512,t=>{for(let n=0;n<4;n++){t.save(),t.translate(256+n%2*512,256+Math.floor(n/2)*512);for(let n=0;n<7;n++){let r=n/7*y6+(e()-.5)*.35,i=122+e()*42,a=Math.cos(r)*i,o=Math.sin(r)*i*.92;t.strokeStyle=`#443726`,t.lineWidth=3.8,t.lineCap=`round`,t.beginPath(),t.moveTo(0,42),t.quadraticCurveTo(a*.45+(e()-.5)*20,o*.45+20,a,o),t.stroke();for(let n=0;n<4;n++){let r=.25+n/3*.72,i=a*r+(e()-.5)*14,s=42*(1-r)+o*r+(e()-.5)*14,c=7+Math.floor(e()*4);for(let n=0;n<c;n++){let a=n/c*y6+e()*.5,o=20+e()*13,l=i+Math.cos(a)*o*.46,u=s+Math.sin(a)*o*.46;if(Math.hypot(l,u)>192)continue;let d=21+r*13+e()*13-u*.03,f=74+e()*18;cb(t,l,u,a,o,o*.46,`hsl(${f} ${42+e()*14}% ${d}%)`,`hsla(${f-8} 48% ${Math.min(58,d+16)}%, 0.28)`)}}}t.restore()}},1024);return E6(t,[58,86,30]),{map:T6(t,!0,4),normalMap:eb(t,2.2,256,!1)}}(a),c=function(e){let t=w6(512,t=>{for(let n=0;n<4;n++){t.save(),t.translate(256+n%2*512,256+Math.floor(n/2)*512);for(let n=0;n<14;n++){let n=(e()-.5)*150,r=-140+e()*95,i=n+(e()-.5)*105,a=Math.min(182,r+135+e()*130),o=(n+i)*.5+(e()-.5)*42,s=r+(a-r)*.34;t.strokeStyle=`#5a4836`,t.lineWidth=1.5+e()*1,t.beginPath(),t.moveTo(n,r),t.quadraticCurveTo(o,s,i,a),t.stroke();let c=12+Math.floor(e()*6);for(let l=0;l<c;l++){let u=l/c,d=(1-u)*(1-u)*n+2*(1-u)*u*o+u*u*i,f=(1-u)*(1-u)*r+2*(1-u)*u*s+u*u*a;if(Math.hypot(d,f)>192)continue;let p=l%2?1:-1,m=Math.PI*.5+p*(.42+e()*.65),h=12+e()*9,g=30+e()*18-f*.024,_=84+e()*16;lb(t,d+p*(4+e()*5),f,m,h,h*.52,`hsl(${_} ${48+e()*14}% ${g}%)`)}}t.restore()}},1024);return E6(t,[82,124,42]),{map:T6(t,!0,4),normalMap:eb(t,1.8,256,!1)}}(a),l=function(e){let t=w6(512,t=>{for(let n=0;n<4;n++){t.save(),t.translate(256+n%2*512,256+Math.floor(n/2)*512);let r=n===3;for(let n=0;n<155;n++){let n=e()*y6,r=Math.sqrt(e())*172,i=Math.cos(n)*r,a=Math.sin(n)*r*.92,o=14+e()*10,s=24+e()*16-a*.032,c=84+e()*22;sb(t,i,a,n+(e()-.5)*1.1,o,o*.48,`hsl(${c} ${46+e()*14}% ${s}%)`,`hsla(${c-8} 52% ${Math.min(62,s+18)}%, 0.28)`)}if(r)for(let n=0;n<5;n++){let n=e()*y6,r=30+e()*100,i=Math.cos(n)*r,a=Math.sin(n)*r*.85-10;for(let n=0;n<16;n++){let n=e()*y6,r=Math.sqrt(e())*15;t.fillStyle=`rgba(244,240,214,0.88)`,t.beginPath(),t.arc(i+Math.cos(n)*r,a+Math.sin(n)*r,2+e()*1.8,0,y6),t.fill()}}t.restore()}},1024);return E6(t,[70,108,38]),{map:T6(t,!0,4),normalMap:eb(t,1.9,256,!1)}}(a),u=ub(a,!1),d=ub(a,!0),f=function(e){let t=w6(256,t=>{t.fillStyle=`#2b461a`,t.fillRect(0,0,512,512);for(let n=0;n<320;n++){let n=e()*512,r=e()*512,i=-Math.PI*.5+(e()-.5)*1.5,a=10+e()*24;t.strokeStyle=`rgba(42,36,22,0.42)`,t.lineWidth=1.6+e()*1.6,t.beginPath(),t.moveTo(n,r),t.lineTo(n+Math.cos(i)*a,r+Math.sin(i)*a),t.stroke()}for(let n=0;n<2;n++){let r=n===0?1800:1600;for(let i=0;i<r;i++){let r=e()*524-6,i=e()*524-6,a=e()*y6,o=(n===0?5.2:4.2)+e()*4.8;t.fillStyle=`hsl(${82+e()*22} ${40+e()*14}% ${(n===0?22:30)+e()*16}%)`,t.beginPath(),t.ellipse(r,i,o,o*.5,a,0,y6),t.fill()}}},512),n=T6(t,!0,8);n.wrapS=n.wrapT=gi;let r=eb(t,2.8,256,!0),i=w6(256,t=>{for(let n=0;n<4;n++){t.save(),t.translate(128+n%2*256,128+Math.floor(n/2)*256);for(let n=0;n<65;n++){let n=e()*y6,r=Math.sqrt(e())*78,i=Math.cos(n)*r,a=Math.sin(n)*r*.92,o=7.5+e()*6.5;t.fillStyle=`hsl(${86+e()*18} 42% ${22+e()*12}%)`,t.beginPath(),t.ellipse(i,a,o,o*.52,e()*y6,0,y6),t.fill()}for(let r=0;r<140;r++){let r=e()*y6,i=.78+.22*Math.sin(r*5+n*1.4)+.1*Math.cos(r*3),a=Math.sqrt(e())*94*i,o=Math.cos(r)*a,s=Math.sin(r)*a*.92,c=6.2+e()*6.2,l=a>58,u=l?78+e()*18:84+e()*20,d=44+e()*14,f=(l?32:25)+e()*14-s*.045;sb(t,o,s,r+(e()-.5)*1.2,c*1.55,c*.56,`hsl(${u} ${d}% ${f}%)`,`hsla(${u-8} 52% ${Math.min(60,f+15)}%, 0.24)`)}t.restore()}},512);return E6(i,[68,102,40]),{coreMap:n,coreNormal:r,sprigMap:T6(i,!0,4),sprigNormal:eb(i,2,256,!1)}}(a),p=w6(256,e=>{e.strokeStyle=`#6c5d4c`,e.lineWidth=22,e.lineCap=`round`,e.beginPath(),e.moveTo(256,512),e.quadraticCurveTo(252,410,256,295),e.stroke();for(let[t,n]of[[208,255],[304,245],[242,220]])e.lineWidth=10,e.beginPath(),e.moveTo(256,325),e.lineTo(t,n),e.stroke();for(let t=0;t<290;t++){let t=a()*y6,n=.8+.18*Math.sin(t*5+.6)+.1*Math.cos(t*3-.5),r=Math.sqrt(a())*188*n,i=256+Math.cos(t)*r,o=216+Math.sin(t)*r*.88,s=30+a()*20-(o-216)*.055,c=80+a()*20;sb(e,i,o,t+(a()-.5),24+a()*18,13+a()*10,`hsl(${c} ${40+a()*14}% ${s}%)`,`hsla(${c-8} 48% ${Math.min(64,s+16)}%, 0.24)`)}},512);E6(p,[74,108,42]);let m=T6(p,!0,4),h=tb(128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(0,0,0,0.62)`),t.addColorStop(.34,`rgba(0,0,0,0.26)`),t.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}),g=(e,t)=>e>=-360&&e<=240&&t>=-120&&t<=880?`c:${Math.floor(e/240)},${Math.floor(t/240)}`:`o:${Math.floor(e/480)},${Math.floor(t/480)}`,_=new ib(240),v=new ib(240),y=new ib(240),b=new ib(240),x=new ib(240),S={beech:[0,.5],oak:[.5,.5],birch:[0,0],garden:[.5,0]},C=new ib(240),w=new ib(240),T=new ib(240),E=new ib(220),D=new ai,O=new J(0,1,0),k=new J,A=new pi,j=new pi(7101002),M=new pi(0xdcd6c8);function N(e,t,n,r,i,a){k.subVectors(n,t);let o=k.length();o<.05||(D.position.lerpVectors(t,n,.5),D.scale.set(r,o,r),D.quaternion.setFromUnitVectors(O,k.normalize()),D.updateMatrix(),e.add(D.position.x,D.position.z,D.matrix,i,a))}for(let[e,n,r,i]of t){let t=g(e,r),o=Math.abs(e)<8&&r>8&&r<32,s=a(),c;c=o?a()<.65?`beech`:`garden`:i<1.95?s<.45?`garden`:s<.72?`birch`:`beech`:s<.42?`beech`:s<.72?`oak`:s<.9?`birch`:`garden`;let l=c===`birch`,u=S[c],d=l?M:j,f=l?v:_;D.position.set(e,n+.026,r);let p=i*(c===`birch`?.66:c===`oak`?.95:.82);D.scale.set(p,1,p),D.rotation.set(0,0,0),D.updateMatrix(),b.add(e,r,D.matrix,void 0,t);let m=c===`oak`?1.05+a()*.26:c===`birch`?.76+a()*.2:c===`garden`?.92+a()*.22:.94+a()*.24,h=c===`birch`?1.14+a()*.22:c===`oak`?.84+a()*.18:c===`garden`?.78+a()*.16:.92+a()*.22,E=i*(c===`birch`?2.45:c===`garden`?1.65:2.05)*h,P=i*(c===`oak`?.105+a()*.03:c===`birch`?.056+a()*.02:.082+a()*.026),F=i*(a()-.5)*.22,I=i*(a()-.5)*.22,L=a()*y6,R=new J(e,n,r),z=new J(e+F,n+E,r+I);k.subVectors(z,R);let B=k.length();D.position.set(e,n,r),D.quaternion.setFromUnitVectors(O,k.clone().normalize()),D.rotateY(L),D.scale.set(P,B,P),D.updateMatrix(),f.add(e,r,D.matrix,void 0,t),C.add(e,r,D.matrix,d,t);let V=a()*y6,H=[],ee=[];for(let e=0;e<5;e++){let r=V+e/5*y6+(a()-.5)*.45,o=(c===`garden`?.34:.4)+e/5*.34+a()*.08,s=R.clone().lerp(z,Math.min(.86,o)),l=i*m*(.48+a()*.4),u=n+E*(.64+e/5*.26)+i*(.16+a()*.2)*h,f=new J(s.x+Math.cos(r)*l,u,s.z+Math.sin(r)*l);if(H.push(f),N(y,s,f,P*(.44+a()*.12),d,t),e<2){let n=r+(e%2?.55:-.55)+(a()-.5)*.25,o=s.clone().lerp(f,.58),u=l*(.48+a()*.26),p=new J(o.x+Math.cos(n)*u,o.y+i*(c===`birch`?.06:.24+a()*.18)*h,o.z+Math.sin(n)*u);ee.push(p),N(y,o,p,P*.26,d,t)}}let te=c===`oak`?.22+a()*.03:c===`birch`?.235+a()*.025:c===`garden`?.23+a()*.03:.225+a()*.03,ne=c===`birch`?.32:.28,U=new pi().setHSL(te,ne,.72+a()*.12);for(let e=0;e<2;e++){let r=V+e*Math.PI+a()*.6,o=i*m*.18,s=i*(1.12+a()*.32);D.position.set(z.x+Math.cos(r)*o,n+E*(.7+e*.1),z.z+Math.sin(r)*o),D.rotation.set(a()*.6-.3,r,a()*.6-.3),D.scale.set(s*m,s*h*.88,s*m),D.updateMatrix(),A.copy(U).multiplyScalar(.74+a()*.1),x.add(D.position.x,D.position.z,D.matrix,A,t,u),e===0&&(D.scale.multiplyScalar(1.16),D.updateMatrix(),w.add(D.position.x,D.position.z,D.matrix,A,t,u))}for(let n=0;n<H.length;n++){let o=H[n],s=i*(1.06+a()*.38),c=((o.x-e)*x6.x+(o.z-r)*x6.z)/Math.max(.5,i),d=K.clamp(.88+c*.14+a()*.1,.76,1.08);D.position.copy(o),D.rotation.set(a()*.8-.4,V+n*1.9,a()*.8-.4),D.scale.set(s*m,s*h*(l?1.06:.88),s*m),D.updateMatrix(),A.copy(U).multiplyScalar(d),x.add(D.position.x,D.position.z,D.matrix,A,t,u),(n===0||n===2||n===4)&&(D.scale.multiplyScalar(1.15),D.updateMatrix(),w.add(D.position.x,D.position.z,D.matrix,A,t,u))}for(let n=0;n<ee.length;n++){let o=ee[n],s=i*(.88+a()*.3),c=((o.x-e)*x6.x+(o.z-r)*x6.z)/Math.max(.5,i),d=K.clamp(.92+c*.15+a()*.1,.8,1.12);D.position.copy(o),D.rotation.set(a()*.85-.42,a()*y6,a()*.85-.42),D.scale.set(s*m,s*h*(l?1.08:.86),s*m),D.updateMatrix(),x.add(D.position.x,D.position.z,D.matrix,A.copy(U).multiplyScalar(d),t,u)}for(let e=0;e<2;e++){let n=V+e*2.6+a()*.6,r=e===0?.06*i:i*m*.28,o=i*(e===0?1.14:.94+a()*.22);D.position.set(z.x+Math.cos(n)*r,z.y+i*(e===0?.22:.08+a()*.14)*h,z.z+Math.sin(n)*r),D.rotation.set(a()*.55-.27,n,a()*.55-.27),D.scale.set(o*m,o*h*.86,o*m),D.updateMatrix(),A.copy(U).multiplyScalar(1+a()*.12),x.add(D.position.x,D.position.z,D.matrix,A,t,u),e===0&&(D.scale.multiplyScalar(1.16),D.updateMatrix(),w.add(D.position.x,D.position.z,D.matrix,A,t,u))}let re=E+i*.85*h,ie=i*m*2.25;D.position.set(e,n,r),D.rotation.set(0,V,0),D.scale.set(ie,re,ie),D.updateMatrix();let ae=c===`oak`?.86:c===`birch`?1.06:.96;T.add(e,r,D.matrix,A.copy(U).multiplyScalar(ae),t)}let P=new Map,F=[[-.38,-.24,0],[-.4,.18,.44],[-.36,.84,1.12],[-.25,.98,1.32],[0,1.02,1.56],[.25,.98,1.8],[.36,.84,2],[.4,.18,2.68],[.38,-.24,3.12]];function I(e){if(e<=0||e>=n.length)return!1;let[t,,r,i]=n[e-1],[a,,o,s]=n[e];return Math.hypot(a-t,o-r)<1.14&&Math.cos(i-s)>.95&&(a-t)*Math.cos(i)+(o-r)*Math.sin(i)>.05}let L=Array(n.length);for(let e=0;e<n.length;){let t=e;for(;t+1<n.length&&I(t+1);)t++;let r=n[e+t>>1],i=`${Math.floor(r[0]/220)},${Math.floor(r[2]/220)}`;for(let n=e;n<=t;n++)L[n]=i;e=t+1}let R=0,z=1.12,B=.88,V=new pi(8169036),H=new pi(8958038);for(let[e,[t,r,i,o]]of n.entries()){let s=!I(e),c=!I(e+1),l=L[e],u=P.get(l);u?(t<u.minX&&(u.minX=t),t>u.maxX&&(u.maxX=t),i<u.minZ&&(u.minZ=i),i>u.maxZ&&(u.maxZ=i)):(u={verts:[],colors:[],uv:[],faces:[],minX:t,maxX:t,minZ:i,maxZ:i},P.set(l,u));let{verts:d,colors:f,uv:p,faces:m}=u;if(s){R=a()*4;let e=a();e<.56?(z=1.05+a()*.24,B=.84+a()*.14,V.setHSL(.245+a()*.025,.34,.72+a()*.1),H.setHSL(.245+a()*.02,.32,.82+a()*.1)):e<.86?(z=1.16+a()*.26,B=.88+a()*.15,V.setHSL(.22+a()*.025,.38,.78+a()*.1),H.setHSL(.22+a()*.02,.36,.88+a()*.1)):(z=1.1+a()*.22,B=.86+a()*.14,V.setHSL(.2+a()*.03,.32,.66+a()*.1),H.setHSL(.2+a()*.025,.3,.74+a()*.1))}else{let r=n[e-1];R+=Math.hypot(t-r[0],i-r[2])}let h=Math.sin(t*.36+i*.27)*Math.cos(i*.31-t*.14),g=z+.06*h+(a()-.5)*.04,_=B+.05*h,v=e=>{let n=d.length/3,s=e!==0,c=t+Math.cos(o)*e,l=i+Math.sin(o)*e,u=.032*Math.sin(c*1.1+l*.85);for(let[t,[i,h,v]]of F.entries()){let y=i*_*(s?.64:1)+u*h+(a()-.5)*.028,b=h*g*(s?.88:1)+(a()-.5)*.03,x=K.clamp(.68+.42*Math.max(0,h),.62,1.14);if(d.push(c-Math.sin(o)*y,r+b,l+Math.cos(o)*y),f.push(H.r*x,H.g*x,H.b*x),p.push((R+e)/1.25,v/1.25),t&&e>=0){let e=n+t-1,r=e-F.length;m.push(r,r+1,e,e,r+1,e+1)}}if(s){let t=d.length/3;for(let r=0;r<F.length;r++){let i=(n+r)*3;d.push(d[i],d[i+1],d[i+2]),f.push(f[i],f[i+1],f[i+2]),p.push(F[r][0]+.5,F[r][1]*.75),r>=2&&(e<0?m.push(t,t+r,t+r-1):m.push(t,t+r-1,t+r))}}};s&&v(-.46),v(0),c&&v(.46);let y=Math.cos(o),b=Math.sin(o);for(let e=0;e<4;e++){let n=e<2,o=(e%2==0?-.25:.25)+(a()-.5)*.26,s=n?(a()-.5)*.44*_:(e===2?-1:1)*(.27+a()*.06)*_,c=n?g*(.91+a()*.1):g*(.44+a()*.4);D.position.set(t+o*y-s*b,r+c,i+o*b+s*y),D.rotation.set((a()-.5)*.42,a()*y6,(a()-.5)*.42);let u=n?.43+a()*.16:.44+a()*.16;D.scale.set(u*1.15,u*.9,u),D.updateMatrix();let d=n?.96+a()*.12:.84+c/Math.max(.5,g)*.18+a()*.08;E.add(D.position.x,D.position.z,D.matrix,A.copy(V).multiplyScalar(d),l)}for(let e of[s?-1:0,+!!c])if(e)for(let n=0;n<2;n++){let o=e*(.31+a()*.12),s=(a()-.5)*.44*_,c=g*(.38+n*.36+a()*.12);D.position.set(t+o*y-s*b,r+c,i+o*b+s*y),D.rotation.set((a()-.5)*.42,a()*y6,(a()-.5)*.42);let u=.42+a()*.15;D.scale.set(u,u*.9,u),D.updateMatrix(),E.add(D.position.x,D.position.z,D.matrix,A.copy(V).multiplyScalar(.88+n*.1+a()*.08),l)}}let ee=nb(new Z({map:f.coreMap,normalMap:f.coreNormal,normalScale:new q(.85,.85),roughness:.86,metalness:0,envMapIntensity:.2,vertexColors:!0}),{windAmp:0,windFreq:1,anchorMode:3,translucencyColor:9224226,translucencyStrength:.34,wrapDiffuse:.55,gradientBottom:1,gradientTop:1}),te=new Map;for(let[t,n]of P){if(!n.verts.length)continue;let r=new po;r.setAttribute(`position`,new Y(n.verts,3)),r.setAttribute(`uv`,new Y(n.uv,2)),r.setAttribute(`color`,new Y(n.colors,3)),r.setIndex(n.faces),r.computeVertexNormals();let i=new X(r,ee);e.add(i),te.set(t,{mesh:i,bounds:[n.minX,n.maxX,n.minZ,n.maxZ]})}let ne=hb(6,4),U=gb(4,2),re=new Z({map:u.map,normalMap:u.normalMap,normalScale:new q(1.1,1.1),roughness:.93,metalness:0,envMapIntensity:.35}),ie=new Z({map:d.map,normalMap:d.normalMap,normalScale:new q(.85,.85),roughness:.84,metalness:0,envMapIntensity:.4}),ae=_.buildMap(e,ne,re),oe=v.buildMap(e,ne,ie),se=new Z({normalMap:u.normalMap,normalScale:new q(.9,.9),roughness:.9,metalness:0,envMapIntensity:.35}),ce=y.buildMap(e,U,se,e=>{e.userData.noShadow=!0,e.receiveShadow=!0}),le=b.buildMap(e,new af(2,2).rotateX(-Math.PI/2),new ns({map:h,transparent:!0,depthWrite:!1}),e=>{e.userData.noShadow=!0}),ue=w6(1024,e=>{e.drawImage(o.map.image,0,0,512,512),e.drawImage(s.map.image,512,0,512,512),e.drawImage(c.map.image,0,512,512,512),e.drawImage(l.map.image,512,512,512,512)}),de=w6(512,e=>{e.drawImage(o.normalMap.image,0,0,256,256),e.drawImage(s.normalMap.image,256,0,256,256),e.drawImage(c.normalMap.image,0,256,256,256),e.drawImage(l.normalMap.image,256,256,256,256)});for(let e of[o,s,c,l])e.map.dispose(),e.normalMap.dispose();let fe=T6(ue,!0,4),pe=T6(de,!1,4),me=mb(),he=nb(new Z({map:fe,normalMap:pe,normalScale:new q(.55,.55),roughness:.82,metalness:0,envMapIntensity:.22,side:2,alphaTest:.36,alphaToCoverage:!0}),{windAmp:.072,windFreq:1.25,anchorMode:1,translucencyColor:9224736,translucencyStrength:.38,wrapDiffuse:.48,gradientBottom:.74,gradientTop:1.12,instancedTileUv:.5}),ge=function(e,t,n){let r=new yf({map:e,alphaTest:t,side:2}),i={value:n};return r.customProgramCacheKey=()=>`skuldelev-depth-tileuv-v1`,r.onBeforeCompile=e=>{e.uniforms.uTileUvScale=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aTileUv;
uniform float uTileUvScale;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
#ifdef USE_MAP
  vMapUv = vMapUv * uTileUvScale + aTileUv;
#endif`)},r}(fe,.48,.5),_e=x.buildMap(e,me,he,e=>{e.customDepthMaterial=ge}),ve=new Tl(.36,.96,1.18,4,1,!0).translate(0,.42,0),ye=new Z({roughness:.92,metalness:0,envMapIntensity:.3}),be=C.buildMap(e,ve,ye,e=>{e.userData.noShadow=!0,e.visible=!1}),xe=w.buildMap(e,me,he,e=>{e.userData.noShadow=!0,e.visible=!1});me.dispose();let Se=db(2,1,1,-.05),Ce=nb(new Z({map:m,roughness:.86,metalness:0,envMapIntensity:.2,side:2,alphaTest:.34}),{windAmp:.045,windFreq:1.05,anchorMode:0,heightScale:1,translucencyColor:8961056,translucencyStrength:.28,wrapDiffuse:.46,gradientBottom:.76,gradientTop:1.1}),we=T.buildMap(e,Se,Ce,e=>{e.userData.noShadow=!0,e.visible=!1});if(r){let e=new Set([...we.keys(),...ae.keys(),...oe.keys()]);for(let t of e){let e=[],n=[],i=[],a;for(let n of[ae,oe,_e]){let r=n.get(t);r&&(e.push(r.mesh),a=rb(a,r.bounds))}for(let e of[be,xe]){let r=e.get(t);r&&(n.push(r.mesh),a=rb(a,r.bounds))}let o=we.get(t);if(o&&(i.push(o.mesh),a=rb(a,o.bounds)),!a)continue;r.register((a[0]+a[1])*.5,(a[2]+a[3])*.5,[{maxDist:90,objects:e,allowShadow:!0},{maxDist:260,objects:n,allowShadow:!1},{maxDist:1200,objects:i,allowShadow:!1}],{bounds:a,shadowDist:64,category:`trees`});let s=ce.get(t);s&&r.register((s.bounds[0]+s.bounds[1])*.5,(s.bounds[2]+s.bounds[3])*.5,[{maxDist:60,objects:[s.mesh],allowShadow:!1}],{bounds:s.bounds,category:`tree-branches`});let c=le.get(t);c&&r.register((c.bounds[0]+c.bounds[1])*.5,(c.bounds[2]+c.bounds[3])*.5,[{maxDist:75,objects:[c.mesh],allowShadow:!1}],{bounds:c.bounds,category:`tree-shade`})}}let Te=nb(new Z({map:f.sprigMap,normalMap:f.sprigNormal,normalScale:new q(.48,.48),roughness:.84,metalness:0,envMapIntensity:.2,side:2,alphaTest:.36,alphaToCoverage:!0}),{windAmp:.02,windFreq:1.85,anchorMode:1,translucencyColor:9355812,translucencyStrength:.34,wrapDiffuse:.54,gradientBottom:.82,gradientTop:1.1}),Ee=E.buildMap(e,function(){let e=[],t=[],n=[],r=[];for(let i=0;i<3;i++){let a=i*Math.PI/3+.18,o=i===1?.36:-.24,s=Math.cos(a),c=Math.sin(a),l=e.length/3,u=i%2,d=Math.floor(i/2);for(let[r,i]of[[0,0],[1,0],[1,1],[0,1]]){let a=r-.5,l=i-.5,f=l*o,p=a*s-f*c,m=a*c+f*s;e.push(p,l,m);let h=p*.52,g=.8+l*.25,_=m*.52,v=1/Math.hypot(h,g,_);t.push(h*v,g*v,_*v),n.push((u+.015+r*.97)*.5,(d+.015+i*.97)*.5)}r.push(l,l+1,l+2,l,l+2,l+3)}let i=new po;return i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`normal`,new Y(t,3)),i.setAttribute(`uv`,new Y(n,2)),i.setIndex(r),i}(),Te,e=>{e.userData.noShadow=!0,e.receiveShadow=!0});if(r){let e=new Set([...te.keys(),...Ee.keys()]);for(let t of e){let e=te.get(t),n=Ee.get(t),i,a=[],o=[];if(e&&(a.push(e.mesh),o.push(e.mesh),i=rb(i,e.bounds)),n&&(a.push(n.mesh),i=rb(i,n.bounds)),!i)continue;let s=[{maxDist:68,objects:a,allowShadow:!0}];o.length&&s.push({maxDist:260,objects:o,allowShadow:!1}),r.register((i[0]+i[1])*.5,(i[2]+i[3])*.5,s,{bounds:i,shadowDist:64,category:`hedges`})}}})(e,T,w,l);let se=document.createElement(`canvas`);se.width=se.height=256;let ce=se.getContext(`2d`);ce.fillStyle=`#efe9dc`,ce.fillRect(0,0,256,256);let le=4049,ue=()=>(le=Math.imul(le,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<650;e++){let e=ue()*256,t=ue()*256,n=8+ue()*28,r=5+ue()*18,i=222+Math.floor(ue()*24);ce.fillStyle=`rgba(${i},${i-6},${i-16},0.075)`,ce.fillRect(e,t,n,r)}for(let e=0;e<1400;e++){let e=ue()*256,t=ue()*256,n=.8+ue()*1.8;ce.fillStyle=ue()<.5?`rgba(145,132,108,0.06)`:`rgba(255,250,238,0.06)`,ce.fillRect(e,t,n,n)}let de=new yl(se);de.wrapS=de.wrapT=gi,de.colorSpace=at;let fe=s.plaster.clone();fe.map=de,fe.color.setRGB(1.06,1.04,.98),fe.normalScale=new q(.55,.55),fe.roughness=.88;function pe(e,t=.9){let n=e.length/3,r=n/3,i=new Float32Array(e.length),a=new Float32Array(r*3),o=1;for(;o<n*2;)o<<=1;let s=o-1,c=new Int32Array(o).fill(-1),l=new Int32Array(n).fill(-1),u=new Int32Array(n),d=new Int32Array(n),f=new Int32Array(n);for(let t=0;t<r;t++){let n=t*9,r=e[n],i=e[n+1],o=e[n+2],p=e[n+3],m=e[n+4],h=e[n+5],g=e[n+6],_=e[n+7],v=e[n+8],y=g-p,b=_-m,x=v-h,S=r-p,C=i-m,w=o-h,T=b*w-x*C,E=x*S-y*w,D=y*C-b*S,O=Math.hypot(T,E,D)||1;a[t*3]=T/O,a[t*3+1]=E/O,a[t*3+2]=D/O;for(let n=0;n<3;n++){let r=t*3+n,i=r*3,a=Math.round(e[i]*500),o=Math.round(e[i+1]*500),p=Math.round(e[i+2]*500);u[r]=a,d[r]=o,f[r]=p;let m=(Math.imul(a,73856093)^Math.imul(o,19349663)^Math.imul(p,83492791))&s;l[r]=c[m],c[m]=r}}for(let e=0;e<n;e++){let n=e/3|0,r=a[n*3],o=a[n*3+1],p=a[n*3+2],m=u[e],h=d[e],g=f[e],_=(Math.imul(m,73856093)^Math.imul(h,19349663)^Math.imul(g,83492791))&s,v=r,y=o,b=p;for(let e=c[_];e!==-1;e=l[e]){let i=e/3|0;if(i!==n&&u[e]===m&&d[e]===h&&f[e]===g){let e=a[i*3],n=a[i*3+1],s=a[i*3+2];r*e+o*n+p*s>=t&&(v+=e,y+=n,b+=s)}}let x=Math.hypot(v,y,b)||1,S=e*3;i[S]=v/x,i[S+1]=y/x,i[S+2]=b/x}return i}for(let e of re)_(e.x,e.z).lamps.push(e);let me=e=>{let t=new pi(1,1,1),n=e.map?.image;if(n){let e=document.createElement(`canvas`);e.width=e.height=16;let r=e.getContext(`2d`);r.drawImage(n,0,0,16,16);let i=r.getImageData(0,0,16,16).data,a=0,o=0,s=0;for(let e=0;e<i.length;e+=4)a+=i[e]/255,o+=i[e+1]/255,s+=i[e+2]/255;t.setRGB(a/256,o/256,s/256,at)}return t.multiply(e.color),[t.r,t.g,t.b]},he={brick:s.brick,tile:s.tile,plaster:s.plaster,timber:s.timber,cornerPlaster:fe},ge={brick:me(s.brick),tile:me(s.tile),plaster:me(s.plaster),timber:me(s.timber),cornerPlaster:me(fe)};for(let e of Object.values(he))e.vertexColors=!0,e.side=2;let _e=new Z({roughness:.88,metalness:0,vertexColors:!0,side:2});function ve(t,n,r){let i=new _c(n,r,t.length);return t.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,D.setHex(t))}),i.computeBoundingBox(),i.computeBoundingSphere(),e.add(i),i}let ye=new Cl,be=new Z({roughness:.78}),xe=new Tl(.105,.13,.34,8),Se=new Tl(.16,.11,.28,8),Ce=new eu(.16,0),we=new Z({roughness:.78,vertexColors:!0}),Te=new Z({vertexColors:!0,metalness:.55,roughness:.44}),Ee=e=>{let t=[],n=[],r=[],i=new pi;for(let[a,o]of e){let e=a.index?a.toNonIndexed():a;e.computeVertexNormals();let s=e.attributes.position,c=e.attributes.normal;i.setHex(o);for(let e=0;e<s.count;e++)t.push(s.getX(e),s.getY(e),s.getZ(e)),n.push(c.getX(e),c.getY(e),c.getZ(e)),r.push(i.r,i.g,i.b);e!==a&&e.dispose()}let a=new po;return a.setAttribute(`position`,new Y(t,3)),a.setAttribute(`normal`,new Y(n,3)),a.setAttribute(`color`,new Y(r,3)),a},et=new rf([new q(.105,0),new q(.105,.08),new q(.082,.45),new q(.072,.5),new q(.048,5.15),new q(.048,5.2)],10),W=new cf(new yu(new J(0,5.12,0),new J(.35,5.42,0),new J(.96,5.36,0)),6,.032,6,!1),tt=new Tl(.14,.24,.085,8).translate(.98,5.33,0),nt=new Tl(.17,.12,.09,8).translate(.98,5.25,0),rt=Ee([[et,0xa2a9ac],[W,0xa2a9ac],[tt,4936278],[nt,0xf2e8c9]]);et.dispose(),W.dispose(),tt.dispose(),nt.dispose();let G=e=>{let t=e.index?e.toNonIndexed():e;t.computeVertexNormals();let n=Array.from(t.attributes.position.array),r=Array.from(t.attributes.normal.array);return t!==e&&t.dispose(),e.dispose(),{pos:n,norm:r}},it=G(xe),ot=G(Se),st=G(Ce),ct=new J,lt=new J,ut=new un,dt=t=>{let n=[],r=[],i=[];for(let[e,a]of t)for(let[t,o]of e){D.setHex(o),ut.getNormalMatrix(t);for(let e=0;e<a.pos.length;e+=3)ct.set(a.pos[e],a.pos[e+1],a.pos[e+2]).applyMatrix4(t),lt.set(a.norm[e],a.norm[e+1],a.norm[e+2]).applyMatrix3(ut).normalize(),n.push(ct.x,ct.y,ct.z),r.push(lt.x,lt.y,lt.z),i.push(D.r,D.g,D.b)}if(!n.length)return null;let a=new po;a.setAttribute(`position`,new Y(n,3)),a.setAttribute(`normal`,new Y(r,3)),a.setAttribute(`color`,new Y(i,3));let o=new X(a,we);return o.userData.noShadow=!0,e.add(o),o},ft=document.createElement(`canvas`);ft.width=ft.height=256;let pt=ft.getContext(`2d`),mt=pt.createLinearGradient(0,0,0,256);mt.addColorStop(0,`#141a20`),mt.addColorStop(.24,`#242d35`),mt.addColorStop(.75,`#2b2a27`),mt.addColorStop(1,`#14181d`),pt.fillStyle=mt,pt.fillRect(0,0,256,256);let ht=pt.createRadialGradient(128,152,12,128,152,92);ht.addColorStop(0,`rgba(186,158,118,0.16)`),ht.addColorStop(1,`rgba(186,158,118,0)`),pt.fillStyle=ht,pt.fillRect(0,0,256,256);for(let e=0;e<256;e++){let t=Math.min(e,255-e);t>48||(pt.fillStyle=`rgba(218,208,188,${(.14+.06*Math.sin(e*.42)+.025*Math.sin(e*1.05))*(1-t/48)})`,pt.fillRect(e,0,1,256))}let gt=new yl(ft);gt.colorSpace=at,gt.anisotropy=4;let _t=new Z({map:gt,color:0xdbe6ec,roughness:.08,metalness:.18,envMapIntensity:1.15}),vt=new rr;for(let t of m.values()){let n=[],r=[],i=[...t.extras],a=[],o=[];for(let[r,{positions:i,colors:a,uv:o}]of t.surfaces){if(!i.length)continue;let t=new po;t.setAttribute(`position`,new Y(i,3)),t.setAttribute(`color`,new Y(a,3)),t.setAttribute(`uv`,new Y(o,2)),r===`tile`?t.setAttribute(`normal`,new Ca(pe(i,.9),3)):t.computeVertexNormals();let s=new X(t,he[r]);e.add(s),n.push(s)}for(let[e,{positions:n,colors:r}]of t.lod2Surfaces){if(!n.length)continue;let[t,i,s]=ge[e];for(let e=0;e<n.length;e++)a.push(n[e]);for(let e=0;e<r.length;e+=3)o.push(r[e]*t,r[e+1]*i,r[e+2]*s)}let s=null;if(a.length){let t=new po;t.setAttribute(`position`,new Y(a,3)),t.setAttribute(`color`,new Y(o,3)),t.computeVertexNormals(),s=new X(t,_e),s.userData.noShadow=!0,s.visible=!1,e.add(s)}if(t.boxes.length&&r.push(ve(t.boxes,ye,be)),t.panes.length){let e=ve(t.panes,ye,_t);e.userData.noShadow=!0,r.push(e)}if(t.trimBoxes.length){let e=ve(t.trimBoxes,ye,be);e.userData.noShadow=!0,i.push(e)}let c=dt([[t.chimneyPots,it],[t.planters,ot],[t.planterFoliage,st]]);if(c&&i.push(c),t.lamps.length){let n=new _c(rt,Te,t.lamps.length);t.lamps.forEach(({x:e,y:t,z:r,yaw:i},a)=>{vt.makeRotationY(-i).setPosition(e,t-.15,r),n.setMatrixAt(a,vt)}),n.computeBoundingBox(),n.computeBoundingSphere(),e.add(n),r.push(n)}if(l){let e=(t.minX+t.maxX)*.5,a=(t.minZ+t.maxZ)*.5,o=t.hero?280:85,c=t.hero?520:195,u=t.hero?1300:1200,d=[{maxDist:o,objects:[...n,...r,...i],allowShadow:!0},{maxDist:c,objects:[...n,...r],allowShadow:!1}];s&&d.push({maxDist:u,objects:[s],allowShadow:!1}),l.register(e,a,d,{bounds:[t.minX,t.maxX,t.minZ,t.maxZ],shadowDist:64,hero:t.hero,category:t.hero?`village-hero`:`village`})}}let yt=ve(S,ye,new ns({map:gt,combine:1,reflectivity:.26}));yt.userData.reflectionSite=[-25,146],yt.userData.noShadow=!0;let bt=ve(C,ye,new ns({map:gt,color:0xe6eff2,combine:1,reflectivity:.28}));return bt.userData.reflectionSite=[-95,123],bt.userData.noShadow=!0,l&&(l.register(-46,137,[{maxDist:520,objects:[yt],allowShadow:!1}],{bounds:[-131,40,52,222],category:`village-hero`}),l.register(-95,125,[{maxDist:520,objects:[bt],allowShadow:!1}],{bounds:[-106,-84,115,138],category:`village-hero`})),d}async function f8(e,t){let n=new tm,[r,i,a]=await Promise.all([`diff`,`nor_gl`,`rough`].map(async t=>{let r=await n.loadAsync(`materials/${e}_${t}_1k.jpg`);return r.wrapS=r.wrapT=gi,r.anisotropy=8,r}));return r.colorSpace=at,new Z({map:r,normalMap:i,roughnessMap:a,normalScale:new q(t,t)})}function p8(e,t,n){let r=1/0;for(let{points:i,width:a}of n)for(let n=1;n<i.length;n++){let[o,s]=i[n-1],[c,l]=i[n],u=c-o,d=l-s,f=u*u+d*d,p=f?K.clamp(((e-o)*u+(t-s)*d)/f,0,1):0,m=Math.hypot(e-(o+u*p),t-(s+d*p))-a/2;m<r&&(r=m)}return r}var m8=e=>document.getElementById(e),h8=m8(`ride`),g8=m8(`mode`),_8=m8(`gear`),v8=m8(`gear-num`),y8=Array.from(m8(`gear-bars`).children),b8=m8(`progress`),x8=m8(`free-metrics`),S8=m8(`cadence`),C8=m8(`grade`),w8=(()=>{try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return!1;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL)||``:e.getParameter(e.RENDERER)||``);return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/swiftshader|llvmpipe|software|microsoft basic render/i.test(n)}catch{return!1}})(),T8=d6&&new URLSearchParams(location.search).get(`quality`)!==`high`,E8=new gy({canvas:m8(`view`),antialias:!w8});E8.shadowMap.enabled=!0,E8.shadowMap.type=+!w8;var ex=new URLSearchParams(location.search).get(`grade`)!==`off`;E8.toneMapping=ex?4:0,E8.toneMappingExposure=ex?1.02:1,document.body.classList.toggle(`graded`,ex);var tx=new t,nx=new hm(68,1,.04,2200);tx.add(nx);var rx=null,ix=!0;function ax(){ix=!0;let{width:e,height:t}=function(){let e=d6&&innerHeight>innerWidth,t=e?innerHeight:innerWidth,n=e?innerWidth:innerHeight;return document.body.classList.toggle(`rotated`,e),document.body.classList.toggle(`narrow`,t<660),d6&&(document.body.style.setProperty(`--stage-w`,t+`px`),document.body.style.setProperty(`--stage-h`,n+`px`)),{width:t,height:n}}(),n=Math.min(T8?1.25:1.6,devicePixelRatio);E8.setPixelRatio(n),E8.setSize(e,t,!1),nx.aspect=e/t,nx.updateProjectionMatrix(),rx?.setSize(e,t,n)}ax(),window.addEventListener(`resize`,ax);var[ox,sx,cx,lx,ux,dx]=await Promise.all([fetch(`town.json`).then(e=>e.json()),fetch(`terrain.json`).then(e=>e.json()),fetch(`buildings.json`).then(e=>e.json()),new Sy().loadAsync(`kirke.glb`),fetch(`planting.json`).then(e=>e.json()),fetch(`junctions.json`).then(e=>e.json())]);tx.add(lx.scene),ox.roads=function(e){let t={Østergade:6,Vestergade:5.4,Sølvkærvej:6.9},n=new Set(e.route.map(([e,t])=>e+`,`+t));return e.roads.map(e=>{let r=t[e.name];return typeof r!=`number`||e.points.filter(([e,t])=>n.has(e+`,`+t)).length<2?e:{...e,width:r}})}(ox);var fx=await async function(e,t,n,r,i){let a=e.children.filter(e=>e instanceof oi&&!(e instanceof dm)),o=(e,t)=>{let r=K.clamp(e/10+120,0,239.999),i=K.clamp(t/10+120,0,239.999),a=Math.floor(r),o=Math.floor(i),s=e=>K.lerp(n[e][a],n[e][a+1],r-a);return K.lerp(s(o),s(o+1),i-o)},[s,c,u,d,f,p,m,h]=await Promise.all([new xb().setDataType(g).loadAsync(`materials/sky.hdr`),f8(`leafy_grass`,.52),f8(`asphalt_01`,.92),f8(`gravelly_sand`,.62),f8(`red_brick`,.68),f8(`roof_tiles`,.9),f8(`white_plaster_02`,.55),f8(`weathered_brown_planks`,.55)]),_=s.image.data;for(let e=0;e<_.length;e++)_[e]=Math.min(10,_[e]);s.mapping=303,e.background=e.environment=s,e.backgroundIntensity=1.24,e.environmentIntensity=.78,m.color.setRGB(2.14,2.19,2.24),f.color.setRGB(1.08,1.05,1.02),e.fog=new hi(0xcadbe9,.00145),e.add(new rm(0xc9e2ff,8223328,.78));let v=new J(.554,.743,.375).normalize(),y=new Sm(0xfff1d6,3.45);y.castShadow=!0;let b=i?.software?1024:i?.mobile?2048:4096;y.shadow.mapSize.set(b,b),Object.assign(y.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:240}),y.shadow.radius=2.2,y.shadow.normalBias=.018,y.shadow.camera.updateProjectionMatrix(),y.shadow.bias=-6e-5,e.add(y,y.target);let x=new af(2400,2400,480,480).rotateX(-Math.PI/2),S=x.attributes.position;x.setAttribute(`uv1`,x.attributes.uv.clone());let C=document.createElement(`canvas`);C.width=C.height=2048;let w=C.getContext(`2d`);w.fillStyle=`white`,w.fillRect(0,0,C.width,C.height),w.scale(C.width/2400,C.height/2400),w.translate(1200,1200),w.lineJoin=`round`;for(let e of[...t.buildings.map(e=>e.points),...r.fences,...r.hedges,[[-28.73,29.13],[-6.65,27.54],[1.2,27.28],[47.49,26.64]]]){w.beginPath(),e.forEach(([e,t])=>w.lineTo(e,t));for(let[e,t]of[[4,.15],[2,.32],[.9,.65]])w.lineWidth=e,w.strokeStyle=`rgba(0,0,0,${t})`,w.stroke()}for(let{points:e,width:n}of t.roads)w.beginPath(),e.forEach(([e,t])=>w.lineTo(e,t)),w.lineWidth=n+1,w.strokeStyle=`rgba(0,0,0,0.18)`,w.stroke();c.aoMap=new yl(C),c.aoMap.channel=1;let T=new Float32Array(S.count*3);for(let e=0;e<S.count;e++){let t=S.getX(e),n=S.getZ(e);S.setY(e,o(t,n)),x.attributes.uv.setXY(e,t/4.7,n/4.7);let r=.5+.16*Math.cos(t*.09+n*.07)+.12*Math.sin(t*.19-n*.08)+.06*Math.sin(n*.27);T.set([.46+r*.18,.78+r*.12,.44+r*.08],e*3)}x.setAttribute(`color`,new Ca(T,3)),x.computeVertexNormals(),c.vertexColors=!0,i?.software||(c.customProgramCacheKey=()=>`skuldelev-grass-v2`,c.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec3 vGrassWorldPos;
        varying float vGrassViewDist;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 gWorldPos = modelMatrix * vec4(transformed, 1.0);
        vGrassWorldPos = gWorldPos.xyz;
        vGrassViewDist = -mvPosition.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vGrassWorldPos;
        varying float vGrassViewDist;
        float gHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float gNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(gHash(i), gHash(i + vec2(1.0, 0.0)), u.x),
            mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float gFbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 3; i++) {
            v += a * gNoise(p);
            p = rot * p * 2.07;
            a *= 0.5;
          }
          return v;
        }`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          vec2 gXz = vGrassWorldPos.xz;
          float macroN = gFbm(gXz * 0.036);
          float mesoN = gFbm(gXz * 0.145 + vec2(11.3, 4.7));
          float microN = gNoise(gXz * 0.62);
          // Rotated low-frequency second sample breaks up 4.7m UV repetition.
          vec2 uvAlt = mat2(0.766, 0.643, -0.643, 0.766) * (gXz * 0.095);
          vec4 texNear = texture2D(map, vMapUv);
          vec4 texFar = texture2D(map, uvAlt);
          float tileMix = clamp(0.28 + 0.34 * macroN + 0.25 * smoothstep(22.0, 140.0, vGrassViewDist), 0.0, 0.82);
          vec4 sampledDiffuseColor = mix(texNear, texFar, tileMix);
          // Subtle Nordic meadow tint variation (sunlit warm clover vs cooler turf).
          vec3 lushTint = vec3(0.86, 1.02, 0.84);
          vec3 cloverWarm = vec3(1.12, 1.04, 0.80);
          vec3 meadowTint = mix(lushTint, cloverWarm, smoothstep(0.25, 0.78, macroN * 0.7 + mesoN * 0.3));
          float microShade = 0.89 + 0.22 * (mesoN * 0.65 + microN * 0.35);
          sampledDiffuseColor.rgb *= meadowTint * microShade;
          diffuseColor *= sampledDiffuseColor;
        #endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        float gDistFade = smoothstep(18.0, 130.0, vGrassViewDist);
        float gRoughVar = gFbm(vGrassWorldPos.xz * 0.11);
        roughnessFactor = clamp(mix(roughnessFactor * (0.88 + 0.16 * gRoughVar), 0.94, gDistFade), 0.68, 0.96);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        #ifdef USE_NORMALMAP
          float nFade = smoothstep(22.0, 145.0, vGrassViewDist);
          normal = normalize(mix(normal, nonPerturbedNormal, nFade * 0.72));
        #endif`)});let E=new X(x,c);e.add(E);let D=u.clone();D.color.setRGB(1.42,1.56,1.68),D.aoMap=c.aoMap,D.aoMapIntensity=.66,u.color.setRGB(.76,.85,.96),d.color.setRGB(1,1.13,1.38);let O=d.clone();O.color.setRGB(.42,.47,.37),O.roughness=.95,O.transparent=!0,O.depthWrite=!1,O.aoMap=c.aoMap,O.aoMapIntensity=1.15,O.customProgramCacheKey=()=>`skuldelev-shoulder-v2`,O.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aEdge;
        varying float vEdge;
        varying vec3 vShoulderPos;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vEdge = aEdge;
        vShoulderPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying float vEdge;
        varying vec3 vShoulderPos;
        float sHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float sNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(sHash(i), sHash(i + vec2(1.0, 0.0)), u.x),
            mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (vEdge < -0.04) discard;
        float sN1 = sNoise(vShoulderPos.xz * 1.45);
        float sN2 = sNoise(vShoulderPos.xz * 4.8 + vec2(5.2, 1.9));
        float sN3 = sNoise(vShoulderPos.xz * 13.5 + vec2(2.7, 9.1));
        float edgeNoise = (sN1 - 0.5) * 0.22 + (sN2 - 0.5) * 0.11 + (sN3 - 0.5) * 0.05;
        float edgeDist = vEdge + edgeNoise;
        float outerFade = 1.0 - smoothstep(0.0, 0.30, edgeDist);
        float innerMask = smoothstep(-0.04, 0.015, vEdge);
        float vergeAlpha = outerFade * innerMask * (0.58 + 0.16 * sN2);
        if (vergeAlpha < 0.015) discard;
        // Blend dusty road-edge grit smoothly into cool mossy turf tones.
        vec3 turfTint = vec3(0.46, 0.56, 0.34);
        float mossMix = smoothstep(0.01, 0.24, edgeDist);
        diffuseColor.rgb = mix(diffuseColor.rgb * 0.86, diffuseColor.rgb * turfTint * 1.45, mossMix * 0.78);
        diffuseColor.a *= vergeAlpha;`)};let k=document.createElement(`canvas`);k.width=k.height=2048;let A=k.getContext(`2d`);A.fillStyle=`#eff0ef`,A.fillRect(0,0,2048,2048),A.scale(2,2),A.translate(512,120),A.lineCap=`round`;let j=document.createElement(`canvas`);j.width=j.height=1024;let M=j.getContext(`2d`);M.fillStyle=`#000000`,M.fillRect(0,0,1024,1024),M.translate(512,120),M.lineCap=`round`;let N=4219,P=()=>(N=Math.imul(N,1664525)+0x3c6ef35f>>>0)/4294967296;for(let{width:e,points:n}of t.roads)if(!(e<4)){for(let t=1;t<n.length;t++){let[r,i]=n[t-1],[a,o]=n[t],s=Math.hypot(a-r,o-i),c=Math.atan2(o-i,a-r),l=Math.floor(s/9);for(let t=0;t<l;t++){if(P()>.55)continue;let n=(t+P())/Math.max(1,l),s=(P()-.5)*e*.55,u=r+(a-r)*n-s*Math.sin(c),d=i+(o-i)*n+s*Math.cos(c),f=2.2+P()*4.5,p=1.1+P()*1.8,m=c+(P()-.5)*.12,h=P()>.35;A.save(),A.translate(u,d),A.rotate(m),A.fillStyle=h?`rgba(32,31,30,.18)`:`rgba(255,255,255,.09)`,A.fillRect(-f/2,-p/2,f,p),A.restore(),h&&(M.save(),M.translate(u,d),M.rotate(m),M.fillStyle=`rgba(0,0,180,0.45)`,M.fillRect(-f/2,-p/2,f,p),M.restore())}}for(let t of[-.34,-.11,.11,.34])A.beginPath(),M.beginPath(),n.forEach(([r,i],a)=>{let[o,s]=n[Math.max(0,a-1)],[c,l]=n[Math.min(n.length-1,a+1)],u=Math.atan2(l-s,c-o),d=e*t+.105*Math.sin(r*.17+i*.13),f=r-d*Math.sin(u),p=i+d*Math.cos(u);A.lineTo(f,p),M.lineTo(f,p)}),A.lineWidth=.92,A.strokeStyle=`rgba(34,32,30,.31)`,A.stroke(),M.lineWidth=.9,M.strokeStyle=`rgba(225,0,0,0.74)`,M.stroke();for(let t of[-.23,.02,.24]){A.beginPath(),M.beginPath();let r=!1;n.forEach(([i,a],o)=>{let[s,c]=n[Math.max(0,o-1)],[l,u]=n[Math.min(n.length-1,o+1)],d=Math.atan2(u-c,l-s),f=e*t+.18*Math.sin(i*.43-a*.37),p=i-f*Math.sin(d),m=a+f*Math.cos(d);!r||P()>.2?(A.lineTo(p,m),M.lineTo(p,m),r=!0):(A.moveTo(p,m),M.moveTo(p,m))}),A.lineWidth=.14,A.strokeStyle=`rgba(16,15,14,.58)`,A.stroke(),M.lineWidth=.18,M.strokeStyle=`rgba(0,220,0,0.8)`,M.stroke()}}u.aoMap=new yl(k),u.aoMap.channel=1,u.aoMapIntensity=1.28;let F=new yl(j);F.minFilter=l,F.anisotropy=4,i?.software||(u.customProgramCacheKey=()=>`skuldelev-asphalt-v3`,u.onBeforeCompile=e=>{e.uniforms.uRoadPolish={value:F},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec3 vRoadWorldPos;
        varying float vRoadViewDist;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vRoadWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRoadViewDist = -mvPosition.z;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uRoadPolish;
        varying vec3 vRoadWorldPos;
        varying float vRoadViewDist;
        float rHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float rNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(rHash(i), rHash(i + vec2(1.0, 0.0)), u.x),
            mix(rHash(i + vec2(0.0, 1.0)), rHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 rXz = vRoadWorldPos.xz;
        float rMacro = rNoise(rXz * 0.055) * 0.62 + rNoise(rXz * 0.19) * 0.38;
        // Fine aggregate pebble grain stays legible at mid-distance without tiling.
        float rFine = rNoise(rXz * 3.6) * 0.58 + rNoise(rXz * 11.2 + vec2(4.1, 2.3)) * 0.42;
        float rGrainFade = 1.0 - smoothstep(28.0, 95.0, vRoadViewDist);
        float rMean = dot(diffuseColor.rgb, vec3(0.3333));
        vec3 rDetail = mix(vec3(rMean), diffuseColor.rgb, 1.12);
        rDetail *= (0.91 + 0.18 * rMacro) * (1.0 + (rFine - 0.5) * 0.15 * rGrainFade);
        diffuseColor.rgb = clamp(rDetail, 0.04, 1.0);
        #ifdef USE_AOMAP
          vec3 polishData = texture2D(uRoadPolish, vAoMapUv).rgb;
          // Distinct worn tire tracks and dark tar-sealed cracks.
          diffuseColor.rgb *= 1.0 - polishData.r * 0.10 - polishData.g * 0.26 - polishData.b * 0.08;
        #endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        float rMacroRough = rNoise(vRoadWorldPos.xz * 0.08 + vec2(3.1, 7.4));
        float rMicroRough = rNoise(vRoadWorldPos.xz * 4.5 + vec2(1.7, 6.2));
        roughnessFactor = clamp(roughnessFactor * (0.88 + 0.16 * rMacroRough) + (rMicroRough - 0.5) * 0.09, 0.64, 0.95);
        #ifdef USE_AOMAP
          vec3 polishR = texture2D(uRoadPolish, vAoMapUv).rgb;
          // Tire-worn wheel tracks catch crisp grazing sunlight/sky sheen vs matte shoulders.
          roughnessFactor = mix(roughnessFactor, 0.55, clamp(polishR.r * 0.78, 0.0, 0.78));
          // Tar-sealed cracks glint crisply at low angles.
          roughnessFactor = mix(roughnessFactor, 0.36, clamp(polishR.g * 0.88, 0.0, 0.88));
        #endif
        // Attenuate high-frequency roughness sparkle at long range.
        roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.76), smoothstep(45.0, 180.0, vRoadViewDist) * 0.45);`)});let{pavement:I,apron:L}=function(e){let t=e.filter(e=>o6([e],-3,33)),n=e.filter(e=>!t.includes(e));return t.length&&t.push([[-6.6,27.3],[1.32,27],[1.38,28.69],[.96,30.28],[-1.6,43],[-7.65,43],[-7.35,36.2],[-6.25,34.95],[-5.89,33.6],[-5.98,31.3],[-6.6,27.3]]),{apron:t,pavement:n}}(t.junctions??[]),R=d.clone();R.color.setRGB(.91,1.04,1.31),R.aoMap=c.aoMap,R.aoMapIntensity=1.5;let z=new bb;t.paths=d8(e,t.buildings,t.roads,o,r,t.route,[...t.junctions??[],...s6],{brick:f,tile:p,plaster:m,timber:h},t.pitches??[],z);let B=[[t.roads,.42,.018,3,O],[t.roads.filter(e=>e.width<3),0,.028,3,d],[t.roads.filter(e=>e.width>=3),0,.035,3.8,u,I],[[],0,.044,3.8,R,L],[[],0,.041,2.4,D,s6],[t.paths,0,.026,2.4,D]],V=[...t.junctions??[],...s6],H=function(e,t){let n=new Map,r=(e,t)=>e+512<<12|t+512;for(let{points:i,width:a}of e){let e=a/2,o=e+1.5;for(let a=1;a<i.length;a++){let[s,c]=i[a-1],[l,u]=i[a],d=l-s,f=u-c,p={ax:s,az:c,dx:d,dz:f,lenSq:d*d+f*f,half:e},m=Math.floor((Math.min(s,l)-o)/t),h=Math.floor((Math.max(s,l)+o)/t),g=Math.floor((Math.min(c,u)-o)/t),_=Math.floor((Math.max(c,u)+o)/t);for(let e=g;e<=_;e++)for(let t=m;t<=h;t++){let i=r(t,e),a=n.get(i);a||(a=[],n.set(i,a)),a.push(p)}}}return(e,i)=>{let a=n.get(r(Math.floor(e/t),Math.floor(i/t)));if(!a)return 1;let o=1/0;for(let t=0;t<a.length;t++){let n=a[t],r=n.lenSq?K.clamp(((e-n.ax)*n.dx+(i-n.az)*n.dz)/n.lenSq,0,1):0,s=Math.hypot(e-(n.ax+n.dx*r),i-(n.az+n.dz*r))-n.half;s<o&&(o=s)}return o}}(t.roads,20);for(let[t,n,r,i,a,s]of B){let c=new X(l6(t,o,n,r,i,s),a),l=c.geometry.attributes.position;if(a===O){let e=new Float32Array(l.count);for(let t=0;t<l.count;t++){let n=l.getX(t),r=l.getZ(t);e[t]=o6(V,n,r)?.5:H(n,r)}c.geometry.setAttribute(`aEdge`,new Ca(e,1))}if(a.aoMap){let e=c.geometry.attributes.uv.clone();for(let t=0;t<l.count;t++)e.setXY(t,a===u?(l.getX(t)+512)/1024:.5+l.getX(t)/2400,a===u?1-(l.getZ(t)+120)/1024:.5-l.getZ(t)/2400);c.geometry.setAttribute(`uv1`,e)}c.userData.road=!0,c.receiveShadow=!0,e.add(c)}(function(e,t,n,r,i){let a=-2.75,o=27.41,s=Math.atan2(26.64-29.13,76.22),c=t(a,o),l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=[],_=[],v=[],y=[],b=1935;function x(){return(b=Math.imul(b,1664525)+0x3c6ef35f>>>0)/4294967296}function S(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=new rr().makeRotationFromEuler(new pr(l,-c,u,`YXZ`));d.scale(new J(a,o,s)).setPosition(n,r,i),e.push([d,t])}let C=[0xb44c29,0xc25b32,0xc96438,0xa84525,0x994a2d,0xba532b],w=()=>C[Math.floor(x()*C.length)],T=0xf6f1e4,E=new po,D=[],O=[],k=[],A=[-.02,-.026,-.021,-.005,.019,.032,.027,.008,-.02];for(let e=0;e<A.length;e++){let t=e/(A.length-1);for(let n of[-.5,.5])for(let r of[0,-.024])D.push(t-.5,A[e]+r,n),O.push(t,n+.5);if(!e)continue;let n=e*4;for(let[e,t]of[[0,2],[2,3],[3,1],[1,0]])k.push(n-4+e,n-4+t,n+t,n-4+e,n+t,n+e)}E.setAttribute(`position`,new Y(D,3)),E.setAttribute(`uv`,new Y(O,2)),E.setIndex(k),E.computeVertexNormals();function j(e,t,n,r,i,l,u,d,f=0,p=0){S(e,t,a+n*M-i*N,c+r,o+n*N+i*M,l,u,d,s,p,f)}let M=Math.cos(s),N=Math.sin(s),P=9712932,F=8268058,I=2762533,L=3880498,R=0xb58d58,z=[9603970,8946041,0x9b9388,8617333],B=[8288111,7696232,8880247,7301474],V=[0x9c958a,9340798,0xa89f93,8617332,9670018,8223344];for(let e of[-1,1]){for(let[t,n,r]of[[1.94,2.46,.71],[3.7,2.11,.65]]){let i=e*t;j(u,T,i,(n-.36)/2,0,r,n+.36,.8),j(u,0xd8ceba,i,n-.22,0,r+.025,.045,.825),j(u,0xeae2d0,i,n-.145,0,r+.08,.08,.88),j(u,T,i,n-.045,0,r+.155,.115,.96),j(g,8682868,i,-.09,0,r+.095,.28,.895),j(m,9984834,i,.085,0,r+.058,.105,.858),j(m,0xc8bda7,i,.155,0,r+.04,.042,.84);for(let e=0;e<7;e++)j(u,T,i,n+.021+.043*e,0,r+.047,.047,.94-.135*e);for(let e of[-1,1])j(m,0xc8bda7,i,n+.148,e*.22,r+.09,.065,.56,0,e*.568);for(let e=-2;e<=2;e++)for(let t of[-1,1])j(d,w(),i+e*.191,n+.193,t*.253,.199,1,.637,0,t*.568);j(f,w(),i,n+.372,0,.122,.99,.122,Math.PI/2)}for(let[t,n,r]of[[.023,1.55,0],[2.335,3.34,1]]){let i=r?9:13,a=n-t,o=(t+n)/2,s=e=>r?1.57-.14*e:1.44+.36*e*e;for(let n=0;n<=i;n++){let r=n/i,o=e*(t+r*a),c=s(r),u=n===0||n===i?.08:.043;if(j(l,n%3?P:F,o,(c+.155)/2,0,u,c-.155,.068),j(l,P,o,c+.004,0,u*.74,u*.74,.07,Math.PI/4),n===i)continue;let d=s((n+1)/i)-c,f=Math.hypot(a/i,d)+.004,p=Math.atan(e*d*i/a);j(l,P,o+e*a/(2*i),c+d/2-.155,.048,f,.094,.052,p),j(l,F,o+e*a/(2*i),c+d/2-.105,.052,f,.022,.062,p)}for(let t of[.23,.6])j(l,P,e*o,t,.049,a,.104,.054);j(l,F,e*o,.925,-.056,Math.hypot(a-.1,.69),.092,.062,-e*Math.atan2(.69,a-.1));let c=r?.46:.68,u=r?.42:.52,d=e=>s(e)-.155;j(p,I,e*(n+.04),.23,.042,.12,.036,.036),j(f,I,e*n,.23,.075,.052,.2,.052),j(p,I,e*(n-c*.5),.23,.084,c,.042,.018),j(p,L,e*(n-c),.23,.085,.074,.074,.02,Math.PI/4);for(let t of r?[.09,.25,.39]:[.1,.28,.46,.62])j(f,R,e*(n-t),.23,.096,.022,.02,.022,0,Math.PI/2);let m=Math.max(.25,1-u/a),h=d(1),g=d(m),_=(h+g)*.5,v=Math.atan(e*(h-g)/u),y=Math.hypot(u,h-g);j(p,I,e*(n+.04),h,.042,.12,.036,.036),j(f,I,e*n,h,.075,.052,.2,.052),j(p,I,e*(n-u*.5),_,.084,y,.042,.018,v),j(p,L,e*(n-u),g,.085,.074,.074,.02,Math.PI/4+v);for(let t of[.18,.52,.84]){let r=u*t,i=h+(g-h)*t;j(f,R,e*(n-r),i,.096,.022,.02,.022,0,Math.PI/2)}if(r){let n=e*(t+.03);j(p,I,n,.94,.052,.085,.22,.022),j(p,L,e*(t-.03),.95,.078,.19,.034,.022),j(f,R,n,.91,.076,.028,.055,.028,0,Math.PI/2)}}}j(p,I,0,.8,.054,.054,1.24,.018),j(p,L,0,.93,.068,.15,.34,.024);for(let e of[-.18,.18])j(p,L,0,.93+e,.068,.095,.095,.024,Math.PI/4);j(p,I,.02,.94,.092,.38,.044,.026),j(p,L,-.15,.94,.086,.045,.095,.042),j(f,I,.115,.91,.115,.032,.145,.032),j(f,R,-.035,.86,.086,.028,.026,.028,0,Math.PI/2),j(f,I,-.045,.42,-.046,.024,.68,.024),j(p,I,-.045,.74,-.075,.034,.034,.078);for(let[e,t,n]of[[-2.84,1.12,3],[0,3.21,8],[2.84,1.12,3]]){j(g,7301473,e,-.085,0,t,.34,.78);for(let r=0;r<n;r++){let i=(x()-.5)*.008;j(g,z[(r+Math.floor(x()*2))%z.length],e+t*((r+.5)/n-.5),.04+i*.5,.018,t/n-.011,.152,.85,i*.3)}}for(let e=0;e<12;e++){let n=-1.48+e*.27,r=a+n*M-.48*N,i=o+n*N+.48*M;S(g,V[e%V.length],r,t(r,i)-.032+(x()-.5)*.008,i,.245+(x()-.5)*.02,.135,.165+(x()-.5)*.015,s+(x()-.5)*.06,(x()-.5)*.02,(x()-.5)*.02)}for(let e=0;e<10;e++){let n=.68+e*.52,r=-2.84+.034*e,i=t(a+r*M-n*N,o+r*N+n*M)-c+.107;j(g,B[(e+1)%B.length],r,i-.168,n-.014,1.03,.265,.485);for(let t of[-1,1])j(g,z[(e+ +(t>0))%z.length],r+t*.27,i-.026+(x()-.5)*.004,n+.024,.532,.068,.558,(x()-.5)*.006);for(let c of[-1,1]){j(g,B[(e+(c>0?2:0))%B.length],r+c*.605,i-.115,n,.155,.31,.515);let l=a+(r+c*.72)*M-n*N,u=o+(r+c*.72)*N+n*M;S(g,V[(e+(c>0?1:3))%V.length],l,t(l,u)-.032+(x()-.5)*.008,u,.16,.125,.46+(x()-.5)*.03,s+(x()-.5)*.045,(x()-.5)*.018)}}for(let e=0;e<5;e++){let n=-2.534+(e-2)*.25,r=.68+4.68+.34,i=a+n*M-r*N,c=o+n*N+r*M;S(g,V[e%V.length],i,t(i,c)-.034,c,.23,.125,.17,s+(x()-.5)*.05)}let H=[],ee=[],te=[],ne=[],U=new pi;function re(e,n,r,i,a,o,s=1){H.push(e,n,r),te.push(i/1.82,a/1.82);let c=Math.max(0,n-t(e,r)),l=Math.exp(-c*3.8)*(.68+.22*Math.sin(e*4.5+r*2.1)),u=.036*Math.sin(2.4*e+1.3*r+Math.sin(n*3.2))+.022*Math.sin(11*e+r*6+Math.sin(4.5*e+n*2));U.setHex(o).multiplyScalar(s*(1+u)),ee.push(U.r*(1-l*.39),U.g*(1-l*.36),U.b*(1-l*.45))}for(let[e,n,r]of[[-1,-28.73,29.13],[1,47.49,26.64]]){let i=a+e*3.94*M,c=o+e*3.94*N,l=i+e*3.2,u=29.13+(l+28.73)*Math.tan(s);for(let[a,o,f,p]of[[i,c,l,u],[l,u,n,r]]){let n=Math.hypot(f-a,p-o),r=Math.ceil(n/.202),i=Math.atan2((p-o)*e,(f-a)*e);function c(e,n,c){let l=a+(f-a)*e/r,u=o+(p-o)*e/r,d=1.28+.024*Math.sin(l*1.52)+.013*Math.sin(l*7),m=.267+.014*Math.sin(l*3+n*4)*Math.sin(7*n+l)+.007*Math.sin(16*l+n*7.1),h=t(l,u)+d*n,g=e===0||e===r?s:i,_=g+.036*Math.cos(l*3+n*4)*Math.sin(7*n+l);ne.push(-c*Math.sin(_),.052*Math.sin(7*n+l),c*Math.cos(_)),re(l-c*m*Math.sin(g),h,u+c*m*Math.cos(g),l,h,T,1-.19*Math.exp((n-1)*20))}let l=[-.21,0,.058,.12,.23,.36,.51,.67,.81,.94,1];for(let s=0;s<r;s++){let u=(s+.5)/r,g=a+(f-a)*u,_=o+(p-o)*u,v=t(g,_),y=n/r,b=1.28+.024*Math.sin(g*1.52)+.013*Math.sin(g*7);for(let t of[-1,1]){let n=t===e?s:s+1,r=t===e?s+1:s;for(let e=1;e<l.length;e++){let i=l[e-1],a=l[e];c(n,i,t),c(r,i,t),c(n,a,t),c(n,a,t),c(r,i,t),c(r,a,t)}}S(d,w(),g,v+b+.072,_,y+.011,1,.748,i,.264),S(m,s%3==0?0xbeb39c:0xc9bea7,g,v+b+.016,_,y+.015,.095,.59,i,.2),s%2==0&&x()>.22&&S(h,V[s%V.length],g,v-.062+x()*.032,_+.21,.18+x()*.1,.088+x()*.082,.12,i)}}}let ie=Math.atan2(1.84,15.29),ae=Math.cos(ie),oe=Math.sin(ie),se=t(-6.61,37.82)-.11,ce=.605,le=2.64+2.986*Math.tan(ce),ue=(e,t,n)=>new J(-14.615+ae*e-oe*n,se+t,39.865+oe*e+ae*n);function de(e,t,n,r,i,a,o,s,c=0,l=0){let u=ue(n,r,i);S(e,t,u.x,u.y,u.z,a,o,s,ie,c,l)}de(u,T,0,.77,0,15.4,3.74,5.972),de(g,8287851,0,-.478,0,15.482000000000001,1.26,6.057);let fe=new Cl(16.02,.105,3.406/Math.cos(ce)),pe=fe.attributes.uv;for(let e=0;e<pe.count;e++)pe.setXY(e,pe.getX(e)*16.02/2.86,pe.getY(e)*1.46);let me=new _c(fe,r?.clone()??new Z({color:0xb34a25}),2);for(let e of[-1,1]){let t=1.703,n=new pr(e*ce,-ie,0,`YXZ`);me.setMatrixAt(e<0?0:1,new rr().makeRotationFromEuler(n).setPosition(ue(0,le-t*Math.tan(ce),e*t)));let r=le-3.406*Math.tan(ce);de(l,0xe6d9c2,0,r-.115,e*3.406,16.04,.205,.083);for(let t=0;t<5;t++)de(l,0xede6d7,0,r-.17,e*(3.0180000000000002+t*.086),15.98,.048,.083);de(f,9800574,0,r-.103,e*3.478,.14,16.08,.14,0,Math.PI/2);for(let t of[-7.36,7.36])de(f,0xab9f8b,t,(r-.8)/2,e*3.09,.088,r+.28,.088),de(f,0xab9f8b,t,r-.28,e*3.27,.09,.54,.09,e*.91);for(let n of[-1,1]){de(l,0xe9dfca,n*8.006,le-t*Math.tan(ce)-.066,e*t,.105,.19,2*t/Math.cos(ce),e*ce),de(l,0xf3eddb,n*7.836,le-t*Math.tan(ce)-.142,e*t,.34,.055,2*t/Math.cos(ce),e*ce),de(l,0xe2dac5,n*7.66,r-.077,e*3.1540000000000004,.112,.21,.418);for(let t=0;t<14;t++){let r=(t+.5)*3.406/14;de(d,w(),n*7.972,le-r*Math.tan(ce)+.102,e*r,.225,1,.33,e*ce)}}let i=[[-2.986,2.64],[0,le],[2.986,2.64]];for(let[t,n]of e<0?i.reverse():i){let r=ue(e*7.7,n,t);re(r.x,r.y,r.z,t,n,T)}for(let t of[-4.8,0,4.8]){de(l,5589307,t,1.48,e*3.0180000000000002,1.1,1.37,.08),de(l,4411474,t,1.48,e*3.072,.95,1.22,.04);for(let n of[-.49,0,.49])de(l,0xf2eddc,t+n,1.48,e*3.104,.055,1.25,.04);for(let n of[.86,1.31,1.7,2.1])de(l,0xf2eddc,t,n,e*3.1060000000000003,1.06,.049,.04);de(g,0xb8a995,t,.82,e*3.1260000000000003,1.24,.096,.27)}let a=e*3.2;de(p,5918793,a,le-1.36*Math.tan(ce)+.086,1.36,.96,.115,1.29,ce),de(l,4675423,a,le-1.36*Math.tan(ce)+.155,1.36,.83,.042,1.15,ce)}me.castShadow=me.receiveShadow=!0,e.add(me),de(f,0xad4725,0,le+.04,0,.23,16.1,.23,0,Math.PI/2),de(l,3549990,7.74,1.12,0,.11,2.32,2.64),de(g,7498852,7.956,-.372,0,.54,.62,3.09);for(let e=-2;e<=2;e++){de(g,z[(e+2)%z.length],7.9750000000000005,-.093,e*.618,.585,.098,.608);for(let n=0;n<2;n++){let r=8.414+n*.32,i=ue(r,0,e*.618),a=t(i.x,i.z)+.044-se;if(a<-.15){let t=-.19-(n+1)*(-.045-a)/3;de(g,B[(e+n+3)%B.length],r,t-.025,e*.618,.312,.29,.608),de(g,z[(e+n+1)%z.length],r+.016,t+.125,e*.618,.345,.058,.612)}}}for(let e of[-1,1])de(g,B[e<0?0:2],7.970000000000001,-.22,e*1.62,.58,.38,.155),de(g,B[e<0?1:3],8.44,-.38,e*1.62,.42,.36,.155);for(let e=-5;e<=5;e++){let n=ue(8.88,0,e*.3);S(g,V[(e+5)%V.length],n.x,t(n.x,n.z)-.032,n.z,.165,.125,.27,ie+(x()-.5)*.05)}for(let e=-9;e<=9;e++)de(l,e%3?4014392:4474941,7.806,1.08,e*.131,.046,2.24,.122);for(let e of[-1,1]){de(l,0xf3ead9,7.813000000000001,1.16,e*1.34,.192,2.42,.155),de(l,2697764,7.84,1.13,e*.051,.06,2.29,.068);for(let t of[.43,1.89])de(p,I,7.8420000000000005,t,e*.97,.064,.072,.56)}de(l,0xf0e7d4,7.82,2.32,0,.205,.17,2.9),de(l,0xe8dfce,8.081,2.45,0,.76,.1,3.15,0,.015),de(p,8090987,8.083,2.52,0,.82,.055,3.21,0,-.046);let he=[0xf2ead6,0xf5eee2,0xead4da,0xe8dfea];function ge(e,n,r,i,a){let o=Math.round(185*r);for(let s=0;s<o;s++){let o=Math.acos(1-x()*.99),s=x()*Math.PI*2,c=.38+.62*x()**.42,l=Math.sin(o)*Math.cos(s)*r*c,u=Math.sin(o)*Math.sin(s)*r*c,d=Math.cos(o)*r*i*c,f=Math.min(1,d/Math.max(.15,r*i)),p=.255+x()*.048-f*.024,m=.44+x()*.16,h=.17+f*.16+x()*.06;U.setHSL(p,m,h,at);let g=r*(.29+.15*x())*(1.12-.2*f),y=t(e+l,n+u);if(S(_,U.getHex(),e+l,y-.04+d,n+u,g,g*(.88+.24*x()),g,s+x()*1.4,(x()-.5)*.55,(x()-.5)*.55),a&&c>.84&&f>.46&&x()<.11){let t=.1+x()*.065;S(v,he[Math.floor(x()*he.length)],e+l*1.03,y+d+.03,n+u*1.03,t,t,t,x()*Math.PI*2,(x()-.5)*.4,(x()-.5)*.4)}}}for(let[e,t,n,r,i]of[[-7.65,29.48,.88,.96,!0],[-7.48,30.62,.96,1.04,!0],[-7.74,31.78,.88,.95,!1],[-7.86,32.94,.8,.9,!0],[-8.26,33.76,.66,.82,!0],[-6.95,29.38,.52,.76,!0],[-7.12,30.44,.5,.72,!1]])ge(e,t,n,r,i);for(let[e,t,n,r,i]of[[2.18,28.18,.56,.78,!0],[3.15,28.28,.48,.7,!1]])ge(e,t,n,r,i);function _e(e,n,r,i,a=.34,o=.17,s=.15,c=.028){let l=Math.hypot(r-e,i-n),u=Math.atan2(i-n,r-e),d=0,f=0;for(;d<l-.05;){let p=l-d,m=p<a*1.45?p:Math.min(p,a*(.76+x()*.48)),h=(d+m*.5)/l,_=e+(r-e)*h,v=n+(i-n)*h,y=s*(.94+x()*.12),b=o*(.92+x()*.16);S(g,V[(f+Math.floor(x()*3))%V.length],_,t(_,v)+c+.022-y/2+(x()-.5)*.008,v,Math.max(.08,m-.014),y,b,u+(x()-.5)*.036,(x()-.5)*.02,(x()-.5)*.02),d+=m,f++}}for(let[e,t,n,r]of[[1.32,27,1.38,28.69],[1.38,28.69,.96,30.28],[.96,30.28,1.12,34.28],[1.12,34.28,2.6,35.76],[2.6,35.76,3.88,35.84],[3.88,35.84,3.26,40.54],[3.26,40.54,2.09,46.37],[-5.98,31.3,-5.89,33.6],[-5.89,33.6,-6.25,34.95],[-6.25,34.95,-7.35,36.2],[-7.35,36.2,-7.45,38.4]])_e(e,t,n,r,.34,.175,.15,.044);for(let e of[-1,1]){let t=e*1.14;_e(-2.53+t,25.4,-.75+t,8.9,.36,.16,.14)}for(let[e,t,n,r]of[[-4,25.45,-11.95,25.63],[-14.35,25.68,-17.85,25.77],[-20.25,25.82,-24.2,25.95],[-1.35,25.38,7.1,25.15],[9.5,25.08,12.8,24.94],[15.2,24.84,18.7,24.7],[21.1,24.6,24.6,24.48],[-12.01,25.63,-12.05,18.7],[6.86,25.15,6.62,17.7]])_e(e,t,n,r,.38,.16,.14);let ve=[5007416,5600063,6257476,4546355];[[-22,21],[-16,21],[-9,21],[-8,15.5],[-8,11.5],[-5.4,21.2],[-5,15.8],[1.2,21.2],[2.2,15.8],[4.4,11.5],[4,21],[11,21],[11,10],[16.5,21],[16.5,10],[22.5,21]].forEach(([e,n],r)=>{S(m,r%3==0?0x998e77:0xb5a68a,e,t(e,n)-.015,n,1.48,.08,2.52);for(let i of[-1,1]){let a=e+i*.84,o=n+i*1.41;for(let e=-2;e<=2;e++){let i=n+e*.54,o=.44+x()*.07,s=t(a,i);S(y,ve[(r+e+2)%ve.length],a,s+o*.36,i,.35,o,.56),(e+r)%2==0&&S(_,ve[(r+e+3)%ve.length],a+(x()-.5)*.08,s+o*.72,i+(x()-.5)*.14,.28,.22,.28,x()*Math.PI*2)}let s=t(e,o);S(y,ve[(r+(i>0?1:2))%ve.length],e,s+.15,o,1.94,.44,.31);for(let t of[-.6,0,.6])S(_,ve[(r+1)%ve.length],e+t,s+.32,o,.27,.2,.27,x()*Math.PI*2)}let i=t(e,n-.84),a=z[r%z.length],o=B[r%B.length],s=(x()-.5)*.06;S(g,o,e,i+.055,n-.84,.88,.22,.42,s);let c=r%5;c===0?(S(g,a,e,i+.51,n-.84,.48,.74,.17,s),S(g,a,e,i+.91,n-.84,.38,.1,.15,s),S(g,o,e,i+.98,n-.84,.24,.06,.13,s)):c===1?(S(g,a,e,i+.36,n-.84,.76,.44,.19,s),S(g,a,e,i+.6,n-.84,.62,.07,.16,s)):c===2?S(h,V[r%V.length],e,i+.4,n-.84,.42,.48,.24,s):c===3?(S(g,a,e,i+.28,n-.84,.52,.26,.26,s),S(g,a,e,i+.74,n-.84,.16,.76,.14,s),S(g,a,e,i+.86,n-.84,.52,.14,.14,s)):S(g,a,e,i+.26,n-.8,.64,.22,.42,s,.28);let l=e+(x()-.5)*.24,u=n-.24+(x()-.5)*.2,d=t(l,u);S(_,5206329,l,d+.06,u,.34,.24,.34,x()*6),r%2==0&&S(v,he[r%he.length],l,d+.17,u,.19,.18,.19,x()*6)});let ye=function(){let e=g6(2801),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=512,t.height=n.height=512;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=r.createImageData(512,512),o=i.createImageData(512,512),s=new Float32Array(262144),c=new Float32Array(4096);for(let t=0;t<c.length;t++)c[t]=e();for(let t=0;t<512;t++){let n=t/512,r=Math.min(n,1-n),i=Math.exp(-r*18);for(let n=0;n<512;n++){let r=n/512,l=Math.min(r,1-r),u=Math.max(i,Math.exp(-l*22)*.72),d=n>>3&63,f=c[(t>>3&63)*64+d],p=e(),m=e(),h=216+(f-.5)*26,g=213+(f-.5)*24,_=207+(f-.5)*22,v=.5+(f-.5)*.24+(m-.5)*.14,y=.84;if(p<.17){let e=.48+m*.24;h*=e,g*=e,_*=e*1.04,v-=.18,y=.72}else if(p>.8){let e=m>.45?1.05:1;h=Math.min(252,h*1.12*e),g=Math.min(250,g*1.1),_=Math.min(248,_*1.07),v+=.16,y=.62}let b=u*(.55+.45*Math.sin(r*Math.PI*6+f*4));b>.05&&(h=h*(1-b*.36)+92*b*.36,g=g*(1-b*.28)+104*b*.28,_=_*(1-b*.42)+72*b*.42,y=Math.min(.96,y+b*.14));let x=t*512+n;s[x]=v;let S=x*4;a.data[S]=Math.max(0,Math.min(255,Math.round(h))),a.data[S+1]=Math.max(0,Math.min(255,Math.round(g))),a.data[S+2]=Math.max(0,Math.min(255,Math.round(_))),a.data[S+3]=255;let C=Math.max(100,Math.min(248,Math.round(y*255)));o.data[S]=C,o.data[S+1]=C,o.data[S+2]=C,o.data[S+3]=255}}return r.putImageData(a,0,0),i.putImageData(o,0,0),{map:_6(t,!0,1,1),normalMap:_6(v6(s,512,2.8),!1,1,1),roughnessMap:_6(n,!1,1,1)}}(),be=function(){let e=g6(4417),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=256,t.height=n.height=256;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=r.createImageData(256,256),o=i.createImageData(256,256),s=new Float32Array(65536);for(let t=0;t<256;t++){let n=t/256,r=Math.exp(-(1-n)*8.5);for(let i=0;i<256;i++){let c=i/256,l=Math.exp(-(((c-.28)/.18)**2)),u=(e()-.5)*.12,d=Math.sin(c*Math.PI*22+Math.sin(n*14))*.04,f=.5+.5*Math.sin(c*19+n*13)*Math.cos(n*23-c*11),p=Math.min(1,(l*.55+r*.65)*f),m=232+(u+d)*55,h=224+(u+d)*50,g=216+(u+d)*45;m=m*(1-p*.34)+126*p*.34,h=h*(1-p*.28)+132*p*.28,g=g*(1-p*.4)+92*p*.4;let _=t*256+i;s[_]=.5+u*.4+d*.5+p*.14;let v=_*4;a.data[v]=Math.max(0,Math.min(255,Math.round(m))),a.data[v+1]=Math.max(0,Math.min(255,Math.round(h))),a.data[v+2]=Math.max(0,Math.min(255,Math.round(g))),a.data[v+3]=255;let y=Math.max(135,Math.min(242,Math.round((.72+p*.2+u*.12)*255)));o.data[v]=y,o.data[v+1]=y,o.data[v+2]=y,o.data[v+3]=255}}return r.putImageData(a,0,0),i.putImageData(o,0,0),{map:_6(t,!0,1,1),normalMap:_6(v6(s,256,2.2),!1,1,1),roughnessMap:_6(n,!1,1,1)}}(),xe=function(){let e=g6(6193),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=256,t.height=n.height=256;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=r.createImageData(256,256),o=i.createImageData(256,256),s=new Float32Array(65536),c=new Float32Array(256);for(let t=0;t<256;t++)c[t]=(e()-.5)*.6+Math.sin(t*.37)*.28;for(let t=0;t<256;t++){let n=t/256;for(let r=0;r<256;r++){let i=r/256,l=c[r]*.65+Math.sin(i*Math.PI*16+Math.sin(n*Math.PI*4)*1.4)*.25+(e()-.5)*.14,u=t*256+r;s[u]=.5+l*.28;let d=232+l*22,f=u*4;a.data[f]=Math.max(0,Math.min(255,Math.round(d))),a.data[f+1]=Math.max(0,Math.min(255,Math.round(d*.99))),a.data[f+2]=Math.max(0,Math.min(255,Math.round(d*.98))),a.data[f+3]=255;let p=Math.max(125,Math.min(215,Math.round((.62-l*.1)*255)));o.data[f]=p,o.data[f+1]=p,o.data[f+2]=p,o.data[f+3]=255}}return r.putImageData(a,0,0),i.putImageData(o,0,0),{map:_6(t,!0,1,2),normalMap:_6(v6(s,256,1.9),!1,1,2),roughnessMap:_6(n,!1,1,2)}}(),Se=function(){let e=g6(9041),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=256,t.height=n.height=256;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=r.createImageData(256,256),o=i.createImageData(256,256),s=new Float32Array(65536),c=new Float32Array(1024);for(let t=0;t<c.length;t++)c[t]=e()-.5;for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=c[(t>>3&31)*32+(n>>3&31)],i=(e()-.5)*.25,l=.5+r*.35+i*.15,u=t*256+n;s[u]=l;let d=205+r*36+i*18,f=u*4;a.data[f]=Math.max(0,Math.min(255,Math.round(d))),a.data[f+1]=Math.max(0,Math.min(255,Math.round(d*.98))),a.data[f+2]=Math.max(0,Math.min(255,Math.round(d*.96))),a.data[f+3]=255;let p=Math.max(85,Math.min(185,Math.round((.46-r*.14+i*.08)*255)));o.data[f]=p,o.data[f+1]=p,o.data[f+2]=p,o.data[f+3]=255}return r.putImageData(a,0,0),i.putImageData(o,0,0),{map:_6(t,!0,2,2),normalMap:_6(v6(s,256,2.6),!1,2,2),roughnessMap:_6(n,!1,2,2)}}(),Ce=function(){let e=g6(5127),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=256,t.height=n.height=256;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=new Float32Array(65536);r.fillStyle=`#7a856b`,r.fillRect(0,0,256,256),i.fillStyle=`#e0e0e0`,i.fillRect(0,0,256,256);for(let t=0;t<680;t++){let t=e()*256,n=e()*256,a=5+e()*5.5,o=3+e()*3.5,s=e()*Math.PI*2,c=165+Math.round(e()*82),l=Math.round((e()-.3)*18),u=Math.min(255,Math.max(90,c+l)),d=Math.min(255,Math.max(105,c+12)),f=Math.min(255,Math.max(70,c-22)),p=158+Math.round(e()*52);for(let e of[-256,0,256])for(let c of[-256,0,256]){let l=t+e,m=n+c;l<-15||l>271||m<-15||m>271||(r.save(),r.translate(l,m),r.rotate(s),r.fillStyle=`rgb(${u},${d},${f})`,r.beginPath(),r.ellipse(0,0,a,o,0,0,Math.PI*2),r.fill(),r.restore(),i.save(),i.translate(l,m),i.rotate(s),i.fillStyle=`rgb(${p},${p},${p})`,i.beginPath(),i.ellipse(0,0,a,o,0,0,Math.PI*2),i.fill(),i.restore())}}let o=r.getImageData(0,0,256,256).data;for(let e=0;e<65536;e++)a[e]=o[e*4+1]/255;return{map:_6(t,!0,2,1),normalMap:_6(v6(a,256,3.2),!1,2,1),roughnessMap:_6(n,!1,2,1)}}();function we(t,n,r){if(!t.length)return null;let i=new _c(n,r,t.length),a=new pi;return t.forEach(([e,t],n)=>{i.setMatrixAt(n,e),i.setColorAt(n,a.setHex(t))}),i.computeBoundingBox(),i.computeBoundingSphere(),i.castShadow=i.receiveShadow=!0,e.add(i),i}let Te=new Cl(1,1,1,6,16,5).toNonIndexed(),Ee=new J,et=new J;for(let[e,t]of u)for(let n=0;n<Te.attributes.position.count;n++){Ee.fromBufferAttribute(Te.attributes.position,n).applyMatrix4(e),et.fromBufferAttribute(Te.attributes.normal,n).transformDirection(e);let{x:r,y:i,z:a}=Ee;re(r,i,a,Math.abs(et.x)>.7?a:r,Math.abs(et.y)>.7?a:i,t)}Te.dispose();let W=new po;W.setAttribute(`position`,new Y(H,3)),W.setAttribute(`uv`,new Y(te,2)),W.setAttribute(`color`,new Y(ee,3)),W.computeVertexNormals(),W.attributes.normal.array.set(ne);let tt=n?.clone()??new Z;tt.vertexColors=!0,tt.normalScale.setScalar(1.38);let nt=new X(W,tt);nt.castShadow=nt.receiveShadow=!0,e.add(nt);let rt=new Cl,G=function(){let e=new Cl(1,1,1,3,3,3),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=Math.abs(n),o=Math.abs(r),s=Math.abs(i);a>.05&&a<.45&&(n=Math.sign(n)*.42),o>.05&&o<.45&&(r=Math.sign(r)*.39),s>.05&&s<.45&&(i=Math.sign(i)*.42),r>.45?(a>.45&&(n*=.91),s>.45&&(i*=.91)):a>.45&&s>.45&&(n*=.955,i*=.955),t.setXYZ(e,n,r,i)}let n=e.toNonIndexed();return e.dispose(),n.computeVertexNormals(),n}(),it=function(){let e=[],t=[],n=[],r=0;for(let[i,a,o,s]of[[0,.25,0,1],[1.26,.45,.15,.92],[2.51,.35,-.1,.95],[3.77,.5,.12,.88],[5.03,.3,-.14,.94]]){let c=new pr(a,i,o,`YXZ`),l=new rr().makeRotationFromEuler(c),u=.56*s,d=.24*s,f=[new J(0,.02,0),new J(-d,.09,u*.38),new J(0,.14,u*.48),new J(d,.09,u*.38),new J(-d*.62,.11,u*.78),new J(d*.62,.11,u*.78),new J(0,.07,u)];for(let n of f){n.applyMatrix4(l),e.push(n.x,n.y,n.z);let r=n.clone().add(new J(0,.42,0)).normalize();t.push(r.x,r.y,r.z)}for(let[e,t,i]of[[0,1,2],[0,2,3],[1,4,2],[2,5,3],[4,6,2],[2,6,5]])n.push(r+e,r+t,r+i);r+=f.length}let i=new po;return i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`normal`,new Y(t,3)),i.setIndex(n),i}(),ot=function(){let e=[],t=[],n=[],r=0;for(let i=0;i<4;i++){let a=i*Math.PI/2+.35,o=Math.cos(a),s=Math.sin(a),c=[[0,.01,0],[o*.18-s*.13,.08,s*.18+o*.13],[o*.34,.11,s*.34],[o*.18+s*.13,.08,s*.18-o*.13]];for(let[n,r,i]of c){e.push(n,r,i);let a=new J(n*.5,.9,i*.5).normalize();t.push(a.x,a.y,a.z)}n.push(r,r+1,r+2,r,r+2,r+3),r+=4}let i=new po;return i.setAttribute(`position`,new Y(e,3)),i.setAttribute(`normal`,new Y(t,3)),i.setIndex(n),i}(),st=new Z({map:ye.map,normalMap:ye.normalMap,normalScale:new q(.95,.95),roughnessMap:ye.roughnessMap,roughness:1,metalness:.04}),ct=new Z({map:ye.map,normalMap:ye.normalMap,normalScale:new q(.55,.55),roughness:.94,metalness:0}),lt=new Z({map:xe.map,normalMap:xe.normalMap,normalScale:new q(.55,.55),roughnessMap:xe.roughnessMap,roughness:1,metalness:.02}),ut=new Z({map:Se.map,normalMap:Se.normalMap,normalScale:new q(.75,.75),roughnessMap:Se.roughnessMap,roughness:1,metalness:.78}),dt=new Z({map:be.map,normalMap:be.normalMap,normalScale:new q(.75,.75),roughnessMap:be.roughnessMap,roughness:1,metalness:.02,side:2}),ft=new Z({map:Ce.map,normalMap:Ce.normalMap,normalScale:new q(.9,.9),roughnessMap:Ce.roughnessMap,roughness:1,metalness:0}),pt=new Z({roughness:.74,metalness:0,side:2}),mt=new Z({roughness:.68,metalness:0,side:2}),ht=new Z({roughness:.5,metalness:.45}),gt=we(l,rt,lt),_t=we(p,rt,ut),vt=we(g,G,st),yt=we(m,rt,ct),bt=we(d,E,dt),xt=we(f,new Tl(.5,.5,1,12),ht),St=we(h,new eu(1,1),st),Ct=we(y,rt,ft),wt=we(_,it,pt),Tt=we(v,ot,mt);if(Tt&&(Tt.userData.noShadow=!0),i){let e=[-30,48,5,48],t=[nt,me],n=[nt,me],r=[nt,me];for(let e of[gt,Ct])e&&(t.push(e),n.push(e));for(let e of[bt,vt,wt,_t,xt,yt])e&&t.push(e);i.register(9,26.5,[{maxDist:240,objects:t,allowShadow:!0},{maxDist:750,objects:n,allowShadow:!1},{maxDist:1200,objects:r,allowShadow:!1}],{bounds:e,shadowDist:72,neverCull:!0,hero:!0,category:`churchyard`});let a=[];Tt&&a.push(Tt),St&&a.push(St),a.length&&i.register(9,26.5,[{maxDist:180,objects:a,allowShadow:!1}],{bounds:e,shadowDist:64,category:`churchyard`})}})(e,o,m,p,z);let ee=function(e,t,n,r,i){let a=new oi;a.name=`M9_Landmarks_Hero`;let o=new oi;o.name=`M9_Skole_Hero`;let s=new oi;s.name=`M9_Brugsen_Hero`,a.add(o,s);let c=new oi;c.name=`M9_Landmarks_Detail`;let l=new oi;l.name=`M9_Pitch_Detail`;let u=new s8,d=new s8,f=new s8,p=new s8,m=new s8,h=new s8,g=new s8,_=[],v=[],y=[],b=[],x=[],S=[],C=[],w=[],T=[],E=[],D=[],O=(e,t,n,r,i,a,o,s,c=0,l=0,u=0)=>{let d=new rr().makeRotationY(-c);l&&d.multiply(new rr().makeRotationX(l)),u&&d.multiply(new rr().makeRotationZ(u)),d.scale(new J(a,o,s)).setPosition(n,r,i),e.push([d,t])},k=(e,t,n,r,i,a,o,s=0,c=0,l=0)=>{let u=new rr().makeRotationY(-s);c&&u.multiply(new rr().makeRotationX(c)),l&&u.multiply(new rr().makeRotationZ(l)),u.scale(new J(a,o,a)).setPosition(n,r,i),e.push([u,t])},A=(e,t,n,r,i,a,o,s,c,l=2501424,u=`skole`)=>{O(u===`brugsen`?v:_,l,e-i*.045,t,n-a*.045,o+.08,s+.08,.05,r);let d=-i,f=o*.5,p=s*.5,m=new J(e-a*f,t-p,n-d*f),h=new J(e+a*f,t-p,n+d*f),g=new J(e+a*f,t+p,n+d*f),y=new J(e-a*f,t+p,n-d*f),[b,x]=[[1-164/512,1],[1-338/512,1-174/512],[0,1-348/512]][c];u===`brugsen`?l8(T,E,D,m,h,g,y,0,b,1,x):l8(S,C,w,m,h,g,y,0,b,1,x)},j=(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m=.32,h=!1)=>{let g=Math.cos(s),v=Math.sin(s),x=-v,S=g,C=(e,t)=>[a+g*e+x*t,o+v*e+S*t],w=new q(g,v),T=new q(x,S),E=(u+d)*.5,D=(d-u)*.5,k=f+p,[A,j]=C(c-m,u-m),[M,N]=C(l+m,u-m),[P,F]=C(c-m,d+m),[I,L]=C(l+m,d+m),[R,z]=C(c-m,E),[B,V]=C(l+m,E),H=new J(R-A,k-f,z-j).normalize(),ee=new J(R-P,k-f,z-F).normalize();e.addSlopedQuad(n,w,[A,f,j],H,3.6,3.4,[f,k],[A,f,j],[R,k,z],[B,k,V],[M,f,N]),e.addSlopedQuad(n,w,[P,f,F],ee,3.6,3.4,[f,k],[R,k,z],[P,f,F],[I,f,L],[B,k,V]);for(let[e,n]of[[c,!1],[l,!0]]){let[a,o]=C(e,u),[l,h]=C(e,d),[g,v]=C(e,E);t.addQuad(r,T,2.1,2.1,void 0,...n?[[l,f-.05,h],[g,k-.02,v],[a,f-.05,o]]:[[a,f-.05,o],[g,k-.02,v],[l,f-.05,h]]);let y=Math.hypot(D+m,p),b=Math.atan2(p,D+m);for(let t of[-1,1]){let n=E+t*(D+m)*.5,[r,a]=C(e+(e===c?-m:m),n);O(_,i,r,f+p*.5,a,.16,.22,y+.14,s,t*b)}}let[te,ne]=C((c+l)*.5,E);if(O(_,n===$.skole.redTileColor?8796962:3159354,te,k+.05,ne,l-c+m*2+.1,.16,.24,s),h){let e=Math.atan2(p,D),t=l-c,n=Math.max(2,Math.floor(t/5.2));for(let r=0;r<n;r++){let[i,a]=C(c+(r+.5)/n*t,E+D*.48),o=f+p*.52+.08;O(y,2107443,i,o,a,2.2,.07,1.45,s,e),O(b,3757424,i,o+.04,a,2.04,.03,1.32,s,e)}}},M=(e,t,n,r,i,a,o,s,c=2.6,l=1.15,u=9085618)=>{let d=e.distanceTo(t)-l*2;if(d<1.8)return;let f=i-r;if(f<.7)return;let p=Math.atan2(t.y-e.y,t.x-e.x),m=Math.cos(p),h=Math.sin(p),g=-Math.sin(p)*n,_=Math.cos(p)*n,v=e.clone().lerp(t,.5),x=(r+i)*.5;O(y,s,v.x+g*.125,r-.06,v.y+_*.125,d+.22,.1,.26,p),O(y,5131077,v.x+g*.055,i+.1,v.y+_*.055,d+.18,.06,.14,p),O(y,2566960,v.x+g*.04,x,v.y+_*.04,d+.12,f+.1,.08,p),O(y,a,v.x+g*.095,i+.035,v.y+_*.095,d+.08,.085,.14,p),O(y,a,v.x+g*.095,r+.035,v.y+_*.095,d+.08,.075,.14,p),O(b,u,v.x+g*.078,x,v.y+_*.078,d-.04,f-.04,.018,p),O(y,o,v.x+g*.105,r+f*.7,v.y+_*.105,d,.055,.06,p);let S=Math.max(2,Math.round(d/c));for(let e=0;e<=S;e++){let t=-d*.5+d*e/S,n=e===0||e===S,r=!n&&e%3==0;O(y,n||r?a:o,v.x+m*t+g*(n||r?.102:.106),x,v.y+h*t+_*(n||r?.102:.106),n?.11:r?.14:.068,f+.08,n||r?.14:.072,p)}},N=(e,t,r,i,a,o,s,c,l,u,d,f,p=_)=>{let m=Math.cos(r),h=Math.sin(r);O(y,1975338,e+i*.04,o+c*.5,t+a*.04,s,c,.03,r),O(b,8296102,e+i*.072,o+c*.54,t+a*.072,s-.24,c*.72,.02,r);for(let n of[-1,0,1])O(y,f,e+m*n*(s*.48)+i*.09,o+c*.5,t+h*n*(s*.48)+a*.09,n===0?.065:.11,c+.08,.15,r);O(y,f,e+i*.09,o+c,t+a*.09,s+.14,.1,.15,r),O(p,9144191,e+i*.55,o-.18,t+a*.55,l*.92,.48,1.15,r);let g=o+c+.32;O(p,d,e+u*.5*i,g,t+u*.5*a,l,.2,u,r);for(let r of[-1,1]){let o=e+m*r*(l*.44)+i*(u-.22),s=t+h*r*(l*.44)+a*(u-.22),c=t8(o,s,n),d=g-(c-.35);k(x,3883078,o,c-.35+d*.5,s,.065,d)}},P=new Map;for(let e of t.buildings){let t=Cb(e.points);t&&P.set(t,e)}let F=(e,t,r,i,a,o,s,c,l,u)=>{let d=e.points.slice(0,-1).map(([e,t])=>new q(e,t)),f=Td.isClockWise(d)?1:-1,m=a8(e.points,n),h=i8(e.points,n),g=m+t,v=l*Math.PI/180,y=new q(Math.cos(v),Math.sin(v)),b=new q(-y.y,y.x),S=u?.fasciaHeight??.34,C=u?.flatRoofTarget??p,w=u?.trimTarget??_;C.addFlatCap(o,y,b,6,d,g-.14);for(let e=0;e<d.length;e++){let t=d[e],o=d[(e+1)%d.length],l=t.distanceTo(o);if(l<.05)continue;let p=o.clone().sub(t).divideScalar(l),_=Math.atan2(o.y-t.y,o.x-t.x),v=-Math.sin(_)*f,y=Math.cos(_)*f,b=t.clone().lerp(o,.5);r.addQuad(i,p,a,a,[m,g],[t.x,h,t.y],[t.x,g,t.y],[o.x,g,o.y],[o.x,h,o.y]);let C=Math.max(n(t.x,t.y),n(o.x,o.y),n(b.x,b.y)),T=Math.max(m+.38,C+.32)-h;if(O(w,c,b.x+v*.03,h+T*.5,b.y+y*.03,l+.06,T,.12,_),O(w,s,b.x+v*.14,g-S*.5+.12,b.y+y*.14,l+.32,S,.34,_),O(w,2237994,b.x+v*.16,g+.14,b.y+y*.16,l+.36,.05,.38,_),u?.ribbonWindows&&l>=6.5&&!u.skipEdges?.(t,o)){let e=Math.max(m+(u.sillOffset??1.05),C+.72),n=Math.min(g-S-.18,m+(u.headOffset??2.8));M(t,o,f,e,n,u.windowFrame??$.skole.windowFrameColor,u.mullionColor??$.skole.mullionColor,9736327,2.45,1.2)}if(u?.rainwaterPipes&&l>=12){let e=t.x*.94+o.x*.06+v*.16,r=t.y*.94+o.y*.06+y*.16,i=t8(e,r,n),a=g-.1-(i-.15);k(x,6777970,e,i-.15+a*.5,r,.05,a)}}return{ring:d,out:f,meanY:m,bottomY:h,topY:g}},I=P.get(`skole-main`);if(I){let e=F(I,$.skole.eaveMain,u,$.skole.yellowBrick,2.15,$.skole.roofFeltColor,$.skole.fasciaColor,$.skole.plinthColor,-9.88,{ribbonWindows:!0,sillOffset:1.02,headOffset:2.8,rainwaterPipes:!0,skipEdges:(e,t)=>e.y>567&&t.y>567&&e.x>-30&&t.x>-30}),t=-9.88*Math.PI/180;j(h,u,$.skole.redTileColor,$.skole.yellowBrick,$.skole.bargeboardColor,-24.91,538.08,t,-17.15,3.72,-27.76,-17.2,e.topY,2.35,.34,!0),j(h,u,$.skole.redTileColor,$.skole.yellowBrick,$.skole.bargeboardColor,-24.91,538.08,t,-17.15,3.4,-14.9,-4.2,e.topY,2.35,.34,!1),j(h,u,$.skole.redTileColor,$.skole.yellowBrick,$.skole.bargeboardColor,-24.91,538.08,t,17.18,35.58,-27.77,-17.2,e.topY,2.35,.34,!0),j(h,u,$.skole.redTileColor,$.skole.yellowBrick,$.skole.bargeboardColor,-24.91,538.08,t,17.18,35.4,-14.9,-4.2,e.topY,2.35,.34,!1);for(let[n,r]of[[-18,541],[-5,538.6],[-37.5,558]])O(_,6054504,n,e.topY+.32,r,1.2,.65,1,t)}let L=P.get(`skole-south`);if(L){let e=F(L,$.skole.eaveSouth,u,$.skole.yellowBrick,2.15,$.skole.roofFeltColor,$.skole.fasciaColor,$.skole.plinthColor,-9.88,{ribbonWindows:!0,sillOffset:1.1,headOffset:3.05,rainwaterPipes:!0,skipEdges:(e,t)=>e.y>581&&t.y>581||e.x<-25&&t.x<-25&&e.y<579&&t.y<579}),t=-9.88*Math.PI/180;j(h,u,$.skole.redTileColor,$.skole.yellowBrick,$.skole.bargeboardColor,-8.61,575.5,t,-19.6,12.4,-.2,11.85,e.topY,2.45,.34,!1);let r=new q(18.86,582.8),i=new q(-26.16,590.65),a=Math.atan2(i.y-r.y,i.x-r.x),o=Math.sin(a),s=-Math.cos(a),c=s>=0?1:-1,l=o*c,d=s*c,f=r.clone().lerp(i,.56),p=t8(f.x,f.y,n);N(f.x,f.y,a,l,d,p,2.9,2.55,5.8,2.2,$.skole.canopyColor,$.skole.windowFrameColor);let m=r.clone().lerp(i,.44),g=r.clone().lerp(i,.68);M(r,m,c===1?-1:1,e.meanY+1.1,e.meanY+3.05,$.skole.windowFrameColor,$.skole.mullionColor,8157296,2.5,1.3),M(g,i,c===1?-1:1,e.meanY+1.1,e.meanY+3.05,$.skole.windowFrameColor,$.skole.mullionColor,8157296,2.5,1.3),A(f.x+l*.38,e.topY-.56,f.y+d*.38,a,l,d,4.4,.72,0)}let R=P.get(`skole-east`);if(R){let e=F(R,$.skole.eavePavilion,u,$.skole.accentYellowBrick,2.15,$.skole.roofFeltColor,$.skole.fasciaColor,$.skole.plinthColor,-9.88,{ribbonWindows:!0,sillOffset:.98,headOffset:2.58}),t=80.12*Math.PI/180;j(h,u,$.skole.westRoofColor,$.skole.accentYellowBrick,$.skole.bargeboardColor,11.18,556.62,t,-8.4,8.4,-4.7,4.7,e.topY,1.45,.28,!1)}let z=P.get(`skole-west-n`);if(z){let e=F(z,$.skole.eavePavilion,u,$.skole.accentYellowBrick,2.15,$.skole.roofFeltColor,$.skole.fasciaColor,$.skole.plinthColor,4.94,{ribbonWindows:!0,sillOffset:.98,headOffset:2.58}),t=94.94*Math.PI/180;j(h,u,$.skole.westRoofColor,$.skole.accentYellowBrick,$.skole.bargeboardColor,-59.04,551.44,t,-9.2,9.2,-4.24,4.24,e.topY,1.55,.28,!1)}let B=P.get(`skole-west-s`);if(B){let e=F(B,$.skole.eavePavilion+.25,u,$.skole.yellowBrick,2.15,$.skole.roofFeltColor,$.skole.fasciaColor,$.skole.plinthColor,4.94,{ribbonWindows:!0,sillOffset:1,headOffset:2.65,rainwaterPipes:!0}),t=94.94*Math.PI/180;j(h,u,$.skole.westRoofColor,$.skole.yellowBrick,$.skole.bargeboardColor,-61.46,581.17,t,-20.55,-13.2,-4.06,4.36,e.topY,1.55,.26,!1),j(h,u,$.skole.westRoofColor,$.skole.yellowBrick,$.skole.bargeboardColor,-61.46,581.17,t,-13.25,10.42,-4.6,6.46,e.topY,1.85,.26,!1),j(h,u,$.skole.westRoofColor,$.skole.yellowBrick,$.skole.bargeboardColor,-61.46,581.17,t,10.4,18.5,-2.2,3.78,e.topY,1.3,.24,!1)}{let e=-9.88*Math.PI/180,t=Math.cos(e),r=Math.sin(e),i=-r;for(let[a,o,s]of[[-18.5,593.5,8],[-32,594.6,6]])for(let c=0;c<s;c++){let s=a+c*.95*t,l=o+c*.95*r,u=t8(s,l,n);O(y,9278360,s,u+.04,l,.95,.04,.12,e);for(let e of[-.34,.34])k(x,0x9ea4a9,s+i*e,u+.36,l+t*e,.024,.84);O(y,0x9ea4a9,s,u+.77,l,.05,.05,.72,e)}let a=-2.2,o=592.4,s=t8(a,o,n);k(x,0xf2f0eb,a,s+4.45,o,.075,9.5),k(x,0xd8a832,a,s+9.28,o,.11,.16),O(_,7236710,a,s+.08,o,.45,.32,.45);let l=new af(2.1,1.55,8,2),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getX(e)+1.05;u.setX(e,t),u.setZ(e,Math.sin(t*2.7)*.11*(t/2.1))}l.computeVertexNormals();let d=new X(l,new Z({map:function(){let e=document.createElement(`canvas`);e.width=256,e.height=192;let t=e.getContext(`2d`);t.fillStyle=`#c8102e`,t.fillRect(0,0,256,192),t.fillStyle=`#ffffff`,t.fillRect(76,0,28,192),t.fillRect(0,82,256,28);let n=new yl(e);return n.colorSpace=at,n.anisotropy=4,n}(),roughness:.72,side:2}));d.position.set(-2.14,s+8.35,o),d.rotation.y=.42,c.add(d);for(let[a,o]of[[-15.5,558.5],[-5.5,556.8],[-21,560.2]]){let s=t8(a,o,n);O(y,8544837,a,s+.44,o,1.85,.06,.46,e),O(y,8544837,a-i*.21,s+.74,o-t*.21,1.85,.26,.05,e);for(let n of[-.72,.72])O(y,4277835,a+t*n,s+.2,o+r*n,.06,.52,.42,e)}}let V=P.get(`hallen`);if(V){let e=V.points.slice(0,-1).map(([e,t])=>new q(e,t)),t=a8(V.points,n),r=Math.max(...V.points.map(([e,t])=>n(e,t))),i=i8(V.points,n),a=9.4*Math.PI/180,o=Math.cos(a),s=Math.sin(a),c=-s,l=o,d=(e,t)=>[-96.71+o*e+c*t,623.41+s*e+l*t],m=new q(o,s),h=new q(c,l),v=Math.max(t+$.hallen.lowWingHeight,r+3.3),x=Td.isClockWise(e)?1:-1;p.addFlatCap($.hallen.lowRoofColor,m,h,6,e,v-.12);for(let r=0;r<e.length;r++){let a=e[r],o=e[(r+1)%e.length],s=a.distanceTo(o);if(s<.05)continue;let c=o.clone().sub(a).divideScalar(s),l=Math.atan2(o.y-a.y,o.x-a.x),d=-Math.sin(l)*x,f=Math.cos(l)*x,p=a.clone().lerp(o,.5);u.addQuad($.hallen.lowerWallColor,c,2.2,2.2,[t,v],[a.x,i,a.y],[a.x,v,a.y],[o.x,v,o.y],[o.x,i,o.y]);let m=Math.max(n(a.x,a.y),n(o.x,o.y),n(p.x,p.y)),h=Math.max(t+.42,m+.34);if(O(_,$.hallen.plinthColor,p.x+d*.03,(i+h)*.5,p.y+f*.03,s+.06,h-i,.12,l),O(_,$.hallen.fasciaColor,p.x+d*.14,v-.04,p.y+f*.14,s+.3,.34,.32,l),s>=18&&p.y<606)M(a,o,x,Math.max(t+2.15,m+1.85),v-.42,$.hallen.frameColor,$.hallen.frameColor,9209984,3.4,2);else if(s>=18&&p.y>642){let e=Math.max(t+1.05,m+.72);M(a,o,x,e,Math.min(v-.42,e+1.95),$.hallen.frameColor,$.hallen.frameColor,9209984,2.8,2.2)}}let S=-33.15,C=-12.78,w=t+$.hallen.mainWallHeight,T=$.hallen.mainArchRise,E=e=>w+Math.sin(e*Math.PI)*T;for(let[e,t]of[[C,!1],[13.06,!0]]){let[n,r]=d(S,e),[i,a]=d(21.18,e);f.addQuad($.hallen.upperCladdingColor,m,2.2,2.6,[v-.2,w],...t?[[n,v-.25,r],[n,w,r],[i,w,a],[i,v-.25,a]]:[[i,v-.25,a],[i,w,a],[n,w,r],[n,v-.25,r]]);let o=new q(n,r),s=new q(i,a);M(t?o:s,t?s:o,1,w-1.55,w-.42,3554112,4738644,3554112,4.2,2.6,8296102)}for(let e=0;e<10;e++){let t=e/10,n=(e+1)/10,r=C+25.84*t,i=C+25.84*n,a=E(t),o=E(n),[s,c]=d(-33.43,r),[l,u]=d(21.46,r),[p,_]=d(-33.43,i),[y,b]=d(21.46,i);g.addQuad($.hallen.mainRoofColor,m,3.2,3.2,void 0,[s,a,c],[p,o,_],[y,o,b],[l,a,u]);let[x,w]=d(S,r),[T,D]=d(S,i);f.addQuad($.hallen.upperCladdingColor,h,2.2,2.6,[v-.2,a],[x,v-.25,w],[x,a,w],[T,o,D],[T,v-.25,D]);let[O,k]=d(21.18,r),[A,j]=d(21.18,i);f.addQuad($.hallen.upperCladdingColor,h,2.2,2.6,[v-.2,a],[A,v-.25,j],[A,o,j],[O,a,k],[O,v-.25,k])}for(let e of[.34,.66]){let t=C+25.84*e,n=E(e)+.08,r=(e<.5?-1:1)*.1;for(let e=0;e<5;e++){let[i,o]=d(-27.65+e*10.5,t);O(y,4541264,i,n,o,6.2,.12,1.35,a,r),O(b,8560043,i,n+.06,o,5.9,.04,1.15,a,r)}}let[D,k]=d(21.48,16.9),j=a+Math.PI*.5,P=t8(D,k,n),F=P+2.5+.42,I=Math.max(F+.08,v-.54),L=v-.18;L>I+.14&&O(_,$.hallen.timberAccentColor,D+o*.06,(I+L)*.5,k+s*.06,7.4,L-I,.16,j),N(D,k,j,o,s,P,3.4,2.5,6.4,2.4,$.hallen.fasciaColor,$.hallen.frameColor,_);let[R,z]=d(21.34,0);A(R+o*.14,w-1.1,z+s*.14,j,o,s,7.2,1.15,1,2501424,`skole`)}let H=P.get(`brugsen`);if(H){let e=a8(H.points,n),t=F(H,H.eave===void 0?$.brugsen.defaultHeight:K.clamp(H.eave-e,3.8,6.2),d,$.brugsen.yellowBrick,2.15,$.brugsen.roofColor,$.brugsen.upperFasciaColor,$.brugsen.plinthColor,5.61,{ribbonWindows:!1,rainwaterPipes:!0,fasciaHeight:.96,flatRoofTarget:m,trimTarget:v}),r=5.61*Math.PI/180,i=Math.cos(r),a=Math.sin(r),o=-a;for(let[e,n,s,c,l]of[[-5.2,-1.5,3.2,2.2,.72],[.4,-1.5,3.4,2.2,.78],[6,-1.5,3.2,2.2,.72]]){let u=-150.37+i*e+o*n,d=69.81+a*e+i*n;O(v,6054246,u,t.topY+l*.5-.1,d,s,l,c,r),O(b,7770272,u,t.topY+l-.08,d,s-.3,.05,c-.3,r)}let s=new q(-156.02,55.43),c=new q(-136.69,57.33),l=s.distanceTo(c),u=Math.atan2(c.y-s.y,c.x-s.x),f=Math.sin(u),p=-Math.cos(u),h=p<=0?1:-1,g=f*h,_=p*h,S=s.clone().lerp(c,.5),C=t8(S.x,S.y,n);O(v,$.brugsen.brandRed,S.x+g*.25,t.topY-.86,S.y+_*.25,l+.32,.11,.24,u);let w=C+3.08;O(v,2895925,S.x+g*1.2,w,S.y+_*1.2,l-.6,.24,2.4,u);for(let e of[.08,.36,.64,.92]){let t=s.clone().lerp(c,e),r=t.x+g*2.12,i=t.y+_*2.12,a=t8(r,i,n),o=w-(a-.35);k(x,3159354,r,a-.35+o*.5,i,.07,o)}let T=s.clone().lerp(c,.42),E=t8(T.x,T.y,n);O(y,1975338,T.x+g*.04,E+1.32,T.y+_*.04,3.4,2.55,.03,u),O(b,8427944,T.x+g*.072,E+1.32,T.y+_*.072,3.2,2.4,.02,u);for(let e of[-1.65,-.82,0,.82,1.65])O(y,3027768,T.x+Math.cos(u)*e+g*.09,E+1.32,T.y+Math.sin(u)*e+_*.09,.075,2.58,.13,u);M(s.clone().lerp(c,.58),s.clone().lerp(c,.94),h===1?-1:1,C+.55,C+2.58,$.brugsen.frameColor,$.brugsen.frameColor,8946812,2.2,.3,8164516),A(S.x+g*.4,t.topY-.36,S.y+_*.4,u,g,_,5.4,.86,2,$.brugsen.brandRed,`brugsen`),O(v,0xa5a29a,S.x+g*1.15,C-.14,S.y+_*1.15,l+.2,.42,2.4,u);let D=s.clone().lerp(c,.16),j=D.x+g*1.15,N=D.y+_*1.15,P=t8(j,N,n);O(y,9410204,j,P+.82,N,2.2,.06,.95,u);for(let e of[-1,1])k(x,8160138,j+Math.cos(u)*e,P+.42,N+Math.sin(u)*e,.03,.95);for(let e of[.28,.35,.49,.56]){let t=s.clone().lerp(c,e),r=t.x+g*2.55,i=t.y+_*2.55;k(x,4541007,r,t8(r,i,n)+.38,i,.065,.96)}for(let[e,t]of[[-156.2,34.4],[-151,34.9]]){let r=t8(e,t,n);O(y,3093561,e,r+.72,t,.34,1.55,.22,u),O(y,5092206,e,r+1.18,t,.28,.16,.25,u)}let I=-137.4,L=37.2,R=t8(I,L,n);O(v,$.brugsen.brandRed,I,R+1.8,L,1.15,3.8,.24,.35),O(v,0xf6f5ef,I,R+2.95,L,1.18,.42,.26,.35),O(v,3883078,I,R+.15,L,1.32,.5,.42,.35)}{let e=new Z({map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#98968f`,t.fillRect(0,0,512,512);let n=3137,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<8;e++)for(let n=0;n<8;n++){let i=144+Math.floor((r()-.5)*18);t.fillStyle=`rgb(${i},${i-2},${i-6})`,t.fillRect(n*64+1.5,e*64+1.5,61,61)}t.strokeStyle=`rgba(62,60,55,0.45)`,t.lineWidth=2;for(let e=0;e<=8;e++)t.beginPath(),t.moveTo(e*64,0),t.lineTo(e*64,512),t.moveTo(0,e*64),t.lineTo(512,e*64),t.stroke();for(let e=0;e<3200;e++){let e=r()*512,n=r()*512;t.fillStyle=r()>.5?`rgba(255,252,244,0.06)`:`rgba(40,42,38,0.07)`,t.fillRect(e,n,2,2)}let i=new yl(e);return i.wrapS=i.wrapT=gi,i.colorSpace=at,i.anisotropy=8,i}(),roughness:.9,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),t=new X(r8(Tb,n,.029,(e,t)=>[e/4.2,t/4.2]),e);t.userData.road=!0,o.add(t);let i=(e,t,r,i,a=9407620)=>{let o=Math.hypot(r-e,i-t);if(o<.4)return;let s=Math.max(1,Math.ceil(o/4.5)),c=Math.atan2(i-t,r-e);for(let l=0;l<s;l++){let u=l/s,d=(l+1)/s,f=e+(r-e)*((u+d)*.5),p=t+(i-t)*((u+d)*.5),m=t8(f,p,n);O(_,a,f,m-.04,p,o/s+.04,.24,.15,c)}};i(17.5,589,-34.2,598.5),i(-43.4,598.5,-59.2,596.8),O(_,8092019,-38.8,t8(-38.8,598.5,n)-.06,598.5,9.2,.2,.55,-.18);let a=Tb[3];for(let e=0;e<a.length-1;e++){let[t,n]=a[e],[r,o]=a[e+1];i(t,n,r,o,9012862)}let c=[];for(let[e,t]of Eb){let r=t8(e,t,n);c.push([[e-.95,t-.95],[e+.95,t-.95],[e+.95,t+.95],[e-.95,t+.95],[e-.95,t-.95]]),O(_,8223346,e,r-.01,t-.95,2.04,.26,.14,0),O(_,8223346,e,r-.01,t+.95,2.04,.26,.14,0),O(_,8223346,e-.95,r-.01,t,.14,.26,2.04,0),O(_,8223346,e+.95,r-.01,t,.14,.26,2.04,0)}let l=new X(r8(c,n,.036,(e,t)=>[e,t]),new Z({color:4931634,roughness:.96,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));l.userData.road=!0,o.add(l);{let e=-9.88*Math.PI/180,t=Math.cos(e),r=Math.sin(e),i=-r,a=t,s=(e,n)=>[-22.55+t*e+i*n,493.5+r*e+a*n],c=[],l=(e,t,n,r)=>{let i=n-e,a=r-t,o=Math.hypot(i,a);if(o<.001)return;let l=-a/o*.04,u=i/o*.04;c.push([s(e-l,t-u),s(n-l,r-u),s(n+l,r+u),s(e+l,t+u),s(e-l,t-u)])};l(-9.4,-5.4,9.4,-5.4),l(-9.4,5.4,9.4,5.4),l(-9.4,-5.4,-9.4,5.4),l(9.4,-5.4,9.4,5.4),l(0,-5.4,0,5.4);for(let e of[-1,1]){let t=e*9.4,n=e*5.800000000000001;l(t,-1.8,n,-1.8),l(t,1.8,n,1.8),l(n,-1.8,n,1.8)}for(let e=0;e<20;e++){let t=e/20*Math.PI*2,n=(e+1)/20*Math.PI*2;l(Math.cos(t)*1.6,Math.sin(t)*1.6,Math.cos(n)*1.6,Math.sin(n)*1.6)}let u=new X(r8(c,n,.035,(e,t)=>[e,t]),new Z({color:0xebeae0,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));u.userData.road=!0,o.add(u);for(let t of[-1,1]){let[r,i]=s(t*9.950000000000001,0),a=t8(r,i,n);k(x,8159880,r,a+1.65,i,.06,3.6);let[o,c]=s(t*9.55,0);O(y,8159880,o,a+3.15,c,.85,.08,.08,e);let[l,u]=s(t*9.18,0);O(y,0xf2f0ea,l,a+3.25,u,.07,1.02,1.48,e);let[d,f]=s(t*8.92,0);O(y,0xd45224,d,a+2.92,f,.46,.04,.46,e)}}let u=r.asphalt.clone();u.color.setRGB(.84,.88,.94),u.roughness=.88,u.onBeforeCompile=()=>{},u.aoMap=null;let d=new X(r8([wb],n,.031,(e,t)=>[e/4,t/4]),u);d.userData.road=!0,s.add(d);let f=[],p=5.61*Math.PI/180,m=Math.cos(p),h=Math.sin(p),g=-h,v=m,b=(e,t,n,r=.06)=>{let i=n*.5;f.push([[e-m*r-g*i,t-h*r-v*i],[e+m*r-g*i,t+h*r-v*i],[e+m*r+g*i,t+h*r+v*i],[e-m*r+g*i,t-h*r+v*i],[e-m*r-g*i,t-h*r-v*i]])};for(let e=0;e<=8;e++){let t=-161.2+e*2.55*m,n=50.2+e*2.55*h;o6([wb],t,n)&&b(t,n,4.8)}for(let e=0;e<=6;e++){let t=-160.2+e*2.6*m,n=37.6+e*2.6*h;o6([wb],t,n)&&b(t,n,4.6)}if(f.length){let e=new X(r8(f,n,.0345,(e,t)=>[e,t]),new Z({color:0xe6e5de,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));e.userData.road=!0,s.add(e)}}let ee=t.pitches?.find(e=>e.sport===`soccer`)??t.pitches?.find(e=>e.points.length>=4&&e.points[0][0]>-200&&e.points[0][1]>420);if(ee&&ee.points.length>=4){let e=ee.points.slice(0,4),t=e.reduce((e,t)=>e+t[0],0)/4,i=e.reduce((e,t)=>e+t[1],0)/4,a=new q(e[1][0]-e[0][0],e[1][1]-e[0][1]),s=new q(e[2][0]-e[1][0],e[2][1]-e[1][1]),c=s.length()>=a.length()?s.clone():a.clone(),u=s.length()>=a.length()?a.clone():s.clone(),d=c.length(),f=u.length();c.normalize(),c.x<0&&c.negate(),u.set(-c.y,c.x),u.y<0&&u.negate();let p=(e,n)=>[t+c.x*e+u.x*n,i+c.y*e+u.y*n],m=Math.atan2(c.y,c.x),h=d*.5+3.2,g=f*.5+3,_=r8([[p(-h,-g),p(h,-g),p(h,g),p(-h,g),p(-h,-g)]],n,.032,(e,n)=>{let r=(e-t)*c.x+(n-i)*c.y,a=(e-t)*u.x+(n-i)*u.y;return[r/(h*2)+.5,a/(g*2)+.5]}),v=r.grass.normalMap?.clone()??null;v&&(v.wrapS=v.wrapT=gi,v.repeat.set(22,14),v.needsUpdate=!0);let y=new X(_,new Z({map:function(){let e=document.createElement(`canvas`);e.width=2048,e.height=1024;let t=e.getContext(`2d`),n=9017,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;t.fillStyle=`#486931`,t.fillRect(0,0,e.width,e.height);let i=e.width/16;for(let n=0;n<16;n++){let r=n%2==0;t.fillStyle=r?`#527538`:`#44652e`,t.fillRect(n*i,0,i+1,e.height),t.fillStyle=r?`rgba(176,198,118,0.05)`:`rgba(24,42,16,0.05)`,t.fillRect(n*i,0,5,e.height)}for(let n=0;n<85;n++){let n=r()*e.width,i=r()*e.height,a=60+r()*140,o=r()>.45,s=t.createRadialGradient(n,i,a*.1,n,i,a);s.addColorStop(0,o?`rgba(124,142,74,0.09)`:`rgba(44,72,30,0.08)`),s.addColorStop(1,`rgba(80,104,52,0)`),t.fillStyle=s,t.beginPath(),t.arc(n,i,a,0,Math.PI*2),t.fill()}for(let n=0;n<22e3;n++){let n=r()*e.width,i=r()*e.height,a=1.1+r()*4.2;t.fillStyle=r()>.5?`rgba(138,162,84,${.03+r()*.045})`:`rgba(38,60,24,${.03+r()*.045})`,t.fillRect(n,i,a*1.4,a)}let a=(e,n,r,i,a)=>{t.save(),t.translate(e,n),t.scale(1,i/r);let o=t.createRadialGradient(0,0,r*.1,0,0,r);o.addColorStop(0,`rgba(136,124,84,${a})`),o.addColorStop(.55,`rgba(108,118,70,${a*.45})`),o.addColorStop(1,`rgba(108,118,70,0)`),t.fillStyle=o,t.beginPath(),t.arc(0,0,r,0,Math.PI*2),t.fill(),t.restore()};a(e.width*.055,e.height*.5,42,76,.36),a(e.width*.945,e.height*.5,42,76,.36),a(e.width*.5,e.height*.5,36,36,.16),a(e.width*.16,e.height*.5,22,22,.16),a(e.width*.84,e.height*.5,22,22,.16);let o=document.createElement(`canvas`);o.width=e.width,o.height=e.height;let s=o.getContext(`2d`);s.fillStyle=`#ffffff`,s.fillRect(0,0,o.width,o.height),s.globalCompositeOperation=`destination-in`;let c=s.createLinearGradient(0,0,o.width,0);c.addColorStop(0,`rgba(255,255,255,0)`),c.addColorStop(46/o.width,`rgba(255,255,255,1)`),c.addColorStop(1-46/o.width,`rgba(255,255,255,1)`),c.addColorStop(1,`rgba(255,255,255,0)`),s.fillStyle=c,s.fillRect(0,0,o.width,o.height);let l=s.createLinearGradient(0,0,0,o.height);l.addColorStop(0,`rgba(255,255,255,0)`),l.addColorStop(38/o.height,`rgba(255,255,255,1)`),l.addColorStop(1-38/o.height,`rgba(255,255,255,1)`),l.addColorStop(1,`rgba(255,255,255,0)`),s.fillStyle=l,s.fillRect(0,0,o.width,o.height),t.globalCompositeOperation=`destination-in`,t.drawImage(o,0,0),t.globalCompositeOperation=`source-over`;let u=new yl(e);return u.colorSpace=at,u.anisotropy=8,u}(),normalMap:v,normalScale:new q(.42,.42),roughness:.9,metalness:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));y.userData.road=!0,y.renderOrder=1,o.add(y);let b=[],x=[],S=0xf2f3ec,C=0x9fb28b,w=(e,t=S)=>{b.push(e),x.push(t)},T=(e,t,n,r,i=S)=>{w([p(e,t),p(n,t),p(n,r),p(e,r),p(e,t)],i)},E=(e,t,n,r,i=.13,a=S)=>{let o=n-e,s=r-t,c=Math.hypot(o,s);if(c<1e-4)return;let l=-s/c*(i*.5),u=o/c*(i*.5);w([p(e-l,t-u),p(n-l,r-u),p(n+l,r+u),p(e+l,t+u),p(e-l,t-u)],a)},D=(e,t,n,r,i,a,o=S)=>{let s=n-.065,c=n+.065;for(let n=0;n<a;n++){let l=r+(i-r)*n/a,u=r+(i-r)*(n+1)/a;w([p(e+Math.cos(l)*s,t+Math.sin(l)*s),p(e+Math.cos(l)*c,t+Math.sin(l)*c),p(e+Math.cos(u)*c,t+Math.sin(u)*c),p(e+Math.cos(u)*s,t+Math.sin(u)*s),p(e+Math.cos(l)*s,t+Math.sin(l)*s)],o)}},A=(e,t,n,r=12,i=S)=>{let a=[];for(let i=0;i<=r;i++){let o=i/r*Math.PI*2;a.push(p(e+Math.cos(o)*n,t+Math.sin(o)*n))}w(a,i)},j=d*.5,M=f*.5;T(-j-.065,-M-.065,j+.065,-M+.065),T(-j-.065,M-.065,j+.065,M+.065),T(-j-.065,-M-.065,-j+.065,M+.065),T(j-.065,-M-.065,j+.065,M+.065),T(-.065,-M,.065,M),D(0,0,9.15,0,Math.PI*2,40),A(0,0,.24,12);for(let e of[-1,1]){let t=e*j,n=-e,r=t+n*16.5,i=Math.min(20.16,M-4);E(t,-i,r,-i),E(t,i,r,i),E(r,-i-.065,r,i+.065);let a=t+n*5.5;E(t,-9.16,a,-9.16),E(t,9.16,a,9.16),E(a,-9.225,a,9.225);let o=t+n*11;A(o,0,.2,10);let s=Math.acos(5.5/9.15),c=n>0?0:Math.PI;D(o,0,9.15,c-s,c+s,18)}D(-j,-M,1,0,Math.PI*.5,8),D(j,-M,1,Math.PI*.5,Math.PI,8),D(j,M,1,Math.PI,Math.PI*1.5,8),D(-j,M,1,Math.PI*1.5,Math.PI*2,8);let N=.075;for(let e of[-1,1]){let t=j*.5*e;E(t-19,0,t+19,0,N,C);for(let e of[-1,1]){let n=e*M,r=e*(M-9);E(t-9.5,n,t-9.5,r,N,C),E(t+9.5,n,t+9.5,r,N,C),E(t-9.5,r,t+9.5,r,N,C)}}let P=new X(r8(b,n,.037,(e,t)=>[e,t],x),new Z({vertexColors:!0,roughness:.86,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));P.userData.road=!0,P.renderOrder=2,o.add(P);let F=[],I=[],L=[],R=[],z=[],B=2.05;for(let e of[-1,1]){let t=e*j,r=e,i=(e,t,r)=>{let[i,a]=p(e,t);return new J(i,t8(i,a,n)+r,a)},[a,o]=p(t,-3.66),[s,c]=p(t,3.66),l=t8(a,o,n),u=t8(s,c,n),d=Math.max(l,u)+2.44,f=new J(a,l-.25,o),m=new J(s,u-.25,c),h=new J(a,d,o),g=new J(s,d,c),[_,v]=p(t+r*.92,-3.66),[y,b]=p(t+r*.92,3.66),x=new J(_,d-.06,v),S=new J(y,d-.06,b),C=i(t+r*B,-3.66,.04),w=i(t+r*B,3.66,.04),T=new J(a,l+.04,o),E=new J(s,u+.04,c);c8(F,I,f,h,.06,10),c8(F,I,m,g,.06,10),c8(F,I,h,g,.06,10),c8(F,I,h,x,.026,8),c8(F,I,g,S,.026,8),c8(F,I,x,S,.024,8),c8(F,I,T,C,.028,8),c8(F,I,E,w,.028,8),c8(F,I,C,w,.028,8),c8(F,I,x,C,.026,8),c8(F,I,S,w,.026,8),c8(F,I,x.clone().lerp(S,.5),C.clone().lerp(w,.5),.022,6),l8(L,R,z,h,g,S,x,0,0,7.32*2.2,.92*2.2),l8(L,R,z,x,S,w,C,0,0,7.32*2.2,2.75*2.2),l8(L,R,z,T,C,x,h,0,0,B*2.2,5.368),l8(L,R,z,w,E,g,S,0,0,B*2.2,5.368)}let V=new po;V.setAttribute(`position`,new Y(F,3)),V.setAttribute(`normal`,new Y(I,3)),l.add(new X(V,new Z({color:0xf7f8f6,roughness:.34,metalness:.25})));let H=new po;H.setAttribute(`position`,new Y(L,3)),H.setAttribute(`normal`,new Y(R,3)),H.setAttribute(`uv`,new Y(z,2));let te=new X(H,new Z({map:o8(`rgba(245,246,242,0.92)`,5),transparent:!0,alphaTest:.12,depthWrite:!1,roughness:.82,side:2}));te.userData.noShadow=!0,l.add(te);let ne=[],U=[],re=[],ie=[],ae=[];for(let e of[-1,1]){let t=e*(j+4.4),r=[];for(let e=0;e<7;e++){let[i,a]=p(t,-13+26*e/6),o=t8(i,a,n);r.push(new J(i,o,a)),k(U,8423309,i,o-.45+2.4250000000000003,a,.048,4.8500000000000005)}for(let e=0;e<r.length-1;e++){let t=r[e],n=r[e+1],i=Math.hypot(n.x-t.x,n.z-t.z),a=(t.x+n.x)*.5,o=(t.z+n.z)*.5,s=(t.y+n.y)*.5,c=Math.atan2(n.z-t.z,n.x-t.x);O(ne,8094344,a,s+4.4-.05,o,i,.055,.055,c),O(ne,8094344,a,s+4.4*.46,o,i,.045,.045,c),l8(re,ie,ae,new J(t.x,t.y+.05,t.z),new J(n.x,n.y+.05,n.z),new J(n.x,n.y+4.4-.04,n.z),new J(t.x,t.y+4.4-.04,t.z),0,0,i*1.4,6.16)}}let oe=(e,t,r,i,a=4.2)=>{let o=Math.hypot(r-e,i-t),s=Math.max(1,Math.round(o/a)),c=[];for(let a=0;a<=s;a++){let o=a/s,[l,u]=p(e+(r-e)*o,t+(i-t)*o),d=t8(l,u,n);c.push(new J(l,d,u)),k(U,8094857,l,d-.35+.7,u,.036,1.4)}for(let e=0;e<c.length-1;e++){let t=c[e],n=c[e+1],r=Math.hypot(n.x-t.x,n.z-t.z),i=(t.x+n.x)*.5,a=(t.z+n.z)*.5,o=(t.y+n.y)*.5,s=Math.atan2(n.z-t.z,n.x-t.x);O(ne,8818836,i,o+1.05-.03,a,r+.04,.055,.055,s),O(ne,4544586,i,o+.546,a,r+.04,.042,.042,s)}},se=M+2.8;oe(-(j+3.2),-se,-2,-se),oe(2,-se,j+3.2,-se),oe(-(j+3.2),se,-13.4,se),oe(13.4,se,j-1.5,se);let ce=new po;ce.setAttribute(`position`,new Y(re,3)),ce.setAttribute(`normal`,new Y(ie,3)),ce.setAttribute(`uv`,new Y(ae,2));let le=new X(ce,new Z({map:o8(`rgba(34,44,36,0.88)`,6),transparent:!0,alphaTest:.14,depthWrite:!1,roughness:.86,side:2}));le.userData.noShadow=!0,l.add(le);let ue=[],de=[],fe=[],pe=1.45,me=2.05;for(let e of[-9.5,9.5]){let t=M+3.1,r=[[e-1.9,t-pe*.5],[e+1.9,t-pe*.5],[e-1.9,t+pe*.5],[e+1.9,t+pe*.5]].map(([e,t])=>{let[r,i]=p(e,t);return t8(r,i,n)}),i=Math.min(...r),a=Math.max(...r)+.04,o=i-.32,[s,c]=p(e,t);O(ne,9144448,s,(o+a)*.5,c,4.16,a-o,1.81,m);for(let n of[-1.9,0,1.9]){let[r,i]=p(e+n,t+pe*.5);O(ne,3883592,r,a+me*.5,i,.06,me,.06,m)}for(let n of[-1.9,1.9]){let[r,i]=p(e+n,t-pe*.5);O(ne,3883592,r,a+1.075,i,.06,2.15,.06,m)}let[l,u]=p(e,t+pe*.5),[d,f]=p(e,t-pe*.5);O(ne,3883592,l,a+me,u,3.88,.06,.06,m),O(ne,3883592,d,a+me+.1,f,3.88,.06,.06,m),O(ne,3883592,l,a+.04,u,3.88,.08,.08,m);let[h,g]=p(e,t+.15);O(ne,9333062,h,a+.45,g,3.5599999999999996,.06,.42,m),O(ne,9333062,l,a+.81,u,3.5599999999999996,.24,.05,m);for(let n of[-1.3,0,1.3]){let[r,i]=p(e+n,t+.15);O(ne,3883592,r,a+.22,i,.05,.44,.38,m)}let _=(e,t,n)=>{let[r,i]=p(e,t);return new J(r,n,i)},v=_(e-1.9,t-pe*.5,a+me+.1),y=_(e+1.9,t-pe*.5,a+me+.1),b=_(e-1.9,t+pe*.5,a+me),x=_(e+1.9,t+pe*.5,a+me),S=_(e-1.9,t+pe*.5,a+.04),C=_(e+1.9,t+pe*.5,a+.04),w=_(e-1.9,t-pe*.5,a+.04),T=_(e+1.9,t-pe*.5,a+.04);l8(ue,de,fe,v,y,x,b,0,0,1,1),l8(ue,de,fe,S,C,x,b,0,0,1,1),l8(ue,de,fe,w,S,b,v,0,0,1,1),l8(ue,de,fe,C,T,y,x,0,0,1,1)}let he=new po;he.setAttribute(`position`,new Y(ue,3)),he.setAttribute(`normal`,new Y(de,3)),he.setAttribute(`uv`,new Y(fe,2));let ge=new X(he,new Z({color:0xb6cad6,transparent:!0,opacity:.36,roughness:.22,metalness:.12,side:2}));ge.userData.noShadow=!0,l.add(ge);let _e=[],ve=[];for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let[r,i]=p(e*j,t*M),a=t8(r,i,n);k(U,0xf4f5f0,r,a-.15+.88,i,.018,1.75);let o=r+c.x*.42+u.x*.12,s=i+c.y*.42+u.y*.12,l=new J(r,a+1.58,i),d=new J(r,a+1.24,i),f=new J(o,a+1.42,s),m=new J().subVectors(f,d).cross(new J().subVectors(l,d)).normalize();for(let e of[d,f,l])_e.push(e.x,e.y,e.z),ve.push(m.x,m.y,m.z)}let ye=new po;ye.setAttribute(`position`,new Y(_e,3)),ye.setAttribute(`normal`,new Y(ve,3)),l.add(new X(ye,new Z({color:0xe8b824,roughness:.65,side:2})));let be=[],xe=[];{let e=4050,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,r=[7312965,8234063,6457149,9023064],i=[9352540,0x9bc067,8300113,0xa4c570],a=[6983235,7707210,6259259,8299088],o=(e,t,n,r,i,a,o,s,c=0,l=0)=>{let u=new rr().makeRotationY(s);c&&u.multiply(new rr().makeRotationX(c)),l&&u.multiply(new rr().makeRotationZ(l)),u.scale(new J(r,i,a)).setPosition(e,t,n),xe.push([u,o])},s=(e,r,s)=>{let[c,l]=p(e,r),u=t8(c,l,n),d=(2.8+t()*.7)*s,f=t()<.25?0xd2cec4:6048571;k(be,f,c,u-.25+d*.5,l,.15*s,d+.25,0,(t()-.5)*.06,(t()-.5)*.06);for(let e=0;e<2;e++){let n=e*Math.PI+t()*1.4,r=(1.3+t()*.6)*s,i=.42+t()*.24;k(be,f,c+r*.34*Math.cos(n),u+d*.86+r*.32,l+r*.34*Math.sin(n),.075*s,r,n,0,i)}let m=u+d*.88;for(let e=0;e<8;e++){let n=e>=5,r=e/(n?3:5)*Math.PI*2+t()*.95,u=(n?.35+t()*.75:.85+t()*1.15)*s,d=m+(n?1.85+t()*1.05:.55+t()*1.3)*s,f=(1.15+t()*.65)*s,p=(1+t()*.55)*s,h=(1.15+t()*.65)*s,g=n?i:a,_=g[Math.floor(t()*g.length)];o(c+Math.cos(r)*u,d,l+Math.sin(r)*u,f,p,h,_,t()*Math.PI*2,(t()-.5)*.3,(t()-.5)*.3)}},c=(e,i,a,s,c=2.8,l=1.65)=>{let u=Math.hypot(a-e,s-i),d=Math.max(2,Math.round(u/c));for(let c=0;c<=d;c++){let u=c/d,f=(t()-.5)*.65,m=(t()-.5)*.65,[h,g]=p(e+(a-e)*u+f,i+(s-i)*u+m),_=t8(h,g,n),v=l*(.76+t()*.44),y=1.15+t()*.55;for(let e=0;e<2;e++){let n=(t()-.5)*.65,i=(t()-.5)*.55;o(h+n,_+v*(.42+e*.2),g+i,y*(1-e*.16),v*(.58-e*.08),y*(.9+t()*.25),r[Math.floor(t()*r.length)],t()*Math.PI*2,(t()-.5)*.25,(t()-.5)*.25)}}};c(-(j+9.2),-(M+5),-(j+9.2),M+5.5,2.8,1.9);for(let e=0;e<8;e++){let n=-(M+3.5)+(M*2+7.5)*e/7+(t()-.5)*1.4;s(-(j+11+t()*1.4),n,1+t()*.42)}c(-(j+7.5),-(M+7.2),j-2,-(M+7.2),3.1,1.55);for(let e of[-40,-28,-16,-4])s(e+(t()-.5)*2,-(M+9.2+t()*1),.92+t()*.35);c(-(j+7.5),M+8,-18.5,M+8,3,1.6);for(let e of[-43,-31,-21])s(e+(t()-.5)*1.5,M+9.8+t()*.8,.92+t()*.32)}let Se=new pi;if(ne.length){let e=new _c(new Cl,new Z({roughness:.65,metalness:.2}),ne.length);ne.forEach(([t,n],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,Se.setHex(n))}),e.computeBoundingBox(),e.computeBoundingSphere(),l.add(e)}if(U.length){let e=new _c(new Tl(1,1,1,8),new Z({roughness:.46,metalness:.45}),U.length);U.forEach(([t,n],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,Se.setHex(n))}),e.computeBoundingBox(),e.computeBoundingSphere(),l.add(e)}if(be.length){let e=new _c(new Tl(.65,1,1,7),new Z({roughness:.92,metalness:0}),be.length);be.forEach(([t,n],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,Se.setHex(n))}),e.computeBoundingBox(),e.computeBoundingSphere(),l.add(e)}if(xe.length){let e=new _c(function(){let e=[],t=[],n=[],r=[],i=[{yaw:0,pitch:.24,roll:.12,ox:0,oy:.04,oz:0,s:1.08},{yaw:Math.PI*.34,pitch:-.22,roll:-.14,ox:.06,oy:-.02,oz:.05,s:1.04},{yaw:Math.PI*.68,pitch:.3,roll:.16,ox:-.06,oy:.06,oz:-.05,s:1.02},{yaw:Math.PI*.18,pitch:.88,roll:.05,ox:0,oy:.16,oz:.02,s:.96}],a=new pr,o=new sn,s=new J,c=new J,l=[[-1,-1,0,0],[1,-1,1,0],[1,1,1,1],[-1,1,0,1]],u=0;for(let d of i){a.set(d.pitch,d.yaw,d.roll),o.setFromEuler(a);for(let[r,i,a,u]of l){s.set(r*d.s,i*d.s,0).applyQuaternion(o);let l=s.x+d.ox,f=s.y+d.oy,p=s.z+d.oz;e.push(l,f,p),c.set(l*.45,.78+f*.22,p*.45).normalize(),t.push(c.x,c.y,c.z),n.push(a,u)}r.push(u,u+1,u+2,u,u+2,u+3),u+=4}let d=new po;return d.setAttribute(`position`,new Y(e,3)),d.setAttribute(`normal`,new Y(t,3)),d.setAttribute(`uv`,new Y(n,2)),d.setIndex(r),d}(),new Z({map:function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,256,256);let n=6197,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;t.strokeStyle=`rgba(104,88,64,0.78)`,t.lineWidth=2.6,t.lineCap=`round`;for(let e=0;e<9;e++){let n=e/9*Math.PI*2+(r()-.5)*.45,i=46+r()*52;t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(n)*i,128+Math.sin(n)*i),t.stroke()}for(let e=0;e<340;e++){let e=r()*Math.PI*2,n=r()**.72*110.08,i=128+Math.cos(e)*n+(r()-.5)*14,a=128+Math.sin(e)*n+(r()-.5)*14,o=n/110.08;if(o>.78&&r()<.35)continue;let s=(5.5+r()*7.5)*(1.05-o*.25),c=(3.2+r()*4.4)*(1.05-o*.25),l=e+(r()-.5)*1.4,u=.62+.38*(1-a/256)+(r()-.5)*.16,d=K.clamp(Math.floor(176*u+34),125,244),f=K.clamp(Math.floor(204*u+38),152,252),p=K.clamp(Math.floor(138*u+24),98,206);t.save(),t.translate(i,a),t.rotate(l),t.fillStyle=`rgb(${d},${f},${p})`,t.beginPath(),t.ellipse(0,0,s,c,0,0,Math.PI*2),t.fill(),t.restore()}let i=new yl(e);return i.colorSpace=at,i.anisotropy=4,i}(),alphaTest:.42,side:2,roughness:.84,metalness:0}),xe.length);xe.forEach(([t,n],r)=>{e.setMatrixAt(r,t),e.setColorAt(r,Se.setHex(n))}),e.computeBoundingBox(),e.computeBoundingSphere(),l.add(e)}}let te=new Z({map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=5413,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;t.fillStyle=`#b7b2a6`,t.fillRect(0,0,512,512);let i=512/24;for(let e=0;e<24;e++){let n=e%2*32;for(let a=-1;a<=8;a++){let o=a*64+n,s=e*i,c=r(),l=204+Math.floor((c-.5)*44),u=Math.floor((r()-.32)*18);t.fillStyle=`rgb(${K.clamp(l+u,152,240)},${K.clamp(l+Math.floor(u*.52)-5,146,232)},${K.clamp(l-20-Math.floor(u*.45),124,212)})`,t.fillRect(o+1.4,s+1.4,61.2,18.53333333333333),t.fillStyle=`rgba(255,250,235,0.11)`,t.fillRect(o+1.4,s+1.4,61.2,2),t.fillStyle=`rgba(52,44,34,0.13)`,t.fillRect(o+1.4,s+i-1.4-2.2,61.2,2.2)}}for(let e=0;e<5400;e++){let e=r()*512,n=r()*512;t.fillStyle=r()>.5?`rgba(255,250,236,0.07)`:`rgba(62,52,38,0.09)`,t.fillRect(e,n,2,2)}let a=new yl(e);return a.wrapS=a.wrapT=gi,a.colorSpace=at,a.anisotropy=8,a}(),normalMap:r.brick.normalMap,roughnessMap:r.brick.roughnessMap,normalScale:new q(.72,.72),roughness:.9,metalness:0,vertexColors:!0,side:2}),ne=u.toMesh(te);ne&&o.add(ne);let U=d.toMesh(te);U&&s.add(U);let re=function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#c2c7cc`,t.fillRect(0,0,256,256);for(let e=0;e<16;e++){let n=e*16,r=t.createLinearGradient(n,0,n+16,0);r.addColorStop(0,`#979da3`),r.addColorStop(.22,`#d8dde2`),r.addColorStop(.65,`#c6cbd0`),r.addColorStop(.88,`#888e94`),r.addColorStop(1,`#979da3`),t.fillStyle=r,t.fillRect(n,0,16,256)}let n=new yl(e);return n.wrapS=n.wrapT=gi,n.colorSpace=at,n.anisotropy=8,n}(),ie=new Z({map:re,roughness:.56,metalness:.32,vertexColors:!0,side:2}),ae=f.toMesh(ie);ae&&o.add(ae);let oe=new Z({map:function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#4c5055`,t.fillRect(0,0,256,256);let n=7711,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<256;e+=32)t.fillStyle=`rgba(25,28,32,0.32)`,t.fillRect(0,e,256,2),t.fillStyle=`rgba(180,186,192,0.08)`,t.fillRect(0,e+2,256,1.5);for(let e=0;e<3600;e++){let e=r()*256,n=r()*256,i=58+Math.floor(r()*44);t.fillStyle=`rgba(${i},${i},${i+3},0.16)`,t.fillRect(e,n,2,2)}let i=new yl(e);return i.wrapS=i.wrapT=gi,i.colorSpace=at,i.anisotropy=4,i}(),roughness:.92,metalness:.04,vertexColors:!0,side:2}),se=p.toMesh(oe);se&&o.add(se);let ce=m.toMesh(oe);ce&&s.add(ce);let le=r.tile.clone();le.color.setRGB(.96,.92,.9),le.roughness=.78,le.normalScale=new q(1.05,1.05),le.vertexColors=!0,le.side=2;let ue=h.toMesh(le);ue&&o.add(ue);let de=new Z({map:re,roughness:.52,metalness:.36,vertexColors:!0,side:2}),fe=g.toMesh(de);fe&&o.add(fe);let pe=new pi,me=(e,t,n,r,i=!1)=>{if(!t.length)return null;let a=new _c(n,r,t.length);return t.forEach(([e,t],n)=>{a.setMatrixAt(n,e),a.setColorAt(n,pe.setHex(t))}),a.computeBoundingBox(),a.computeBoundingSphere(),i&&(a.userData.noShadow=!0),e.add(a),a},he=[...c.children],ge=[],_e=e=>{let t=[],n=[];for(let r=0;r<e.length;r++){let i=e[r];i[0].elements[14]<300?t.push(i):n.push(i)}return[t,n]},ve=new Cl,ye=new Z({roughness:.72,metalness:.1}),be=new Z({roughness:.68,metalness:.14}),xe=new Z({map:function(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`#4f6778`),n.addColorStop(.24,`#3b4f5e`),n.addColorStop(.55,`#2b3842`),n.addColorStop(.84,`#242e34`),n.addColorStop(1,`#192128`),t.fillStyle=n,t.fillRect(0,0,512,256);let r=t.createLinearGradient(0,0,0,128);r.addColorStop(0,`rgba(182,212,232,0.22)`),r.addColorStop(.6,`rgba(155,180,196,0.08)`),r.addColorStop(1,`rgba(155,180,196,0)`),t.fillStyle=r,t.fillRect(0,0,512,128);let i=[92,54,118,68];for(let e=0;e<4;e++){let n=e*128;t.fillStyle=e%2==0?`rgba(186,174,152,0.11)`:`rgba(164,170,162,0.08)`,t.fillRect(n+6,112,116,126);let r=i[e];t.fillStyle=`rgba(218,214,202,0.22)`,t.fillRect(n+5,8,118,r),t.fillStyle=`rgba(42,48,54,0.24)`;for(let e=14;e<r+6;e+=8)t.fillRect(n+5,e,118,2);t.fillStyle=`rgba(232,228,216,0.32)`,t.fillRect(n+5,8+r,118,3),t.fillStyle=`rgba(14,18,24,0.28)`,t.fillRect(n,0,4,256)}let a=t.createLinearGradient(0,0,512,256);a.addColorStop(0,`rgba(215,232,245,0.14)`),a.addColorStop(.42,`rgba(215,232,245,0.03)`),a.addColorStop(.62,`rgba(225,238,248,0.12)`),a.addColorStop(1,`rgba(215,232,245,0.02)`),t.fillStyle=a,t.fillRect(0,0,512,256);let o=new yl(e);return o.wrapS=gi,o.colorSpace=at,o.anisotropy=4,o}(),roughness:.1,metalness:.28,envMapIntensity:1.55}),Se=new Tl(1,1,1,10),Ce=new Z({roughness:.44,metalness:.48});me(o,_,ve,ye),me(s,v,ve,ye);let[we,Te]=_e(y),[Ee,et]=_e(b),[W,tt]=_e(x);for(let e of[me(c,Te,ve,be,!0),me(c,et,ve,xe,!0),me(c,tt,Se,Ce)])e&&he.push(e);for(let e of[me(c,we,ve,be,!0),me(c,Ee,ve,xe,!0),me(c,W,Se,Ce)])e&&ge.push(e);let nt=new Z({map:function(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#1f3548`,t.fillRect(0,0,1024,164),t.strokeStyle=`#d9d4c6`,t.lineWidth=6,t.strokeRect(10,10,1004,144),t.fillStyle=`#f7f5ee`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 56px Arial, sans-serif`,t.fillText(`SKULDELEV SKOLE`,512,66),t.fillStyle=`#cbd5df`,t.font=`600 30px Arial, sans-serif`,t.fillText(`FJORDLANDSSKOLEN · SØLVKÆRVEJ 8`,512,122),t.fillStyle=`#29323a`,t.fillRect(0,174,1024,164),t.fillStyle=`#d89a38`,t.fillRect(14,188,16,136),t.fillStyle=`#f5f4ef`,t.font=`bold 62px Arial, sans-serif`,t.fillText(`SKULDELEV HALLEN`,522,240),t.fillStyle=`#c9d2da`,t.font=`600 28px Arial, sans-serif`,t.fillText(`IDRÆTS- OG KULTURHAL · SØLVKÆRVEJ 12`,522,296),t.fillStyle=`#c42026`,t.fillRect(0,348,1024,164),t.fillStyle=`#ffffff`,t.fillRect(0,492,1024,20),t.fillStyle=`#ffffff`,t.font=`bold 76px Arial, sans-serif`,t.fillText(`Dagli'Brugsen`,512,412),t.fillStyle=`#fde6e6`,t.font=`600 28px Arial, sans-serif`,t.fillText(`SKULDELEV`,512,466);let n=new yl(e);return n.colorSpace=at,n.anisotropy=8,n}(),roughness:.45,metalness:.08});if(S.length){let e=new po;e.setAttribute(`position`,new Y(S,3)),e.setAttribute(`normal`,new Y(C,3)),e.setAttribute(`uv`,new Y(w,2));let t=new X(e,nt);t.userData.noShadow=!0,o.add(t)}if(T.length){let e=new po;e.setAttribute(`position`,new Y(T,3)),e.setAttribute(`normal`,new Y(E,3)),e.setAttribute(`uv`,new Y(D,2));let t=new X(e,nt);t.userData.noShadow=!0,s.add(t)}return e.add(a,c,l),i&&(i.register(-55,555,[{maxDist:900,objects:[o],allowShadow:!0}],{bounds:[-165,32,435,655],shadowDist:68,neverCull:!0,hero:!0,category:`skole-hero`}),i.register(-150,62,[{maxDist:900,objects:[s],allowShadow:!0}],{bounds:[-168,-133,30,91],shadowDist:68,neverCull:!0,hero:!0,category:`brugsen-hero`}),he.length&&i.register(-50,570,[{maxDist:360,objects:he,allowShadow:!0}],{bounds:[-132,32,480,655],shadowDist:64,category:`skole-detail`}),ge.length&&i.register(-150,62,[{maxDist:350,objects:ge,allowShadow:!0}],{bounds:[-166,-134,31,90],shadowDist:64,category:`brugsen-detail`}),i.register(-105,480,[{maxDist:360,objects:[l],allowShadow:!0}],{bounds:[-172,-45,428,535],shadowDist:64,category:`pitch-detail`})),{heroGroup:a,skoleHeroGroup:o,brugsenHeroGroup:s,detailGroup:c,pitchDetailGroup:l}}(e,t,o,{brick:f,tile:p,plaster:m,timber:h,asphalt:u,grass:c},z);e.userData.schoolHandles=ee,function(e,t,n,r,i){let a=[...t.junctions??[],...s6],o=[],s=[],c=(e,t,r,i,a,c,l,u)=>{let[d,f,p,m]=(i-t)*(a-e)-(r-e)*(c-t)>=0?[r,i,a,c]:[a,c,r,i];for(let[r,i]of[[e,t],[d,f],[p,m]])o.push(r,n(r,i)+l,i),s.push(u,u*1.01,u*.97)},l=(e,t,n,r,i,a,o,s,l,u)=>{c(e,t,n,r,i,a,l,u),c(e,t,i,a,o,s,l,u)},u=t.roads.find(e=>e.name===`Sølvkærvej`&&e.width>=6&&e.points.some(([e,t])=>Math.hypot(e+256.71,t-730.72)<5));if(u){let e=t.roads.filter(e=>e!==u&&e.width>=3),n=u.width/2-.26,r=.055;for(let t=1;t<u.points.length;t++){let[o,s]=u.points[t-1],[c,d]=u.points[t],f=Math.hypot(c-o,d-s);if(f<.5)continue;let p=(c-o)/f,m=-((d-s)/f),h=Math.max(1,Math.ceil(f/3.5));for(let t=0;t<h;t++){let u=t/h,f=(t+1)/h,g=o+(c-o)*((u+f)*.5),_=s+(d-s)*((u+f)*.5);if(Math.hypot(g+256.71,_-730.72)<5.5||Math.hypot(g-100.74,_-738.72)<5.5||o6(a,g,_)||p8(g,_,e)<2.2)continue;let v=o+(c-o)*u,y=s+(d-s)*u,b=o+(c-o)*f,x=s+(d-s)*f;for(let e of[-1,1]){let t=.72+i()*.1;l(v+m*(e*n-r),y+p*(e*n-r),b+m*(e*n-r),x+p*(e*n-r),b+m*(e*n+r),x+p*(e*n+r),v+m*(e*n+r),y+p*(e*n+r),.0365,t)}}}}for(let[e,t,n,r,a,o]of[[-93.27,111.22,-110.38,82.76,6.2,4.4],[-256.71,730.72,-266.53,759.39,5.8,4.4],[100.74,738.72,117.88,738.91,5.8,4]]){let s=Math.hypot(n-e,r-t),l=(e-n)/s,u=(t-r)/s,d=-u,f=e-l*a,p=t-u*a,m=Math.floor(o/.56);for(let e=0;e<m;e++){let t=(e-(m-1)/2)*.56,n=f+d*t,r=p+l*t,a=.76+i()*.08;c(n-d*.21,r-l*.21,n+d*.21,r+l*.21,n+l*.46,r+u*.46,.0365,a)}}if(o.length){let t=new po;t.setAttribute(`position`,new Y(o,3)),t.setAttribute(`color`,new Y(s,3)),t.computeVertexNormals();let n=new X(t,new Z({vertexColors:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));n.userData.road=!0,e.add(n)}let d=[];for(let e of t.buildings)for(let[t,n]of e.points)d.push([t,n]);for(let e of r.hedges)for(let[t,n]of e)d.push([t,n]);let f=(e,t)=>d.some(([n,r])=>(e-n)**2+(t-r)**2<196),p=[],m=[],h=[],g=t.roads.filter(e=>(e.name===`Østergade`||e.name===`Vestergade`)&&e.width>=5.4),_=t.paths??[];for(let e of g){let r=t.roads.filter(t=>t!==e&&t.width>=3),o=12,s=20;for(let t=1;t<e.points.length;t++){let[c,l]=e.points[t-1],[u,d]=e.points[t],g=Math.hypot(u-c,d-l);if(g<.5)continue;let v=(u-c)/g,y=(d-l)/g,b=-y,x=Math.atan2(v,y);for(let t=2;t<g-2;t+=4){o+=4,s+=4;let u=c+v*t,d=l+y*t;if(!o6(a,u,d)){if(o>=34){o=0;let t=i()>.5?1:-1,a=u+b*t*(e.width/2-.32),s=d+v*t*(e.width/2-.32);p8(a,s,r)>1.5&&p.push(new rr().makeRotationY(x).setPosition(a,n(a,s)+.034,s))}if(s>=58){s=0;let t=i()>.5?1:-1,r=u+b*t*(e.width*.16),a=d+v*t*(e.width*.16);m.push(new rr().makeTranslation(r,n(r,a)+.034,a))}}}let S=Math.floor(g);for(let t of[-1,1]){let o=[],s=()=>{o.length>=4&&h.push(...o),o=[]};for(let u=0;u<S;u++){let d=u+.5,p=c+v*d,m=l+y*d;if(!f(p,m)){s();continue}let h=p+b*t*(e.width/2+.06),g=m+v*t*(e.width/2+.06);if(o6(a,h,g)||p8(h,g,r)<3.6||p8(h,g,_)<1.6){s();continue}let S=new rr().makeRotationY(x).setPosition(h,n(h,g)+.02,g),C=.12+i()*.05;o.push([S,C])}s()}}}if(p.length){let t=new _c(new Cl(.34,.014,.46),new Z({color:3488060,roughness:.72,metalness:.45}),p.length);p.forEach((e,n)=>t.setMatrixAt(n,e)),t.userData.road=!0,e.add(t)}if(m.length){let t=new _c(new Tl(.32,.32,.012,16),new Z({color:3948611,roughness:.68,metalness:.48}),m.length);m.forEach((e,n)=>t.setMatrixAt(n,e)),t.userData.road=!0,e.add(t)}if(h.length){let t=new _c(new Cl(.14,.1,.99),new Z({roughness:.9,metalness:.04}),h.length),n=new pi;h.forEach(([e,r],i)=>{t.setMatrixAt(i,e),t.setColorAt(i,n.setRGB(r,r*1.01,r*1.02))}),t.userData.road=!0,e.add(t)}}(e,t,o,r,P);let te=new Z({color:0xbac0bf,metalness:.65,roughness:.42}),ne=(()=>{let e=[new Tl(.036,.042,2.43,10).translate(0,1.16,0),new Tl(.042,.042,.024,10).translate(0,2.385,0),new Cl(.11,.19,.045).translate(0,2.17,.032)],t=[],n=[];for(let r of e){let e=r.index?r.toNonIndexed():r;e.computeVertexNormals();let i=e.attributes.position,a=e.attributes.normal;for(let e=0;e<i.count;e++)t.push(i.getX(e),i.getY(e),i.getZ(e)),n.push(a.getX(e),a.getY(e),a.getZ(e));e!==r&&e.dispose(),r.dispose()}let r=new po;return r.setAttribute(`position`,new Y(t,3)),r.setAttribute(`normal`,new Y(n,3)),r})(),U=new Cl(1.42,.27,.078),re=U.attributes.uv;for(let e=0;e<16;e++)re.setXY(e,.04,.5);for(let[t,n,r,i]of[[-17.45,142.05,`Kirkevej`,Math.PI/2-.16],[-89,109,`Vestergade`,Math.PI/2-.48],[-248,722,`Sølvkærvej`,0],[92,731,`Østergade`,1.58]]){let a=document.createElement(`canvas`);a.width=512,a.height=96;let s=a.getContext(`2d`);s.fillStyle=`#113b70`,s.fillRect(0,0,512,96),s.strokeStyle=s.fillStyle=`#faf9ef`,s.lineWidth=4,s.strokeRect(6,6,500,84),s.font=`bold 62px Arial`,s.textAlign=`center`,s.fillText(r,256,69);let c=new yl(a);c.colorSpace=at,c.anisotropy=8;let l=o(t,n),u=new X(ne,te);u.position.set(t,l,n),u.rotation.y=i;let d=Math.sin(i),f=Math.cos(i),p=new X(U,new Z({map:c,roughness:.52}));p.position.set(t+d*.08,l+2.17,n+f*.08),p.rotation.y=i,e.add(u,p),z.register(t,n,[{maxDist:240,objects:[u,p],allowShadow:!0}],{radius:2,shadowDist:64,category:`signs`})}let ie=new Set,ae=e=>{ie.has(e)||(ie.add(e),z.registerHero(0,0,[e],{bounds:[-18,20,-14,14],shadowDist:85,maxDist:1200,category:`kirke`}))};for(let e of a)ae(e);e.traverse(e=>{e instanceof X&&(!e.material.transparent||e.userData.road)&&(e.castShadow=e!==E&&!e.userData.road&&!e.userData.noShadow,e.receiveShadow=!0)}),pb(e,t,o,z),z.finalize();let[oe,se]=t.route[0]??[0,0];z.update(new J(oe,o(oe,se)+1.62,se)),e.userData.lod=z;let ce=96/y.shadow.mapSize.x,le=new J(v.z,0,-v.x).normalize(),ue=new J().crossVectors(v,le);return{height:o,sunDir:v.clone(),school:ee,lod:z,registerKirkeLod:ae,follow(e){z.update(e);let t=y.target.position.copy(e);for(let n of[le,ue]){let r=e.dot(n);t.addScaledVector(n,Math.round(r/ce)*ce-r)}y.position.copy(t).addScaledVector(v,110)},update(e){S6.value=e}}}(tx,{...ox,buildings:cx,junctions:dx},sx,ux,{software:w8,mobile:T8});if(lx.scene.position.y=fx.height(0,0),fx.registerKirkeLod(lx.scene),!w8&&!T8){let e=tx.children.filter(e=>e.userData.reflectionSite);E8.shadowMap.enabled=!1;for(let t of e){let e=new Ch(512,{type:_,generateMipmaps:!0,minFilter:l}),n=new th(.35,340,e),[r,i]=t.userData.reflectionSite;n.position.set(r,fx.height(r,i)+2.1,i),fx.follow(n.position),t.visible=!1,n.update(E8,tx),t.material.envMap=e.texture,t.material.needsUpdate=!0,t.visible=!0}E8.shadowMap.enabled=!0}rx=function(e,t,n,r){let a=r.graded,o=!!r.software,s=r.sunDir.clone().normalize(),c=e.getSize(new q),l=e.getPixelRatio(),u=Math.max(2,Math.floor(c.width*l)),d=Math.max(2,Math.floor(c.height*l));if(o)return{render(){e.render(t,n)},setSize(){},setGraded(e){a=e},getStats(){return{postProcessing:!1,msaaSamples:0,ssao:!1,bloom:!1}},dispose(){}};let f=Math.min(4,e.capabilities.maxSamples||0),p=new x3(e,function(e,t,n){let r=new bl(e,t,h);return r.format=E,r.minFilter=i,r.magFilter=i,new er(e,t,{type:_,samples:n,depthBuffer:!0,stencilBuffer:!1,depthTexture:r,resolveDepthBuffer:!0,resolveStencilBuffer:!1})}(u,d,f)),m=new bl(u,d,h);m.format=E,m.minFilter=i,m.magFilter=i,p.renderTarget2.depthTexture=m,p.renderTarget2.resolveDepthBuffer=!0,p.renderTarget2.resolveStencilBuffer=!1,p.setPixelRatio(l),p.setSize(c.width,c.height);let g=new w3(t,n),v=new a6(n,s,u,d),y=new E3(new q(u,d),.095,.36,1.52),b=y.highPassUniforms;b.smoothWidth&&(b.smoothWidth.value=.25);let x=new v3(i6);x.uniforms.uTexelSize.value.set(1/u,1/d),x.uniforms.uAspect.value=u/d;let S=new C3;p.addPass(g),p.addPass(v),p.addPass(y),p.addPass(x),p.addPass(S);let C=new J,w=new J;return{render(){if(!a){e.render(t,n);return}n.updateMatrixWorld(),C.copy(n.position).addScaledVector(s,1e3).project(n),n.getWorldDirection(w);let r=K.smoothstep(w.dot(s),.18,.92);x.uniforms.uSunScreen.value.set(C.x*.5+.5,C.y*.5+.5),x.uniforms.uSunAlign.value=r;let i=e.info.autoReset;e.info.autoReset=!1,e.info.reset(),p.render(),e.info.autoReset=i},setSize(e,t,n){let r=Math.max(2,Math.floor(e*n)),i=Math.max(2,Math.floor(t*n));p.setPixelRatio(n),p.setSize(e,t),x.uniforms.uTexelSize.value.set(1/r,1/i),x.uniforms.uAspect.value=r/i},setGraded(e){a=e},getStats(){return{postProcessing:a,msaaSamples:a?f:0,ssao:a,bloom:a}},dispose(){v.dispose(),y.dispose(),x.dispose(),S.dispose(),p.renderTarget1.depthTexture?.dispose(),p.renderTarget2.depthTexture?.dispose(),p.dispose()}}}(E8,tx,nx,{graded:ex,sunDir:fx.sunDir,software:w8||T8});var px=0,mx=()=>{w8&&(E8.shadowMap.autoUpdate=!1,(px===0||px%12==0)&&(E8.shadowMap.needsUpdate=!0),px++),rx?rx.render():E8.render(tx,nx)},hx=ox.route.map(([e,t])=>new J(e,0,t)),gx=new uu(hx,!0);gx.arcLengthDivisions=5e3;var _x=gx.getLengths(hx.length*64),vx=gx.getLength(),yx=e=>gx.getPointAt(K.euclideanModulo(e,vx)/vx),bx=m8(`map`).getContext(`2d`);function xx(e,t){bx.fillStyle=`#25483e`,bx.fillRect(0,0,360,360),bx.save(),bx.translate(180,180),bx.scale(.5,.5),bx.translate(-e.x,-e.z),bx.lineJoin=`round`,bx.lineCap=`round`,bx.strokeStyle=`#628074`,bx.lineWidth=7,bx.beginPath();for(let e of ox.roads)e.points.forEach(([e,t],n)=>n?bx.lineTo(e,t):bx.moveTo(e,t));bx.stroke(),bx.strokeStyle=`#d5fc73`,bx.lineWidth=11,bx.beginPath(),hx.forEach(e=>bx.lineTo(e.x,e.z)),bx.closePath(),bx.stroke(),bx.restore(),bx.save(),bx.translate(180,180),bx.rotate(Math.atan2(t.x,-t.z)),bx.beginPath(),bx.moveTo(0,-24),bx.lineTo(17,17),bx.lineTo(0,10),bx.lineTo(-17,17),bx.closePath(),bx.strokeStyle=`#132b24`,bx.lineWidth=8,bx.stroke(),bx.fillStyle=`white`,bx.fill(),bx.restore()}var Sx=function(){let e=new oi,t=new J(0,-.32,-.54);e.position.copy(t);let n=function(){let e=s3(4109),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=512,t.height=n.height=512;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=r.createImageData(512,512),o=i.createImageData(512,512),s=new Float32Array(262144),c=new Float32Array(262144);for(let t=0;t<c.length;t++)c[t]=e();for(let e=0;e<512;e++){let t=e/512,n=t>.08&&t<.92,r=Math.sin(t*Math.PI*2*18);for(let i=0;i<512;i++){let l=i/512,u=e*512+i,d=c[u],f=c[(e>>1)%256*512+(i>>1)%256],p=.5+.25*Math.sin(l*Math.PI*2*36+Math.sin(t*Math.PI*2*24))+.25*Math.cos(t*Math.PI*2*42+Math.cos(l*Math.PI*2*30)),m=Math.abs((l*32+t*36)%1-.5)*2,h=Math.abs((l*32-t*36+64)%1-.5)*2,g=Math.min(m,h),_=.5+(p-.5)*.14+(f-.5)*.07+(d-.5)*.04;n&&(_+=g*.34+r*.08);let v=Math.abs((l-.12+1.5)%1-.5),y=v<.012,b=t*32%1,x=n&&v<.032&&v>.008&&b<.42,S=Math.exp(-(((t-.5)/.28)**2)),C=64+S*16+(p-.5)*10+(f-.5)*8,w=42+S*10+(p-.5)*7+(f-.5)*6,T=31+S*6+(p-.5)*5+(f-.5)*4,E=.72-S*.14+(.5-g)*.12+(d-.5)*.05;if(n){let e=.84+g*.22+r*.04;C*=e,w*=e,T*=e}if(y)_-=.32,C*=.48,w*=.45,T*=.42,E=.9;else if(x){let e=Math.sin(b/.42*Math.PI);_+=.24*e,C=178+e*26,w=148+e*22,T=108+e*16,E=.84}s[u]=_;let D=u*4;a.data[D]=Math.max(0,Math.min(255,Math.round(C))),a.data[D+1]=Math.max(0,Math.min(255,Math.round(w))),a.data[D+2]=Math.max(0,Math.min(255,Math.round(T))),a.data[D+3]=255;let O=Math.max(0,Math.min(255,Math.round(E*255)));o.data[D]=O,o.data[D+1]=O,o.data[D+2]=O,o.data[D+3]=255}}r.putImageData(a,0,0),i.putImageData(o,0,0);let l=l3(s,512,4.2);return{map:c3(t,!0,1,1),normalMap:c3(l,!1,1,1),roughnessMap:c3(n,!1,1,1)}}(),r=function(){let e=s3(7321),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=256,t.height=n.height=256;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=r.createImageData(256,256),o=i.createImageData(256,256),s=new Float32Array(65536),c=new Float32Array(256);for(let t=0;t<256;t++)c[t]=(e()-.5)*.65+Math.sin(t*.45)*.15;for(let t=0;t<256;t++){let n=c[t];for(let r=0;r<256;r++){n=n*.88+(e()-.5)*.24;let i=t*256+r,l=c[t]*.55+n*.45;s[i]=.5+l*.22;let u=188+l*22,d=i*4;a.data[d]=Math.max(0,Math.min(255,Math.round(u*.98))),a.data[d+1]=Math.max(0,Math.min(255,Math.round(+u))),a.data[d+2]=Math.max(0,Math.min(255,Math.round(u*1.02))),a.data[d+3]=255;let f=Math.max(82,Math.min(148,Math.round((.41+l*.1)*255)));o.data[d]=f,o.data[d+1]=f,o.data[d+2]=f,o.data[d+3]=255}}r.putImageData(a,0,0),i.putImageData(o,0,0);let l=l3(s,256,1.9);return{map:c3(t,!0,2,2),normalMap:c3(l,!1,2,2),roughnessMap:c3(n,!1,2,2)}}(),i=function(){let e=s3(8842),t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=n.width=512,t.height=n.height=512;let r=t.getContext(`2d`),i=n.getContext(`2d`),a=r.createImageData(512,512),o=i.createImageData(512,512),s=new Float32Array(262144),c=new Float32Array(512);for(let t=0;t<512;t++)c[t]=(e()-.5)*.7+Math.sin(t*.9)*.25+Math.cos(t*2.3)*.15;for(let t=0;t<512;t++){let n=t/512,r=Math.exp(-n*7.5),i=c[t],l=0;for(let c=0;c<512;c++){let u=c/512;l=l*.92+(e()-.5)*.16;let d=t*512+c,f=i*.65+l*.35,p=.5*Math.sin(u*Math.PI*2*3+n*5)*Math.cos(n*9-u*6);s[d]=.5+f*.18;let m=(216+f*14+p*6)*(1-r*.22),h=(178+f*12+p*4)*(1-r*.25),g=(102+f*8+p*2)*(1-r*.28),_=d*4;a.data[_]=Math.max(0,Math.min(255,Math.round(m))),a.data[_+1]=Math.max(0,Math.min(255,Math.round(h))),a.data[_+2]=Math.max(0,Math.min(255,Math.round(g))),a.data[_+3]=255;let v=.23+r*.16+Math.abs(f)*.09+p*.025,y=Math.max(36,Math.min(145,Math.round(v*255)));o.data[_]=y,o.data[_+1]=y,o.data[_+2]=y,o.data[_+3]=255}}r.putImageData(a,0,0),i.putImageData(o,0,0);let l=l3(s,512,1.5);return{map:c3(t,!0,1,1),normalMap:c3(l,!1,1,1),roughnessMap:c3(n,!1,1,1)}}(),a=u3([36,48,52],.42,3141),o=u3([38,42,46],.38,5926),s=new Z({map:a.map,normalMap:a.normalMap,normalScale:new q(.35,.35),roughnessMap:a.roughnessMap,roughness:1,metalness:.58}),c=new Z({map:o.map,normalMap:o.normalMap,normalScale:new q(.4,.4),roughnessMap:o.roughnessMap,roughness:1,metalness:.74}),l=new Z({map:r.map,normalMap:r.normalMap,normalScale:new q(.38,.38),roughnessMap:r.roughnessMap,roughness:1,metalness:.82}),u=new Z({color:0xd6dde0,roughness:.24,metalness:.95}),d=new Z({color:1448219,roughness:.72,metalness:.5}),f=new Z({map:n.map,normalMap:n.normalMap,normalScale:new q(1.05,1.05),roughnessMap:n.roughnessMap,roughness:1,metalness:.04}),p=new Z({map:i.map,normalMap:i.normalMap,normalScale:new q(.35,.35),roughnessMap:i.roughnessMap,roughness:1,metalness:.92}),m=new Z({color:1580315,roughness:.66,metalness:.08}),h=new Z({color:0xe8edf0,roughness:.14,metalness:.96}),g=new Z({color:0xdce6ea,emissive:2501160,emissiveIntensity:.25,roughness:.12,metalness:.2}),_=new uu([new J(-.364,.03,.047),new J(-.233,.029,.026),new J(-.185,.025,.018),new J(-.115,.002,.001),new J(-.04,0,0),new J(.04,0,0),new J(.115,.002,.001),new J(.185,.025,.018),new J(.233,.029,.026),new J(.364,.03,.047)],!1,`centripetal`,.5),v=new X(new cf(_,72,.0124,20,!1),s);e.add(v);let y=new X(new rf([new q(.0124,-.056),new q(.0132,-.045),new q(.0156,-.032),new q(.016,-.022),new q(.016,.022),new q(.0156,.032),new q(.0132,.045),new q(.0124,.056)],28),s);y.rotation.z=Math.PI/2,e.add(y);let b=new oi;e.add(b);let x=new oi;x.position.set(0,-.048,.044),x.rotation.x=.24,b.add(x);let S=new X(new Tl(.0158,.0164,.09,24),s);S.position.y=-.056,x.add(S);let C=[[-.016,.012,c],[-.006,.004,l],[.002,.01,c]];for(let[e,t,n]of C){let r=new X(new Tl(.0182,.0182,t,28),n);r.position.y=e,x.add(r)}let w=new X(new Tl(.0205,.0205,.038,28),c);w.position.y=.026,x.add(w);for(let e of[.017,.034]){let t=new X(new Cl(.026,.011,.016),c);t.position.set(0,e,.016),x.add(t);let n=d3(.0036,.0045,u,d);n.rotation.z=-Math.PI/2,n.position.set(.0145,e,.018),x.add(n)}let T=new X(new Tl(.0175,.0198,.006,28),c);T.position.y=.048,x.add(T);let E=new X(new sf(.0145,9e-4,8,28),l);E.rotation.x=Math.PI/2,E.position.y=.051,x.add(E);let D=d3(.0052,.004,u,d);D.position.y=.052,x.add(D);let O=new X(new cf(new uu([new J(0,-.024,.044),new J(0,-.012,.022),new J(0,-.002,.004)]),16,.0155,16,!1),c);O.scale.set(.92,1.08,1),b.add(O);let k=new X(new Tl(.0205,.0205,.044,28),c);k.rotation.z=Math.PI/2,b.add(k);for(let e of[-.0155,.0155]){let t=new X(new sf(.0202,.0032,10,28),l);t.rotation.y=Math.PI/2,t.position.x=e,b.add(t);for(let[t,n,r]of[[.0175,-.009,-.45],[-.0175,-.009,Math.PI+.45]]){let i=new X(new Cl(.0105,.0095,.016),c);i.position.set(e,t*.85,n*.65),b.add(i);let a=d3(.0033,.0042,u,d);a.position.set(e,t,n),a.rotation.x=r,b.add(a)}}let A=new oi;A.position.set(0,-.008,-.048),b.add(A);let j=new uu([new J(0,-.008,.036),new J(0,-.014,.016),new J(0,-.012,0)]);A.add(new X(new cf(j,12,.0034,10,!1),c));let M=new X(new rf([new q(.019,-.018),new q(.0185,-.006),new q(.0165,.008),new q(.011,.019),new q(.001,.022)],24),c);M.rotation.x=Math.PI/2,A.add(M);let N=new X(new sf(.0186,.0022,10,28),h);N.position.z=-.018,A.add(N);let P=new X(new wl(.0176,24),g);P.rotation.y=Math.PI,P.position.z=-.0192,A.add(P);let F=new X(new Tl(.0028,.0032,.0024,12),p);F.position.set(0,.0185,-.004),A.add(F);let I=[];for(let t of[-1,1]){let n=new J(t*.232,.029,.026),r=new J(t*.364,.03,.047).clone().sub(n),i=r.length(),a=r.clone().normalize(),o=new oi;o.position.copy(n),o.quaternion.setFromUnitVectors(new J(0,1,0),a),e.add(o);let s=[];for(let e=0;e<=18;e++){let t=e/18,n=.008+t*(i-.016),r=.0176+.0036*Math.sin(t*Math.PI)**.72;s.push(new q(r,n))}let p=new X(new rf(s,36),f);p.rotation.y=t>0?.5:Math.PI-.5,o.add(p);for(let[e,t]of[[.004,.0085],[i-.0035,.0075]]){let n=new X(new Tl(.0202,.0202,t,32),l);n.position.y=e,o.add(n);let r=new X(new sf(.0196,.0012,8,32),c);r.rotation.x=Math.PI/2,r.position.y=e+(e<.02?t*.48:-t*.48),o.add(r);let i=new X(new Cl(.008,t*.88,.01),l);i.position.set(0,e,-.017),o.add(i);let a=d3(.0024,.003,u,d);a.rotation.x=-Math.PI/2,a.position.set(0,e,-.0225),o.add(a)}let h=new X(new Tl(.0178,.0204,.006,28),c);h.position.y=i+.003,o.add(h);let g=new X(new Tl(.0145,.017,.003,28),l);g.position.y=i+.0065,o.add(g);let _=n.clone().addScaledVector(a,-.019),v=new oi;v.position.copy(_),v.rotation.y=-t*.16,e.add(v);let y=new X(new Tl(.0168,.0168,.018,24),c);y.rotation.z=Math.PI/2,v.add(y);let b=d3(.003,.0035,u,d);b.position.set(0,.0175,.004),v.add(b);let x=new X(new Cl(.022,.021,.036),c);x.position.set(t*.003,-.001,-.017),v.add(x);let S=new X(new Cl(.018,.004,.032),c);S.position.set(t*.003,.011,-.017),v.add(S);let C=new X(new Tl(.0052,.0052,.026,16),u);C.position.set(t*.004,0,-.028),v.add(C);let w=new X(new Tl(.0036,.0036,.003,6),c);w.position.set(t*.004,.0135,-.028),v.add(w);let T=new oi;T.position.set(-t*.013,-.001,-.024),T.rotation.z=Math.PI/2*t,v.add(T);let E=new X(new Tl(.0072,.0072,.0045,16),l);E.position.y=.003,T.add(E);let D=new X(new Tl(.0056,.0058,.013,14),l);D.position.y=.011,T.add(D);let O=new X(new Tl(.0038,.0042,.007,12),c);O.position.y=.019,T.add(O);let k=new oi;k.position.set(t*.004,-.001,-.028);let A=f3(t,l);k.add(A),v.add(k),I.push({side:t,blade:k,baseRotY:0});let j=new X(new cf(new uu([new J(_.x-t*.024,_.y-.002,_.z-.026),new J(t*.165,.027,-.068),new J(t*.115,.006,-.148),new J(t*.02,-.055,-.195),new J(-t*.025,-.125,-.215)]),40,.0029,10,!1),m);e.add(j)}let L=.25;for(let e=0;e<=100;e++){let t=e/100;if(_.getPoint(t).x>=-.158){L=t;break}}let R=_.getPoint(L),z=new oi;z.position.copy(R),z.rotation.set(.32,.08,.1),e.add(z);let B=new X(new sf(.0132,.0021,8,24),c);B.rotation.y=Math.PI/2,z.add(B);let V=new X(new Tl(.025,.0135,.0065,32),c);V.position.y=.0125,z.add(V);let H=[];for(let e=0;e<=22;e++){let t=e/22*(Math.PI*.495),n=Math.max(8e-4,Math.cos(t)*.0296),r=e===0?9e-4:0,i=Math.sin(t)*.027;H.push(new q(n+r,i))}let ee=new X(new rf(H,48),p);ee.position.y=.0148,z.add(ee);let te=new X(new Tl(.0062,.0068,.002,20),p);te.position.y=.0422,z.add(te);let ne=new X(new of(.0044,16,12,0,Math.PI*2,0,Math.PI*.62),p);ne.position.y=.0428,z.add(ne);let U=new oi;U.position.set(.0235,.0155,.0115),z.add(U);let re=new X(new Tl(.0026,.0026,.008,12),u);U.add(re);for(let e=0;e<3;e++){let t=new X(new sf(.0036,65e-5,6,16),u);t.rotation.x=Math.PI/2,t.position.y=-.002+e*.0018,U.add(t)}let ie=new X(new Cl(.0036,.0032,.019),c);ie.position.set(.0035,.0018,.0065),ie.rotation.y=.42,U.add(ie);let ae=new X(new Tl(.0048,.0044,.0036,16),c);ae.position.set(.009,.0018,.0155),U.add(ae);let oe=new X(new Tl(.0032,.0032,.0046,14),p);oe.position.set(.003,.0035,-.004),U.add(oe);let se=.75;for(let e=0;e<=100;e++){let t=e/100;if(_.getPoint(t).x>=.165){se=t;break}}let ce=_.getPoint(se),le=new oi;le.position.copy(ce),le.rotation.set(.28,-.14,-.06),e.add(le);let ue=new X(new Cl(.036,.022,.032),c);ue.position.set(0,.011,.004),le.add(ue);let de=new X(new Cl(.028,.0024,.011),d);de.position.set(0,.0226,.005),le.add(de);let fe=new X(new Cl(.032,.0018,.014),l);fe.position.set(0,.0218,.005),le.add(fe);let pe=new X(new Cl(.0032,.0036,.009),p);pe.position.set(-1/3*.011,.0242,.005),le.add(pe);let me=new oi;me.position.set(-.012,-.004,.011),le.add(me);let he=new X(new Cl(.02,.0055,.012),l);he.position.set(-.009,-.002,.004),he.rotation.y=-.22,me.add(he),o3(e,[...I.map(e=>e.blade),U,pe,me]);for(let e of I)o3(e.blade);o3(U);let ge=0,_e=0,ve=0,ye=0,be=0,xe=3,Se=3,Ce=0;return{group:e,update:function(n,r,i,a,o=3,s=!0){let c=Math.max(0,Math.min(.1,n));if(o!==xe&&(Ce=o>xe?1:-1,xe=o),Ce=K.damp(Ce,0,12,c),Se=K.damp(Se,o,14,c),Math.abs(Ce)<1e-4&&(Ce=0),Math.abs(Se-o)<1e-4&&(Se=o),pe.position.x=(Se-4)/3*.011,me.rotation.y=Ce*.28,me.rotation.z=-Ce*.14,r===0&&Math.abs(i)<1e-4&&Math.abs(ge)<1e-4&&be<1e-4&&ye<1e-4&&Ce===0&&Se===o){e.position.copy(t),e.rotation.set(0,0,0);for(let e of I)e.blade.rotation.y=e.baseRotY;U.rotation.y=0,ve=0,ye=0,be=0;return}ge=K.damp(ge,i,12,c),Math.abs(ge)<1e-4&&Math.abs(i)<1e-4&&(ge=0);let l=s?Math.min(1,r/5.6):0;(be=K.damp(be,l,10,c))<1e-4&&l===0&&(be=0);let u=K.clamp(r/8.5,0,1);_e+=c*(24+r*4.4);let d=(Math.sin(_e)*.65+Math.sin(_e*2.37+1.1)*.35)*55e-5*u,f=Math.sin(_e*1.73+.4)*.0011*u,p=Math.cos(_e*2.11+2)*9e-4*u,m=Math.sin(a)*.0048*be,h=Math.abs(Math.cos(a))*.003*be,g=Math.sin(a)*.0095*be,_=Math.cos(a*2)*.0022*be;e.position.set(t.x+m-ge*.003,t.y+h+d,t.z),e.rotation.set(_+f,-ge*.095,-ge*.046+g+p);let v=c>1e-4?(ve-r)/c:0,y=v>1.8?Math.min(1,(v-1.8)/4.5):0;(ye=K.damp(ye,y,14,c))<1e-4&&y===0&&(ye=0),ve=r;for(let e of I)e.blade.rotation.y=e.baseRotY-e.side*ye*.14;U.rotation.y=Math.sin(_e*1.4)*.015*u},isActive:function(){return Math.abs(Ce)>.001||Math.abs(Se-xe)>.002||Math.abs(ge)>.001||ye>.001||be>.001}}}(),Cx=Sx.group;nx.add(Cx);var wx={kirke:{camX:-3.88,camZ:38.1,camHOff:1.62,fov:68,lookX:0,lookZ:-2,lookHOff:6,lookHeightAtOrigin:!0,street:`Skuldelev Kirke`,distance:`Kirkevej`},skole:{camX:-28,camZ:618,camHOff:1.62,fov:68,lookX:-16,lookZ:555,lookHOff:4.5,street:`Skuldelev Skole`,distance:`Sølvkærvej`},"skole-overview":{camX:-18,camZ:668,camHOff:38,fov:62,lookX:-62,lookZ:540,lookHOff:2,street:`Skuldelev Skole`,distance:`Sølvkærvej`},hallen:{camX:-46,camZ:619,camHOff:1.62,fov:68,lookX:-92,lookZ:626,lookHOff:4.2,street:`Skuldelev Hallen`,distance:`Sølvkærvej 12`},brugsen:{camX:-142,camZ:29,camHOff:1.62,fov:68,lookX:-146.5,lookZ:58,lookHOff:2.6,street:`Dagli'Brugsen Skuldelev`,distance:`Østergade`},pitch:{camX:-54,camZ:518,camHOff:2.2,fov:68,lookX:-105,lookZ:480,lookHOff:1.5,street:`Fodboldbane`,distance:`Skuldelev`}},Tx=new URLSearchParams(location.search),Ex=yx(3).sub(yx(-1)).normalize();Math.atan2(Ex.x,-Ex.z);var e5=Number(Tx.get(`m`)),t5=e5>0&&e5<vx?e5:0,n5=Tx.get(`gear`),r5=n5!==null&&Number.isFinite(Number(n5))?K.clamp(Math.round(Number(n5)),1,7):3,i5=Tx.get(`x`),a5=Tx.get(`z`),o5=Tx.get(`yaw`),s5=i5!==null&&a5!==null&&Number.isFinite(Number(i5))&&Number.isFinite(Number(a5)),c5=t5>0?yx(t5):hx[0],l5=t5>0?yx(t5+3).sub(yx(t5-1)).normalize():Ex,u5=Math.atan2(l5.x,-l5.z),d5={x:s5?Number(i5):c5.x,z:s5?Number(a5):c5.z,yaw:o5!==null&&Number.isFinite(Number(o5))?Number(o5):u5},f5=new a3({...ox,buildings:cx,junctions:dx},fx.height,dx),p5=Tx.get(`mode`)===`free`?`free`:`guided`,m5=3,h5,g5=0,_5=0,v5=0,y5=0,b5=!1,x5=null,S5=new Set,C5=function(){document.body.classList.toggle(`touch`,d6);let e=p6(document.getElementById(`stick-steer`),`x`),t=p6(document.getElementById(`stick-drive`),`y`),n=()=>{e.release(),t.release()};return window.addEventListener(`blur`,n),matchMedia(`(orientation: portrait)`).addEventListener(`change`,n),document.addEventListener(`visibilitychange`,n),d6&&window.addEventListener(`contextmenu`,e=>e.preventDefault()),{release:n,read(){let n=t.read(),r=e.read();return{steer:Math.sign(r)*Math.abs(r)**1.5,pedal:Math.max(0,n),brake:Math.max(0,-n)}}}}(),w5=new J,T5=new J,E5=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyR`,`KeyE`,`KeyQ`,`KeyM`]),e7=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]);function t7(e=!1){v8.textContent=String(m5),y8.forEach((e,t)=>e.classList.toggle(`active`,t<m5)),e&&(_8.classList.add(`shifted`),window.clearTimeout(h5),h5=window.setTimeout(()=>_8.classList.remove(`shifted`),260))}function n7(e,t=!1){let n=m5+e;t?n>7?n=1:n<1&&(n=7):n=K.clamp(n,1,7),n!==m5&&(m5=n,f5.state.gear=m5,t7(!0),ix=!0)}function r7(){g8.textContent=p5===`free`?`Guided Lap`:`Free Ride`,g8.classList.toggle(`active`,p5===`free`),g8.setAttribute(`aria-pressed`,String(p5===`free`)),b8.hidden=p5===`free`,x8.hidden=p5!==`free`,h8.textContent=p5===`free`?b5?`Ⅱ  Pause`:`▶  Cruise`:b5?`Ⅱ  Pause`:_5>.1?`▶  Resume ride`:`▶  Start ride`}function i7(e){if(e!==p5){if(x5=null,ix=!0,e===`free`){let e=yx(_5),t=yx(_5+3).sub(yx(_5-1)).normalize();e.x-=t.z*v5,e.z+=t.x*v5;let n=Math.atan2(t.x,-t.z);f5.reset(e.x,e.z,n,m5),f5.state.speed=g5,p5=`free`}else _5=function(e,t){let n=1/0,r=0;for(let i=0;i<720;i++){let a=i/720*vx,o=yx(a),s=o.x-e,c=o.z-t,l=s*s+c*c;l<n&&(n=l,r=a)}return r}(f5.state.x,f5.state.z),g5=Math.max(0,Math.min(f5.state.speed,11)),v5=0,p5=`guided`;d7=-1,r7()}}function a7(){x5=null,b5=!b5,ix=!0,b5||(g5=0,p5===`free`&&(f5.state.speed=0)),r7()}function o7(){x5=null,ix=!0,g5=_5=v5=y5=0,b5=!1,S5.clear(),C5.release(),m5=3,f5.reset(d5.x,d5.z,d5.yaw,m5),S8.textContent=`0 rpm`,C8.textContent=`0.0%`,d7=-1,t7(!1),r7()}function s7(e,t){(function(e,t){e.addEventListener(`pointerup`,n=>{if(n.pointerType===`mouse`)return;m6=performance.now();let r=e.getBoundingClientRect();n.clientX>=r.left&&n.clientX<=r.right&&n.clientY>=r.top&&n.clientY<=r.bottom&&t()}),e.addEventListener(`click`,()=>{performance.now()-m6>700&&t()})})(e,()=>{t(),e.blur()})}var c7=!1;s7(h8,()=>{h8.disabled||(d6&&!c7&&(c7=!0,h6()),a7())}),s7(g8,()=>i7(p5===`guided`?`free`:`guided`)),s7(m8(`reset`),o7),s7(m8(`gear-up`),()=>n7(1,!1)),s7(m8(`gear-down`),()=>n7(-1,!1));var l7=m8(`fullscreen`);l7.hidden=!(d6&&document.fullscreenEnabled),s7(l7,()=>{document.fullscreenElement?document.exitFullscreen():h6()}),d6&&document.body.append(_8),window.addEventListener(`keydown`,e=>{(e.code===`Space`||e.code===`ControlLeft`||e.code===`ControlRight`||e7.has(e.code)||e.ctrlKey&&E5.has(e.code))&&e.preventDefault(),e.code===`Space`&&!e.repeat&&a7(),e.code===`KeyR`&&!e.repeat&&!e.ctrlKey&&o7(),e.code===`KeyM`&&!e.repeat&&!e.ctrlKey&&i7(p5===`guided`?`free`:`guided`),e.code!==`ControlLeft`&&e.code!==`ControlRight`||e.repeat||n7(e.shiftKey?-1:1,!0),e.code===`KeyE`&&!e.repeat&&!e.ctrlKey&&n7(1,!1),e.code===`KeyQ`&&!e.repeat&&!e.ctrlKey&&n7(-1,!1),S5.add(e.code)}),window.addEventListener(`keyup`,e=>S5.delete(e.code)),window.addEventListener(`blur`,()=>S5.clear()),Object.defineProperty(window,"__rideState",{get:()=>{let e=p5===`free`;return{mode:p5,gear:m5,speed:e?f5.state.speed:g5,speedKmh:Math.round(Math.abs(e?f5.state.speed:g5)*3.6),x:e?f5.state.x:nx.position.x,z:e?f5.state.z:nx.position.z,yaw:e?f5.state.yaw:Math.atan2(nx.getWorldDirection(new J).x,-nx.getWorldDirection(new J).z),steerAngle:e?f5.state.steerAngle:v5,bank:e?f5.state.bank:-v5*.025,tripMetres:e?f5.state.tripMetres:_5,metres:_5,cadenceRpm:f5.state.cadenceRpm,gradePct:f5.state.gradePct,pedaling:e?f5.state.pedaling:g5>.05&&(b5||S5.has(`KeyW`)||S5.has(`ArrowUp`)||C5.read().pedal>0),street:m8(`street`).textContent||``,cruise:b5,viewing:x5}}});var u7=performance.now(),d7=-1;function f7(e){let t=K.clamp((e-u7)/1e3,0,w8?.35:.1);u7=e,fx.update(e*.001);let n=p5===`free`?f5.state.speed:g5,r=p5===`free`?f5.state.steerAngle:v5,i=C5.read(),a=S5.has(`ArrowDown`)||S5.has(`KeyS`)?1:i.brake,o=S5.has(`ArrowUp`)||S5.has(`KeyW`)?1:i.pedal,s=p5===`free`?f5.state.bank:0,c=p5===`free`&&Math.abs(f5.state.gradePct)>=4;if(!ix&&!b5&&!c&&Math.abs(n)<.001&&!S5.size&&!o&&!a&&!i.steer&&Math.abs(r)<.001&&Math.abs(s)<.001&&!Sx.isActive()){w8||mx(),requestAnimationFrame(f7);return}if(ix=!1,o&&(x5=null),Cx.visible=!x5,x5){let e=wx[x5];nx.fov!==e.fov&&(nx.fov=e.fov,nx.updateProjectionMatrix()),nx.position.set(e.camX,fx.height(e.camX,e.camZ)+e.camHOff,e.camZ),fx.follow(nx.position);let t=e.lookHeightAtOrigin?fx.height(0,0):fx.height(e.lookX,e.lookZ);nx.lookAt(e.lookX,t+e.lookHOff,e.lookZ),m8(`street`).textContent=e.street,m8(`distance`).textContent=e.distance,xx(nx.position,nx.getWorldDirection(T5)),mx(),requestAnimationFrame(f7);return}nx.fov!==68&&(nx.fov=68,nx.updateProjectionMatrix()),a&&b5&&(b5=!1,r7());let l=Number(S5.has(`ArrowRight`)||S5.has(`KeyD`))-Number(S5.has(`ArrowLeft`)||S5.has(`KeyA`))||i.steer,u=b4[m5-1];if(p5===`free`){f5.step(t,{pedal:o,brake:a,steerInput:l,cruise:b5});let e=f5.state,n=Math.sin(e.yaw),r=-Math.cos(e.yaw);w5.set(e.x,fx.height(e.x,e.z)+1.62,e.z),nx.position.copy(w5),fx.follow(w5);let i=e.x+n*7,s=e.z+r*7;nx.lookAt(i,fx.height(i,s)+.9,s),nx.rotateZ(-e.bank),e.pedaling&&e.speed>.05&&(y5+=e.speed*t*(1.15/u)),Sx.update(t,Math.abs(e.speed),e.steerAngle*2.4,y5,m5,e.pedaling);let c=f5.lookupLocation();m8(`street`).textContent=c,m8(`distance`).textContent=(e.tripMetres/1e3).toFixed(2)+` km`,m8(`lap`).textContent=`FREE`,b8.value=0,S8.textContent=`${e.cadenceRpm} rpm`,C8.textContent=`${e.gradePct>.05?`+`:``}${e.gradePct.toFixed(1)}%`,T5.set(n,0,r),xx(w5,T5),m8(`speed`).textContent=String(Math.round(Math.abs(e.speed)*3.6)),mx(),requestAnimationFrame(f7);return}let d=9*u+.55*u*u,f=3/u**.75,p=.35+.65*o,m=K.clamp(5.6-g5,-2,2),h=b5?m:-.8;o&&(h=g5<d*p?f*p:-.9,b5&&o<1&&(h=Math.max(h,m))),a&&(h=-6*a),g5=K.clamp(g5+t*h,0,15.5),_5+=g5*t,v5=K.damp(v5,l*1.35,4,t);let g=yx(_5),_=yx(_5+3).sub(yx(_5-1)).normalize();g.x-=_.z*v5,g.z+=_.x*v5,g.y=fx.height(g.x,g.z)+1.62,nx.position.copy(g),fx.follow(g);let v=yx(_5+7);v.x-=_.z*v5,v.z+=_.x*v5,v.y=fx.height(v.x,v.z)+.9,nx.lookAt(v),nx.rotateZ(-v5*.025);let y=!a&&g5>.05&&(o>0||b5);y&&(y5+=g5*t*(1.15/u)),Sx.update(t,g5,v5,y5,m5,y);let b=_5%vx;if(d7!==Math.floor(_5*10)||g5===0){let e=ox.route.findLastIndex((e,t)=>_x[t*64]<=b);m8(`street`).textContent=ox.route[e][2],m8(`distance`).textContent=(b/1e3).toFixed(2)+` / `+(vx/1e3).toFixed(2)+` km`,m8(`lap`).textContent=`LAP `+String(1+Math.floor(_5/vx)).padStart(2,`0`),b8.value=b/vx,xx(g,_),d7=Math.floor(_5*10)}m8(`speed`).textContent=String(Math.round(g5*3.6)),mx(),requestAnimationFrame(f7)}o7(),r5!==3&&(m5=r5,f5.state.gear=r5,t7(!1));var p7=Tx.get(`view`);p7&&Object.prototype.hasOwnProperty.call(wx,p7)&&(x5=p7),t5>0&&(_5=t5),h8.disabled=!1,requestAnimationFrame(w8?()=>requestAnimationFrame(f7):f7);