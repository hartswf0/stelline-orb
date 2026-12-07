(()=>{var Yh=0,Au=1,Zh=2;var Ca=1,Jh=2,mr=3,_i=0,rn=1,Jn=2,_s=0,gr=1,Dn=2,Cu=3,Pu=4,$h=5;var bs=100,jh=101,Kh=102,Qh=103,ef=104,tf=200,nf=201,sf=202,rf=203,Iu=204,Du=205,af=206,of=207,lf=208,cf=209,uf=210,df=211,hf=212,ff=213,pf=214,Ho=0,zo=1,Go=2,Ks=3,Vo=4,Wo=5,Xo=6,qo=7,Lu=0,mf=1,gf=2,bi=0,Nu=1,Fu=2,Uu=3,yr=4,Ou=5,ku=6,Bu=7;var Hu=300,Ss=301,vr=302,Ml=303,Tl=304,ai=1e3,gi=1001,Yo=1002,Qt=1003,yf=1004;var Pa=1005;var Tn=1006,El=1007;var Oi=1008;var Ln=1009,zu=1010,Gu=1011,xr=1012,wl=1013,ci=1014,ui=1015,di=1016,Rl=1017,Al=1018,Ms=1020,Vu=35902,Wu=35899,Xu=1021,qu=1022,hi=1023,Li=1026,ki=1027,Yu=1028,Cl=1029,ts=1030,Pl=1031;var Il=1033,Ia=33776,Da=33777,La=33778,Na=33779,Dl=35840,Ll=35841,Nl=35842,Fl=35843,Ul=36196,Ol=37492,kl=37496,Bl=37488,Hl=37489,Fa=37490,zl=37491,Gl=37808,Vl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,jl=37817,Kl=37818,Ql=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Ua=36285,oc=36286;var jr=2300,Zo=2301,Oo=2302,mu=2303,gu=2400,yu=2401,vu=2402;var vf=3200;var lc=0,xf=1,tn="",Wt="srgb",Kr="srgb-linear",Qr="linear",Tt="srgb";var ko=7680;var _f=519,bf=512,Sf=513,Mf=514,Zu=515,Tf=516,Ef=517,Ju=518,$u=519,ju=35044;var Ku="300 es",qn=2e3,Qs=2001;function Tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Em(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){let n=er("canvas");return n.style.display="block",n}var ch={},tr=null;function ea(...n){let e="THREE."+n.shift();tr?tr("log",e,...n):console.log(e,...n)}function Rf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Rf(n);let e="THREE."+n.shift();if(tr)tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Rf(n);let e="THREE."+n.shift();if(tr)tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ms(...n){let e=n.join(" ");e in ch||(ch[e]=!0,We(...n))}function Af(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Cf={[Ho]:Ho,[Go]:Xo,[Vo]:Vo,[Ks]:Wo,[zo]:zo,[Xo]:Go,[qo]:qo,[Wo]:Ks},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=1234567,Yr=Math.PI/180,nr=180/Math.PI;function Bi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function wm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Rm(n,e,t){return n!==e?(t-n)/(e-n):0}function Zr(n,e,t){return(1-t)*n+t*e}function Am(n,e,t,i){return Zr(n,e,1-Math.exp(-t*i))}function Cm(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function Pm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lm(n,e){return n+Math.random()*(e-n)}function Nm(n){return n*(.5-Math.random())}function Fm(n){n!==void 0&&(uh=n);let e=uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(n){return n*Yr}function Om(n){return n*nr}function km(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Bm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ed(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(n,e){if(e.constructor===Float32Array)return n;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function nd(n,e){if(e.constructor===Float32Array)return n;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Bt={DEG2RAD:Yr,RAD2DEG:nr,generateUUID:Bi,clamp:rt,euclideanModulo:Qu,mapLinear:wm,inverseLerp:Rm,lerp:Zr,damp:Am,pingpong:Cm,smoothstep:Pm,smootherstep:Im,randInt:Dm,randFloat:Lm,randFloatSpread:Nm,seededRandom:Fm,degToRad:Um,radToDeg:Om,isPowerOfTwo:km,ceilPowerOfTwo:Bm,floorPowerOfTwo:ed,setQuaternionFromProperEuler:Hm,normalize:nd,denormalize:td},ld=class ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var ce=ld,Yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),T=Math.sin(x);p=Math.sin(p*x)/T,o=Math.sin(o*x)/T,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var D=cd,Xc=new D,dh=new Yn,ud=class ud{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],x=s[1],T=s[4],S=s[7],R=s[2],E=s[5],y=s[8];return r[0]=a*_+o*x+l*R,r[3]=a*m+o*T+l*E,r[6]=a*p+o*S+l*y,r[1]=c*_+u*x+d*R,r[4]=c*m+u*T+d*E,r[7]=c*p+u*S+d*y,r[2]=h*_+f*x+g*R,r[5]=h*m+f*T+g*E,r[8]=h*p+f*S+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ud.prototype.isMatrix3=!0;var Ke=ud,qc=new Ke,hh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tn?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:e,whitePoint:i,transfer:Qr,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var mt=zm();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=er("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yc(s[a].image)):r.push(Yc(s[a]))}else r=Yc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Vm=0,Zc=new D,pn=class n extends yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,s=gi,r=Tn,a=Oi,o=hi,l=Ln,c=n.DEFAULT_ANISOTROPY,u=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Bi(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Hu;pn.DEFAULT_ANISOTROPY=1;var dd=class dd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,R=(p+1)/2,E=(u+h)/4,y=(d+_)/4,M=(g+m)/4;return T>S&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=y/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=M/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=M/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dd.prototype.isVector4=!0;var Lt=dd,$o=class extends yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends $o{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ta=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sl=class Sl{constructor(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,i){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(i,Fn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(i,Fn)),Xi.normalize(),co.crossVectors(Fn,Xi),s[0]=Xi.x,s[4]=co.x,s[8]=Fn.x,s[1]=Xi.y,s[5]=co.y,s[9]=Fn.y,s[2]=Xi.z,s[6]=co.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],x=i[3],T=i[7],S=i[11],R=i[15],E=s[0],y=s[4],M=s[8],L=s[12],A=s[1],I=s[5],U=s[9],H=s[13],P=s[2],B=s[6],V=s[10],k=s[14],ie=s[3],W=s[7],$=s[11],K=s[15];return r[0]=a*E+o*A+l*P+c*ie,r[4]=a*y+o*I+l*B+c*W,r[8]=a*M+o*U+l*V+c*$,r[12]=a*L+o*H+l*k+c*K,r[1]=u*E+d*A+h*P+f*ie,r[5]=u*y+d*I+h*B+f*W,r[9]=u*M+d*U+h*V+f*$,r[13]=u*L+d*H+h*k+f*K,r[2]=g*E+_*A+m*P+p*ie,r[6]=g*y+_*I+m*B+p*W,r[10]=g*M+_*U+m*V+p*$,r[14]=g*L+_*H+m*k+p*K,r[3]=x*E+T*A+S*P+R*ie,r[7]=x*y+T*I+S*B+R*W,r[11]=x*M+T*U+S*V+R*$,r[15]=x*L+T*H+S*k+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*f-c*h,T=o*f-c*d,S=o*h-l*d,R=a*f-c*u,E=a*h-l*u,y=a*d-o*u;return t*(_*x-m*T+p*S)-i*(g*x-m*R+p*E)+s*(g*T-_*R+p*y)-r*(g*S-_*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*o-i*a,T=t*l-s*a,S=t*c-r*a,R=i*l-s*o,E=i*c-r*o,y=s*c-r*l,M=u*_-d*g,L=u*m-h*g,A=u*p-f*g,I=d*m-h*_,U=d*p-f*_,H=h*p-f*m,P=x*H-T*U+S*I+R*A-E*L+y*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(o*H-l*U+c*I)*B,e[1]=(s*U-i*H-r*I)*B,e[2]=(_*y-m*E+p*R)*B,e[3]=(h*E-d*y-f*R)*B,e[4]=(l*A-a*H-c*L)*B,e[5]=(t*H-s*A+r*L)*B,e[6]=(m*S-g*y-p*T)*B,e[7]=(u*y-h*S+f*T)*B,e[8]=(a*U-o*A+c*M)*B,e[9]=(i*A-t*U-r*M)*B,e[10]=(g*E-_*S+p*x)*B,e[11]=(d*S-u*E-f*x)*B,e[12]=(o*L-a*I-l*M)*B,e[13]=(t*I-i*L+s*M)*B,e[14]=(_*T-g*R-m*x)*B,e[15]=(u*R-d*T+h*x)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,x=l*c,T=l*u,S=l*d,R=i.x,E=i.y,y=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+S)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(h+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+T)*y,s[9]=(m-x)*y,s[10]=(1-(h+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,u=1/o,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,t.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=qn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=qn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===qn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Sl.prototype.isMatrix4=!0;var wt=Sl,Ns=new D,ii=new wt,Wm=new D(0,0,0),Xm=new D(1,1,1),Xi=new D,co=new D,Fn=new D,ph=new wt,mh=new Yn,Ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ph,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mh.setFromEuler(this),this.setFromQuaternion(mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,gh=new D,Fs=new Yn,wi=new wt,uo=new D,Br=new D,Ym=new D,Zm=new Yn,yh=new D(1,0,0),vh=new D(0,1,0),xh=new D(0,0,1),_h={type:"added"},Jm={type:"removed"},Us={type:"childadded",child:null},Jc={type:"childremoved",child:null},en=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Ni,i=new Yn,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ke}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(yh,e)}rotateY(e){return this.rotateOnAxis(vh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yh,e)}translateY(e){return this.translateOnAxis(vh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uo.copy(e):uo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Br,uo,this.up):wi.lookAt(uo,Br,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(wi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),Us.child=e,this.dispatchEvent(Us),Us.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new D(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var at=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function $c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Qu(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=$c(a,r,e+1/3),this.g=$c(a,r,e),this.b=$c(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=Pf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return mt.workingToColorSpace(fn.copy(this),e),Math.round(rt(fn.r*255,0,255))*65536+Math.round(rt(fn.g*255,0,255))*256+Math.round(rt(fn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Wt){mt.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(ho);let i=Zr(qi.h,ho.h,t),s=Zr(qi.s,ho.s,t),r=Zr(qi.l,ho.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ze;ze.NAMES=Pf;var na=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ia=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new D,Ri=new D,jc=new D,Ai=new D,Os=new D,ks=new D,bh=new D,Kc=new D,Qc=new D,eu=new D,tu=new Lt,nu=new Lt,iu=new Lt,Ii=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Ri.subVectors(i,t),jc.subVectors(e,t);let a=si.dot(si),o=si.dot(Ri),l=si.dot(jc),c=Ri.dot(Ri),u=Ri.dot(jc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,i),iu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tu,r.x),a.addScaledVector(nu,r.y),a.addScaledVector(iu,r.z),a}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Ri.subVectors(e,t),si.cross(Ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),si.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,i),ks.subVectors(r,i),Kc.subVectors(e,i);let l=Os.dot(Kc),c=ks.dot(Kc);if(l<=0&&c<=0)return t.copy(i);Qc.subVectors(e,s);let u=Os.dot(Qc),d=ks.dot(Qc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Os,a);eu.subVectors(e,r);let f=Os.dot(eu),g=ks.dot(eu);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ks,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return bh.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(bh,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(Os,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fo.copy(i.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),po.subVectors(this.max,Hr),Bs.subVectors(e.a,Hr),Hs.subVectors(e.b,Hr),zs.subVectors(e.c,Hr),Yi.subVectors(Hs,Bs),Zi.subVectors(zs,Hs),us.subVectors(Bs,zs);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-us.z,us.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,us.z,0,-us.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-us.y,us.x,0];return!su(t,Bs,Hs,zs,po)||(t=[1,0,0,0,1,0,0,0,1],!su(t,Bs,Hs,zs,po))?!1:(mo.crossVectors(Yi,Zi),t=[mo.x,mo.y,mo.z],su(t,Bs,Hs,zs,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,fo=new oi,Bs=new D,Hs=new D,zs=new D,Yi=new D,Zi=new D,us=new D,Hr=new D,po=new D,mo=new D,ds=new D;function su(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ds.fromArray(n,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),u=i.dot(ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vt=new D,go=new ce,jm=0,Mn=class extends yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ju,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.array)}};var sa=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Km=new oi,zr=new D,ru=new D,gs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Km.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(ru)),this.expandByPoint(zr.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qm=0,Xn=new wt,au=new en,Gs=new D,Un=new oi,Gr=new oi,Kt=new D,Yt=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Un.min,Gr.min),Un.expandByPoint(Kt),Kt.addVectors(Un.max,Gr.max),Un.expandByPoint(Kt)):(Un.expandByPoint(Gr.min),Un.expandByPoint(Gr.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kt.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(e,c),Kt.add(Gs)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new D,l[L]=new D;let u=new D,d=new D,h=new D,f=new ce,g=new ce,_=new ce,m=new D,p=new D;function x(L,A,I){c[L]=c[A]=c[I]=1,u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,A),h.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),d.sub(u),h.sub(u),g.sub(f),_.sub(f);let U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(U),o[L].add(m),o[A].add(m),o[I].add(m),l[L].add(p),l[A].add(p),l[I].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,A=T.length;L<A;++L){let I=T[L],U=I.start,H=I.count;for(let P=U,B=U+H;P<B;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new D,R=new D,E=new D,y=new D;function M(L){E.fromBufferAttribute(s,L),y.copy(E);let A=o[L];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),R.crossVectors(y,A);let U=R.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,U)}for(let L=0,A=i.count;L<A;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Mn(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ju,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Sh(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Bi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bn=new D,aa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):td(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nd(e,this.data.array)}},ou=new D,e0=new D,t0=new Ke,In=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ou.subVectors(i,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||t0.getNormalMatrix(e),s=this.coplanarPoint(ou).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n0=0,vi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=gr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Du,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs,Vr=new D,Ws=new D,Xs=new D,qs=new ce,Wr=new ce,If=new wt,yo=new D,Xr=new D,vo=new D,Mh=new ce,lu=new ce,Th=new ce,li=class extends en{constructor(e=new Zn){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ko(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new aa(i,3,0,!1)),Vs.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),If.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;xo(yo.set(-.5,-.5,0),Xs,a,Ws,s,r),xo(Xr.set(.5,-.5,0),Xs,a,Ws,s,r),xo(vo.set(.5,.5,0),Xs,a,Ws,s,r),Mh.set(0,0),lu.set(1,0),Th.set(1,1);let o=e.ray.intersectTriangle(yo,Xr,vo,!1,Vr);if(o===null&&(xo(Xr.set(-.5,.5,0),Xs,a,Ws,s,r),lu.set(0,1),o=e.ray.intersectTriangle(yo,vo,Xr,!1,Vr),o===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:Ii.getInterpolation(Vr,yo,Xr,vo,Mh,lu,Th,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xo(n,e,t,i,s,r){qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Wr.x=r*qs.x-s*qs.y,Wr.y=s*qs.x+r*qs.y):Wr.copy(qs),n.copy(e),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(If)}var Pi=new D,cu=new D,_o=new D,bo=new D,ar=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cu.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),bo.copy(this.origin).sub(cu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=bo.dot(this.direction),l=-bo.dot(_o),c=bo.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cu).addScaledVector(_o,h),f}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,x=i.y-a.y,T=i.z-a.z,S=Math.abs(l),R=Math.abs(c),E=Math.abs(u),y,M,L,A,I,U,H,P,B,V,k,ie;if(S>=R&&S>=E?(L=l,U=d,B=g,ie=p,l>=0?(y=c,M=u,A=h,I=f,H=_,P=m,V=x,k=T):(y=u,M=c,A=f,I=h,H=m,P=_,V=T,k=x)):R>=E?(L=c,U=h,B=_,ie=x,c>=0?(y=u,M=l,A=f,I=d,H=m,P=g,V=T,k=p):(y=l,M=u,A=d,I=f,H=g,P=m,V=p,k=T)):(L=u,U=f,B=m,ie=T,u>=0?(y=l,M=c,A=d,I=h,H=g,P=_,V=p,k=x):(y=c,M=l,A=h,I=d,H=_,P=g,V=x,k=p)),L===0)return null;let W=y/L,$=M/L,K=1/L,Re=A-W*U,Ne=I-$*U,q=H-W*B,oe=P-$*B,we=V-W*ie,Pe=k-$*ie,me=we*oe-Pe*q,Ie=Re*Pe-Ne*we,Et=q*Ne-oe*Re;if(s){if(me<0||Ie<0||Et<0)return null}else if((me<0||Ie<0||Et<0)&&(me>0||Ie>0||Et>0))return null;let ke=me+Ie+Et;if(ke===0)return null;let Xe=K*(me*U+Ie*B+Et*ie);return(ke>0?Xe<0:Xe>0)?null:this.at(Xe/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eh=new wt,hs=new ar,So=new gs,wh=new D,Mo=new D,To=new D,Eo=new D,uu=new D,wo=new D,Rh=new D,Ro=new D,Ge=class extends en{constructor(e=new Yt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(uu.fromBufferAttribute(d,e),a?wo.addScaledVector(uu,u):wo.addScaledVector(uu.sub(t),u))}t.add(wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(So.containsPoint(hs.origin)===!1&&(hs.intersectSphere(So,wh)===null||hs.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(Eh.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Eh),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,R=T;S<R;S+=3){let E=o.getX(S),y=o.getX(S+1),M=o.getX(S+2);s=Ao(this,p,e,i,c,u,d,E,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=Ao(this,a,e,i,c,u,d,x,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,R=T;S<R;S+=3){let E=S,y=S+1,M=S+2;s=Ao(this,p,e,i,c,u,d,E,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,T=m+1,S=m+2;s=Ao(this,a,e,i,c,u,d,x,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function i0(n,e,t,i,s,r,a,o){let l;if(e.side===rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:n}}function Ao(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Mo),n.getVertexPosition(l,To),n.getVertexPosition(c,Eo);let u=i0(n,e,t,i,Mo,To,Eo,Rh);if(u){let d=new D;Ii.getBarycoord(Rh,Mo,To,Eo,d),s&&(u.uv=Ii.getInterpolatedAttribute(s,o,l,c,d,new ce)),r&&(u.uv1=Ii.getInterpolatedAttribute(r,o,l,c,d,new ce)),a&&(u.normal=Ii.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};Ii.getNormal(Mo,To,Eo,h.normal),u.face=h,u.barycoord=d}return u}var Qo=class extends pn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Qt,u=Qt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=new gs,s0=new ce(.5,.5),Co=new D,$i=class{constructor(e=new In,t=new In,i=new In,s=new In,r=new In,a=new In){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,p-g,R-x).normalize(),s[1].setComponents(c+a,f+u,p+g,R+x).normalize(),s[2].setComponents(c+o,f+d,p+_,R+T).normalize(),s[3].setComponents(c-o,f-d,p-_,R-T).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,f-h,p-m,R-S).normalize();else if(s[4].setComponents(c-l,f-h,p-m,R-S).normalize(),t===qn)s[5].setComponents(c+l,f+h,p+m,R+S).normalize();else if(t===Qs)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=s0.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new wt,el=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var or=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new wt,xu=new ar,Po=new gs,Io=new D,oa=class extends en{constructor(e=new Yt,t=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Ch.copy(s).invert(),xu.copy(e.ray).applyMatrix4(Ch);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=c.getX(g);Io.fromBufferAttribute(d,m),Ph(Io,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)Io.fromBufferAttribute(d,g),Ph(Io,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ph(n,e,t,i,s,r,a){let o=xu.distanceSqToPoint(n);if(o<t){let l=new D;xu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var la=class extends pn{constructor(e=[],t=Ss,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kn=class extends pn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends pn{constructor(e,t,i=ci,s,r,a,o=Qt,l=Qt,c,u=Li,d=1){if(u!==Li&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends Fi{constructor(e,t=ci,i=Ss,s,r,a=Qt,o=Qt,l,c=Li){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function g(_,m,p,x,T,S,R,E,y,M,L){let A=S/y,I=R/M,U=S/2,H=R/2,P=E/2,B=y+1,V=M+1,k=0,ie=0,W=new D;for(let $=0;$<V;$++){let K=$*I-H;for(let Re=0;Re<B;Re++){let Ne=Re*A-U;W[_]=Ne*x,W[m]=K*T,W[p]=P,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=E>0?1:-1,u.push(W.x,W.y,W.z),d.push(Re/y),d.push(1-$/M),k+=1}}for(let $=0;$<M;$++)for(let K=0;K<y;K++){let Re=h+K+B*$,Ne=h+K+B*($+1),q=h+(K+1)+B*($+1),oe=h+(K+1)+B*$;l.push(Re,Ne,oe),l.push(Ne,q,oe),ie+=6}o.addGroup(f,ie,L),f+=ie,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},da=class n extends Yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=i*2+r,_=s+1,m=new D,p=new D;for(let x=0;x<=g;x++){let T=0,S=0,R=0,E=0;if(x<=i){let L=x/i,A=L*Math.PI/2;S=-u-e*Math.cos(A),R=e*Math.sin(A),E=-e*Math.cos(A),T=L*d}else if(x<=i+r){let L=(x-i)/r;S=-u+L*t,R=e,E=0,T=d+L*h}else{let L=(x-i-r)/i,A=L*Math.PI/2;S=u+e*Math.sin(A),R=e*Math.cos(A),E=e*Math.sin(A),T=d+h+L*d}let y=Math.max(0,Math.min(1,T/f)),M=0;x===0?M=.5/s:x===g&&(M=-.5/s);for(let L=0;L<=s;L++){let A=L/s,I=A*Math.PI*2,U=Math.sin(I),H=Math.cos(I);p.x=-R*H,p.y=S,p.z=R*U,o.push(p.x,p.y,p.z),m.set(-R*H,E,R*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,y)}if(x>0){let L=(x-1)*_;for(let A=0;A<s;A++){let I=L+A,U=L+A+1,H=x*_+A,P=x*_+A+1;a.push(I,U,H),a.push(U,P,H)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ha=class n extends Yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,u=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=i/2,p=0;x(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2));function x(){let S=new D,R=new D,E=0,y=(t-e)/i;for(let M=0;M<=r;M++){let L=[],A=M/r,I=A*(t-e)+e;for(let U=0;U<=s;U++){let H=U/s,P=H*l+o,B=Math.sin(P),V=Math.cos(P);R.x=I*B,R.y=-A*i+m,R.z=I*V,d.push(R.x,R.y,R.z),S.set(B,y,V).normalize(),h.push(S.x,S.y,S.z),f.push(H,1-A),L.push(g++)}_.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let A=_[L][M],I=_[L+1][M],U=_[L+1][M+1],H=_[L][M+1];(e>0||L!==0)&&(u.push(A,I,H),E+=3),(t>0||L!==r-1)&&(u.push(I,U,H),E+=3)}c.addGroup(p,E,0),p+=E}function T(S){let R=g,E=new ce,y=new D,M=0,L=S===!0?e:t,A=S===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let P=U/s*l+o,B=Math.cos(P),V=Math.sin(P);y.x=L*V,y.y=m*A,y.z=L*B,d.push(y.x,y.y,y.z),h.push(0,A,0),E.x=B*.5+.5,E.y=V*.5*A+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let H=R+U,P=I+U;S===!0?u.push(P,P+1,H):u.push(P+1,P,H),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new wt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends lr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function id(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ih=new D,Dh=new D,du=new id,hu=new id,fu=new id,nl=class extends Bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Dh.subVectors(s[0],s[1]).add(s[0]),c=Dh);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ih.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),du.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,_,m),hu.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,_,m),fu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(du.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),hu.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),fu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(du.calc(l),hu.calc(l),fu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function r0(n,e){let t=1-n;return t*t*e}function a0(n,e){return 2*(1-n)*n*e}function o0(n,e){return n*n*e}function Jr(n,e,t,i){return r0(n,e)+a0(n,t)+o0(n,i)}function l0(n,e){let t=1-n;return t*t*t*e}function c0(n,e){let t=1-n;return 3*t*t*n*e}function u0(n,e){return 3*(1-n)*n*n*e}function d0(n,e){return n*n*n*e}function $r(n,e,t,i,s){return l0(n,e)+c0(n,t)+u0(n,i)+d0(n,s)}var fa=class extends Bn{constructor(e=new ce,t=new ce,i=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($r(e,s.x,r.x,a.x,o.x),$r(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends Bn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set($r(e,s.x,r.x,a.x,o.x),$r(e,s.y,r.y,a.y,o.y),$r(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends Bn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Bn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Bn{constructor(e=new ce,t=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ce){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends Bn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y),Jr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Lh(o,l.x,c.x,u.x,d.x),Lh(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},_u=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:nl,CubicBezierCurve:fa,CubicBezierCurve3:il,EllipseCurve:lr,LineCurve:pa,LineCurve3:sl,QuadraticBezierCurve:ma,QuadraticBezierCurve3:rl,SplineCurve:ga}),al=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _u[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new _u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ys=class extends al{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new pa(this.currentPoint.clone(),new ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ma(this.currentPoint.clone(),new ce(e,t),new ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new fa(this.currentPoint.clone(),new ce(e,t),new ce(i,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ga(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new lr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cr=class extends ys{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ys().fromJSON(s))}return this}};function h0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Df(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=y0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return ya(r,a,t,o,l,c,0),a}function Df(n,e,t,i,s){let r;if(s===A0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Nh(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Nh(a/i|0,n[a],n[a+1],r);return r&&ur(r,r.next)&&(xa(r),r=r.next),r}function vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ur(t,t.next)||Ut(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ya(n,e,t,i,s,r,a){if(!n)return;!a&&r&&S0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?p0(n,i,s,r):f0(n)){e.push(l.i,n.i,c.i),xa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=m0(vs(n),e),ya(n,e,t,i,s,r,2)):a===2&&g0(n,e,t,i,s,r):ya(vs(n),e,t,i,s,r,1);break}}}function f0(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&qr(s,o,r,l,a,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),_=Math.max(o,l,c),m=Math.max(u,d,h),p=bu(f,g,e,t,i),x=bu(_,m,e,t,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=p&&S&&S.z<=x;){if(T.x>=f&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&qr(o,u,l,d,c,h,T.x,T.y)&&Ut(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&qr(o,u,l,d,c,h,S.x,S.y)&&Ut(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&qr(o,u,l,d,c,h,T.x,T.y)&&Ut(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&qr(o,u,l,d,c,h,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function m0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ur(i,s)&&Nf(i,t,t.next,s)&&va(i,s)&&va(s,i)&&(e.push(i.i,t.i,s.i),xa(t),xa(t.next),t=n=s),t=t.next}while(t!==n);return vs(t)}function g0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&E0(a,o)){let l=Ff(a,o);a=vs(a,a.next),l=vs(l,l.next),ya(a,e,t,i,s,r,0),ya(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function y0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Df(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(T0(c))}s.sort(v0);for(let r=0;r<s.length;r++)t=x0(s[r],t);return t}function v0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function x0(n,e){let t=_0(n,e);if(!t)return e;let i=Ff(t,n);return vs(i,i.next),vs(t,t.next)}function _0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ur(n,t))return t;do{if(ur(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Lf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);va(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&b0(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function b0(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function S0(n,e,t,i){let s=n;do s.z===0&&(s.z=bu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function bu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function T0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Lf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function qr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Lf(n,e,t,i,s,r,a,o)}function E0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!w0(n,e)&&(va(n,e)&&va(e,n)&&R0(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||ur(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ur(n,e){return n.x===e.x&&n.y===e.y}function Nf(n,e,t,i){let s=Lo(Ut(n,e,t)),r=Lo(Ut(n,e,i)),a=Lo(Ut(t,i,n)),o=Lo(Ut(t,i,e));return!!(s!==r&&a!==o||s===0&&Do(n,t,e)||r===0&&Do(n,i,e)||a===0&&Do(t,n,i)||o===0&&Do(t,e,i))}function Do(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Lo(n){return n>0?1:n<0?-1:0}function w0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function va(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function R0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ff(n,e){let t=Su(n.i,n.x,n.y),i=Su(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Nh(n,e,t,i){let s=Su(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Su(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Mu=class{static triangulate(e,t,i=2){return h0(e,t,i)}},ps=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Fh(e),Uh(i,e);let a=e.length;t.forEach(Fh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Uh(i,t[l]);let o=Mu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Uh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _a=class n extends Yt{constructor(e=new cr([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:C0,T,S=!1,R,E,y,M;if(p){T=p.getSpacedPoints(u),S=!0,h=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(u,ee),E=new D,y=new D,M=new D}h||(m=0,f=0,g=0,_=0);let L=o.extractPoints(c),A=L.shape,I=L.holes;if(!ps.isClockWise(A)){A=A.reverse();for(let ee=0,de=I.length;ee<de;ee++){let le=I[ee];ps.isClockWise(le)&&(I[ee]=le.reverse())}}function H(ee){let le=10000000000000001e-36,be=ee[0];for(let ve=1;ve<=ee.length;ve++){let Ve=ve%ee.length,Ae=ee[Ve],Ye=Ae.x-be.x,ct=Ae.y-be.y,nt=Ye*Ye+ct*ct,N=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(be.x),Math.abs(be.y)),yt=le*N*N;if(nt<=yt){ee.splice(Ve,1),ve--;continue}be=Ae}}H(A),I.forEach(H);let P=I.length,B=A;for(let ee=0;ee<P;ee++){let de=I[ee];A=A.concat(de)}function V(ee,de,le){return de||Je("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,le)}let k=A.length;function ie(ee,de,le){let be,ve,Ve,Ae=ee.x-de.x,Ye=ee.y-de.y,ct=le.x-ee.x,nt=le.y-ee.y,N=Ae*Ae+Ye*Ye,yt=Ae*nt-Ye*ct;if(Math.abs(yt)>Number.EPSILON){let it=Math.sqrt(N),ht=Math.sqrt(ct*ct+nt*nt),xe=de.x-Ye/it,vt=de.y+Ae/it,De=le.x-nt/ht,Ze=le.y+ct/ht,w=((De-xe)*nt-(Ze-vt)*ct)/(Ae*nt-Ye*ct);be=xe+Ae*w-ee.x,ve=vt+Ye*w-ee.y;let v=be*be+ve*ve;if(v<=2)return new ce(be,ve);Ve=Math.sqrt(v/2)}else{let it=!1;Ae>Number.EPSILON?ct>Number.EPSILON&&(it=!0):Ae<-Number.EPSILON?ct<-Number.EPSILON&&(it=!0):Math.sign(Ye)===Math.sign(nt)&&(it=!0),it?(be=-Ye,ve=Ae,Ve=Math.sqrt(N)):(be=Ae,ve=Ye,Ve=Math.sqrt(N/2))}return new ce(be/Ve,ve/Ve)}let W=[];for(let ee=0,de=B.length,le=de-1,be=ee+1;ee<de;ee++,le++,be++)le===de&&(le=0),be===de&&(be=0),W[ee]=ie(B[ee],B[le],B[be]);let $=[],K,Re=W.concat();for(let ee=0,de=P;ee<de;ee++){let le=I[ee];K=[];for(let be=0,ve=le.length,Ve=ve-1,Ae=be+1;be<ve;be++,Ve++,Ae++)Ve===ve&&(Ve=0),Ae===ve&&(Ae=0),K[be]=ie(le[be],le[Ve],le[Ae]);$.push(K),Re=Re.concat(K)}let Ne;if(m===0)Ne=ps.triangulateShape(B,I);else{let ee=[],de=[];for(let le=0;le<m;le++){let be=le/m,ve=f*Math.cos(be*Math.PI/2),Ve=g*Math.sin(be*Math.PI/2)+_;for(let Ae=0,Ye=B.length;Ae<Ye;Ae++){let ct=V(B[Ae],W[Ae],Ve);Ie(ct.x,ct.y,-ve),be===0&&ee.push(ct)}for(let Ae=0,Ye=P;Ae<Ye;Ae++){let ct=I[Ae];K=$[Ae];let nt=[];for(let N=0,yt=ct.length;N<yt;N++){let it=V(ct[N],K[N],Ve);Ie(it.x,it.y,-ve),be===0&&nt.push(it)}be===0&&de.push(nt)}}Ne=ps.triangulateShape(ee,de)}let q=Ne.length,oe=g+_;for(let ee=0;ee<k;ee++){let de=h?V(A[ee],Re[ee],oe):A[ee];S?(y.copy(R.normals[0]).multiplyScalar(de.x),E.copy(R.binormals[0]).multiplyScalar(de.y),M.copy(T[0]).add(y).add(E),Ie(M.x,M.y,M.z)):Ie(de.x,de.y,0)}for(let ee=1;ee<=u;ee++)for(let de=0;de<k;de++){let le=h?V(A[de],Re[de],oe):A[de];S?(y.copy(R.normals[ee]).multiplyScalar(le.x),E.copy(R.binormals[ee]).multiplyScalar(le.y),M.copy(T[ee]).add(y).add(E),Ie(M.x,M.y,M.z)):Ie(le.x,le.y,d/u*ee)}for(let ee=m-1;ee>=0;ee--){let de=ee/m,le=f*Math.cos(de*Math.PI/2),be=g*Math.sin(de*Math.PI/2)+_;for(let ve=0,Ve=B.length;ve<Ve;ve++){let Ae=V(B[ve],W[ve],be);Ie(Ae.x,Ae.y,d+le)}for(let ve=0,Ve=I.length;ve<Ve;ve++){let Ae=I[ve];K=$[ve];for(let Ye=0,ct=Ae.length;Ye<ct;Ye++){let nt=V(Ae[Ye],K[Ye],be);S?Ie(nt.x,nt.y+T[u-1].y,T[u-1].x+le):Ie(nt.x,nt.y,d+le)}}}we(),Pe();function we(){let ee=s.length/3;if(h){let de=0,le=k*de;for(let be=0;be<q;be++){let ve=Ne[be];Et(ve[2]+le,ve[1]+le,ve[0]+le)}de=u+m*2,le=k*de;for(let be=0;be<q;be++){let ve=Ne[be];Et(ve[0]+le,ve[1]+le,ve[2]+le)}}else{for(let de=0;de<q;de++){let le=Ne[de];Et(le[2],le[1],le[0])}for(let de=0;de<q;de++){let le=Ne[de];Et(le[0]+k*u,le[1]+k*u,le[2]+k*u)}}i.addGroup(ee,s.length/3-ee,0)}function Pe(){let ee=s.length/3,de=0;me(B,de),de+=B.length;for(let le=0,be=I.length;le<be;le++){let ve=I[le];me(ve,de),de+=ve.length}i.addGroup(ee,s.length/3-ee,1)}function me(ee,de){let le=ee.length;for(;--le>=0;){let be=le,ve=le-1;ve<0&&(ve=ee.length-1);for(let Ve=0,Ae=u+m*2;Ve<Ae;Ve++){let Ye=k*Ve,ct=k*(Ve+1),nt=de+be+Ye,N=de+ve+Ye,yt=de+ve+ct,it=de+be+ct;ke(nt,N,yt,it)}}}function Ie(ee,de,le){l.push(ee),l.push(de),l.push(le)}function Et(ee,de,le){Xe(ee),Xe(de),Xe(le);let be=s.length/3,ve=x.generateTopUV(i,s,be-3,be-2,be-1);qe(ve[0]),qe(ve[1]),qe(ve[2])}function ke(ee,de,le,be){Xe(ee),Xe(de),Xe(be),Xe(de),Xe(le),Xe(be);let ve=s.length/3,Ve=x.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);qe(Ve[0]),qe(Ve[1]),qe(Ve[3]),qe(Ve[1]),qe(Ve[2]),qe(Ve[3])}function Xe(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function qe(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return P0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _u[s.type]().fromJSON(s)),new n(i,e.options)}},C0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(h,1-g),new ce(_,1-p)]:[new ce(o,1-l),new ce(u,1-d),new ce(f,1-g),new ce(m,1-p)]}};function P0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ba=class n extends Yt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new D,h=new ce,f=new D,g=new D,_=new D,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=t;x++){let T=i+x*u*s,S=Math.sin(T),R=Math.cos(T);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*S,d.y=e[E].y,d.z=e[E].x*R,a.push(d.x,d.y,d.z),h.x=x/t,h.y=E/(e.length-1),o.push(h.x,h.y);let y=l[3*E+0]*S,M=l[3*E+1],L=l[3*E+0]*R;c.push(y,M,L)}}for(let x=0;x<t;x++)for(let T=0;T<e.length-1;T++){let S=T+x*e.length,R=S,E=S+e.length,y=S+e.length+1,M=S+1;r.push(R,E,M),r.push(y,M,E)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ji=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let x=p*h-a;for(let T=0;T<c;T++){let S=T*d-r;g.push(S,-x,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let T=x+c*p,S=x+c*(p+1),R=x+1+c*(p+1),E=x+1+c*p;f.push(T,S,E),f.push(S,R,E)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nt=class n extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new D,h=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let x=[],T=p/i,S=a+T*o,R=e*Math.cos(S),E=Math.sqrt(e*e-R*R),y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let L=M/t,A=s+L*r;d.x=-E*Math.cos(A),d.y=R,d.z=E*Math.sin(A),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(L+y,1-T),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let T=u[p][x+1],S=u[p][x],R=u[p+1][x],E=u[p+1][x+1];(p!==0||a>0)&&f.push(T,S,E),(p!==i-1||l<Math.PI)&&f.push(S,R,E)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dr=class n extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new D,f=new D,g=new D;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(p,x,S),l.push(x,T,S)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ts(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Oh(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=Ts(n[t]);for(let s in i)e[s]=i[s]}return e}function Oh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function I0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Uf={clone:Ts,merge:mn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dt=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ll=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function No(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ki=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends Ki{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=e,o=2*t-i;break;case vu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:a=e,l=2*i-t;break;case vu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,x=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,T=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+x*a[c+R]+T*a[l+R]+S*a[d+R];return r}},dl=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},hl=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends Ki{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*h+g*2,x=d[p],T=d[p+1],S=e*h+g*2,R=u[S],E=u[S+1],y=F0(i,t,x,R,s);r[g]=Of(y,_,T,E,m)}return r}};function Of(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function N0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function F0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Of(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=N0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),No(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case Oo:t=this.InterpolantFactoryMethodSmooth;break;case mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;No(this.settings)&&(kh(this.settings.inTangents,e),kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;No(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Em(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Bh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Zo;var Qi=class extends Hn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=jr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="number";var gl=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Hn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=jr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};yl.prototype.ValueTypeName="vector";var Bo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Hh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Hh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Hh(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new vl,hr=class{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,xl=class extends hr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Zs.get(a);d===void 0&&(d=[],Zs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=er("img");function l(){u(),t&&t(this);let d=Zs.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Bo.remove(`image:${e}`);let h=Zs.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ta=class extends hr{constructor(e){super(e)}load(e,t,i,s){let r=new pn,a=new xl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ea=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fr=class extends Ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pu=new wt,zh=new D,Gh=new D,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(pu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new D,Uo=new Yn,mi=new D,wa=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Uo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Uo,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fo,Uo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Uo,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new D,Vh=new ce,Wh=new ce,Sn=class extends wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Wh),t.subVectors(Wh,Vh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ra=class extends wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tu=class extends _l{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,$s=1,pr=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Js,$s,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Js,$s,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Js,$s,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Js,$s,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Js,$s,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Js,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bl=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rd="\\[\\]\\.:\\/",U0=new RegExp("["+rd+"]","g"),ad="[^"+rd+"]",O0="[^"+rd.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",ad),B0=/(WCOD+)?/.source.replace("WCOD",O0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),G0=new RegExp("^"+k0+B0+H0+z0+"$"),V0=["material","materials","bones","map"],Eu=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(e){let t=G0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);V0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Eu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qb=new Float32Array(1);var Xh=new wt,Aa=class{constructor(e,t,i=0,s=1/0){this.ray=new ar(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(e,t=!0,i=[]){return wu(e,this,i,t),i.sort(qh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)wu(e[s],this,i,t);return i.sort(qh),i}};function qh(n,e){return n.distance-e.distance}function wu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)wu(r[a],e,t,!0)}}var hd=class hd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};hd.prototype.isMatrix2=!0;var Ru=hd;function od(n,e,t,i){let s=W0(i);switch(t){case Xu:return n*e;case Yu:return n*e/s.components*s.byteLength;case Cl:return n*e/s.components*s.byteLength;case ts:return n*e*2/s.components*s.byteLength;case Pl:return n*e*2/s.components*s.byteLength;case qu:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case Il:return n*e*4/s.components*s.byteLength;case Ia:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case La:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Fl:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case Nl:return Math.max(n,8)*Math.max(e,8)/2;case Ul:case Ol:case Bl:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:case Fa:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ua:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W0(n){switch(n){case Ln:case zu:return{byteLength:1,components:1};case xr:case Gu:case di:return{byteLength:2,components:1};case Rl:case Al:return{byteLength:2,components:4};case ci:case wl:case ui:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ap(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function q0(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Wg=`uniform sampler2D dfgLUT;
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
}`,Xg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ny=`#if defined( USE_POINTS_UV )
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
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,my=`#ifdef USE_NORMALMAP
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
#endif`,gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,by=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iy=`float getShadowMask() {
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
}`,Dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Oy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yy=`uniform sampler2D t2D;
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform float backgroundBlurriness;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`#include <common>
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
}`,Qy=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,dv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,xv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Y0,alphahash_pars_fragment:Z0,alphamap_fragment:J0,alphamap_pars_fragment:$0,alphatest_fragment:j0,alphatest_pars_fragment:K0,aomap_fragment:Q0,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:ag,bumpmap_pars_fragment:og,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:dg,color_fragment:hg,color_pars_fragment:fg,color_pars_vertex:pg,color_vertex:mg,common:gg,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:xg,emissivemap_fragment:_g,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Mg,envmap_fragment:Tg,envmap_common_pars_fragment:Eg,envmap_pars_fragment:wg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:kg,envmap_vertex:Ag,fog_vertex:Cg,fog_pars_vertex:Pg,fog_fragment:Ig,fog_pars_fragment:Dg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Og,lights_toon_fragment:Bg,lights_toon_pars_fragment:Hg,lights_phong_fragment:zg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:qg,lights_fragment_end:Yg,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Kg,map_fragment:Qg,map_pars_fragment:ey,map_particle_fragment:ty,map_particle_pars_fragment:ny,metalnessmap_fragment:iy,metalnessmap_pars_fragment:sy,morphinstance_vertex:ry,morphcolor_vertex:ay,morphnormal_vertex:oy,morphtarget_pars_vertex:ly,morphtarget_vertex:cy,normal_fragment_begin:uy,normal_fragment_maps:dy,normal_pars_fragment:hy,normal_pars_vertex:fy,normal_vertex:py,normalmap_pars_fragment:my,clearcoat_normal_fragment_begin:gy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:vy,iridescence_pars_fragment:xy,opaque_fragment:_y,packing:by,premultiplied_alpha_fragment:Sy,project_vertex:My,dithering_fragment:Ty,dithering_pars_fragment:Ey,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Cy,shadowmap_vertex:Py,shadowmask_pars_fragment:Iy,skinbase_vertex:Dy,skinning_pars_vertex:Ly,skinning_vertex:Ny,skinnormal_vertex:Fy,specularmap_fragment:Uy,specularmap_pars_fragment:Oy,tonemapping_fragment:ky,tonemapping_pars_fragment:By,transmission_fragment:Hy,transmission_pars_fragment:zy,uv_pars_fragment:Gy,uv_pars_vertex:Vy,uv_vertex:Wy,worldpos_vertex:Xy,background_vert:qy,background_frag:Yy,backgroundCube_vert:Zy,backgroundCube_frag:Jy,cube_vert:$y,cube_frag:jy,depth_vert:Ky,depth_frag:Qy,distance_vert:ev,distance_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:av,meshbasic_frag:ov,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:uv,meshmatcap_frag:dv,meshnormal_vert:hv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:yv,meshtoon_vert:vv,meshtoon_frag:xv,points_vert:_v,points_frag:bv,shadow_vert:Sv,shadow_frag:Mv,sprite_vert:Tv,sprite_frag:Ev},Te={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Mi={basic:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:mn([Te.points,Te.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:mn([Te.common,Te.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:mn([Te.sprite,Te.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:mn([Te.common,Te.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:mn([Te.lights,Te.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Mi.physical={uniforms:mn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var uc={r:0,b:0,g:0},wv=new wt,op=new Ke;op.set(-1,0,0,0,1,0,0,0,1);function Rv(n,e,t,i,s,r){let a=new ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){let S=x.backgroundBlurriness>0;T=e.get(T,S)}return T}function g(x){let T=!1,S=f(x);S===null?m(a,o):S&&S.isColor&&(m(S,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,T){let S=f(T);S&&S.isCubeTexture?(c===void 0&&(c=new Ge(new Ui(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Ts(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=mt.getTransfer(S.colorSpace)!==Tt,(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ge(new ji(2,2),new xi({name:"BackgroundMaterial",uniforms:Ts(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=mt.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,T){x.getRGB(uc,sd(n)),t.buffers.color.setClear(uc.r,uc.g,uc.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:_,dispose:p}}function Av(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,U,H,P,B){let V=!1,k=d(I,P,H,U);r!==k&&(r=k,c(r.object)),V=f(I,P,H,B),V&&g(I,P,H,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(I,U,H,P),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,U,H,P){let B=P.wireframe===!0,V=i[U.id];V===void 0&&(V={},i[U.id]=V);let k=I.isInstancedMesh===!0?I.id:0,ie=V[k];ie===void 0&&(ie={},V[k]=ie);let W=ie[H.id];W===void 0&&(W={},ie[H.id]=W);let $=W[B];return $===void 0&&($=h(l()),W[B]=$),$}function h(I){let U=[],H=[],P=[];for(let B=0;B<t;B++)U[B]=0,H[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,U,H,P){let B=r.attributes,V=U.attributes,k=0,ie=H.getAttributes();for(let W in ie)if(ie[W].location>=0){let K=B[W],Re=V[W];if(Re===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Re=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Re=I.instanceColor)),K===void 0||K.attribute!==Re||Re&&K.data!==Re.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function g(I,U,H,P){let B={},V=U.attributes,k=0,ie=H.getAttributes();for(let W in ie)if(ie[W].location>=0){let K=V[W];K===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let Re={};Re.attribute=K,K&&K.data&&(Re.data=K.data),B[W]=Re,k++}r.attributes=B,r.attributesNum=k,r.index=P}function _(){let I=r.newAttributes;for(let U=0,H=I.length;U<H;U++)I[U]=0}function m(I){p(I,0)}function p(I,U){let H=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;H[I]=1,P[I]===0&&(n.enableVertexAttribArray(I),P[I]=1),B[I]!==U&&(n.vertexAttribDivisor(I,U),B[I]=U)}function x(){let I=r.newAttributes,U=r.enabledAttributes;for(let H=0,P=U.length;H<P;H++)U[H]!==I[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function T(I,U,H,P,B,V,k){k===!0?n.vertexAttribIPointer(I,U,H,B,V):n.vertexAttribPointer(I,U,H,P,B,V)}function S(I,U,H,P){_();let B=P.attributes,V=H.getAttributes(),k=U.defaultAttributeValues;for(let ie in V){let W=V[ie];if(W.location>=0){let $=B[ie];if($===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let K=$.normalized,Re=$.itemSize,Ne=e.get($);if(Ne===void 0)continue;let q=Ne.buffer,oe=Ne.type,we=Ne.bytesPerElement,Pe=oe===n.INT||oe===n.UNSIGNED_INT||$.gpuType===wl;if($.isInterleavedBufferAttribute){let me=$.data,Ie=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Et=$.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ke=0;ke<W.locationSize;ke++)p(W.location+ke,me.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ke=0;ke<W.locationSize;ke++)m(W.location+ke);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ke=0;ke<W.locationSize;ke++)T(W.location+ke,Re/W.locationSize,oe,K,Ie*we,(Et+Re/W.locationSize*ke)*we,Pe)}else{if($.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)p(W.location+me,$.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<W.locationSize;me++)m(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,q);for(let me=0;me<W.locationSize;me++)T(W.location+me,Re/W.locationSize,oe,K,Re*we,Re/W.locationSize*me*we,Pe)}}else if(k!==void 0){let K=k[ie];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}x()}function R(){L();for(let I in i){let U=i[I];for(let H in U){let P=U[H];for(let B in P){let V=P[B];for(let k in V)u(V[k].object),delete V[k];delete P[B]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let H in U){let P=U[H];for(let B in P){let V=P[B];for(let k in V)u(V[k].object),delete V[k];delete P[B]}}delete i[I.id]}function y(I){for(let U in i){let H=i[U];for(let P in H){let B=H[P];if(B[I.id]===void 0)continue;let V=B[I.id];for(let k in V)u(V[k].object),delete V[k];delete B[I.id]}}}function M(I){for(let U in i){let H=i[U],P=I.isInstancedMesh===!0?I.id:0,B=H[P];if(B!==void 0){for(let V in B){let k=B[V];for(let ie in k)u(k[ie].object),delete k[ie];delete B[V]}delete H[P],Object.keys(H).length===0&&delete i[U]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function Cv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==hi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Ln&&y!==ui&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:E}}function Iv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new In,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:i,T=x*4,S=p.clippingState||null;l.value=S,S=u(g,h,T,f);for(let R=0;R!==T;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,S=f;T!==_;++T,S+=4)a.copy(d[T]).applyMatrix4(x,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ba=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:_s});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Tn),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Bf=256,Dv=3,Lv=20,lp=256,cp=16,Nv=3,Fv=new D,Uv=new ze,Ha=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new Ge(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Fv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Uv));let m=new pr(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,ed(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===vr?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Hf(e,!1,!1),i=Math.log2(e)-Dv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ss||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ov(),this._integrationMaterial=kv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Nv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Hf(n,e,t){return new Ba(n,{minFilter:Oi,generateMipmaps:e,type:di,colorSpace:Kr,depthBuffer:t})}function za(n,e,t){return new xi({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:rn,blending:_s,depthTest:!1,depthWrite:!1})}function Ov(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function kv(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function Bv(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lv}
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
	`)}function zf(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gf(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ml||f===Tl)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Ba(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Ml||f===Tl,_=f===Ss||f===vr;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Ha(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Ha(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Ml?h.mapping=Ss:f===Tl&&(h.mapping=vr),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function zv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ms("WebGLRenderer: "+i+" extension not supported."),s}}}function Gv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?ra:sa,S=new T(Math.ceil(x/3)*6,1),R=S.array;if(_!==null){let y=_.array;p=_.version;for(let M=0,L=0;M<x;M+=3){let A=y[M+0],I=y[M+1],U=y[M+2];R[L++]=A,R[L++]=I,R[L++]=I,R[L++]=U,R[L++]=U,R[L++]=A}}else{p=m.version;for(let y=0,M=0;y<x;y+=3){let L=y+0,A=y+1,I=y+2;R[M++]=L,R[M++]=A,R[M++]=A,R[M++]=I,R[M++]=I,R[M++]=L}}S.version=p;let E=r.get(g);E&&e.remove(E),r.set(g,S)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Vv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Wv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,e,t){let i=new WeakMap,s=new Lt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*R*4*d),y=new ta(E,S,R,d);y.type=ui,y.needsUpdate=!0;let M=T*4;for(let A=0;A<d;A++){let I=m[A],U=p[A],H=x[A],P=S*R*4*A;for(let B=0;B<I.count;B++){let V=B*M;f===!0&&(s.fromBufferAttribute(I,B),E[P+V+0]=s.x,E[P+V+1]=s.y,E[P+V+2]=s.z,E[P+V+3]=0),g===!0&&(s.fromBufferAttribute(U,B),E[P+V+4]=s.x,E[P+V+5]=s.y,E[P+V+6]=s.z,E[P+V+7]=0),_===!0&&(s.fromBufferAttribute(H,B),E[P+V+8]=s.x,E[P+V+9]=s.y,E[P+V+10]=s.z,E[P+V+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:y,size:new ce(S,R)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function qv(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Yv={[Nu]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[yr]:"ACES_FILMIC_TONE_MAPPING",[ku]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function Zv(n,e,t,i,s,r){let a=new On(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Yt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ge(u,d),f=new Ra(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,x=null,T=[],S=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let y=0;y<T.length;y++){let M=T[y];M.setSize&&M.setSize(R,E)}},this.setEffects=function(R){T=R,S=T.length>0&&T[0].isRenderPass===!0;let E=a.width,y=a.height;T.length>0&&o===null&&(o=new On(E,y,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new On(E,y,{type:di,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&T.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Fi(E,y),r===!0&&(c.format=ki,c.type=Ms)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<T.length;L++){let A=T[L];A.setSize&&A.setSize(E,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(R,E){if(m||R.toneMapping===bi&&T.length===0)return!1;if(x=E,E!==null){let y=E.width,M=E.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return S===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=bi,!0},this.hasRenderPass=function(){return S},this.end=function(R,E){R.toneMapping=p,m=!0;let y=a,M=o;for(let L=0;L<T.length;L++){let A=T[L];A.enabled!==!1&&(A.render(R,M,y,E),A.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,d.defines={},mt.getTransfer(g)===Tt&&(d.defines.SRGB_TRANSFER="");let L=Yv[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(x),R.render(h,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var up=new pn,dp=new Fi(1,1),hp=new ca(1),fp=new ta,pp=new jo,mp=new la,Vf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fc(n,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),Jt(t,i)}}function ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;qf.set(i),n.uniformMatrix3fv(this.addr,!1,qf),Jt(t,i)}}function tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;Xf.set(i),n.uniformMatrix4fv(this.addr,!1,Xf),Jt(t,i)}}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function pc(n){return n.version===0&&(n.compareFunction=$u,n.needsUpdate=!0),n}function ux(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pc(dp):r=up,t.setTexture2D(e||r,s)}function dx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pp,s)}function hx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pc(hp):r=mp,t.setTextureCube(e||r,s)}function fx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fp,s)}function px(n){switch(n){case 5126:return Jv;case 35664:return $v;case 35665:return jv;case 35666:return Kv;case 35674:return Qv;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return fx}}function mx(n,e){n.uniform1fv(this.addr,e)}function gx(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function yx(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function vx(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function xx(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _x(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bx(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Sx(n,e){n.uniform1iv(this.addr,e)}function Mx(n,e){n.uniform2iv(this.addr,e)}function Tx(n,e){n.uniform3iv(this.addr,e)}function Ex(n,e){n.uniform4iv(this.addr,e)}function wx(n,e){n.uniform1uiv(this.addr,e)}function Rx(n,e){n.uniform2uiv(this.addr,e)}function Ax(n,e){n.uniform3uiv(this.addr,e)}function Cx(n,e){n.uniform4uiv(this.addr,e)}function Px(n,e,t){let i=this.cache,s=e.length,r=fc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=pc(dp):a=up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ix(n,e,t){let i=this.cache,s=e.length,r=fc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pp,r[a])}function Dx(n,e,t){let i=this.cache,s=e.length,r=fc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pc(hp):a=mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Lx(n,e,t){let i=this.cache,s=e.length,r=fc(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fp,r[a])}function Nx(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return yx;case 35666:return vx;case 35674:return xx;case 35675:return _x;case 35676:return bx;case 5124:case 35670:return Sx;case 35667:case 35671:return Mx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return wx;case 36294:return Rx;case 36295:return Ax;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Lx}}var md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},gd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nx(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},fd=/(\w+)(\])?(\[|\.)?/g;function Zf(n,e){n.seq.push(e),n.map[e.id]=e}function Fx(n,e,t){let i=n.name,s=i.length;for(fd.lastIndex=0;;){let r=fd.exec(i),a=fd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zf(t,c===void 0?new md(o,n,e):new gd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new yd(o),Zf(t,d)),t=d}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Fx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ux=37297,Ox=0;function kx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var $f=new Ke;function Bx(n){mt._getMatrix($f,mt.workingColorSpace,n);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Qr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+kx(n.getShaderSource(e),o)}else return r}function Hx(n,e){let t=Bx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zx={[Nu]:"Linear",[Fu]:"Reinhard",[Uu]:"Cineon",[yr]:"ACESFilmic",[ku]:"AgX",[Bu]:"Neutral",[Ou]:"Custom"};function Gx(n,e){let t=zx[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new D;function Vx(){mt.getLuminanceCoefficients(dc);let n=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Xx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ka(n){return n!==""}function Kf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(n){return n.replace(Yx,Zx)}function Zx(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vd(t)}var Jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(Jx,$x)}function $x(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var jx={[Ca]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Kx(n){return jx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qx={[vr]:"ENVMAP_MODE_REFRACTION"};function e_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t_={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function n_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":t_[n.combine]||"ENVMAP_BLENDING_NONE"}function i_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Kx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=e_(t),d=n_(t),h=Wx(t),f=Xx(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(_=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ot.tonemapping_pars_fragment:"",t.toneMapping!==bi?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),a=vd(a),a=Kf(a,t),a=Qf(a,t),o=vd(o),o=Kf(o,t),o=Qf(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+_+a,T=p+m+o,S=Jf(s,s.VERTEX_SHADER,x),R=Jf(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(R)||"",P=I.trim(),B=U.trim(),V=H.trim(),k=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,R);else{let W=jf(s,S,"vertex"),$=jf(s,R,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?We("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(ie=!1);ie&&(A.diagnostics={runnable:k,programLog:P,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(R),y=new _r(s,g),M=qx(s,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Ux)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ox++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=R,this}var s_=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _d(e),t.set(e,i)),i}},_d=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function r_(n){return n===ts||n===Fa||n===Ua}function a_(n,e,t,i,s,r){let a=new sr,o=new xd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,L,A,I,U){let H=A.fog,P=I.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||B,V),ie=h[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&We("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=$!==void 0?$.length:0,Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let Ne,q,oe,we;if(ie){let ge=Mi[ie];Ne=ge.vertexShader,q=ge.fragmentShader}else{Ne=y.vertexShader,q=y.fragmentShader;let ge=o.getVertexShaderStage(y),st=o.getFragmentShaderStage(y);o.update(y,ge,st),oe=ge.id,we=st.id}let Pe=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ie=I.isInstancedMesh===!0,Et=I.isBatchedMesh===!0,ke=!!y.map,Xe=!!y.matcap,qe=!!k,ee=qe&&k.isPMREMTexture===!0,de=!!y.aoMap,le=!!y.lightMap,be=!!y.bumpMap&&y.wireframe===!1,ve=!!y.normalMap,Ve=!!y.displacementMap,Ae=!!y.emissiveMap,Ye=!!y.metalnessMap,ct=!!y.roughnessMap,nt=y.anisotropy>0,N=y.clearcoat>0,yt=y.diffuseRoughness>0,it=y.dispersion>0,ht=y.retroreflectivity>0,xe=y.iridescence>0,vt=y.sheen>0,De=y.transmission>0,Ze=nt&&!!y.anisotropyMap,w=N&&!!y.clearcoatMap,v=N&&!!y.clearcoatNormalMap,O=N&&!!y.clearcoatRoughnessMap,te=yt&&!!y.diffuseRoughnessMap,Q=xe&&!!y.iridescenceMap,ue=xe&&!!y.iridescenceThicknessMap,he=vt&&!!y.sheenColorMap,Y=vt&&!!y.sheenRoughnessMap,j=!!y.specularMap,fe=!!y.specularColorMap,C=!!y.specularIntensityMap,J=De&&!!y.transmissionMap,Z=De&&!!y.thicknessMap,pe=!!y.gradientMap,re=!!y.alphaMap,ae=y.alphaTest>0,Be=!!y.alphaHash,je=!!y.extensions,se=bi;y.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ce=ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,et={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:q,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Et,batchingColor:Et&&I._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&I.instanceColor!==null,instancingMorph:Ie&&I.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:Xe,envMap:qe,envMapMode:qe&&k.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ce.length-1:null,envMapSize:ee?Ce[0].width:null,aoMap:de,lightMap:le,bumpMap:be,normalMap:ve,displacementMap:Ve,emissiveMap:Ae,normalMapObjectSpace:ve&&y.normalMapType===xf,normalMapTangentSpace:ve&&y.normalMapType===lc,packedNormalMap:ve&&y.normalMapType===lc&&r_(y.normalMap.format),metalnessMap:Ye,roughnessMap:ct,anisotropy:nt,anisotropyMap:Ze,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:yt,diffuseRoughnessMap:te,dispersion:it,retroreflection:ht,iridescence:xe,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:vt,sheenColorMap:he,sheenRoughnessMap:Y,specularMap:j,specularColorMap:fe,specularIntensityMap:C,transmission:De,transmissionMap:J,thicknessMap:Z,gradientMap:pe,opaque:y.transparent===!1&&y.blending===gr&&y.alphaToCoverage===!1,alphaMap:re,alphaTest:ae,alphaHash:Be,combine:y.combine,mapUv:ke&&f(y.map.channel),aoMapUv:de&&f(y.aoMap.channel),lightMapUv:le&&f(y.lightMap.channel),bumpMapUv:be&&f(y.bumpMap.channel),normalMapUv:ve&&f(y.normalMap.channel),displacementMapUv:Ve&&f(y.displacementMap.channel),emissiveMapUv:Ae&&f(y.emissiveMap.channel),metalnessMapUv:Ye&&f(y.metalnessMap.channel),roughnessMapUv:ct&&f(y.roughnessMap.channel),anisotropyMapUv:Ze&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:fe&&f(y.specularColorMap.channel),specularIntensityMapUv:C&&f(y.specularIntensityMap.channel),transmissionMapUv:J&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:re&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||nt),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(ke||re),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ae&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jn,flipSided:y.side===rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:je&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&y.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let M=h[y.type],L;if(M){let A=Mi[M];L=Uf.clone(A.uniforms)}else L=y.uniforms;return L}function T(y,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new i_(n,M,y,s),c.push(L),u.set(M,L)),L}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:E}}function o_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function l_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let x=n[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=m,x.group=p),e++,x}function l(h,f,g,_,m,p,x){x.reversedDepth===!0&&(m=-m);let T=o(h,f,g,_,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(h,f,g,_,m,p){let x=o(h,f,g,_,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||l_),i.length>1&&i.sort(f||np),s.length>1&&s.sort(f||np)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function c_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ip,n.set(i,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function u_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ze};break;case"SpotLight":t={position:new D,direction:new D,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function d_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var h_=0;function f_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p_(n){let e=new u_,t=d_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new wt,a=new wt;function o(c){let u=0,d=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,T=0,S=0,R=0,E=0,y=0,M=0,L=0,A=0;c.sort(f_);for(let U=0,H=c.length;U<H;U++){let P=c[U],B=P.color,V=P.intensity,k=P.distance,ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ts?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*V,d+=B.g*V,h+=B.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],V);A++}else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=ie;let Re=$.getViewportCount();for(let Ne=0;Ne<Re;Ne++)i.sunShadowMatrix[_+Ne]=$.getMatrix(Ne),i.sunShadowCascade[_+Ne]=$._cascadeData[Ne];_+=Re,g++}i.sun[f]=W,f++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=P.shadow.matrix,R++}i.directional[m]=W,m++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[x]=W;let $=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,$.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[x]=$.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=ie,y++}x++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=W,T++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,K=t.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=ie,i.pointShadowMatrix[p]=P.shadow.matrix,E++}i.point[p]=W,p++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[S]=W,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==T||I.hemiLength!==S||I.numSunShadows!==g||I.numDirectionalShadows!==R||I.numPointShadows!==E||I.numSpotShadows!==y||I.numSpotMaps!==M||I.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=T,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=x,I.rectAreaLength=T,I.hemiLength=S,I.numSunShadows=g,I.numDirectionalShadows=R,I.numPointShadows=E,I.numSpotShadows=y,I.numSpotMaps=M,I.numLightProbes=A,i.version=h_++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){let S=c[x];if(S.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let R=i.directional[h];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),h++}else if(S.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function sp(n){let e=new p_(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sp(n),e.set(s,[o])):r>=a.length?(o=new sp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`,v_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],x_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],rp=new wt,Oa=new D,pd=new D;function __(n,e,t){let i=new $i,s=new ce,r=new ce,a=new Lt,o=new ll,l=new cl,c={},u=t.maxTextureSize,d={[_i]:rn,[rn]:_i,[Jn]:Jn},h=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:g_,fragmentShader:y_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let p=this.type;this.render=function(E,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Jh&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let L=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(_s),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=p!==this.type;H&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=E.length;P<B;P++){let V=E[P],k=V.shadow;if(k===void 0){We("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ie=k.getFrameExtents();s.multiply(ie),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===mr){if(V.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new On(s.x,s.y,{format:ts,type:di,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Fi(s.x,s.y,ui),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=Li,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt}else V.isPointLight?(k.map=new Ba(s.x),k.map.depthTexture=new ca(s.x,ci)):(k.map=new On(s.x,s.y),k.map.depthTexture=new Fi(s.x,s.y,ci)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=Li,this.type===Ca?(k.map.depthTexture.compareFunction=W?Ju:Zu,k.map.depthTexture.minFilter=Tn,k.map.depthTexture.magFilter=Tn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,M);let K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Re=0;Re<$;Re++){let Ne=k.getCamera(Re);if(V.isPointLight){let q=k.camera,oe=k.matrix,we=V.distance||q.far;we!==q.far&&(q.far=we,q.updateProjectionMatrix()),Oa.setFromMatrixPosition(V.matrixWorld),q.position.copy(Oa),pd.copy(q.position),pd.add(v_[Re]),q.up.copy(x_[Re]),q.lookAt(pd),q.updateMatrixWorld(),oe.makeTranslation(-Oa.x,-Oa.y,-Oa.z),rp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(rp,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Re),n.clear();else{Re===0&&(n.setRenderTarget(k.map),n.clear());let q=k.getViewport(Re);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=k.getFrustum(Re),S(y,M,Ne,V,K,this.type)}k.isPointLightShadow!==!0&&this.type===mr&&x(k,M),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,A,I)};function x(E,y){let M=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new On(s.x,s.y,{format:ts,type:di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,M,h,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,M,f,_,null)}function T(E,y,M,L){let A=null,I=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,H=y.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let B=P[H];B===void 0&&(B=A.clone(),P[H]=B,y.addEventListener("dispose",R)),A=B}if(A.visible=y.visible,A.wireframe=y.wireframe,L===mr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=M}return A}function S(E,y,M,L,A,I){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===mr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=e.update(E),B=E.material;if(Array.isArray(B)){let V=P.groups;for(let k=0,ie=V.length;k<ie;k++){let W=V[k],$=B[W.materialIndex];if($&&$.visible){let K=T(E,$,L,I);E.onBeforeShadow(n,E,y,M,P,K,W),n.renderBufferDirect(M,null,P,K,E,W),E.onAfterShadow(n,E,y,M,P,K,W)}}}else if(B.visible){let V=T(E,B,L,I);E.onBeforeShadow(n,E,y,M,P,V,null),n.renderBufferDirect(M,null,P,V,E,null),E.onAfterShadow(n,E,y,M,P,V,null)}}let H=E.children;for(let P=0,B=H.length;P<B;P++)S(H[P],y,M,L,A,I)}function R(E){E.target.removeEventListener("dispose",R);for(let M in c){let L=c[M],A=E.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function b_(n,e){function t(){let C=!1,J=new Lt,Z=null,pe=new Lt(0,0,0,0);return{setMask:function(re){Z!==re&&!C&&(n.colorMask(re,re,re,re),Z=re)},setLocked:function(re){C=re},setClear:function(re,ae,Be,je,se){se===!0&&(re*=je,ae*=je,Be*=je),J.set(re,ae,Be,je),pe.equals(J)===!1&&(n.clearColor(re,ae,Be,je),pe.copy(J))},reset:function(){C=!1,Z=null,pe.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,Z=null,pe=null,re=null;return{setReversed:function(ae){if(J!==ae){let Be=e.get("EXT_clip_control");ae?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),J=ae;let je=re;re=null,this.setClear(je)}},getReversed:function(){return J},setTest:function(ae){ae?me(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(ae){Z!==ae&&!C&&(n.depthMask(ae),Z=ae)},setFunc:function(ae){if(J&&(ae=Cf[ae]),pe!==ae){switch(ae){case Ho:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case Go:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Vo:n.depthFunc(n.EQUAL);break;case Wo:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ae}},setLocked:function(ae){C=ae},setClear:function(ae){re!==ae&&(re=ae,J&&(ae=1-ae),n.clearDepth(ae))},reset:function(){C=!1,Z=null,pe=null,re=null,J=!1}}}function s(){let C=!1,J=null,Z=null,pe=null,re=null,ae=null,Be=null,je=null,se=null;return{setTest:function(Ce){C||(Ce?me(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!C&&(n.stencilMask(Ce),J=Ce)},setFunc:function(Ce,et,ge){(Z!==Ce||pe!==et||re!==ge)&&(n.stencilFunc(Ce,et,ge),Z=Ce,pe=et,re=ge)},setOp:function(Ce,et,ge){(ae!==Ce||Be!==et||je!==ge)&&(n.stencilOp(Ce,et,ge),ae=Ce,Be=et,je=ge)},setLocked:function(Ce){C=Ce},setClear:function(Ce){se!==Ce&&(n.clearStencil(Ce),se=Ce)},reset:function(){C=!1,J=null,Z=null,pe=null,re=null,ae=null,Be=null,je=null,se=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,T=null,S=null,R=null,E=null,y=null,M=new ze(0,0,0),L=0,A=!1,I=null,U=null,H=null,P=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ie=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=ie>=2);let $=null,K={},Re=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),q=new Lt().fromArray(Re),oe=new Lt().fromArray(Ne);function we(C,J,Z,pe){let re=new Uint8Array(4),ae=n.createTexture();n.bindTexture(C,ae),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Z;Be++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(J+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ae}let Pe={};Pe[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc(Ks),be(!1),ve(Au),me(n.CULL_FACE),de(_s);function me(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ie(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function Et(C,J){return h[C]!==J?(n.bindFramebuffer(C,J),h[C]=J,C===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=J),C===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=J),!0):!1}function ke(C,J){let Z=g,pe=!1;if(C){Z=f.get(J),Z===void 0&&(Z=[],f.set(J,Z));let re=C.textures;if(Z.length!==re.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Be=re.length;ae<Be;ae++)Z[ae]=n.COLOR_ATTACHMENT0+ae;Z.length=re.length,pe=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,pe=!0);pe&&n.drawBuffers(Z)}function Xe(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let qe={[bs]:n.FUNC_ADD,[jh]:n.FUNC_SUBTRACT,[Kh]:n.FUNC_REVERSE_SUBTRACT};qe[Qh]=n.MIN,qe[ef]=n.MAX;let ee={[tf]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[Iu]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[af]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Du]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[of]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[hf]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function de(C,J,Z,pe,re,ae,Be,je,se,Ce){if(C===_s){m===!0&&(Ie(n.BLEND),m=!1);return}if(m===!1&&(me(n.BLEND),m=!0),C!==$h){if(C!==p||Ce!==A){if((x!==bs||R!==bs)&&(n.blendEquation(n.FUNC_ADD),x=bs,R=bs),Ce)switch(C){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",C);break}else switch(C){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",C);break}T=null,S=null,E=null,y=null,M.set(0,0,0),L=0,p=C,A=Ce}return}re=re||J,ae=ae||Z,Be=Be||pe,(J!==x||re!==R)&&(n.blendEquationSeparate(qe[J],qe[re]),x=J,R=re),(Z!==T||pe!==S||ae!==E||Be!==y)&&(n.blendFuncSeparate(ee[Z],ee[pe],ee[ae],ee[Be]),T=Z,S=pe,E=ae,y=Be),(je.equals(M)===!1||se!==L)&&(n.blendColor(je.r,je.g,je.b,se),M.copy(je),L=se),p=C,A=!1}function le(C,J){C.side===Jn?Ie(n.CULL_FACE):me(n.CULL_FACE);let Z=C.side===rn;J&&(Z=!Z),be(Z),C.blending===gr&&C.transparent===!1?de(_s):de(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let pe=C.stencilWrite;o.setTest(pe),pe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ae(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(C){I!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),I=C)}function ve(C){C!==Yh?(me(n.CULL_FACE),C!==U&&(C===Au?n.cullFace(n.BACK):C===Zh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),U=C}function Ve(C){C!==H&&(k&&n.lineWidth(C),H=C)}function Ae(C,J,Z){C?(me(n.POLYGON_OFFSET_FILL),(P!==J||B!==Z)&&(P=J,B=Z,a.getReversed()&&(J=-J,Z=-Z),n.polygonOffset(J,Z))):Ie(n.POLYGON_OFFSET_FILL)}function Ye(C){C?me(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function ct(C){C===void 0&&(C=n.TEXTURE0+V-1),$!==C&&(n.activeTexture(C),$=C)}function nt(C,J,Z){Z===void 0&&($===null?Z=n.TEXTURE0+V-1:Z=$);let pe=K[Z];pe===void 0&&(pe={type:void 0,texture:void 0},K[Z]=pe),(pe.type!==C||pe.texture!==J)&&($!==Z&&(n.activeTexture(Z),$=Z),n.bindTexture(C,J||Pe[C]),pe.type=C,pe.texture=J)}function N(){let C=K[$];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function ht(){try{n.texSubImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function xe(){try{n.texSubImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function Ze(){try{n.texStorage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function w(){try{n.texStorage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function v(){try{n.texImage2D(...arguments)}catch(C){Je("WebGLState:",C)}}function O(){try{n.texImage3D(...arguments)}catch(C){Je("WebGLState:",C)}}function te(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function Q(C,J){d[C]!==J&&(n.pixelStorei(C,J),d[C]=J)}function ue(C){q.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function he(C){oe.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),oe.copy(C))}function Y(C,J){let Z=c.get(J);Z===void 0&&(Z=new WeakMap,c.set(J,Z));let pe=Z.get(C);pe===void 0&&(pe=n.getUniformBlockIndex(J,C.name),n.uniformBlockBinding(J,pe,pe),Z.set(C,pe))}function j(C,J,Z){let re=c.get(J).get(C);l[re]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,Z),l[re]=Z)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,K={},h={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,T=null,S=null,R=null,E=null,y=null,M=new ze(0,0,0),L=0,A=!1,I=null,U=null,H=null,P=null,B=null,q.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ie,bindFramebuffer:Et,drawBuffers:ke,useProgram:Xe,setBlending:de,setMaterial:le,setFlipSided:be,setCullFace:ve,setLineWidth:Ve,setPolygonOffset:Ae,setScissorTest:Ye,activeTexture:ct,bindTexture:nt,unbindTexture:N,compressedTexImage2D:yt,compressedTexImage3D:it,texImage2D:v,texImage3D:O,pixelStorei:Q,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:j,texStorage2D:Ze,texStorage3D:w,texSubImage2D:ht,texSubImage3D:xe,compressedTexSubImage2D:vt,compressedTexSubImage3D:De,scissor:ue,viewport:he,reset:fe}}function S_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return m?new OffscreenCanvas(w,v):er("canvas")}function x(w,v,O){let te=1,Q=Ze(w);if((Q.width>O||Q.height>O)&&(te=O/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ue=Math.floor(te*Q.width),he=Math.floor(te*Q.height);h===void 0&&(h=p(ue,he));let Y=v?p(ue,he):h;return Y.width=ue,Y.height=he,Y.getContext("2d").drawImage(w,0,0,ue,he),We("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+he+")."),Y}else return"data"in w&&We("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function T(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(w,v,O,te,Q,ue=!1){if(w!==null){if(n[w]!==void 0)return n[w];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;te&&(he=e.get("EXT_texture_norm16"),he||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8),O===n.UNSIGNED_SHORT&&he&&(Y=he.R16_EXT),O===n.SHORT&&he&&(Y=he.R16_SNORM_EXT)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),v===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8),O===n.UNSIGNED_SHORT&&he&&(Y=he.RG16_EXT),O===n.SHORT&&he&&(Y=he.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),v===n.RGB&&(O===n.UNSIGNED_SHORT&&he&&(Y=he.RGB16_EXT),O===n.SHORT&&he&&(Y=he.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),v===n.RGBA){let j=ue?Qr:mt.getTransfer(Q);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=j===Tt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&he&&(Y=he.RGBA16_EXT),O===n.SHORT&&he&&(Y=he.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(w,v){let O;return w?v===null||v===ci||v===Ms?O=n.DEPTH24_STENCIL8:v===ui?O=n.DEPTH32F_STENCIL8:v===xr&&(O=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ci||v===Ms?O=n.DEPTH_COMPONENT24:v===ui?O=n.DEPTH_COMPONENT32F:v===xr&&(O=n.DEPTH_COMPONENT16),O}function M(w,v){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qt&&w.minFilter!==Tn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){let v=new WeakRef(w);i.get(w).__ref=v,g.add(v),_.register(w,v,v)}function A(w){let v=i.get(w).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function I(w){H(w.target)}function U(w){P(w.target)}function H(w){w.removeEventListener("dispose",I),A(w),V(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function P(w){w.removeEventListener("dispose",U),A(w),ie(w)}function B(){for(let w of g){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):H(v))}g.clear(),d.clear()}function V(w){let v=i.get(w);if(v.__webglInit===void 0)return;let O=w.source,te=f.get(O);if(te){let Q=te[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(w),Object.keys(te).length===0&&f.delete(O)}i.remove(w)}function k(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let O=w.source,te=f.get(O);delete te[v.__cacheKey],a.memory.textures--}function ie(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&H(O),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let ue=0;ue<v.__webglFramebuffer[Q].length;ue++)n.deleteFramebuffer(v.__webglFramebuffer[Q][ue]);else n.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[Q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=w.textures;for(let Q=0,ue=te.length;Q<ue;Q++){let he=i.get(te[Q]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(w)}let W=0;function $(){W=0}function K(){return W}function Re(w){W=w}function Ne(){let w=W;return w>=s.maxTextures&&We("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function q(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function oe(w,v){let O=i.get(w);if(w.isVideoTexture&&vt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let te=w.image;if(te===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{le(O,w,v);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function we(w,v){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){le(O,w,v);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function Pe(w,v){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){le(O,w,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function me(w,v){let O=i.get(w);if(w.version>0&&O.__version!==w.version){be(O,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}let Ie={[ai]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},Et={[Qt]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[Pa]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[El]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},ke={[bf]:n.NEVER,[$u]:n.ALWAYS,[Sf]:n.LESS,[Zu]:n.LEQUAL,[Mf]:n.EQUAL,[Ju]:n.GEQUAL,[Tf]:n.GREATER,[Ef]:n.NOTEQUAL};function Xe(w,v){if(v.type===ui&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Tn||v.magFilter===El||v.magFilter===Pa||v.magFilter===Oi||v.minFilter===Tn||v.minFilter===El||v.minFilter===Pa||v.minFilter===Oi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Ie[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Ie[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Ie[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Et[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Et[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qt||v.minFilter!==Pa&&v.minFilter!==Oi||v.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function qe(w,v){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",I),L(v));let te=v.source,Q=f.get(te);Q===void 0&&(Q={},f.set(te,Q));let ue=q(v);if(ue!==w.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[ue].usedTimes++;let he=Q[w.__cacheKey];he!==void 0&&(Q[w.__cacheKey].usedTimes--,he.usedTimes===0&&k(v)),w.__cacheKey=ue,w.__webglTexture=Q[ue].texture}return O}function ee(w,v,O){return Math.floor(Math.floor(w/O)/v)}function de(w,v,O,te){let ue=w.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,O,te,v.data);else{ue.sort((C,J)=>C.start-J.start);let he=0;for(let C=1;C<ue.length;C++){let J=ue[he],Z=ue[C],pe=J.start+J.count,re=ee(Z.start,v.width,4),ae=ee(J.start,v.width,4);Z.start<=pe+1&&re===ae&&ee(Z.start+Z.count-1,v.width,4)===re?J.count=Math.max(J.count,Z.start+Z.count-J.start):(++he,ue[he]=Z)}ue.length=he+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let C=0,J=ue.length;C<J;C++){let Z=ue[C],pe=Math.floor(Z.start/4),re=Math.ceil(Z.count/4),ae=pe%v.width,Be=Math.floor(pe/v.width),je=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,ae,Be,je,se,O,te,v.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function le(w,v,O){let te=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=n.TEXTURE_3D);let Q=qe(w,v),ue=v.source;t.bindTexture(te,w.__webglTexture,n.TEXTURE0+O);let he=i.get(ue);if(ue.version!==he.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let se=mt.getPrimaries(mt.workingColorSpace),Ce=v.colorSpace===tn?null:mt.getPrimaries(v.colorSpace),et=v.colorSpace===tn||se===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let j=x(v.image,!1,s.maxTextureSize);j=De(v,j);let fe=r.convert(v.format,v.colorSpace),C=r.convert(v.type),J=E(v.internalFormat,fe,C,v.normalized,v.colorSpace,v.isVideoTexture);Xe(te,v);let Z,pe=v.mipmaps,re=v.isVideoTexture!==!0,ae=he.__version===void 0||Q===!0,Be=ue.dataReady,je=M(v,j);if(v.isDepthTexture)J=y(v.format===ki,v.type),ae&&(re?t.texStorage2D(n.TEXTURE_2D,1,J,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,fe,C,null));else if(v.isDataTexture)if(pe.length>0){re&&ae&&t.texStorage2D(n.TEXTURE_2D,je,J,pe[0].width,pe[0].height);for(let se=0,Ce=pe.length;se<Ce;se++)Z=pe[se],re?Be&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,fe,C,Z.data);v.generateMipmaps=!1}else re?(ae&&t.texStorage2D(n.TEXTURE_2D,je,J,j.width,j.height),Be&&de(v,j,fe,C)):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,fe,C,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,J,pe[0].width,pe[0].height,j.depth);for(let se=0,Ce=pe.length;se<Ce;se++)if(Z=pe[se],v.format!==hi)if(fe!==null)if(re){if(Be)if(v.layerUpdates.size>0){let et=od(Z.width,Z.height,v.format,v.type);for(let ge of v.layerUpdates){let st=Z.data.subarray(ge*et/Z.data.BYTES_PER_ELEMENT,(ge+1)*et/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ge,Z.width,Z.height,1,fe,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,fe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,J,Z.width,Z.height,j.depth,0,Z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,fe,C,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,J,Z.width,Z.height,j.depth,0,fe,C,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&ae&&t.texStorage2D(n.TEXTURE_2D,je,J,pe[0].width,pe[0].height);for(let se=0,Ce=pe.length;se<Ce;se++)Z=pe[se],v.format!==hi?fe!==null?re?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,Z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Be&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,fe,C,Z.data)}else if(v.isDataArrayTexture)if(re){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,J,j.width,j.height,j.depth),Be)if(v.layerUpdates.size>0){let se=od(j.width,j.height,v.format,v.type);for(let Ce of v.layerUpdates){let et=j.data.subarray(Ce*se/j.data.BYTES_PER_ELEMENT,(Ce+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ce,j.width,j.height,1,fe,C,et)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,C,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,j.width,j.height,j.depth,0,fe,C,j.data);else if(v.isData3DTexture)re?(ae&&t.texStorage3D(n.TEXTURE_3D,je,J,j.width,j.height,j.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,C,j.data)):t.texImage3D(n.TEXTURE_3D,0,J,j.width,j.height,j.depth,0,fe,C,j.data);else if(v.isFramebufferTexture){if(ae)if(re)t.texStorage2D(n.TEXTURE_2D,je,J,j.width,j.height);else{let se=j.width,Ce=j.height;for(let et=0;et<je;et++)t.texImage2D(n.TEXTURE_2D,et,J,se,Ce,0,fe,C,null),se>>=1,Ce>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),d.add(v),se.onpaint=Ce=>{let et=Ce.changedElements;for(let ge of d)et.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let et=n.RGBA,ge=n.RGBA,st=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,et,ge,st,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(re&&ae){let se=Ze(pe[0]);t.texStorage2D(n.TEXTURE_2D,je,J,se.width,se.height)}for(let se=0,Ce=pe.length;se<Ce;se++)Z=pe[se],re?Be&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,fe,C,Z):t.texImage2D(n.TEXTURE_2D,se,J,fe,C,Z);v.generateMipmaps=!1}else if(re){if(ae){let se=Ze(j);t.texStorage2D(n.TEXTURE_2D,je,J,se.width,se.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,C,j)}else t.texImage2D(n.TEXTURE_2D,0,J,fe,C,j);T(v)&&v.mipmapsAutoUpdate===!0&&S(te),he.__version=ue.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function be(w,v,O){if(v.image.length!==6)return;let te=qe(w,v),Q=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);let ue=i.get(Q);if(Q.version!==ue.__version||te===!0){t.activeTexture(n.TEXTURE0+O);let he=mt.getPrimaries(mt.workingColorSpace),Y=v.colorSpace===tn?null:mt.getPrimaries(v.colorSpace),j=v.colorSpace===tn||he===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,J=[];for(let ge=0;ge<6;ge++)!fe&&!C?J[ge]=x(v.image[ge],!0,s.maxCubemapSize):J[ge]=C?v.image[ge].image:v.image[ge],J[ge]=De(v,J[ge]);let Z=J[0],pe=r.convert(v.format,v.colorSpace),re=r.convert(v.type),ae=E(v.internalFormat,pe,re,v.normalized,v.colorSpace),Be=v.isVideoTexture!==!0,je=ue.__version===void 0||te===!0,se=Q.dataReady,Ce=M(v,Z);Xe(n.TEXTURE_CUBE_MAP,v);let et;if(v.isDepthTexture){if(ae=y(v.format===ki,v.type),je)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ae,Z.width,Z.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,Z.width,Z.height,0,pe,re,null)}else if(fe){Be&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ae,Z.width,Z.height);for(let ge=0;ge<6;ge++){et=J[ge].mipmaps;for(let st=0;st<et.length;st++){let bt=et[st];v.format!==hi?pe!==null?Be?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,0,0,bt.width,bt.height,pe,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,ae,bt.width,bt.height,0,bt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,0,0,bt.width,bt.height,pe,re,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st,ae,bt.width,bt.height,0,pe,re,bt.data)}}}else{if(et=v.mipmaps,Be&&je){et.length>0&&Ce++;let ge=Ze(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,ae,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(C){Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,J[ge].width,J[ge].height,pe,re,J[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,J[ge].width,J[ge].height,0,pe,re,J[ge].data);for(let st=0;st<et.length;st++){let Kn=et[st].image[ge].image;Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,0,0,Kn.width,Kn.height,pe,re,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,ae,Kn.width,Kn.height,0,pe,re,Kn.data)}}else{Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,pe,re,J[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,pe,re,J[ge]);for(let st=0;st<et.length;st++){let bt=et[st];Be?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,0,0,pe,re,bt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,st+1,ae,pe,re,bt.image[ge])}}}T(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ue.__version=Q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ve(w,v,O,te,Q,ue){let he=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),j=E(O.internalFormat,he,Y,O.normalized,O.colorSpace),fe=i.get(v),C=i.get(O);if(C.__renderTarget=v,!fe.__hasExternalTextures){let J=Math.max(1,v.width>>ue),Z=Math.max(1,v.height>>ue);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,j,J,Z,v.depth,0,he,Y,null):t.texImage2D(Q,ue,j,J,Z,0,he,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,C.__webglTexture,0,ht(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,C.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(w,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let te=v.depthTexture,Q=te&&te.isDepthTexture?te.type:null,ue=y(v.stencilBuffer,Q),he=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(v),ue,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(v),ue,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ue,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,w)}else{let te=v.textures;for(let Q=0;Q<te.length;Q++){let ue=te[Q],he=r.convert(ue.format,ue.colorSpace),Y=r.convert(ue.type),j=E(ue.internalFormat,he,Y,ue.normalized,ue.colorSpace);xe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(v),j,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(w,v,O){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(v.depthTexture);Q.__renderTarget=v;let ue=te?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),te?me(v.depthTexture,0):oe(v.depthTexture,0);let he=Q.__webglTexture,Y=ht(v),j=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,fe=v.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Li)xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,j,he,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,fe,j,he,0);else if(v.depthTexture.format===ki)xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,j,he,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,fe,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(w){let v=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=te}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let te=0;te<6;te++)Ae(v.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Ae(v.__webglFramebuffer[0],w,0):Ae(v.__webglFramebuffer,w,0);else if(O){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=n.createRenderbuffer(),Ve(v.__webglDepthbuffer[te],w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ue)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ve(v.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(w,v,O){let te=i.get(w);v!==void 0&&ve(te.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ye(w)}function nt(w){let v=w.texture,O=i.get(w),te=i.get(v);w.addEventListener("dispose",U),L(w);let Q=w.textures,ue=w.isWebGLCubeRenderTarget===!0,he=Q.length>1;if(he||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=v.version,a.memory.textures++),ue){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let j=0;j<v.mipmaps.length;j++)O.__webglFramebuffer[Y][j]=n.createFramebuffer()}else O.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[Y]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(he)for(let Y=0,j=Q.length;Y<j;Y++){let fe=i.get(Q[Y]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&xe(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let j=Q[Y];O.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let fe=r.convert(j.format,j.colorSpace),C=r.convert(j.type),J=E(j.internalFormat,fe,C,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),Z=ht(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ve(O.__webglFramebuffer[Y][j],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else ve(O.__webglFramebuffer[Y],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Y=0,j=Q.length;Y<j;Y++){let fe=Q[Y],C=i.get(fe),J=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,C.__webglTexture),Xe(J,fe),ve(O.__webglFramebuffer,w,fe,n.COLOR_ATTACHMENT0+Y,J,0),T(fe)&&S(J)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),Xe(Y,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ve(O.__webglFramebuffer[j],w,v,n.COLOR_ATTACHMENT0,Y,j);else ve(O.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,Y,0);T(v)?S(Y):v.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ye(w)}function N(w){let v=w.textures;for(let O=0,te=v.length;O<te;O++){let Q=v[O];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ue=R(w),he=i.get(Q).__webglTexture;t.bindTexture(ue,he),S(ue),t.unbindTexture()}}}let yt=[];function it(w){if(w.samples>0){if(xe(w)===!1){let v=w.textures,O=w.width,te=w.height,Q=n.COLOR_BUFFER_BIT,ue=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(w),Y=v.length>1;if(Y)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[fe]);let C=i.get(v[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,O,te,0,0,O,te,Q,n.NEAREST),l===!0&&(yt.length=0,yt.push(n.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&yt.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,he.__webglColorRenderbuffer[fe]);let C=i.get(v[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function xe(w){let v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function vt(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function De(w,v){let O=w.colorSpace,te=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Kr&&O!==tn&&(mt.getTransfer(O)===Tt?(te!==hi||Q!==Ln)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",O)),v}function Ze(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=$,this.getTextureUnits=K,this.setTextureUnits=Re,this.setTexture2D=oe,this.setTexture2DArray=we,this.setTexture3D=Pe,this.setTextureCube=me,this.rebindTextures=ct,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=xe,this.dispose=B}function M_(n,e){function t(i,s=tn){let r,a=mt.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===wl)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===hi)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Yu)return n.RED;if(i===Cl)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Il)return n.RGBA_INTEGER;if(i===Ia||i===Da||i===La||i===Na)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Ll||i===Nl||i===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Ol||i===kl||i===Bl||i===Hl||i===Fa||i===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ul||i===Ol)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bl)return r.COMPRESSED_R11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fa)return r.COMPRESSED_RG11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===jl||i===Kl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ec)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nc||i===ic||i===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nc)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===ac||i===Ua||i===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var T_=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xi({vertexShader:T_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends yi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new bd,p={},x=t.getContextAttributes(),T=null,S=null,R=[],E=[],y=new ce,M=null,L=null,A=new Sn;A.viewport=new Lt;let I=new Sn;I.viewport=new Lt;let U=[A,I],H=new bl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=R[q];return oe===void 0&&(oe=new rr,R[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=R[q];return oe===void 0&&(oe=new rr,R[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=R[q];return oe===void 0&&(oe=new rr,R[q]=oe),oe.getHandSpace()};function V(q){let oe=E.indexOf(q.inputSource);if(oe===-1)return;let we=R[oe];we!==void 0&&(we.update(q.inputSource,q.frame,c||a),we.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",ie);for(let q=0;q<R.length;q++){let oe=E[q];oe!==null&&(E[q]=null,R[q].disconnect(oe))}P=null,B=null,m.reset();for(let q in p)delete p[q];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,S=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),L!==null){let q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Pe=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?ki:Li,Pe=x.stencil?Ms:ci);let Ie={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new On(h.textureWidth,h.textureHeight,{format:hi,type:Ln,depthTexture:new Fi(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new On(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(q){for(let oe=0;oe<q.removed.length;oe++){let we=q.removed[oe],Pe=E.indexOf(we);Pe>=0&&(E[Pe]=null,R[Pe].disconnect(we))}for(let oe=0;oe<q.added.length;oe++){let we=q.added[oe],Pe=E.indexOf(we);if(Pe===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=E.length){E.push(we),Pe=Ie;break}else if(E[Ie]===null){E[Ie]=we,Pe=Ie;break}if(Pe===-1)break}let me=R[Pe];me&&me.connect(we)}}function W(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let oe=q.near,we=q.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(we=m.depthFar)),H.near=I.near=A.near=oe,H.far=I.far=A.far=we,(P!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,B=H.far),H.layers.mask=q.layers.mask|6,A.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let Pe=q.parent,me=H.cameras;W(H,Pe);for(let Ie=0;Ie<me.length;Ie++)W(me[Ie],Pe);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),$(q,H,Pe)};function $(q,oe,we){we===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(we.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=nr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return p[q]};let K=null;function Re(q,oe){if(u=oe.getViewerPose(c||a),g=oe,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Pe=!1;we.length!==H.cameras.length&&(H.cameras.length=0,Pe=!0);for(let ke=0;ke<we.length;ke++){let Xe=we[ke],qe=null;if(f!==null)qe=f.getViewport(Xe);else{let de=d.getViewSubImage(h,Xe);qe=de.viewport,ke===0&&(e.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(S))}let ee=U[ke];ee===void 0&&(ee=new Sn,ee.layers.enable(ke),ee.viewport=new Lt,U[ke]=ee),ee.matrix.fromArray(Xe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Xe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(qe.x,qe.y,qe.width,qe.height),ke===0&&(H.matrix.copy(ee.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Pe===!0&&H.cameras.push(ee)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ke=d.getDepthInformation(we[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ke=0;ke<we.length;ke++){let Xe=we[ke].camera;if(Xe){let qe=p[Xe];qe||(qe=new ua,p[Xe]=qe);let ee=d.getCameraImage(Xe);qe.sourceTexture=ee}}}}for(let we=0;we<R.length;we++){let Pe=E[we],me=R[we];Pe!==null&&me!==void 0&&me.update(Pe,oe,c||a)}K&&K(q,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ne=new ap;Ne.setAnimationLoop(Re),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},w_=new wt,gp=new Ke;gp.set(-1,0,0,0,1,0,0,0,1);function R_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,sd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),T=x.envMap,S=x.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A_(n,e,t,i){let s={},r={};function a(x,T){let S=T.program;i.uniformBlockBinding(x,S,s[x.id])}function o(x,T){let S=s[x.id];S===void 0&&(g(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(x,R);let E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let T=n.createBuffer(),S=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(x){let T=s[x.id],S=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,y=S.length;E<y;E++){let M=S[E];if(Array.isArray(M))for(let L=0,A=M.length;L<A;L++)u(M[L],E,L,R);else u(M,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,T,S,R){if(h(x,T,S,R)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let M=0;for(let L=0;L<y.length;L++){let A=y[L],I=_(A,!0);d(A,x.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function d(x,T,S){typeof x=="number"||typeof x=="boolean"?T[S]=x:x.isMatrix3?(T[S]=x.elements[0],T[S+1]=x.elements[1],T[S+2]=x.elements[2],T[S+3]=0,T[S+4]=x.elements[3],T[S+5]=x.elements[4],T[S+6]=x.elements[5],T[S+7]=0,T[S+8]=x.elements[6],T[S+9]=x.elements[7],T[S+10]=x.elements[8],T[S+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-S),S):x.toArray(T,S)}function h(x,T,S,R){let E=x.value,y=T+"_"+S;if(Array.isArray(E)){R[y]===void 0&&(R[y]=[]);let M=R[y],L=!1;for(let A=0;A<E.length;A++)f(E[A],M,A)===!0&&(L=!0);return L}return f(E,R,y)}function f(x,T,S){if(T[S]===void 0)return typeof x=="number"||typeof x=="boolean"?T[S]=x:ArrayBuffer.isView(x)?T[S]=x.slice():T[S]=x.clone(),!0;{let R=T[S];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return T[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function g(x){let T=x.uniforms,S=0,R=16;for(let y=0,M=T.length;y<M;y++){let L=Array.isArray(T[y])?T[y]:[T[y]];for(let A=0,I=L.length;A<I;A++){let U=L[A],H=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(T[y])||Array.isArray(U.value),B=S;for(let k=0,ie=H.length;k<ie;k++){let W=H[k],$=_(W,P),K=S%R,Re=K%$.boundary,Ne=K+Re;S+=Re,Ne!==0&&R-Ne<$.storage&&(S+=R-Ne),k===0&&(B=S),S+=$.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let E=S%R;return E>0&&(S+=R-E),x.__size=S,x.__cache={},this}function _(x,T){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){let T=x.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var C_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function P_(){return Si===null&&(Si=new Qo(C_,16,16,ts,di),Si.name="DFG_LUT",Si.minFilter=Tn,Si.magFilter=Tn,Si.wrapS=gi,Si.wrapT=gi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var hc=class{constructor(e={}){let{canvas:t=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Il,Pl,Cl]),p=new Set([Ln,ci,xr,Ms,Rl,Al]),x=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},R=null,E=null,y=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,U=null,H=null,P=null,B=null;this._outputColorSpace=Wt;let V=0,k=0,ie=null,W=-1,$=null,K=new Lt,Re=new Lt,Ne=null,q=new ze(0),oe=0,we=t.width,Pe=t.height,me=1,Ie=null,Et=null,ke=new Lt(0,0,we,Pe),Xe=new Lt(0,0,we,Pe),qe=!1,ee=new $i,de=new el,le=!1,be=!1,ve=new wt,Ve=new D,Ae=new Lt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function nt(){return ie===null?me:1}let N=i;function yt(b,F){return t.getContext(b,F)}let it,ht,xe,vt,De,Ze,w,v,O,te,Q,ue,he,Y,j,fe,C,J,Z,pe,re,ae,Be;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let F="webgl2";if(N=yt(F,b),N===null)throw yt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Je("WebGLRenderer: "+b.message),b}function je(){it=new zv(N),it.init(),re=new M_(N,it),ht=new Pv(N,it,e,re),xe=new b_(N,it),ht.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),H=N.createFramebuffer(),P=N.createFramebuffer(),B=N.createFramebuffer(),vt=new Wv(N),De=new o_,Ze=new S_(N,it,xe,De,ht,re,vt),w=new Hv(A),v=new q0(N),ae=new Av(N,v),O=new Gv(N,v,vt,ae),te=new qv(N,O,v,ae,vt),J=new Xv(N,ht,Ze),j=new Iv(De),Q=new a_(A,w,it,ht,ae,j),ue=new R_(A,De),he=new c_,Y=new m_(it),C=new Rv(A,w,xe,te,g,l),fe=new __(A,te,ht),Be=new A_(N,vt,ht,xe),Z=new Cv(N,it,vt),pe=new Vv(N,it,vt),vt.programs=Q.programs,A.capabilities=ht,A.extensions=it,A.properties=De,A.renderLists=he,A.shadowMap=fe,A.state=xe,A.info=vt}_!==Ln&&(L=new Zv(_,t.width,t.height,o,s,r));let se=new Sd(A,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=it.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=it.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(b){b!==void 0&&(me=b,this.setSize(we,Pe,!1))},this.getSize=function(b){return b.set(we,Pe)},this.setSize=function(b,F,X=!0){if(se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}we=b,Pe=F,t.width=Math.floor(b*me),t.height=Math.floor(F*me),X===!0&&(t.style.width=b+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(we*me,Pe*me).floor()},this.setDrawingBufferSize=function(b,F,X){we=b,Pe=F,me=X,t.width=Math.floor(b*X),t.height=Math.floor(F*X),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===Ln){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(ke)},this.setViewport=function(b,F,X,z){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,F,X,z),xe.viewport(K.copy(ke).multiplyScalar(nt()).round())},this.getScissor=function(b){return b.copy(Xe)},this.setScissor=function(b,F,X,z){b.isVector4?Xe.set(b.x,b.y,b.z,b.w):Xe.set(b,F,X,z),xe.scissor(Re.copy(Xe).multiplyScalar(nt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(b){xe.setScissorTest(qe=b)},this.setOpaqueSort=function(b){Ie=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,X=!0){let z=0;if(b){let G=!1;if(ie!==null){let Se=ie.texture.format;G=m.has(Se)}if(G){let Se=ie.texture.type,Le=p.has(Se),_e=C.getClearColor(),Ee=C.getClearAlpha(),He=_e.r,tt=_e.g,ft=_e.b;Le?(x[0]=He,x[1]=tt,x[2]=ft,x[3]=Ee,N.clearBufferuiv(N.COLOR,0,x)):(T[0]=He,T[1]=tt,T[2]=ft,T[3]=Ee,N.clearBufferiv(N.COLOR,0,T))}else z|=N.COLOR_BUFFER_BIT}F&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C.dispose(),he.dispose(),Y.dispose(),Ze.dispose(),De.dispose(),w.dispose(),te.dispose(),O.dispose(),ae.dispose(),Be.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Nr),se.removeEventListener("sessionend",ei),$t.stop()};function Ce(b){b.preventDefault(),ea("WebGLRenderer: Context Lost."),I=!0}function et(){ea("WebGLRenderer: Context Restored."),I=!1;let b=vt.autoReset,F=fe.enabled,X=fe.autoUpdate,z=fe.needsUpdate,G=fe.type;je(),vt.autoReset=b,fe.enabled=F,fe.autoUpdate=X,fe.needsUpdate=z,fe.type=G}function ge(b){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let F=b.target;F.removeEventListener("dispose",st),bt(F)}function bt(b){Kn(b),De.remove(b)}function Kn(b){let F=De.get(b).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,z,G,Se){F===null&&(F=Ye);let Le=G.isMesh&&G.matrixWorld.determinantAffine()<0,_e=pi(b,F,X,z,G);xe.setMaterial(z,Le);let Ee=X.index,He=1;if(z.wireframe===!0){if(Ee=O.getWireframeAttribute(X),Ee===void 0)return;He=2}let tt=X.drawRange,ft=X.attributes.position,Fe=tt.start*He,pt=(tt.start+tt.count)*He;Se!==null&&(Fe=Math.max(Fe,Se.start*He),pt=Math.min(pt,(Se.start+Se.count)*He)),Ee!==null?(Fe=Math.max(Fe,0),pt=Math.min(pt,Ee.count)):ft!=null&&(Fe=Math.max(Fe,0),pt=Math.min(pt,ft.count));let Gt=pt-Fe;if(Gt<0||Gt===1/0)return;ae.setup(G,z,_e,X,Ee);let Ct,At=Z;if(Ee!==null&&(Ct=v.get(Ee),At=pe,At.setIndex(Ct)),G.isMesh)z.wireframe===!0?(xe.setLineWidth(z.wireframeLinewidth*nt()),At.setMode(N.LINES)):At.setMode(N.TRIANGLES);else if(G.isLine){let un=z.linewidth;un===void 0&&(un=1),xe.setLineWidth(un*nt()),G.isLineSegments?At.setMode(N.LINES):G.isLineLoop?At.setMode(N.LINE_LOOP):At.setMode(N.LINE_STRIP)}else G.isPoints?At.setMode(N.POINTS):G.isSprite&&At.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(it.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let un=G._multiDrawStarts,Ue=G._multiDrawCounts,_n=G._multiDrawCount,St=Ee?v.get(Ee).bytesPerElement:1,ls=De.get(z).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)ls.setValue(N,"_gl_DrawID",dn),At.render(un[dn]/St,Ue[dn])}else if(G.isInstancedMesh)At.renderInstances(Fe,Gt,G.count);else if(X.isInstancedBufferGeometry){let un=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ue=Math.min(X.instanceCount,un);At.renderInstances(Fe,Gt,Ue)}else At.render(Fe,Gt)};function Qn(b,F,X,z){U!==null&&b.isNodeMaterial&&U.setObject(z,b),le===!0&&j.setState(b,X,!1),b.transparent===!0&&b.side===Jn&&b.forceSinglePass===!1?(b.side=rn,b.needsUpdate=!0,Cn(b,F,z),b.side=_i,b.needsUpdate=!0,Cn(b,F,z),b.side=Jn):Cn(b,F,z)}this.compile=function(b,F,X=null){X===null&&(X=b),U!==null&&U.renderStart(b,F,X),E=Y.get(X),E.init(F),M.push(E),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),be=this.localClippingEnabled,le=j.init(this.clippingPlanes,be),le===!0&&j.setGlobalState(this.clippingPlanes,F),U!==null&&fe.render(E.state.shadowsArray,X,F);let z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Se=G.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){let _e=Se[Le];Qn(_e,X,F,G),z.add(_e)}else Qn(Se,X,F,G),z.add(Se)}),E=M.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(b,F,X=null){let z=this.compile(b,F,X);return new Promise(G=>{function Se(){if(z.forEach(function(Le){let Ee=De.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&z.delete(Le)}),z.size===0){G(b);return}setTimeout(Se,10)}it.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Rn=null;function An(b){Rn&&Rn(b)}function Nr(){$t.stop()}function ei(){$t.start()}let $t=new ap;$t.setAnimationLoop(An),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(b){Rn=b,se.setAnimationLoop(b),b===null?$t.stop():$t.start()},se.addEventListener("sessionstart",Nr),se.addEventListener("sessionend",ei),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,F);let X=se.enabled===!0&&se.isPresenting===!0,z=L!==null&&(ie===null||X)&&L.begin(A,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,F,ie),E=Y.get(b,M.length),E.init(F),E.state.textureUnits=Ze.getTextureUnits(),M.push(E),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?de.setFromArrayCamera(F):ee.setFromProjectionMatrix(ve,qn,F.reversedDepth),be=this.localClippingEnabled,le=j.init(this.clippingPlanes,be),R=he.get(b,y.length),R.init(),y.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Le=A.xr.getDepthSensingMesh();Le!==null&&cn(Le,F,-1/0,A.sortObjects)}cn(b,F,0,A.sortObjects),R.finish(),U!==null&&U.updateLights(E.state.lightsArray),A.sortObjects===!0&&R.sort(Ie,Et),ct=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ct&&C.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),le===!0&&j.beginShadows();let G=E.state.shadowsArray;if(fe.render(G,b,F),le===!0&&j.endShadows(),(z&&L.hasRenderPass())===!1){let Le=R.opaque,_e=R.transmissive;if(E.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(_e.length>0)for(let He=0,tt=Ee.length;He<tt;He++){let ft=Ee[He];ti(Le,_e,b,ft)}ct&&C.render(b);for(let He=0,tt=Ee.length;He<tt;He++){let ft=Ee[He];Fr(R,b,ft,ft.viewport)}}else _e.length>0&&ti(Le,_e,b,F),ct&&C.render(b),Fr(R,b,F)}ie!==null&&k===0&&(Ze.updateMultisampleRenderTarget(ie),Ze.updateRenderTargetMipmap(ie)),z&&L.end(A),b.isScene===!0&&b.onAfterRender(A,b,F),ae.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(E=M[M.length-1],Ze.setTextureUnits(E.state.textureUnits),le===!0&&j.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,U!==null&&U.renderEnd()};function cn(b,F,X,z){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Le=F.isArrayCamera?de:ee;if(!b.frustumCulled||b.intersectsFrustum(Le)){z&&Ae.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ve);let _e=te.update(b),Ee=b.material;Ee.visible&&R.push(b,_e,Ee,X,Ae.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Le=F.isArrayCamera?de:ee;if(!b.frustumCulled||b.intersectsFrustum(Le)){let _e=te.update(b),Ee=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ae.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ae.copy(_e.boundingSphere.center)),Ae.applyMatrix4(b.matrixWorld).applyMatrix4(ve)),Array.isArray(Ee)){let He=_e.groups;for(let tt=0,ft=He.length;tt<ft;tt++){let Fe=He[tt],pt=Ee[Fe.materialIndex];pt&&pt.visible&&R.push(b,_e,pt,X,Ae.z,Fe,F)}}else Ee.visible&&R.push(b,_e,Ee,X,Ae.z,null,F)}}}let Se=b.children;for(let Le=0,_e=Se.length;Le<_e;Le++)cn(Se[Le],F,X,z)}function Fr(b,F,X,z){let{opaque:G,transmissive:Se,transparent:Le}=b;E.setupLightsView(X),le===!0&&j.setGlobalState(A.clippingPlanes,X),z&&xe.viewport(K.copy(z)),G.length>0&&yn(G,F,X),Se.length>0&&yn(Se,F,X),Le.length>0&&yn(Le,F,X),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ti(b,F,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let Fe=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new On(1,1,{generateMipmaps:!0,type:Fe?di:Ln,minFilter:Oi,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Se=E.state.transmissionRenderTarget[z.id],Le=z.viewport||K;Se.setSize(Le.z*A.transmissionResolutionScale,Le.w*A.transmissionResolutionScale);let _e=A.getRenderTarget(),Ee=A.getActiveCubeFace(),He=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(q),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),ct&&C.render(X);let tt=A.toneMapping;A.toneMapping=bi;let ft=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),le===!0&&j.setGlobalState(A.clippingPlanes,z),yn(b,X,z),Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se),it.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let pt=0,Gt=F.length;pt<Gt;pt++){let Ct=F[pt],{object:At,geometry:un,material:Ue,group:_n}=Ct;if(Ue.side===Jn&&At.layers.test(z.layers)){let St=Ue.side;Ue.side=rn,Ue.needsUpdate=!0,vn(At,X,z,un,Ue,_n),Ue.side=St,Ue.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se))}A.setRenderTarget(_e,Ee,He),A.setClearColor(q,oe),ft!==void 0&&(z.viewport=ft),A.toneMapping=tt}function yn(b,F,X){let z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,Se=b.length;G<Se;G++){let Le=b[G],{object:_e,geometry:Ee,group:He}=Le,tt=Le.material;tt.allowOverride===!0&&z!==null&&(tt=z),_e.layers.test(X.layers)&&vn(_e,F,X,Ee,tt,He)}}function vn(b,F,X,z,G,Se){U!==null&&G.isNodeMaterial&&U.setObject(b,G),b.onBeforeRender(A,F,X,z,G,Se),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(A,F,X,z,b,Se),G.transparent===!0&&G.side===Jn&&G.forceSinglePass===!1?(G.side=rn,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Se),G.side=_i,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Se),G.side=Jn):A.renderBufferDirect(X,F,z,G,b,Se),b.onAfterRender(A,F,X,z,G,Se)}function Ur(b){let F=0;for(let X of b)X.texture!==null&&F++;return F}function Cn(b,F,X){F.isScene!==!0&&(F=Ye);let z=De.get(b),G=E.state.lights,Se=E.state.shadowsArray,Le=G.state.version,_e=Q.getParameters(b,G.state,Se,F,X,E.state.lightProbeGridArray),Ee=Q.getProgramCacheKey(_e),He=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=w.get(b.envMap||z.environment,tt),z.envMapRotation=z.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",st),He=new Map,z.programs=He,z.programVariants=new Map);let ft=He.get(Ee);if(ft!==void 0){if(z.currentProgram===ft&&z.lightsStateVersion===Le)return Or(b,_e),ft}else _e.uniforms=Q.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,X,_e),b.onBeforeCompile(_e,A),ft=Q.acquireProgram(_e,Ee),He.set(Ee,ft),z.uniforms=_e.uniforms;let Fe=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=j.uniform),Or(b,_e),z.needsLights=Pn(b),z.lightsStateVersion=Le,z.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.sunLights.value=G.state.sun,Fe.sunLightShadows.value=G.state.sunShadow,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.sunShadowMatrix.value=G.state.sunShadowMatrix,Fe.sunShadowCascade.value=G.state.sunShadowCascade,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Ur(E.state.lightProbeGridArray),z.currentProgram=ft,z.uniformsList=null,ft}function Vn(b,F,X,z,G){let Se=De.get(b),Le=Se.currentProgram.id+","+z+","+G,_e=Se.programVariants.get(Le);return _e===void 0?(_e=Cn(b,F,X),Se.programVariants.set(Le,_e)):(Se.currentProgram=_e,Se.uniformsList=null,Se.outputColorSpace=z,Se.toneMapping=G),_e}function xn(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=_r.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Or(b,F){let X=De.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function pi(b,F,X,z,G){F.isScene!==!0&&(F=Ye),Ze.resetTextureUnits();let Se=F.fog,Le=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,_e=ie===null?A.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:mt.workingColorSpace,Ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,He=w.get(z.envMap||Le,Ee),tt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ft=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Fe=!!X.morphAttributes.position,pt=!!X.morphAttributes.normal,Gt=!!X.morphAttributes.color,Ct=bi;z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ct=A.toneMapping);let At=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,un=At!==void 0?At.length:0,Ue=De.get(z),_n=E.state.lights;if(le===!0&&(be===!0||b!==$)){let Ft=b===$&&z.id===W;j.setState(z,b,Ft)}let St=!1,ls=!1;z.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==_n.state.version||G.isBatchedMesh&&Ue.batching===!1||!G.isBatchedMesh&&Ue.batching===!0||G.isBatchedMesh&&Ue.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ue.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ue.instancing===!1||!G.isInstancedMesh&&Ue.instancing===!0||G.isSkinnedMesh&&Ue.skinning===!1||!G.isSkinnedMesh&&Ue.skinning===!0||G.isInstancedMesh&&Ue.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ue.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ue.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ue.instancingMorph===!1&&G.morphTexture!==null||Ue.envMap!==He||z.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==j.numPlanes||Ue.numIntersection!==j.numIntersection)||Ue.vertexAlphas!==tt||Ue.vertexTangents!==ft||Ue.morphTargets!==Fe||Ue.morphNormals!==pt||Ue.morphColors!==Gt||Ue.morphTargetsCount!==un||Ue.numLightProbeGrids!==Ur(E.state.lightProbeGridArray)?St=!0:(Ue.outputColorSpace!==_e||Ue.toneMapping!==Ct)&&(ls=!0):(St=!0,Ue.__version=z.version);let dn=Ue.currentProgram;(St===!0||ls===!0)&&(dn=ls===!0?Vn(z,F,G,_e,Ct):Cn(z,F,G),U&&z.isNodeMaterial&&U.onUpdateProgram(z,dn,Ue));let lo=!1,Wi=!1,cs=!1,xt=dn.getUniforms(),sn=Ue.uniforms;if(xe.useProgram(dn.program)&&(lo=!0,Wi=!0,cs=!0),z.id!==W&&(W=z.id,Wi=!0),lo||$!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xt.setValue(N,"projectionMatrix",b.projectionMatrix),xt.setValue(N,"viewMatrix",b.matrixWorldInverse);let jt=xt.map.cameraPosition;jt!==void 0&&jt.setValue(N,Ve.setFromMatrixPosition(b.matrixWorld)),ht.logarithmicDepthBuffer&&xt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&xt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,Wi=!0,cs=!0)}if(Ue.needsLights&&(_n.state.sunShadowMap.length>0&&xt.setValue(N,"sunShadowMap",_n.state.sunShadowMap,Ze),_n.state.directionalShadowMap.length>0&&xt.setValue(N,"directionalShadowMap",_n.state.directionalShadowMap,Ze),_n.state.spotShadowMap.length>0&&xt.setValue(N,"spotShadowMap",_n.state.spotShadowMap,Ze),_n.state.pointShadowMap.length>0&&xt.setValue(N,"pointShadowMap",_n.state.pointShadowMap,Ze)),G.isSkinnedMesh){xt.setOptional(N,G,"bindMatrix"),xt.setOptional(N,G,"bindMatrixInverse");let Ft=G.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),xt.setValue(N,"boneTexture",Ft.boneTexture,Ze))}G.isBatchedMesh&&(xt.setOptional(N,G,"batchingTexture"),xt.setValue(N,"batchingTexture",G._matricesTexture,Ze),xt.setOptional(N,G,"batchingIdTexture"),xt.setValue(N,"batchingIdTexture",G._indirectTexture,Ze),xt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&xt.setValue(N,"batchingColorTexture",G._colorsTexture,Ze));let ni=X.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&J.update(G,X,dn),(Wi||Ue.receiveShadow!==G.receiveShadow)&&(Ue.receiveShadow=G.receiveShadow,xt.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(sn.envMapIntensity.value=F.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=P_()),Wi){if(xt.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ue.needsLights&&Wn(sn,cs),Se&&z.fog===!0&&ue.refreshFogUniforms(sn,Se),ue.refreshMaterialUniforms(sn,z,me,Pe,E.state.transmissionRenderTarget[b.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ft=S,jt=0;for(let Ei of E.state.lightProbeGridArray)Ei.texture!==null&&(Ft.textures[jt]=Ei.texture,Ft.min[jt]=Ei.boundingBox.min,Ft.max[jt]=Ei.boundingBox.max,Ft.resolution[jt]=Ei.resolution,jt++);for(let Ei in Ft)Ft[Ei].length=jt;sn.probesSH.value=Ft.textures,sn.probesMin.value=Ft.min,sn.probesMax.value=Ft.max,sn.probesResolution.value=Ft.resolution}_r.upload(N,xn(Ue),sn,Ze)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_r.upload(N,xn(Ue),sn,Ze),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&xt.setValue(N,"center",G.center),xt.setValue(N,"modelViewMatrix",G.modelViewMatrix),xt.setValue(N,"normalMatrix",G.normalMatrix),xt.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Ft=z.uniformsGroups;for(let jt=0,Ei=Ft.length;jt<Ei;jt++){let lh=Ft[jt];Be.update(lh,dn),Be.bind(lh,dn)}}return dn}function Wn(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Pn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,F,X){let z=De.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),De.get(b.texture).__webglTexture=F,De.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let X=De.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){ie=b,V=F,k=X;let z=null,G=!1,Se=!1;if(b){let _e=De.get(b);if(_e.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(N.FRAMEBUFFER,_e.__webglFramebuffer),K.copy(b.viewport),Re.copy(b.scissor),Ne=b.scissorTest,xe.viewport(K),xe.scissor(Re),xe.setScissorTest(Ne),W=-1;return}else if(_e.__webglFramebuffer===void 0)Ze.setupRenderTarget(b);else if(_e.__hasExternalTextures)Ze.rebindTextures(b,De.get(b.texture).__webglTexture,De.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let tt=b.depthTexture;if(_e.__boundDepthTexture!==tt){if(tt!==null&&De.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(b)}}let Ee=b.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let He=De.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[F])?z=He[F][X]:z=He[F],G=!0):b.samples>0&&Ze.useMultisampledRTT(b)===!1?z=De.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[X]:z=He,K.copy(b.viewport),Re.copy(b.scissor),Ne=b.scissorTest}else K.copy(ke).multiplyScalar(me).floor(),Re.copy(Xe).multiplyScalar(me).floor(),Ne=qe;if(X!==0&&(z=H),xe.bindFramebuffer(N.FRAMEBUFFER,z)&&xe.drawBuffers(b,z),xe.viewport(K),xe.scissor(Re),xe.setScissorTest(Ne),G){let _e=De.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,_e.__webglTexture,X)}else if(Se){let _e=F;for(let Ee=0;Ee<b.textures.length;Ee++){let He=De.get(b.textures[Ee]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ee,He.__webglTexture,X,_e)}}else if(b!==null&&X!==0){let _e=De.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,X)}W=-1};function kr(b){let F=De.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=ht.textureFormatReadable(b.format),F.__typeReadable=ht.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,X,z,G,Se,Le,_e=0){if(!(b&&b.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){xe.bindFramebuffer(N.FRAMEBUFFER,Ee);try{let He=b.textures[_e],tt=He.format,ft=He.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let Fe=kr(He);if(Fe.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G&&N.readPixels(F,X,z,G,re.convert(tt),re.convert(ft),Se)}finally{let He=ie!==null?De.get(ie).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,z,G,Se,Le,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G){xe.bindFramebuffer(N.FRAMEBUFFER,Ee);let He=b.textures[_e],tt=He.format,ft=He.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let Fe=kr(He);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(F,X,z,G,re.convert(tt),re.convert(ft),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Gt=ie!==null?De.get(ie).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,Gt);let Ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Af(N,Ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(Ct),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,X=0){let z=Math.pow(2,-X),G=Math.floor(b.image.width*z),Se=Math.floor(b.image.height*z),Le=F!==null?F.x:0,_e=F!==null?F.y:0;Ze.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Le,_e,G,Se),xe.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,z=null,G=0,Se=0){let Le,_e,Ee,He,tt,ft,Fe,pt,Gt,Ct=b.isCompressedTexture?b.mipmaps[Se]:b.image;if(X!==null)Le=X.max.x-X.min.x,_e=X.max.y-X.min.y,Ee=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,tt=X.min.y,ft=X.isBox3?X.min.z:0;else{let xt=Math.pow(2,-G);Le=Math.floor(Ct.width*xt),_e=Math.floor(Ct.height*xt),b.isDataArrayTexture?Ee=Ct.depth:b.isData3DTexture?Ee=Math.floor(Ct.depth*xt):Ee=1,He=0,tt=0,ft=0}z!==null?(Fe=z.x,pt=z.y,Gt=z.z):(Fe=0,pt=0,Gt=0);let At=re.convert(F.format),un=re.convert(F.type),Ue;F.isData3DTexture?(Ze.setTexture3D(F,0),Ue=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ze.setTexture2DArray(F,0),Ue=N.TEXTURE_2D_ARRAY):(Ze.setTexture2D(F,0),Ue=N.TEXTURE_2D),xe.activeTexture(N.TEXTURE0),xe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),xe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xe.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=xe.getParameter(N.UNPACK_ROW_LENGTH),St=xe.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=xe.getParameter(N.UNPACK_SKIP_PIXELS),dn=xe.getParameter(N.UNPACK_SKIP_ROWS),lo=xe.getParameter(N.UNPACK_SKIP_IMAGES);xe.pixelStorei(N.UNPACK_ROW_LENGTH,Ct.width),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ct.height),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,He),xe.pixelStorei(N.UNPACK_SKIP_ROWS,tt),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,ft);let Wi=b.isDataArrayTexture||b.isData3DTexture,cs=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let xt=De.get(b),sn=De.get(F),ni=De.get(xt.__renderTarget),Ft=De.get(sn.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,ni.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let jt=0;jt<Ee;jt++)Wi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(b).__webglTexture,G,ft+jt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(F).__webglTexture,Se,Gt+jt)),N.blitFramebuffer(He,tt,He+Le,tt+_e,Fe,pt,Fe+Le,pt+_e,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||De.has(b)){let xt=De.get(b),sn=De.get(F);xe.bindFramebuffer(N.READ_FRAMEBUFFER,P),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let ni=0;ni<Ee;ni++)Wi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,G,ft+ni):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,G),cs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,Se,Gt+ni):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,Se),G!==0?N.blitFramebuffer(He,tt,He+Le,tt+_e,Fe,pt,Fe+Le,pt+_e,N.COLOR_BUFFER_BIT,N.NEAREST):cs?N.copyTexSubImage3D(Ue,Se,Fe,pt,Gt+ni,He,tt,Le,_e):N.copyTexSubImage2D(Ue,Se,Fe,pt,He,tt,Le,_e);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else cs?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Ue,Se,Fe,pt,Gt,Le,_e,Ee,At,un,Ct.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,Se,Fe,pt,Gt,Le,_e,Ee,At,Ct.data):N.texSubImage3D(Ue,Se,Fe,pt,Gt,Le,_e,Ee,At,un,Ct):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,Fe,pt,Le,_e,At,un,Ct.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,Fe,pt,Ct.width,Ct.height,At,Ct.data):N.texSubImage2D(N.TEXTURE_2D,Se,Fe,pt,Le,_e,At,un,Ct);xe.pixelStorei(N.UNPACK_ROW_LENGTH,_n),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),xe.pixelStorei(N.UNPACK_SKIP_ROWS,dn),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,lo),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Ue),xe.unbindTexture()},this.initRenderTarget=function(b){De.get(b).__webglFramebuffer===void 0&&Ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ze.setTextureCube(b,0):b.isData3DTexture?Ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ze.setTexture2DArray(b,0):Ze.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){V=0,k=0,ie=null,xe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function I_(n,e,t){if(e<=n)return t<e?0:1;let i=(t-n)/(e-n);return i=i<0?0:i>1?1:i,i*i*(3-2*i)}function D_(n,e,t,i){if(n.kind==="axis-band"){let x=n.axis==="x"?e:n.axis==="z"?i:t,T=n.min,S=n.max;return x<T?T-x:x>S?x-S:-Math.min(x-T,S-x)}if(n.kind==="ellipsoid"){let[x,T,S]=n.center,[R,E,y]=n.radii;return(Math.sqrt(((e-x)/R)**2+((t-T)/E)**2+((i-S)/y)**2)-1)*Math.min(R,E,y)}let[s,r,a]=n.start,[o,l,c]=n.end,u=o-s,d=l-r,h=c-a,f=u*u+d*d+h*h,g=f>0?((e-s)*u+(t-r)*d+(i-a)*h)/f:0;g=g<0?0:g>1?1:g;let _=Math.sqrt((e-(s+u*g))**2+(t-(r+d*g))**2+(i-(a+h*g))**2),m=n.startRadius,p=n.endRadius;return _-(m+(p-m)*g)}function L_(n,e,t,i){let s=D_(n,e,t,i);return n.softness<=0?s<=0?1:0:1-I_(-n.softness*.5,n.softness*.5,s)}function N_(n,e,t){let i=n.getAttribute("position"),s=new Float32Array(i.count*3),r=new ze(e),a=new ze,o=new ze,l=t.map(c=>new ze(c.color));for(let c=0;c<i.count;c+=1){let u=i.getX(c),d=i.getY(c),h=i.getZ(c);o.copy(r);for(let f=0;f<t.length;f+=1){let g=L_(t[f],u,d,h);g<=0||(a.copy(l[f]),o.lerp(a,g))}s[c*3]=o.r,s[c*3+1]=o.g,s[c*3+2]=o.b}n.setAttribute("color",new Mn(s,3))}function F_(n,e){let t=new cr;if(n.length>0){t.moveTo(n[0][0],n[0][1]);for(let i=1;i<n.length;i+=1)t.lineTo(n[i][0],n[i][1])}for(let i of e??[]){if(i.length<3)continue;let s=new ys;s.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r+=1)s.lineTo(i[r][0],i[r][1]);s.closePath(),t.holes.push(s)}return t}function U_(n,e,t,i,s=24){let r=[];for(let a=0;a<s;a+=1){let o=a/s*Math.PI*2;r.push([n+Math.cos(o)*t,e+Math.sin(o)*i])}return r}function ns(n){let e=[...n.holes??[],...(n.ovalHoles??[]).map(i=>U_(i.cx,i.cy,i.rx,i.ry))],t=F_(n.points,e);return new _a(t,{depth:n.depth,bevelEnabled:!1,steps:1})}function O_(n){let e=n.points.map(([t,i])=>new ce(Math.max(1e-4,t),i));return new ba(e,n.segments??24)}function k_(n){let e=2166136261;for(let t=0;t<n.length;t+=1)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Mt(n,e,t){if(typeof n=="number")return n;if(n&&typeof n=="object"){let i=n;for(let s of e)if(typeof i[s]=="number")return i[s]}return t}function B_(n){let e=/^#[0-9a-f]{3}$/i.test(n)?"#"+n.slice(1).split("").map(i=>i+i).join(""):n,t=/^#[0-9a-f]{6}$/i.test(e)?Number.parseInt(e.slice(1),16):9075295;return[Sr(t>>16&255),Sr(t>>8&255),Sr(t&255)]}function H_(n){let e=n.colorVariation?.palette;if(Array.isArray(e)&&e.length>0)return e.filter(s=>typeof s=="string");let t=n.albedo?.secondary;return[n.baseColor??n.color??n.albedo?.dominant,...Array.isArray(t)?t:[]].filter(s=>typeof s=="string"&&s.startsWith("#"))}function Ht(n){return Math.max(0,Math.min(1,n))}function Sr(n){return Math.max(30,Math.min(240,Math.round(n)))}function z_(n){return Math.max(.02,Math.min(1,n))}function yp(n){return Math.max(1,Math.min(2.5,n))}function G_(n){return n>=.5?1:0}function V_(n){let e=typeof n.baseColor=="string"?n.baseColor:"#8A7A5F";return new ze().setStyle(e,Wt)}function vp(n){return n*n*(3-2*n)}function gc(n,e,t,i,s){let r=(n%i+i)%i,a=(e%s+s)%s,o=Math.imul(r+t*17,374761393)^Math.imul(a+t*31,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967295}function W_(n,e,t,i,s){let r=n*i,a=e*s,o=Math.floor(r),l=Math.floor(a),c=vp(r-o),u=vp(a-l),d=gc(o,l,t,i,s),h=gc(o+1,l,t,i,s),f=gc(o,l+1,t,i,s),g=gc(o+1,l+1,t,i,s);return Bt.lerp(Bt.lerp(d,h,c),Bt.lerp(f,g,c),u)}function X_(n){let t=(Array.isArray(n.surfaceFrequencyBands)?n.surfaceFrequencyBands:[]).flatMap(i=>{if(!i||typeof i!="object")return[];let s=i,r=typeof s.frequency=="number"?s.frequency:0,a=typeof s.amplitude=="number"?s.amplitude:0;if(r<=0||a<=0)return[];let o=Array.isArray(s.stretch)?s.stretch:[1,1],l=`${String(s.pattern??"")} ${String(s.role??"")}`.toLowerCase();return[{frequency:r,amplitude:a,stretchX:typeof o[0]=="number"?Math.max(.1,o[0]):1,stretchY:typeof o[1]=="number"?Math.max(.1,o[1]):1,ridge:/(ridge|groove|grain|fiber|striated|crack)/.test(l)}]});return t.length>0?t:[{frequency:2,amplitude:.42,stretchX:1,stretchY:1,ridge:!1},{frequency:12,amplitude:.22,stretchX:1,stretchY:1,ridge:!1},{frequency:56,amplitude:.08,stretchX:1,stretchY:1,ridge:!1}]}function Md(n,e,t,i){let s=0,r=0;for(let a=0;a<t.length;a+=1){let o=t[a],l=Math.max(1,Math.round(o.frequency*o.stretchX)),c=Math.max(1,Math.round(o.frequency*o.stretchY)),u=W_(n,e,i+a*1013,l,c);o.ridge&&(u=1-Math.abs(u*2-1)),s+=u*o.amplitude,r+=o.amplitude}return r>0?Ht(s/r):.5}function q_(n,e){if(n.length===1)return n[0];let t=Ht(e)*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),s=t-i,r=n[i],a=n[i+1];return[Math.round(Bt.lerp(r[0],a[0],s)),Math.round(Bt.lerp(r[1],a[1],s)),Math.round(Bt.lerp(r[2],a[2],s))]}function xp(n){let e=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);return e?[Sr(Number(e[1])),Sr(Number(e[2])),Sr(Number(e[3]))]:[138,122,95]}function Y_(n,e,t){let i=n.stops.length>=2?n.stops:[{offset:0,color:"rgba(138,122,95,1)"},{offset:1,color:"rgba(138,122,95,1)"}],s;if(n.type==="radial"){let[u,d]=n.axis,h=e-u,f=t-d,g=Math.max(.001,Math.hypot(Math.max(u,1-u),Math.max(d,1-d)));s=Ht(Math.hypot(h,f)/g)}else{let[u,d]=n.axis,h=(e-.5)*u+(t-.5)*d,f=.5*(Math.abs(u)+Math.abs(d))||.5;s=Ht(h/f+.5)}let r=s*(i.length-1),a=Math.min(i.length-2,Math.max(0,Math.floor(r))),o=r-a,l=xp(i[a].color),c=xp(i[a+1].color);return[Bt.lerp(l[0],c[0],o),Bt.lerp(l[1],c[1],o),Bt.lerp(l[2],c[2],o)]}function Ga(n,e,t,i,s){n[e]=Math.max(0,Math.min(255,Math.round(t))),n[e+1]=Math.max(0,Math.min(255,Math.round(i))),n[e+2]=Math.max(0,Math.min(255,Math.round(s))),n[e+3]=255}function Va(n){let e=document.createElement("canvas");return e.width=n,e.height=n,e}function Wa(n,e,t,i){let s=new kn(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[2,2];return s.colorSpace=e,s.wrapS=ai,s.wrapT=ai,s.repeat.set(typeof a[0]=="number"?a[0]:2,typeof a[1]=="number"?a[1]:2),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function Xa(n,e){let t=n.referencePbr;if(!t||typeof t!="object"||t.usable===!1)return null;let i=typeof t.confidence=="number"?t.confidence:typeof t.estimatedFidelity=="number"?t.estimatedFidelity:0,s=typeof t.targetThreshold=="number"?t.targetThreshold:.7;if(i<s)return null;let r=t.maps;if(!r||typeof r!="object")return null;let a=r[e];if(!a||typeof a!="object")return null;let o=a,l=typeof o.url=="string"&&o.url.trim()?o.url:o.path;return typeof l=="string"&&l.trim()?l:null}function qa(n,e,t,i){let s=new Ta().load(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[1,1];return s.colorSpace=e,s.wrapS=ai,s.wrapT=ai,s.repeat.set(typeof a[0]=="number"?a[0]:1,typeof a[1]=="number"?a[1]:1),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function Z_(n,e){let t=Xa(n,"albedo"),i=Xa(n,"roughness"),s=Xa(n,"height"),r=Xa(n,"normal"),a=Xa(n,"ao");return!t||!i||!s||!r||!a?null:{albedo:qa(t,Wt,n,e),roughness:qa(i,tn,n,e),height:qa(s,tn,n,e),normal:qa(r,tn,n,e),ao:qa(a,tn,n,e),source:"reference-pixel-extraction"}}function J_(n,e,t){if(typeof document>"u")return null;let i=(t.qualityPriority??"reference-fidelity")==="reference-fidelity",s=t.textureSize??e.textureResolution,r=typeof s=="number"&&Number.isFinite(s)?s:i?1024:512,a=Math.max(256,Math.min(2048,2**Math.round(Math.log2(r)))),o={albedo:Va(a),roughness:Va(a),height:Va(a),normal:Va(a),ao:Va(a)},l={albedo:o.albedo.getContext("2d"),roughness:o.roughness.getContext("2d"),height:o.height.getContext("2d"),normal:o.normal.getContext("2d"),ao:o.ao.getContext("2d")};if(!l.albedo||!l.roughness||!l.height||!l.normal||!l.ao)return null;let c={albedo:l.albedo.createImageData(a,a),roughness:l.roughness.createImageData(a,a),height:l.height.createImageData(a,a),normal:l.normal.createImageData(a,a),ao:l.ao.createImageData(a,a)},u=k_(n),d=X_(e),h=new Float32Array(a*a),f=new Float32Array(a*a),g=H_(e),_=typeof e.baseColor=="string"?e.baseColor:"#8A7A5F",m=(g.length>=2?g:[_,"#6E614B","#A08F70"]).map(B_),p=Ht(Mt(e.roughness,["base"],.76)),x=Ht(Mt(e.roughness,["variation"],.18)),T=Ht(Mt(e.colorVariation,["amplitude","variation"],.18)),S=Ht(Mt(e.colorVariation,["heightCorrelation"],.3)),R=e.colorGradient;for(let M=0;M<a;M+=1){let L=M/a;for(let A=0;A<a;A+=1){let I=A/a,U=M*a+A,H=Md(I,L,d,u+101),P=Md(I,L,d,u+7001),B=Md(I,L,d,u+15013);h[U]=H,f[U]=Ht(p+(P-.5)*x*2);let V;if(R)V=Y_(R,I,L);else{let k=Ht(.5+(B-.5)*T*2+(H-.5)*S);V=q_(m,k)}Ga(c.albedo.data,U*4,V[0],V[1],V[2])}}let E=Math.max(.05,Mt(e.normal,["strength","amplitude"],.35)),y=Ht(Mt(e.ambientOcclusion,["cavityStrength","strength"],.35));for(let M=0;M<a;M+=1){let L=(M-1+a)%a*a,A=(M+1)%a*a;for(let I=0;I<a;I+=1){let U=(I-1+a)%a,H=(I+1)%a,P=M*a+I,B=h[P],V=(h[M*a+H]-h[M*a+U])*E*6,k=(h[A+I]-h[L+I])*E*6,ie=1/Math.sqrt(V*V+k*k+1),W=-V*ie,$=-k*ie,K=ie,Re=(h[M*a+U]+h[M*a+H]+h[L+I]+h[A+I])*.25,Ne=Math.max(0,Re-B),q=Ht(1-y*(Ne*12+(1-B)*.16)),oe=P*4,we=B*255,Pe=f[P]*255;Ga(c.height.data,oe,we,we,we),Ga(c.roughness.data,oe,Pe,Pe,Pe),Ga(c.normal.data,oe,(W*.5+.5)*255,($*.5+.5)*255,(K*.5+.5)*255),Ga(c.ao.data,oe,q*255,q*255,q*255)}}return l.albedo.putImageData(c.albedo,0,0),l.roughness.putImageData(c.roughness,0,0),l.height.putImageData(c.height,0,0),l.normal.putImageData(c.normal,0,0),l.ao.putImageData(c.ao,0,0),{albedo:Wa(o.albedo,Wt,e,t),roughness:Wa(o.roughness,tn,e,t),height:Wa(o.height,tn,e,t),normal:Wa(o.normal,tn,e,t),ao:Wa(o.ao,tn,e,t),source:"procedural"}}function Es(n,e,t,i=!1){let r=e.textureless?.declared===!0?null:Z_(e,t)??J_(n,e,t),a=new Sa({color:r?16777215:V_(e),roughness:r?1:Ht(Mt(e.roughness,["base"],.76)),metalness:G_(Mt(e.metalness,["base"],0)),clearcoat:Ht(Mt(e.clearcoat,["base","amount"],0)),clearcoatRoughness:Ht(Mt(e.clearcoatRoughness,["base"],.25)),transmission:Ht(Mt(e.transmission,["base","amount"],0)),ior:yp(Mt(e.ior,["base","value"],1.5)),thickness:Math.max(0,Mt(e.thickness,["base","amount"],0)),attenuationDistance:Math.max(.001,Mt(e.attenuationDistance,["base","value"],1/0)),attenuationColor:new ze(typeof e.attenuationColor=="string"?e.attenuationColor:"#ffffff"),sheen:Ht(Mt(e.sheen,["base","amount"],0)),sheenColor:new ze(typeof e.sheenColor=="string"?e.sheenColor:"#ffffff"),sheenRoughness:Ht(Mt(e.sheenRoughness,["base"],1)),iridescence:Ht(Mt(e.iridescence,["base","amount"],0)),iridescenceIOR:yp(Mt(e.iridescenceIOR,["base","value"],1.3)),anisotropy:Ht(Mt(e.anisotropy,["base","amount"],0)),anisotropyRotation:Mt(e.anisotropy,["rotation"],0),specularIntensity:z_(Mt(e.specularF0??e.f0??e.specularIntensity,["base","value"],1)),specularColor:new ze(typeof e.specularColor=="string"?e.specularColor:"#ffffff"),emissive:new ze(typeof e.emissive=="string"?e.emissive:"#000000"),emissiveIntensity:Math.max(0,Mt(e.emissiveIntensity,["base"],1)),opacity:Ht(Mt(e.opacity,["base"],1)),transparent:Mt(e.transmission,["base","amount"],0)>0||Mt(e.opacity,["base"],1)<1,alphaTest:Math.max(0,Mt(e.alpha,["cutoff","alphaTest"],0)),wireframe:t.wireframe??!1,side:e.doubleSided===!0?Jn:_i,flatShading:e.flatShading===!0});if(r){a.map=r.albedo,a.roughnessMap=r.roughness,a.normalMap=r.normal,a.normalScale.setScalar(Math.max(.05,Mt(e.normal,["strength","amplitude"],.35))),a.aoMap=r.ao,a.aoMap.channel=0,a.aoMapIntensity=Mt(e.ambientOcclusion,["cavityStrength","strength"],.35);let o=i||e.denseMesh===!0||e.geometryDensity==="dense"||e.topologyClass==="dense",l=Math.max(0,Mt(e.bump,["amplitude","strength"],0)),c=o?Math.max(.05,l):l;c>0&&(a.bumpMap=r.height,a.bumpScale=c);let u=Math.max(0,Mt(e.displacement,["amplitude","strength"],0)),d=o?Math.max(.005,u):u;d>0&&(a.displacementMap=r.height,a.displacementScale=d,a.displacementBias=-d*.5)}return a.envMapIntensity=Mt(e,["envMapIntensity"],.8),a.userData.sculptMaterial=e,a.userData.proceduralMapsIndependent=!0,a.userData.pbrConstraints={albedoRange:[30,240],binaryMetalness:!0,f0Range:[.02,1],iorRange:[1,2.5]},a.userData.pbrTextureSource=r?.source??"flat-fallback",a.userData.referencePbr=e.referencePbr??null,a.userData.referenceMaterialId=e.referenceMaterialId??e.materialReference?.profileId??null,a.userData.materialEvidence=e.materialEvidence??null,a.userData.validationViews=e.materialReference?.validationViews??[],a.needsUpdate=!0,a}function _p(n,e){return Array.isArray(n)&&n.length===3&&n.every(t=>typeof t=="number")?new D(n[0],n[1],n[2]):new D(e[0],e[1],e[2])}function bp(n,e){return typeof n=="number"&&Number.isFinite(n)?n:e}function Pt(n){if(!n||typeof n!="object")return null;let e=n,t=_p(e.localStart,[0,0,0]),s=_p(e.localEnd,[0,1,0]).clone().sub(t),r=s.length();if(r<=1e-4)return null;let a=s.clone().normalize(),o=new Yn().setFromUnitVectors(new D(0,1,0),a),l=Math.max(.005,bp(e.baseRadius,.06)),c=Math.max(.003,bp(e.endRadius,l*.55));return{start:t,midpoint:s.multiplyScalar(.5),quaternion:o,length:r,baseRadius:l,endRadius:c}}function Sp(n={}){let e=new at;e.name="Atlantic Salmon",e.userData.reconstructionEvidence={itemFamily:null,subtype:null,componentAdapter:null,route:null,exactnessTier:null,referenceCamera:{solved:!1,fovDegrees:40,aspect:1,orientation:{yaw:0,pitch:0,roll:0},positionHint:[0,0,3],note:"For likeness work, solve the reference camera (forge/stage1_intake/solve_camera_pose.py) so the review render aligns with the photo and the reference can be projected. Confirm by overlay review."},approximationNotes:[]},e.userData.materialPipeline={},e.userData.materialReferenceRegistry=null;let t={};t.skin=Es("skin",{id:"skin",name:"Wet salmon skin (vertex-painted countershade)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#ffffff",color:"#ffffff",albedo:{dominant:"#3A5851",secondary:["#4A665C","#617C6F","#2F4A41"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#3A5851","#4A665C","#617C6F","#2F4A41","#7C998D"],pattern:"reference-derived pixel palette",amplitude:.13,heightCorrelation:.42},roughness:{base:.69,variation:.107,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"dorsal-speckles",region:"dorsal-flank",kind:"spot-pattern",color:"#1d2622"},{id:"lateral-line",region:"mid-flank",kind:"line",color:"#6f817b"},{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#ADBAB8","#405B4F","#9AAFAA","#A3AFAF","#979C9A"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["salmon_ref_iso.png: scale pattern period is 1-2 px at 640x480 source resolution (below texel evidence threshold)","identity is the dorsal/ventral countershade boundary, carried by vertexPaint (vertex_region_gate)","extract_pbr_evidence confidence 0.86 recorded in material-evidence/skin-report.json (maps not used)"]}},n),t.fin=Es("fin",{id:"fin",name:"Fin membrane",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#575b4b",color:"#575b4b",albedo:{dominant:"#565C49",secondary:["#646A56","#484D3C","#36382E"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#565C49","#646A56","#484D3C","#36382E","#757C67"],pattern:"reference-derived pixel palette",amplitude:.098,heightCorrelation:.42},roughness:{base:.702,variation:.065,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#585A4C","#626855","#616653","#4A4D40","#393935"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-fin.png: fin rays ~1 px wide at source resolution; crop bleeds background at edges","extract_pbr_evidence confidence 0.847 recorded in material-evidence/fin-report.json (maps not used)"]}},n),t.eye=Es("eye",{id:"eye",name:"Eye (amber iris)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#6e7a6a",color:"#6e7a6a",albedo:{dominant:"#556758",secondary:["#2D3D31","#405244","#131712"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#556758","#2D3D31","#405244","#131712","#6D7C68"],pattern:"reference-derived pixel palette",amplitude:.176,heightCorrelation:.42},roughness:{base:.69,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#4C5F55","#596957","#4B5548","#4C544E","#4A5B51"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-eye.png: 28x20 px crop, iris reads as flat pale ring","extract_pbr_evidence confidence 0.86 recorded in material-evidence/eye-report.json (maps not used)"]}},n),t.pupil=Es("pupil",{id:"pupil",name:"Pupil",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#1c231a",color:"#1c231a",albedo:{dominant:"#0E120D",secondary:["#171E16","#2A3227","#5D6B56"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0E120D","#171E16","#2A3227","#5D6B56","#43503E"],pattern:"reference-derived pixel palette",amplitude:.161,heightCorrelation:.42},roughness:{base:.686,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#5F6D57","#525F4E","#21291F","#151914","#111210"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-pupil.png: 8x7 px flat dark disc","extract_pbr_evidence confidence 0.847 recorded in material-evidence/pupil-report.json (maps not used)"]}},n),t.mouth=Es("mouth",{id:"mouth",name:"Mouth slit",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#2b3733",color:"#2b3733",albedo:{dominant:"#14191A",secondary:["#546B63","#060C0C","#3B4F47"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#14191A","#546B63","#060C0C","#3B4F47","#293230"],pattern:"reference-derived pixel palette",amplitude:.169,heightCorrelation:.42},roughness:{base:.691,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#1D2726","#2C3832","#3A4C46","#272F2E","#404147"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-mouth.png: 1-2 px dark line","extract_pbr_evidence confidence 0.86 recorded in material-evidence/mouth-report.json (maps not used)"]}},n),t.louse=Es("louse",{id:"louse",name:"Sea louse carapace",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#726753",color:"#726753",albedo:{dominant:"#B1BAB5",secondary:["#989F99","#717872","#47453D"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#B1BAB5","#989F99","#717872","#47453D","#D4D5CE"],pattern:"reference-derived pixel palette",amplitude:.194,heightCorrelation:.42},roughness:{base:.697,variation:.055,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:.05,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"plastic",texturePalette:["#91A5A3","#ABB8B3","#B2B2AD","#A1A7A1","#B0B9B4"],proceduralTexture:"flat-clearcoat",clearcoat:{base:.2,variation:0},clearcoatRoughness:{base:.3,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.7,textureless:{declared:!0,evidence:["warm-pixel sample: lice are 3-6 px blobs, no internal detail","extract_pbr_evidence confidence 0.86 recorded in material-evidence/louse-report.json (maps not used)"]}},n),t.jaw=Es("jaw",{id:"jaw",name:"Lower jaw skin (pale)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#c3ccca",color:"#c3ccca",albedo:{dominant:"#0C0C0F",secondary:["#151418","#050508","#202A2A"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0C0C0F","#151418","#050508","#202A2A","#3E4F4F"],pattern:"reference-derived pixel palette",amplitude:.082,heightCorrelation:.42},roughness:{base:.68,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#212527","#3F4441","#646968","#646A69","#919997"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-jaw.png: flat pale region, no visible grain","extract_pbr_evidence confidence 0.838 recorded in material-evidence/jaw-report.json (maps not used)"]}},n);let i={root:e},s={},r={},a={},o={},l=Pt(null),c=new at;c.name="Salmon body__pivot",c.scale.set(1,1,1),l?(c.position.copy(l.start),c.rotation.set(1.5707963267948966,0,0)):(c.position.set(0,0,0),c.rotation.set(1.5707963267948966,0,0)),c.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},c.userData.actionProfile={animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},(i.root??e).add(c),i.root=c;let u=l?new ut(l.endRadius,l.baseRadius,l.length,8,4):O_({points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28});l||u.scale(.55,1,1),N_(u,"#c3ccca",[{id:"dorsal-dark",kind:"axis-band",color:"#305049",softness:.04,axis:"z",min:-.2,max:-.035},{id:"flank-mid",kind:"axis-band",color:"#8fa39d",softness:.03,axis:"z",min:-.035,max:.02},{id:"head-teal",kind:"ellipsoid",color:"#4f6e66",softness:.04,center:[0,.38,-.01],radii:[.08,.12,.1]},{id:"lower-jaw-pale",kind:"ellipsoid",color:"#e6e8e2",softness:.015,center:[0,.44,.045],radii:[.04,.06,.03]}]);let d=new Ge(u,t.skin??new dt({color:8947848}));d.name="Salmon body",d.material=d.material.clone(),d.material.vertexColors=!0,d.material.color.setRGB(1,1,1),l&&(d.position.copy(l.midpoint),d.quaternion.copy(l.quaternion)),d.castShadow=n.castShadow??!0,d.receiveShadow=n.receiveShadow??!0,d.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},c.add(d),s.root=d,a.root={type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o.root??(o.root=[]),o.root.push(c);let h=Pt(null),f=new at;f.name="Caudal fin__pivot",f.scale.set(1,1,1),h?(f.position.copy(h.start),f.rotation.set(-1.5708,-1.5708,0)):(f.position.set(.004,-.415,0),f.rotation.set(-1.5708,-1.5708,0)),f.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.userData.actionProfile={animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(f),i["caudal-fin"]=f;let g=h?new ut(h.endRadius,h.baseRadius,h.length,8,4):ns({points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008});h||g.scale(1,1,1);let _=new Ge(g,t.fin??new dt({color:8947848}));_.name="Caudal fin",h&&(_.position.copy(h.midpoint),_.quaternion.copy(h.quaternion)),_.castShadow=n.castShadow??!0,_.receiveShadow=n.receiveShadow??!0,_.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.add(_),s["caudal-fin"]=_,a["caudal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["caudal-fin"]??(o["caudal-fin"]=[]),o["caudal-fin"].push(f);let m=Pt(null),p=new at;p.name="Dorsal fin__pivot",p.scale.set(1,1,1),m?(p.position.copy(m.start),p.rotation.set(-1.5708,-1.5708,0)):(p.position.set(.003,-.2,-.105),p.rotation.set(-1.5708,-1.5708,0)),p.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(p),i["dorsal-fin"]=p;let x=m?new ut(m.endRadius,m.baseRadius,m.length,8,4):ns({points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006});m||x.scale(1,1,1);let T=new Ge(x,t.fin??new dt({color:8947848}));T.name="Dorsal fin",m&&(T.position.copy(m.midpoint),T.quaternion.copy(m.quaternion)),T.castShadow=n.castShadow??!0,T.receiveShadow=n.receiveShadow??!0,T.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.add(T),s["dorsal-fin"]=T,a["dorsal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["dorsal-fin"]??(o["dorsal-fin"]=[]),o["dorsal-fin"].push(p);let S=Pt(null),R=new at;R.name="Adipose fin__pivot",R.scale.set(1,1,1),S?(R.position.copy(S.start),R.rotation.set(-1.5708,-1.5708,0)):(R.position.set(.003,-.3,-.058),R.rotation.set(-1.5708,-1.5708,0)),R.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},R.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(R),i["adipose-fin"]=R;let E=S?new ut(S.endRadius,S.baseRadius,S.length,8,4):ns({points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006});S||E.scale(1,1,1);let y=new Ge(E,t.fin??new dt({color:8947848}));y.name="Adipose fin",S&&(y.position.copy(S.midpoint),y.quaternion.copy(S.quaternion)),y.castShadow=n.castShadow??!0,y.receiveShadow=n.receiveShadow??!0,y.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},R.add(y),s["adipose-fin"]=y,a["adipose-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["adipose-fin"]??(o["adipose-fin"]=[]),o["adipose-fin"].push(R);let M=Pt(null),L=new at;L.name="Anal fin__pivot",L.scale.set(1,1,1),M?(L.position.copy(M.start),L.rotation.set(-1.5708,-1.5708,0)):(L.position.set(.003,-.27,.06),L.rotation.set(-1.5708,-1.5708,0)),L.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},L.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(L),i["anal-fin"]=L;let A=M?new ut(M.endRadius,M.baseRadius,M.length,8,4):ns({points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006});M||A.scale(1,1,1);let I=new Ge(A,t.fin??new dt({color:8947848}));I.name="Anal fin",M&&(I.position.copy(M.midpoint),I.quaternion.copy(M.quaternion)),I.castShadow=n.castShadow??!0,I.receiveShadow=n.receiveShadow??!0,I.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},L.add(I),s["anal-fin"]=I,a["anal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["anal-fin"]??(o["anal-fin"]=[]),o["anal-fin"].push(L);let U=Pt(null),H=new at;H.name="Pectoral fin L__pivot",H.scale.set(1,1,1),U?(H.position.copy(U.start),H.rotation.set(-0,-1.4208,1.5708)):(H.position.set(.062,.19,.085),H.rotation.set(-0,-1.4208,1.5708)),H.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(H),i["pectoral-fin-l"]=H;let P=U?new ut(U.endRadius,U.baseRadius,U.length,8,4):ns({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});U||P.scale(1,1,1);let B=new Ge(P,t.fin??new dt({color:8947848}));B.name="Pectoral fin L",U&&(B.position.copy(U.midpoint),B.quaternion.copy(U.quaternion)),B.castShadow=n.castShadow??!0,B.receiveShadow=n.receiveShadow??!0,B.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.add(B),s["pectoral-fin-l"]=B,a["pectoral-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-l"]??(o["pectoral-fin-l"]=[]),o["pectoral-fin-l"].push(H);let V=Pt(null),k=new at;k.name="Pelvic fin L__pivot",k.scale.set(1,1,1),V?(k.position.copy(V.start),k.rotation.set(-0,-1.4808,1.5708)):(k.position.set(.0434,-.06,.1),k.rotation.set(-0,-1.4808,1.5708)),k.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},k.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(k),i["pelvic-fin-l"]=k;let ie=V?new ut(V.endRadius,V.baseRadius,V.length,8,4):ns({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});V||ie.scale(1,1,1);let W=new Ge(ie,t.fin??new dt({color:8947848}));W.name="Pelvic fin L",V&&(W.position.copy(V.midpoint),W.quaternion.copy(V.quaternion)),W.castShadow=n.castShadow??!0,W.receiveShadow=n.receiveShadow??!0,W.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},k.add(W),s["pelvic-fin-l"]=W,a["pelvic-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-l"]??(o["pelvic-fin-l"]=[]),o["pelvic-fin-l"].push(k);let $=Pt(null),K=new at;K.name="Eye L__pivot",K.scale.set(1,1,1),$?(K.position.copy($.start),K.rotation.set(0,0,0)):(K.position.set(.0446,.385,-.03),K.rotation.set(0,0,0)),K.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(K),i["eye-l"]=K;let Re=$?new ut($.endRadius,$.baseRadius,$.length,8,4):new Nt(.5,16,10);$||Re.scale(.024,.042,.042);let Ne=new Ge(Re,t.eye??new dt({color:8947848}));Ne.name="Eye L",$&&(Ne.position.copy($.midpoint),Ne.quaternion.copy($.quaternion)),Ne.castShadow=n.castShadow??!0,Ne.receiveShadow=n.receiveShadow??!0,Ne.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.add(Ne),s["eye-l"]=Ne,a["eye-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-l"]??(o["eye-l"]=[]),o["eye-l"].push(K);let q=Pt(null),oe=new at;oe.name="Pupil L__pivot",oe.scale.set(1,1,1),q?(oe.position.copy(q.start),oe.rotation.set(0,0,0)):(oe.position.set(.0536,.389,-.03),oe.rotation.set(0,0,0)),oe.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},oe.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(oe),i["pupil-l"]=oe;let we=q?new ut(q.endRadius,q.baseRadius,q.length,8,4):new Nt(.5,16,10);q||we.scale(.012,.022,.022);let Pe=new Ge(we,t.pupil??new dt({color:8947848}));Pe.name="Pupil L",q&&(Pe.position.copy(q.midpoint),Pe.quaternion.copy(q.quaternion)),Pe.castShadow=n.castShadow??!0,Pe.receiveShadow=n.receiveShadow??!0,Pe.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},oe.add(Pe),s["pupil-l"]=Pe,a["pupil-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-l"]??(o["pupil-l"]=[]),o["pupil-l"].push(oe);let me=Pt(null),Ie=new at;Ie.name="Pectoral fin R__pivot",Ie.scale.set(1,1,1),me?(Ie.position.copy(me.start),Ie.rotation.set(-3.14159,-1.4208,-1.5708)):(Ie.position.set(-.062,.19,.085),Ie.rotation.set(-3.14159,-1.4208,-1.5708)),Ie.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},Ie.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(Ie),i["pectoral-fin-r"]=Ie;let Et=me?new ut(me.endRadius,me.baseRadius,me.length,8,4):ns({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});me||Et.scale(1,1,1);let ke=new Ge(Et,t.fin??new dt({color:8947848}));ke.name="Pectoral fin R",me&&(ke.position.copy(me.midpoint),ke.quaternion.copy(me.quaternion)),ke.castShadow=n.castShadow??!0,ke.receiveShadow=n.receiveShadow??!0,ke.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},Ie.add(ke),s["pectoral-fin-r"]=ke,a["pectoral-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-r"]??(o["pectoral-fin-r"]=[]),o["pectoral-fin-r"].push(Ie);let Xe=Pt(null),qe=new at;qe.name="Pelvic fin R__pivot",qe.scale.set(1,1,1),Xe?(qe.position.copy(Xe.start),qe.rotation.set(-3.14159,-1.4808,-1.5708)):(qe.position.set(-.0434,-.06,.1),qe.rotation.set(-3.14159,-1.4808,-1.5708)),qe.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},qe.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(qe),i["pelvic-fin-r"]=qe;let ee=Xe?new ut(Xe.endRadius,Xe.baseRadius,Xe.length,8,4):ns({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});Xe||ee.scale(1,1,1);let de=new Ge(ee,t.fin??new dt({color:8947848}));de.name="Pelvic fin R",Xe&&(de.position.copy(Xe.midpoint),de.quaternion.copy(Xe.quaternion)),de.castShadow=n.castShadow??!0,de.receiveShadow=n.receiveShadow??!0,de.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},qe.add(de),s["pelvic-fin-r"]=de,a["pelvic-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-r"]??(o["pelvic-fin-r"]=[]),o["pelvic-fin-r"].push(qe);let le=Pt(null),be=new at;be.name="Eye R__pivot",be.scale.set(1,1,1),le?(be.position.copy(le.start),be.rotation.set(0,0,0)):(be.position.set(-.0446,.385,-.03),be.rotation.set(0,0,0)),be.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},be.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(be),i["eye-r"]=be;let ve=le?new ut(le.endRadius,le.baseRadius,le.length,8,4):new Nt(.5,16,10);le||ve.scale(.024,.042,.042);let Ve=new Ge(ve,t.eye??new dt({color:8947848}));Ve.name="Eye R",le&&(Ve.position.copy(le.midpoint),Ve.quaternion.copy(le.quaternion)),Ve.castShadow=n.castShadow??!0,Ve.receiveShadow=n.receiveShadow??!0,Ve.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},be.add(Ve),s["eye-r"]=Ve,a["eye-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-r"]??(o["eye-r"]=[]),o["eye-r"].push(be);let Ae=Pt(null),Ye=new at;Ye.name="Pupil R__pivot",Ye.scale.set(1,1,1),Ae?(Ye.position.copy(Ae.start),Ye.rotation.set(0,0,0)):(Ye.position.set(-.0536,.389,-.03),Ye.rotation.set(0,0,0)),Ye.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Ye.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(Ye),i["pupil-r"]=Ye;let ct=Ae?new ut(Ae.endRadius,Ae.baseRadius,Ae.length,8,4):new Nt(.5,16,10);Ae||ct.scale(.012,.022,.022);let nt=new Ge(ct,t.pupil??new dt({color:8947848}));nt.name="Pupil R",Ae&&(nt.position.copy(Ae.midpoint),nt.quaternion.copy(Ae.quaternion)),nt.castShadow=n.castShadow??!0,nt.receiveShadow=n.receiveShadow??!0,nt.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Ye.add(nt),s["pupil-r"]=nt,a["pupil-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-r"]??(o["pupil-r"]=[]),o["pupil-r"].push(Ye);let N=Pt(null),yt=new at;yt.name="Lower jaw (pale, hooked)__pivot",yt.scale.set(1,1,1),N?(yt.position.copy(N.start),yt.rotation.set(.1,0,0)):(yt.position.set(0,.405,.042),yt.rotation.set(.1,0,0)),yt.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},yt.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},(i.root??e).add(yt),i["lower-jaw"]=yt;let it=N?new ut(N.endRadius,N.baseRadius,N.length,8,4):new Nt(.5,16,10);N||it.scale(.082,.17,.05);let ht=new Ge(it,t.jaw??new dt({color:8947848}));ht.name="Lower jaw (pale, hooked)",N&&(ht.position.copy(N.midpoint),ht.quaternion.copy(N.quaternion)),ht.castShadow=n.castShadow??!0,ht.receiveShadow=n.receiveShadow??!0,ht.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},yt.add(ht),s["lower-jaw"]=ht,a["lower-jaw"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["lower-jaw"]??(o["lower-jaw"]=[]),o["lower-jaw"].push(yt);let vt=Pt({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),De=new at;De.name="Mouth line L__pivot",De.scale.set(1,1,1),vt?(De.position.copy(vt.start),De.rotation.set(0,0,0)):(De.position.set(.0568,.35,.05),De.rotation.set(0,0,0)),De.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},De.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(De),i["mouth-line-l"]=De;let Ze=vt?new ut(vt.endRadius,vt.baseRadius,vt.length,8,4):new ut(.5,.5,1,10,4);vt||Ze.scale(1,1,1);let w=new Ge(Ze,t.mouth??new dt({color:8947848}));w.name="Mouth line L",vt&&(w.position.copy(vt.midpoint),w.quaternion.copy(vt.quaternion)),w.castShadow=n.castShadow??!0,w.receiveShadow=n.receiveShadow??!0,w.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},De.add(w),s["mouth-line-l"]=w,a["mouth-line-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-l"]??(o["mouth-line-l"]=[]),o["mouth-line-l"].push(De);let O=Pt({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),te=new at;te.name="Mouth line R__pivot",te.scale.set(1,1,1),O?(te.position.copy(O.start),te.rotation.set(0,0,0)):(te.position.set(-.0568,.35,.05),te.rotation.set(0,0,0)),te.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},te.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(te),i["mouth-line-r"]=te;let Q=O?new ut(O.endRadius,O.baseRadius,O.length,8,4):new ut(.5,.5,1,10,4);O||Q.scale(1,1,1);let ue=new Ge(Q,t.mouth??new dt({color:8947848}));ue.name="Mouth line R",O&&(ue.position.copy(O.midpoint),ue.quaternion.copy(O.quaternion)),ue.castShadow=n.castShadow??!0,ue.receiveShadow=n.receiveShadow??!0,ue.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},te.add(ue),s["mouth-line-r"]=ue,a["mouth-line-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-r"]??(o["mouth-line-r"]=[]),o["mouth-line-r"].push(te);let he=Pt(null),Y=new at;Y.name="Sea louse 1__pivot",Y.scale.set(1,1,1),he?(Y.position.copy(he.start),Y.rotation.set(0,0,0)):(Y.position.set(.071,.08,-.06),Y.rotation.set(0,0,0)),Y.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Y),i["louse-01"]=Y;let j=he?new ut(he.endRadius,he.baseRadius,he.length,8,4):new Nt(.5,16,10);he||j.scale(.008,.024,.015);let fe=new Ge(j,t.louse??new dt({color:8947848}));fe.name="Sea louse 1",he&&(fe.position.copy(he.midpoint),fe.quaternion.copy(he.quaternion)),fe.castShadow=n.castShadow??!0,fe.receiveShadow=n.receiveShadow??!0,fe.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.add(fe),s["louse-01"]=fe,a["louse-01"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-01"]??(o["louse-01"]=[]),o["louse-01"].push(Y);let C=Pt(null),J=new at;J.name="Sea louse 2__pivot",J.scale.set(1,1,1),C?(J.position.copy(C.start),J.rotation.set(0,0,0)):(J.position.set(.0708,-.05,-.03),J.rotation.set(0,0,0)),J.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},J.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(J),i["louse-02"]=J;let Z=C?new ut(C.endRadius,C.baseRadius,C.length,8,4):new Nt(.5,16,10);C||Z.scale(.008,.024,.015);let pe=new Ge(Z,t.louse??new dt({color:8947848}));pe.name="Sea louse 2",C&&(pe.position.copy(C.midpoint),pe.quaternion.copy(C.quaternion)),pe.castShadow=n.castShadow??!0,pe.receiveShadow=n.receiveShadow??!0,pe.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},J.add(pe),s["louse-02"]=pe,a["louse-02"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-02"]??(o["louse-02"]=[]),o["louse-02"].push(J);let re=Pt(null),ae=new at;ae.name="Sea louse 3__pivot",ae.scale.set(1,1,1),re?(ae.position.copy(re.start),ae.rotation.set(0,0,0)):(ae.position.set(.0771,.02,.02),ae.rotation.set(0,0,0)),ae.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},ae.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(ae),i["louse-03"]=ae;let Be=re?new ut(re.endRadius,re.baseRadius,re.length,8,4):new Nt(.5,16,10);re||Be.scale(.008,.024,.015);let je=new Ge(Be,t.louse??new dt({color:8947848}));je.name="Sea louse 3",re&&(je.position.copy(re.midpoint),je.quaternion.copy(re.quaternion)),je.castShadow=n.castShadow??!0,je.receiveShadow=n.receiveShadow??!0,je.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},ae.add(je),s["louse-03"]=je,a["louse-03"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-03"]??(o["louse-03"]=[]),o["louse-03"].push(ae);let se=Pt(null),Ce=new at;Ce.name="Sea louse 4__pivot",Ce.scale.set(1,1,1),se?(Ce.position.copy(se.start),Ce.rotation.set(0,0,0)):(Ce.position.set(.0674,-.12,-.01),Ce.rotation.set(0,0,0)),Ce.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Ce.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Ce),i["louse-04"]=Ce;let et=se?new ut(se.endRadius,se.baseRadius,se.length,8,4):new Nt(.5,16,10);se||et.scale(.008,.024,.015);let ge=new Ge(et,t.louse??new dt({color:8947848}));ge.name="Sea louse 4",se&&(ge.position.copy(se.midpoint),ge.quaternion.copy(se.quaternion)),ge.castShadow=n.castShadow??!0,ge.receiveShadow=n.receiveShadow??!0,ge.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Ce.add(ge),s["louse-04"]=ge,a["louse-04"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-04"]??(o["louse-04"]=[]),o["louse-04"].push(Ce);let st=Pt(null),bt=new at;bt.name="Sea louse 5__pivot",bt.scale.set(1,1,1),st?(bt.position.copy(st.start),bt.rotation.set(0,0,0)):(bt.position.set(.0713,.2,-.05),bt.rotation.set(0,0,0)),bt.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},bt.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(bt),i["louse-05"]=bt;let Kn=st?new ut(st.endRadius,st.baseRadius,st.length,8,4):new Nt(.5,16,10);st||Kn.scale(.008,.024,.015);let Qn=new Ge(Kn,t.louse??new dt({color:8947848}));Qn.name="Sea louse 5",st&&(Qn.position.copy(st.midpoint),Qn.quaternion.copy(st.quaternion)),Qn.castShadow=n.castShadow??!0,Qn.receiveShadow=n.receiveShadow??!0,Qn.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},bt.add(Qn),s["louse-05"]=Qn,a["louse-05"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-05"]??(o["louse-05"]=[]),o["louse-05"].push(bt);let Rn=Pt(null),An=new at;An.name="Sea louse 6__pivot",An.scale.set(1,1,1),Rn?(An.position.copy(Rn.start),An.rotation.set(0,0,0)):(An.position.set(.0735,.1,.05),An.rotation.set(0,0,0)),An.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},An.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(An),i["louse-06"]=An;let Nr=Rn?new ut(Rn.endRadius,Rn.baseRadius,Rn.length,8,4):new Nt(.5,16,10);Rn||Nr.scale(.008,.024,.015);let ei=new Ge(Nr,t.louse??new dt({color:8947848}));ei.name="Sea louse 6",Rn&&(ei.position.copy(Rn.midpoint),ei.quaternion.copy(Rn.quaternion)),ei.castShadow=n.castShadow??!0,ei.receiveShadow=n.receiveShadow??!0,ei.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},An.add(ei),s["louse-06"]=ei,a["louse-06"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-06"]??(o["louse-06"]=[]),o["louse-06"].push(An);let $t=Pt(null),cn=new at;cn.name="Sea louse 7__pivot",cn.scale.set(1,1,1),$t?(cn.position.copy($t.start),cn.rotation.set(0,0,0)):(cn.position.set(-.064,-.02,-.07),cn.rotation.set(0,0,0)),cn.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},cn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(cn),i["louse-07"]=cn;let Fr=$t?new ut($t.endRadius,$t.baseRadius,$t.length,8,4):new Nt(.5,16,10);$t||Fr.scale(.008,.024,.015);let ti=new Ge(Fr,t.louse??new dt({color:8947848}));ti.name="Sea louse 7",$t&&(ti.position.copy($t.midpoint),ti.quaternion.copy($t.quaternion)),ti.castShadow=n.castShadow??!0,ti.receiveShadow=n.receiveShadow??!0,ti.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},cn.add(ti),s["louse-07"]=ti,a["louse-07"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-07"]??(o["louse-07"]=[]),o["louse-07"].push(cn);let yn=Pt(null),vn=new at;vn.name="Sea louse 8__pivot",vn.scale.set(1,1,1),yn?(vn.position.copy(yn.start),vn.rotation.set(0,0,0)):(vn.position.set(-.0788,.12,-0),vn.rotation.set(0,0,0)),vn.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},vn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(vn),i["louse-08"]=vn;let Ur=yn?new ut(yn.endRadius,yn.baseRadius,yn.length,8,4):new Nt(.5,16,10);yn||Ur.scale(.008,.024,.015);let Cn=new Ge(Ur,t.louse??new dt({color:8947848}));Cn.name="Sea louse 8",yn&&(Cn.position.copy(yn.midpoint),Cn.quaternion.copy(yn.quaternion)),Cn.castShadow=n.castShadow??!0,Cn.receiveShadow=n.receiveShadow??!0,Cn.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},vn.add(Cn),s["louse-08"]=Cn,a["louse-08"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-08"]??(o["louse-08"]=[]),o["louse-08"].push(vn);let Vn=Pt(null),xn=new at;xn.name="Sea louse 9__pivot",xn.scale.set(1,1,1),Vn?(xn.position.copy(Vn.start),xn.rotation.set(0,0,0)):(xn.position.set(-.0601,-.15,-.04),xn.rotation.set(0,0,0)),xn.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},xn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(xn),i["louse-09"]=xn;let Or=Vn?new ut(Vn.endRadius,Vn.baseRadius,Vn.length,8,4):new Nt(.5,16,10);Vn||Or.scale(.008,.024,.015);let pi=new Ge(Or,t.louse??new dt({color:8947848}));pi.name="Sea louse 9",Vn&&(pi.position.copy(Vn.midpoint),pi.quaternion.copy(Vn.quaternion)),pi.castShadow=n.castShadow??!0,pi.receiveShadow=n.receiveShadow??!0,pi.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},xn.add(pi),s["louse-09"]=pi,a["louse-09"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-09"]??(o["louse-09"]=[]),o["louse-09"].push(xn);let Wn=Pt(null),Pn=new at;Pn.name="Sea louse 10__pivot",Pn.scale.set(1,1,1),Wn?(Pn.position.copy(Wn.start),Pn.rotation.set(0,0,0)):(Pn.position.set(-.0713,.27,-.02),Pn.rotation.set(0,0,0)),Pn.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Pn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Pn),i["louse-10"]=Pn;let kr=Wn?new ut(Wn.endRadius,Wn.baseRadius,Wn.length,8,4):new Nt(.5,16,10);Wn||kr.scale(.008,.024,.015);let b=new Ge(kr,t.louse??new dt({color:8947848}));return b.name="Sea louse 10",Wn&&(b.position.copy(Wn.midpoint),b.quaternion.copy(Wn.quaternion)),b.castShadow=n.castShadow??!0,b.receiveShadow=n.receiveShadow??!0,b.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Pn.add(b),s["louse-10"]=b,a["louse-10"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-10"]??(o["louse-10"]=[]),o["louse-10"].push(Pn),e.userData.sculptRuntime={nodes:i,meshes:s,sockets:r,colliders:a,destructionGroups:o},e.userData.lookDevTargets={qualityPriority:"reference-fidelity",materialPass:{albedoPaletteRequired:!0,roughnessVariationRequired:!0,normalOrBumpRequired:!0,localOverridesRequired:!0,minimumTextureResolution:1024,preferredTextureResolution:2048,independentMapChannels:["albedo","roughness","height","normal","ambient-occlusion"],requiredSurfaceFrequencyBands:["macro","meso","micro"],geometryReliefRequiredWhenSilhouetteAffected:!0,referencePbrExtraction:{requiredWhenSourceImagePresent:!0,targetThreshold:.7,stopOnLowConfidence:!0,script:"forge/stage1_intake/extract_pbr_evidence.py",acceptedLimitation:"single-image extraction is reference-derived inference, not exact photogrammetry"},mustAvoid:["single flat albedo per material","uniform roughness","albedo texture reused as roughness/height/normal/AO","single-frequency random noise","plastic-looking smooth bark, stone, cloth, foliage, or aged material","local color/detail described only in prose without material masks","claiming exact PBR recovery when confidence is below the target threshold"]},lightingPass:{requiredTerms:["key light","fill light","rim or environment light","exposure","tone mapping","background","contact shadow"],mustAvoid:["ambient-only lighting","flat value range","missing contact shadow","reference lighting copied without separating material readability"]},screenshotReview:["Compare albedo palette and local color zones.","Compare roughness/normal/bump response under light.","Compare cavity dirt, edge wear, stains, moss, scratches, or other local masks.","Compare key/fill/rim structure, exposure, tone mapping, background, and contact shadows.","Capture a neutral-light render to verify material readability without reference lighting.","Capture a grazing-light close-up to expose flat normals, uniform roughness, tiling, and plastic highlights.","Capture a reference-matched render from the same camera framing as the source."]},e.userData.actionReadiness={note:"Use root.userData.sculptRuntime.nodes for transforms, sockets for attachments, colliders for physics proxies, and destructionGroups for breakable sets."},e}function Mp(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,n),s.addColorStop(.45,e),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new kn(t)}function Tp(){let n=new at;n.name="laser-robot";let e=new dt({color:1382427,metalness:.35,roughness:.55}),t=new dt({color:3817800,metalness:.5,roughness:.4}),i=new dt({color:5989484,metalness:.7,roughness:.3}),s=.2,r=.9,a=new li(new Zn({map:Mp("rgba(90,170,255,.85)","rgba(40,110,255,.35)"),blending:Dn,transparent:!0,depthWrite:!1,opacity:.55}));a.scale.set(.95,1.85,1),a.position.z=-.25,a.name="halo",n.add(a),n.add(new Ge(new da(s,r,8,24),e));for(let p of[-1,1]){let x=new Ge(new Ui(.035,r+.1,.07),t);x.position.set(p*(s-.004),0,.03),n.add(x)}let o=new Ge(new Ui(.012,r*.95,.01),t);o.position.set(0,-.08,s-.002),n.add(o);let l=new Ge(new ut(.05,.065,.1,16),i);l.position.y=r/2+s+.03,n.add(l);let c=new Ge(new ut(.009,.009,12,6),new dt({color:657930}));c.position.y=r/2+s+6,n.add(c);let u=new at;u.name="leds";let d=new En({color:14676479});for(let p=0;p<3;p++)for(let x of[-1,1]){let T=new Ge(new Nt(.026,12,8),d);T.position.set(x*.048,.42-p*.085,s-.01),u.add(T)}n.add(u);let h=new Ge(new dr(.058,.014,10,24),i);h.position.set(0,.07,s-.005),n.add(h);let f=new Ge(new Nt(.042,16,12),new En({color:2779964}));f.position.set(0,.07,s-.012),f.name="lens",n.add(f);let g=new li(new Zn({map:Mp("rgba(220,255,230,1)","rgba(70,255,120,.6)"),blending:Dn,transparent:!0,depthWrite:!1,opacity:0}));g.scale.setScalar(.26),g.position.set(0,.07,s+.03),g.name="lensGlow",n.add(g);let _=new Ge(new dr(.07,.016,10,24),i);_.position.set(0,-.3,s-.005),n.add(_);let m=new Ge(new ha(.06,20),new dt({color:660504,roughness:.1,metalness:.2}));return m.position.set(0,-.3,s-.012),n.add(m),n}var $_=7,Ad=3,Ep=3.2,Ip=1,j_=34,Rr=2.6,as=-2.8,Xt=n=>document.getElementById(n),wn=Xt("scene"),an={score:Xt("score"),best:Xt("best"),wave:Xt("wave"),bar:Xt("liceBar"),level:Xt("liceLevel"),toast:Xt("toast"),start:Xt("start"),over:Xt("over"),overScore:Xt("overScore"),overBest:Xt("overBest"),overWhy:Xt("overWhy"),welfare:Xt("welfare")},Ar=new hc({canvas:wn,antialias:!0,powerPreference:"high-performance"});Ar.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ar.toneMapping=yr;Ar.toneMappingExposure=1.05;Ar.outputColorSpace=Wt;var kt=new ia,Dp=new ze("#0d4a57");kt.background=Dp;kt.fog=new na(Dp,.085);var Ot=new Sn(52,1,.05,60);Ot.position.set(0,0,6.2);Ot.lookAt(0,0,0);var Cd=new D(0,0,6.2),Pd=new D(0,0,0),gn={pos:Cd.clone(),look:Pd.clone(),tPos:Cd.clone(),tLook:Pd.clone(),ease:2.2,shake:0};kt.add(new fr(10479342,666163,1.5));var Lp=new xs(14285823,2);Lp.position.set(-2,8,4);kt.add(Lp);var Nd=new xs(16777215,.55);Nd.position.copy(Ot.position);kt.add(Nd);function K_(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="rgba(190,230,230,0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(0,64),e.lineTo(64,0),e.lineTo(128,64),e.lineTo(64,128),e.closePath(),e.stroke();let t=new kn(n);return t.wrapS=t.wrapT=ai,t.repeat.set(26,8),t.colorSpace=Wt,t}var Np=new Ge(new ut(11,11,14,48,1,!0),new En({map:K_(),transparent:!0,side:rn,depthWrite:!1,fog:!0}));Np.position.set(0,0,-2);kt.add(Np);function Q_(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(220,255,255,0.55)"),t.addColorStop(1,"rgba(220,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,256);let i=e.createLinearGradient(0,0,64,0);return i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.5,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=i,e.fillRect(0,0,64,256),new kn(n)}var eb=Q_(),Fp=[];for(let n=0;n<6;n++){let e=new Ge(new ji(1.2+Math.random(),9),new En({map:eb,transparent:!0,blending:Dn,depthWrite:!1,opacity:.25,fog:!1}));e.position.set(-5+n*2+Math.random(),2.5,-4-Math.random()*3),e.rotation.z=-.25+Math.random()*.1,e.userData.phase=Math.random()*10,Fp.push(e),kt.add(e)}var Fd=500,Ud=new Yt,_c=new Float32Array(Fd*3);for(let n=0;n<Fd;n++)_c[n*3]=(Math.random()-.5)*16,_c[n*3+1]=(Math.random()-.5)*10,_c[n*3+2]=-9+Math.random()*13;Ud.setAttribute("position",new Mn(_c,3));var tb=new oa(Ud,new or({color:13627376,size:.03,transparent:!0,opacity:.6,depthWrite:!1}));kt.add(tb);var qt=Tp(),ss=1,Tr=1.1;qt.position.set(ss,0,Tr);qt.scale.setScalar(.85);kt.add(qt);var Ac=qt.getObjectByName("lens"),nb=qt.getObjectByName("lensGlow"),Up=qt.getObjectByName("leds"),Td=Up.children.map(n=>{let e=n.material.clone();return n.material=e,e}),wp=new ze(14676479),ib=new ze(2901074),sb=new ze(8380671),Ya=0,Od=new Ge(new ji(40,Ip*2),new En({color:4652922,transparent:!0,opacity:.035,depthWrite:!1,blending:Dn}));Od.position.set(-1.5,0,-1.5);kt.add(Od);var kd=Sp({}),rb=kd.userData.sculptRuntime,ab=Object.keys(rb.nodes).filter(n=>n.startsWith("louse-")).sort(),Op=new dt({color:16747050,emissive:5905920,roughness:.55});function yc(n,e){let t=null;return n.traverse(i=>{!t&&i.name===e&&(t=i)}),t}var on=[];function ob(n){let e=kd.clone(!0);e.scale.setScalar(1.75);let t=new at;t.add(e),kt.add(t);let i=[];for(let r of ab){let a=yc(e,`Sea louse ${Number(r.split("-")[1])}__pivot`);if(!a)continue;let o=a.children.find(l=>l.isMesh);o&&(o.material=Op,o.scale.multiplyScalar(2.3),a.visible=!1,i.push({mesh:o,node:a,on:!1,pop:0,side:Math.sign(a.position.x)||1,baseZ:o.rotation.z,seed:Math.random()*10}))}let s={root:t,model:e,tail:yc(e,"Caudal fin__pivot"),pects:[yc(e,"Pectoral fin L__pivot"),yc(e,"Pectoral fin R__pivot")].filter(Boolean),lice:i,dir:n%2?1:-1,speed:.6+Math.random()*.5,y:0,z:0,phase:Math.random()*10,scorch:0};return Dc(s,!0),s}function Dc(n,e){n.y=as+.4+Math.random()*(Rr-as-.8),n.z=-2.4+Math.random()*2.2,n.speed=(.55+Math.random()*.55)*hb();let t=Bd(n.z)+1.2,i=e?(Math.random()*2-1)*t:-n.dir*t;n.root.position.set(i,n.y,n.z),n.root.rotation.set(0,n.dir>0?Math.PI/2:-Math.PI/2,0)}function Bd(n){let e=Ot.position.z-n;return 2*Math.tan(Bt.degToRad(Ot.fov/2))*e*Ot.aspect/2}function ws(n){return n.dir>0?-1:1}var bc=new En({color:6160268,transparent:!0,opacity:0,blending:Dn,depthWrite:!1}),rs=new Ge(new ut(.045,.045,1,10,1,!0),bc),Id=new En({color:15400943,transparent:!0,opacity:0,blending:Dn,depthWrite:!1});rs.add(new Ge(new ut(.014,.014,1,6,1,!0),Id));kt.add(rs);var kp=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(120,255,160,0.8)"),t.addColorStop(1,"rgba(0,255,90,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new kn(n)})(),Qa=new li(new Zn({map:kp,blending:Dn,depthWrite:!1,transparent:!0,opacity:0}));Qa.scale.setScalar(.9);kt.add(Qa);var lb=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");return e.strokeStyle="rgba(170,255,200,1)",e.lineWidth=7,e.shadowColor="rgba(90,255,140,1)",e.shadowBlur=12,e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.stroke(),new kn(n)})(),Sc=[];function vc(n,e=.9,t=16777215){let i=new li(new Zn({map:lb,color:t,blending:Dn,transparent:!0,depthWrite:!1}));i.position.copy(n),kt.add(i),Sc.push({s:i,life:.38,max:.38,size:e})}var $a=new li(new Zn({map:kp,blending:Dn,depthWrite:!1,transparent:!0,opacity:0}));$a.scale.setScalar(.35);kt.add($a);var Bp=new D,Hp=new D,cb=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let e=n.getContext("2d");return e.strokeStyle="rgba(220,255,255,.9)",e.lineWidth=2,e.beginPath(),e.arc(16,16,12,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,.8)",e.beginPath(),e.arc(12,11,3,0,Math.PI*2),e.fill(),new kn(n)})(),ja=[];function Rp(n,e=.05){if(ja.length>70)return;let t=new li(new Zn({map:cb,transparent:!0,depthWrite:!1,opacity:.8}));t.position.copy(n).add(new D((Math.random()-.5)*.1,0,(Math.random()-.5)*.1)),t.scale.setScalar(e*(.6+Math.random()*.8)),kt.add(t),ja.push({s:t,life:2+Math.random(),vy:.45+Math.random()*.35,seed:Math.random()*10})}var Mc=[];function Tc(n,e,t="#b8ffcf",i=20){Mc.push({text:n,at:e.clone(),born:performance.now()/1e3,t:0,color:t,size:i})}var Ec=[],ub=new Nt(.025,6,4),db=new En({color:16765562}),wc=[];function Ed(n,e=16765562,t=10){for(let i=0;i<t;i++){let s=new Ge(ub,e===16765562?db:new En({color:e}));s.position.copy(n),kt.add(s),Ec.push({p:s,v:new D((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2),life:.5+Math.random()*.3})}}var zn=null;function Er(n,e,t,i="sine",s=.12){if(!zn)return;let r=zn.createOscillator(),a=zn.createGain();r.type=i,r.frequency.setValueAtTime(n,zn.currentTime),r.frequency.exponentialRampToValueAtTime(e,zn.currentTime+t),a.gain.setValueAtTime(s,zn.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,zn.currentTime+t),r.connect(a).connect(zn.destination),r.start(),r.stop(zn.currentTime+t)}var Cc=n=>{try{navigator.vibrate?.(n)}catch{}},ye={running:!1,score:0,best:Number(localStorage.getItem("penPatrolBest")||0),wave:1,elapsed:0,spawnTimer:0,robotTargetY:0,pending:null,beamT:0,welfare:100,combo:0,mode:"arcade"},Rt={progress:0,resting:!0,target:null};an.best.textContent=String(ye.best);function hb(){return 1+(ye.wave-1)*.12}function fb(){return Math.max(.45,2.1-(ye.wave-1)*.22)}function Lc(){let n=0;for(let e of on)for(let t of e.lice)t.on&&n++;return n}function wr(){let n=[...on].sort(()=>Math.random()-.5);for(let e of n){let t=ws(e),i=e.lice.filter(r=>!r.on&&(r.side===t||Math.random()<.25));if(!i.length)continue;let s=i[Math.random()*i.length|0];s.on=!0,s.pop=0,s.node.visible=!0;return}}function Rs(n,e=""){It.active||(an.toast.textContent=n,an.toast.className="toast show "+e,clearTimeout(Rs._t),Rs._t=setTimeout(()=>{an.toast.className="toast"},900))}function As(){an.score.textContent=String(ye.score),an.wave.textContent=String(ye.wave);let n=Lc()/on.length,e=Math.min(1,n/Ad);an.bar.style.width=`${(e*100).toFixed(1)}%`,an.bar.style.background=e<.5?"#46ff7a":e<.8?"#ffd23f":"#ff5a3c",an.level.textContent=n.toFixed(2),an.welfare.textContent=`${Math.round(ye.welfare)}%`,pb.style.setProperty("--d",ye.running&&ye.mode==="arcade"?String(Math.max(0,(e-.6)/.4)):"0")}var pb=Xt("danger"),Za=Xt("banner");function Hd(n,e=""){Za.querySelector("b").textContent=n,Za.querySelector("span").textContent=e,Za.classList.remove("go"),Za.offsetWidth,Za.classList.add("go")}var Pc=new ce,zt=new D;function Mr(n){return n.getWorldPosition(zt),zt.project(Ot),{x:(zt.x*.5+.5)*wn.clientWidth,y:(-zt.y*.5+.5)*wn.clientHeight,behind:zt.z>1}}var Ka=new Aa;function zp(n,e){if(!ye.running||ye.mode!=="arcade")return;let t=wn.getBoundingClientRect(),i=n-t.left,s=e-t.top,r=null;for(let c of on){let u=ws(c);for(let d of c.lice){if(!d.on||d.side!==u)continue;let h=Mr(d.mesh);if(h.behind)continue;let f=Math.hypot(h.x-i,h.y-s);f<j_&&(!r||f<r.d)&&(r={f:c,l:d,d:f})}}if(r){r.l.mesh.getWorldPosition(zt),Ap({fish:r.f,louse:r.l,point:zt.clone()});return}Pc.set(i/t.width*2-1,-(s/t.height)*2+1),Ka.setFromCamera(Pc,Ot);let a=Ka.intersectObjects(on.map(c=>c.root),!0);if(a.length){let c=on.find(u=>{let d=a[0].object;for(;d;){if(d===u.root)return!0;d=d.parent}return!1});Ap({fish:c,louse:null,point:a[0].point.clone(),local:c.root.worldToLocal(a[0].point.clone())});return}let o=new In(new D(0,0,1),-Tr),l=new D;Ka.ray.intersectPlane(o,l),ye.robotTargetY=Bt.clamp(l.y,as,Rr)}function Ap(n){ye.pending=n,ye.robotTargetY=Bt.clamp(n.point.y,as,Rr),Er(520,600,.05,"triangle",.05)}function zd(n){let e=new D;Ac.getWorldPosition(e);let t=n.louse?n.louse.mesh.getWorldPosition(new D):n.local?n.fish.root.localToWorld(n.local.clone()):n.point,i=e.distanceTo(t);if(rs.scale.set(1,i,1),rs.position.copy(e).add(t).multiplyScalar(.5),rs.quaternion.setFromUnitVectors(new D(0,1,0),t.clone().sub(e).normalize()),ye.beamT=.3,Qa.position.copy(t),Bp.copy(e),Hp.copy(t),vc(e,.35,10354619),n.louse&&n.louse.on){n.louse.on=!1,n.louse.node.visible=!1;let s=new Ge(n.louse.mesh.geometry,Op);n.louse.mesh.getWorldQuaternion(s.quaternion),n.louse.mesh.getWorldScale(s.scale),s.position.copy(t),kt.add(s),wc.push({o:s,v:new D((Math.random()-.5)*.4,.3,.6),life:1.2}),Ed(t),vc(t,.9),ye.combo++;let r=10*Math.min(5,ye.combo);if(ye.score+=r,Tc(`+${r}`,t,"#b8ffcf",ye.combo>1?24:20),!It.active&&ye.combo>1&&Rs(`COMBO \xD7${Math.min(5,ye.combo)}`),n.fish.lice.every(a=>!a.on)){let a=n.fish.root.position.clone().add(new D(0,.35,.3));Tc("CLEAN \u2713",a,"#7dffb0",18),Ed(n.fish.root.position,8257456,14),vc(n.fish.root.position,1.8,8257456)}Er(1800,240,.18,"sawtooth",.07),Cc(18)}else ye.combo=0,ye.welfare=Math.max(0,ye.welfare-12),n.fish.scorch=1,Ed(t,16734780,6),vc(t,.7,16738890),gn.shake=.12,Tc("\u221212% welfare",t,"#ff8f78",16),Rs("Missed the louse \u2014 fish scorched!","bad"),Er(180,90,.25,"square",.08),Cc([40,40,40]),ye.welfare<=0&&Gp("Fish welfare reached 0%. A laser that hurts the salmon is worse than the lice.");As()}var eo=!1,Dd={x:0,y:0,t:0};wn.addEventListener("pointerdown",n=>{wn.setPointerCapture(n.pointerId),eo=!1,Dd={x:n.clientX,y:n.clientY,t:performance.now()}});wn.addEventListener("pointermove",n=>{if(!(!(n.buttons&1)&&n.pointerType==="mouse")&&(Math.hypot(n.clientX-Dd.x,n.clientY-Dd.y)>14&&(eo=!0),eo&&ye.running&&ye.mode==="arcade")){let e=wn.getBoundingClientRect();Pc.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Ka.setFromCamera(Pc,Ot);let t=new D;Ka.ray.intersectPlane(new In(new D(0,0,1),-Tr),t),ye.robotTargetY=Bt.clamp(t.y,as,Rr),ye.pending=null}});wn.addEventListener("pointerup",n=>{eo||zp(n.clientX,n.clientY),eo=!1});function Nc(n="arcade"){if(!zn)try{zn=new(window.AudioContext||window.webkitAudioContext)}catch{zn=null}zn?.resume(),Object.assign(ye,{running:!0,score:0,wave:1,elapsed:0,spawnTimer:.6,pending:null,welfare:100,combo:0,robotTargetY:0,mode:n}),Rt.target=null,Rt.progress=0,document.body.classList.toggle("therapy",n==="therapy");for(let e of on){for(let t of e.lice)t.on=!1,t.node.visible=!1;Dc(e,!0)}for(let e=0;e<3;e++)wr();an.start.classList.add("hidden"),an.over.classList.add("hidden"),As(),Hd(n==="therapy"?"Therapy":"Wave 1",n==="therapy"?"Each repetition fires the laser":"Tap the orange lice")}function Gp(n){ye.running&&(ye.running=!1,ye.score>ye.best&&(ye.best=ye.score,localStorage.setItem("penPatrolBest",String(ye.best))),an.best.textContent=String(ye.best),an.overScore.textContent=String(ye.score),an.overBest.textContent=String(ye.best),an.overWhy.textContent=n,Xt("overTitle").innerHTML="Round <span>over</span>",Xt("overScoreLabel").textContent="Score",an.over.classList.remove("hidden"),As(),Er(400,80,.6,"triangle",.1),Cc([80,60,160]))}Xt("play").addEventListener("click",()=>Nc("arcade"));Xt("again").addEventListener("click",()=>Nc("arcade"));document.addEventListener("visibilitychange",()=>{document.hidden&&(Rc=0)});function Ic(n,e){if(!n.on||n.side!==ws(e))return!1;let t=Mr(n.mesh);return!t.behind&&t.x>24&&t.x<wn.clientWidth-60&&t.y>90&&t.y<wn.clientHeight-150}function Ld(){let n=null;for(let e of on)for(let t of e.lice){if(!Ic(t,e))continue;let i=Math.abs(t.mesh.getWorldPosition(zt).y-qt.position.y)+Math.abs(e.root.position.x-ss)*.15;(!n||i<n.d)&&(n={fish:e,louse:t,d:i})}return n&&{fish:n.fish,louse:n.louse}}function mb(n){if(!Rt.resting){ye.spawnTimer-=n;let t=0;for(let i of on)for(let s of i.lice)Ic(s,i)&&t++;ye.spawnTimer<=0&&(t<3||Lc()<on.length)&&(ye.spawnTimer=2.5,wr())}let e=Rt.target;(!e||!Ic(e.louse,e.fish))&&(Rt.target=Ld()),Rt.target&&(ye.robotTargetY=Bt.clamp(Rt.target.louse.mesh.getWorldPosition(zt).y,as,Rr))}function gb(){if(!ye.running)return!1;if((!Rt.target||!Ic(Rt.target.louse,Rt.target.fish))&&(Rt.target=Ld()),Rt.target||(wr(),wr(),Rt.target=Ld()),!Rt.target)return Rs("Rep counted"),!1;let{fish:n,louse:e}=Rt.target;return zd({fish:n,louse:e,point:e.mesh.getWorldPosition(new D)}),Rt.target=null,!0}function Vp(){ye.running=!1,ye.pending=null,Rt.target=null}var It={active:!1,boxes:0,aim:null,hero:null};function Cp(){for(let n of on)for(let e of n.lice)e.on=!1,e.node.visible=!1}var Wp={begin(){Vp(),Object.assign(ye,{score:0,combo:0,welfare:100,wave:1}),It.active=!0,It.boxes=0,It.aim=null,document.body.classList.add("demo"),Cp();let n=on[0];n.dir=1,n.root.rotation.set(0,Math.PI/2,0),n.hold=new D(ss-2.1,.15,-.1),n.root.position.set(ss-6,.15,-.1),n.y=.15,It.hero=n,ye.robotTargetY=.9,As()},end(){It.active=!1,It.aim=null,It.boxes=0,document.body.classList.remove("demo"),It.hero&&(It.hero.hold=void 0,Dc(It.hero,!0),It.hero=null),Cp(),Wp.cam(Cd,Pd,2.2),ye.robotTargetY=0},cam(n,e,t=2.2){gn.tPos.copy(n),gn.tLook.copy(e),gn.ease=t},infest(n){let e=It.hero,t=ws(e),s=e.lice.filter(r=>!r.on&&r.side===t).slice(0,n);for(let r of s)r.on=!0,r.pop=0,r.node.visible=!0;return s},liceOn(){return It.hero?It.hero.lice.filter(n=>n.on&&n.side===ws(It.hero)):[]},zap(n){let e=It.hero;zd({fish:e,louse:n,point:n.mesh.getWorldPosition(new D)})},robotY(n){ye.robotTargetY=n},world(n){return n.getWorldPosition(new D)},screen(n){return zt.copy(n).project(Ot),{x:(zt.x*.5+.5)*wn.clientWidth,y:(-zt.y*.5+.5)*wn.clientHeight}},robot:qt,lens:Ac,leds:Up,demo:It,ROBOT_Z:Tr,robotX:()=>ss,pop:Tc},Ja=Xt("fx"),$e=Ja.getContext("2d"),is=new oi().setFromObject(kd);is.min.multiplyScalar(1.75);is.max.multiplyScalar(1.75);var wd=new D,yb=1.8,xc=new Map,Pp=null,Rd=0;function vb(n,e,t){for(let i=Mc.length-1;i>=0;i--){let s=Mc[i];if(s.t=t-s.born,s.t>1.1){Mc.splice(i,1);continue}zt.copy(s.at).project(Ot);let r=(zt.x*.5+.5)*n,a=(-zt.y*.5+.5)*e-s.t*46,o=s.t<.12?Xp(s.t/.12):1;$e.globalAlpha=Math.min(1,(1.1-s.t)*3),$e.font=`900 ${Math.round(s.size*o)}px system-ui, sans-serif`,$e.textAlign="center",$e.lineWidth=4,$e.strokeStyle="rgba(0,30,30,.7)",$e.strokeText(s.text,r,a),$e.fillStyle=s.color,$e.fillText(s.text,r,a)}$e.globalAlpha=1}function Xp(n){return 1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2)}function xb(n){let e=Math.min(window.devicePixelRatio||1,2),t=wn.clientWidth,i=wn.clientHeight;if((Ja.width!==Math.round(t*e)||Ja.height!==Math.round(i*e))&&(Ja.width=Math.round(t*e),Ja.height=Math.round(i*e)),$e.setTransform(e,0,0,e,0,0),$e.clearRect(0,0,t,i),vb(t,i,n),!ye.running&&!It.active)return;if(It.boxes>0){$e.lineWidth=1.6,$e.strokeStyle="rgba(255,74,74,.92)";let p=0;for(let x of on){if(!It.active&&Math.abs(x.root.position.y-qt.position.y)>yb)continue;let T=ws(x);for(let S of x.lice){if(!S.on||S.side!==T)continue;let R=Mr(S.mesh);if(R.behind)continue;let E=Math.min(1,Math.max(0,It.boxes*6-p++));if(E<=0)continue;let y=xc.get(S)??n;xc.set(S,y);let M=Math.min(1,(n-y)/.25)*E,L=9+(1-M)*10;$e.globalAlpha=M,$e.strokeRect(R.x-L,R.y-L,L*2,L*2),$e.globalAlpha=1}}}for(let[p]of xc)p.on||xc.delete(p);let s=It.active?It.aim:ye.pending?{fish:ye.pending.fish,louse:ye.pending.louse}:Rt.target,r=s?s.louse||s.fish:null;if(r!==Pp&&(Pp=r,Rd=n),!s)return;let a=Math.min(1,(n-Rd)/.22),o=1/0,l=1/0,c=-1/0,u=-1/0;s.fish.root.updateMatrixWorld();for(let p=0;p<8;p++){wd.set(p&1?is.max.x:is.min.x,p&2?is.max.y:is.min.y,p&4?is.max.z:is.min.z).applyMatrix4(s.fish.root.matrixWorld).project(Ot);let x=(wd.x*.5+.5)*t,T=(-wd.y*.5+.5)*i;o=Math.min(o,x),c=Math.max(c,x),l=Math.min(l,T),u=Math.max(u,T)}let d=8+(1-a)*40,h=Math.min(18,(c-o)/4);o-=d,l-=d,c+=d,u+=d,$e.globalAlpha=a,$e.strokeStyle="rgba(255,255,255,.92)",$e.lineWidth=2.5,$e.beginPath();for(let[p,x,T,S]of[[o,l,1,1],[c,l,-1,1],[o,u,1,-1],[c,u,-1,-1]])$e.moveTo(p+T*h,x),$e.lineTo(p,x),$e.lineTo(p,x+S*h);$e.stroke();let f=Mr(Ac),g=s.louse?Mr(s.louse.mesh):{x:(o+c)/2,y:(l+u)/2,behind:!1},_=Ac.getWorldPosition(new D).distanceTo(s.louse?s.louse.mesh.getWorldPosition(zt):s.fish.root.position),m=Math.min(1,Math.max(0,(n-Rd-.1)/.35));$e.globalAlpha=1,$e.setLineDash([4,5]),$e.lineDashOffset=-n*30,$e.lineWidth=1.2,$e.strokeStyle="rgba(255,255,255,.6)",$e.beginPath(),$e.moveTo(f.x,f.y),$e.lineTo(f.x+(g.x-f.x)*m,f.y+(g.y-f.y)*m),$e.stroke(),$e.setLineDash([]),$e.globalAlpha=m,$e.fillStyle="#fff",$e.font="700 15px system-ui, sans-serif",$e.textAlign="center",$e.fillText(`${_.toFixed(1)}m`,(f.x+g.x)/2,(f.y+g.y)/2-8),$e.globalAlpha=1,ye.mode==="therapy"&&s.louse&&!It.active&&($e.strokeStyle=Rt.resting?"rgba(255,255,255,.35)":"#5dff8c",$e.lineWidth=4,$e.beginPath(),$e.arc(g.x,g.y,17,-Math.PI/2,-Math.PI/2+Math.max(.001,Rt.progress)*Math.PI*2),$e.stroke(),!Rt.resting&&Rt.progress>.84&&($e.strokeStyle=`rgba(93,255,140,${.4+.4*Math.sin(n*14)})`,$e.lineWidth=2,$e.beginPath(),$e.arc(g.x,g.y,24,0,Math.PI*2),$e.stroke()))}function qp(){let n=window.innerWidth,e=window.innerHeight;Ar.setSize(n,e,!1),Ot.aspect=n/e,Ot.fov=n<e?62:50,Ot.updateProjectionMatrix();let t=e/(2*Math.tan(Bt.degToRad(Ot.fov/2))*(Ot.position.z-Tr));ss=Bd(Tr)-Math.max(.32,36/t),qt.position.x=ss}window.addEventListener("resize",qp);qp();for(let n=0;n<$_;n++)on.push(ob(n));var Rc=0;function Yp(n){requestAnimationFrame(Yp);let e=n/1e3,t=Rc?Math.min(.05,e-Rc):0;Rc=e;for(let l of Fp)l.material.opacity=.16+.1*Math.sin(e*.7+l.userData.phase);let i=Ud.attributes.position;for(let l=0;l<Fd;l++){let c=i.getY(l)-t*.08;c<-5&&(c=5),i.setY(l,c),i.setX(l,i.getX(l)+Math.sin(e*.5+l)*t*.03)}i.needsUpdate=!0;for(let l of on){l.phase+=t*(4+l.speed*3);let c=Bd(l.z)+1.4;l.hold?(l.root.position.x+=(l.hold.x+Math.sin(e*.35)*.08-l.root.position.x)*Math.min(1,t*2),l.root.position.z+=(l.hold.z-l.root.position.z)*Math.min(1,t*2),l.y=l.hold.y):l.root.position.x+=l.dir*l.speed*t,l.root.position.y=l.y+Math.sin(l.phase*.25)*.12,l.root.rotation.y=(l.dir>0?Math.PI/2:-Math.PI/2)+Math.sin(l.phase)*.06,l.tail&&(l.tail.rotation.y=Math.sin(l.phase)*.45);for(let u of l.pects)u.rotation.x=Math.sin(l.phase*.8)*.15;for(let u of l.lice)u.on&&(u.pop<1&&(u.pop=Math.min(1,u.pop+t*3),u.node.scale.setScalar(Math.max(.05,Xp(u.pop)))),u.mesh.rotation.z=u.baseZ+Math.sin(e*7+u.seed)*.28);l.scorch>0&&(l.scorch=Math.max(0,l.scorch-t*1.5),l.model.position.x=Math.sin(e*60)*.03*l.scorch),!l.hold&&l.dir*l.root.position.x>c&&(l.dir*=-1,Dc(l,!1))}let s=ye.robotTargetY-qt.position.y,r=Bt.clamp(s*7,-Ep,Ep);Ya+=(r-Ya)*Math.min(1,t*9),qt.position.y+=Bt.clamp(Ya*t,-Math.abs(s),Math.abs(s)),qt.rotation.z=Bt.clamp(Ya*.05,-.12,.12)+Math.sin(e*.9)*.015,qt.position.x=ss+Math.sin(e*1.3)*.02,Od.position.y=qt.position.y,Math.abs(Ya)>.4&&Math.random()<t*14&&Rp(zt.set(qt.position.x,qt.position.y+.7,qt.position.z),.05),Math.random()<t*.8&&Rp(zt.set((Math.random()-.5)*6,as,-1-Math.random()*2),.04);let a=1-Math.exp(-t*gn.ease);if(gn.pos.lerp(gn.tPos,a),gn.look.lerp(gn.tLook,a),gn.shake=Math.max(0,gn.shake-t*.6),Ot.position.copy(gn.pos),gn.shake>0&&Ot.position.add(zt.set(Math.sin(e*71)*gn.shake,Math.sin(e*53)*gn.shake,0)),Ot.lookAt(gn.look),Ot.updateMatrixWorld(),Nd.position.copy(Ot.position),ye.running&&ye.mode==="therapy")mb(t);else if(ye.running){ye.elapsed+=t;let l=1+Math.floor(ye.elapsed/25);if(l!==ye.wave&&(ye.wave=l,Hd(`Wave ${l}`,"The lice are breeding faster"),Er(300,900,.3,"triangle",.06),As()),ye.spawnTimer-=t,ye.spawnTimer<=0&&(ye.spawnTimer=fb()*(.7+Math.random()*.6),wr(),As()),ye.pending){let c=ye.pending,u=c.louse?c.louse.mesh.getWorldPosition(zt).y:c.local?c.fish.root.localToWorld(zt.copy(c.local)).y:c.point.y;ye.robotTargetY=Bt.clamp(u,as,Rr),Math.abs(qt.position.y-u)<Ip*.35&&(ye.pending=null,c.louse&&(!c.louse.on||c.louse.side!==ws(c.fish))?(Rs("It got away"),ye.combo=0):zd(c))}Lc()/on.length>=Ad&&Gp(`The pen passed ${Ad.toFixed(1)} lice per fish. In Norway the legal limit is far lower \u2014 0.5 adult female lice per fish.`)}if(ye.beamT>0){let l=1-ye.beamT/.3;rs.scale.x=rs.scale.z=1.8-1.4*l,$a.material.opacity=l<.35?1:0,$a.position.lerpVectors(Bp,Hp,Math.min(1,l/.3)),ye.beamT-=t,bc.opacity=Math.max(0,ye.beamT/.3)*.8,Id.opacity=Math.max(0,ye.beamT/.3),Qa.material.opacity=bc.opacity}else bc.opacity=0,Id.opacity=0,Qa.material.opacity=0,$a.material.opacity=0;for(let l=Sc.length-1;l>=0;l--){let c=Sc[l];c.life-=t;let u=1-c.life/c.max;c.s.scale.setScalar(c.size*(.15+.85*(1-(1-u)*(1-u)))),c.s.material.opacity=Math.max(0,1-u),c.life<=0&&(kt.remove(c.s),c.s.material.dispose(),Sc.splice(l,1))}for(let l=ja.length-1;l>=0;l--){let c=ja[l];c.life-=t,c.s.position.y+=c.vy*t,c.s.position.x+=Math.sin(e*3+c.seed)*t*.08,c.s.material.opacity=Math.min(.8,c.life),c.life<=0&&(kt.remove(c.s),c.s.material.dispose(),ja.splice(l,1))}for(let l=Ec.length-1;l>=0;l--){let c=Ec[l];c.life-=t,c.v.y-=t*1.5,c.p.position.addScaledVector(c.v,t),c.p.scale.setScalar(Math.max(.01,c.life*2)),c.life<=0&&(kt.remove(c.p),Ec.splice(l,1))}for(let l=wc.length-1;l>=0;l--){let c=wc[l];c.life-=t,c.v.y-=t*.9,c.o.position.addScaledVector(c.v,t),c.o.rotation.x+=t*6,c.o.scale.multiplyScalar(1-t*.6),c.life<=0&&(kt.remove(c.o),wc.splice(l,1))}let o=!!ye.pending||ye.mode==="therapy"&&ye.running&&Rt.progress>.05&&!Rt.resting;for(let l=0;l<Td.length;l++)o?Td[l].color.copy(Math.sin(e*30)>0?wp:sb):Td[l].color.lerpColors(ib,wp,.35+.65*Math.max(0,Math.sin(e*3.2-l*.9)));nb.material.opacity=Math.max(ye.beamT/.3,ye.mode==="therapy"&&!Rt.resting?Rt.progress*.8:0),xb(e),Ar.render(kt,Ot)}requestAnimationFrame(Yp);As();var Nn={startRound:Nc,stopRound:Vp,therapy:Rt,therapyFire:gb,toast:Rs,tone:Er,buzz:Cc,banner:Hd,demo:Wp,get score(){return ye.score},get running(){return ye.running}};window.__penPatrol={beam:rs,robot:qt,state:ye,therapy:Rt,fishes:on,spawnLouse:wr,startRound:Nc,screenOf:Mr,onTap:zp,liceTotal:Lc};var Ti=Object.freeze({knee:{label:"Seated knee extension",view:"Side view",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Extend within approved range",back:"Return to start"},slide:{label:"Heel slide",view:"Side view of bed",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Slide within approved range",back:"Slide back to start"},march:{label:"Seated hip flexion",view:"Side view",joints:[11,23,25],jointNames:["Shoulder","Hip","Knee"],out:"Move within approved range",back:"Return to start"},ankle:{label:"Ankle movement",view:"Side view of lower leg and foot",joints:[25,27,31],jointNames:["Knee","Ankle","Foot"],out:"Move ankle within approved range",back:"Return to start"}}),nn=Object.freeze({maxReps:30,maxHoldMs:1e4,maxGapMs:500,confirmMs:240,minDelta:6,margin:.025,minVisibility:.65,maxSamples:12,minSamples:6,maxSpread:7}),Gn=Number.isFinite,Zp=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function Gd(n){return!!n&&Gn(n.x)&&Gn(n.y)&&Gn(n.visibility)&&n.visibility>=nn.minVisibility&&n.x>nn.margin&&n.x<1-nn.margin&&n.y>nn.margin&&n.y<1-nn.margin}function Vd(n,e){let t=Ti[n];return!t||e!=="left"&&e!=="right"?[]:t.joints.map(i=>i+(e==="right"?1:0))}function _b(n,e,t,i,s){if(!n||!e||!t||!Gn(i)||!Gn(s)||i<=0||s<=0)return null;let r=(n.x-e.x)*i,a=(n.y-e.y)*s,o=(t.x-e.x)*i,l=(t.y-e.y)*s,c=Math.hypot(r,a),u=Math.hypot(o,l);return c<4||u<4?null:Math.acos(Zp((r*o+a*l)/(c*u),-1,1))*180/Math.PI}function Jp(n,e,t,i,s){let r=Vd(e,t);if(r.length!==3||!Array.isArray(n)||n.length<33)return{valid:!1,reason:"joints",ids:r,visible:r.map(()=>!1)};let a=r.map(d=>n[d]),o=a.map(Gd);if(!o.every(Boolean))return{valid:!1,reason:"joints",ids:r,visible:o};let l=Math.max(...a.map(d=>d.x))-Math.min(...a.map(d=>d.x)),c=Math.max(...a.map(d=>d.y))-Math.min(...a.map(d=>d.y));if(Math.hypot(l,c)<.105)return{valid:!1,reason:"small",ids:r,visible:o};let u=_b(a[0],a[1],a[2],i,s);return{valid:Gn(u),reason:Gn(u)?"":"geometry",value:u??void 0,ids:r,visible:o,anchor:{x:a[0].x,y:a[0].y}}}function Wd(n){if(!Array.isArray(n)||n.length<nn.minSamples||n.length>nn.maxSamples||!n.every(Gn))return null;let e=n.slice().sort((i,s)=>i-s),t=e[e.length-1]-e[0];return t>nn.maxSpread?null:{value:e[Math.floor(e.length/2)],spread:t}}function $p(n,e){if(!n||!e||![n.value,e.value,n.spread,e.spread].every(Gn))return null;let t=e.value-n.value;return Math.abs(t)<Math.max(nn.minDelta,n.spread*2.5,e.spread*2.5)?null:{start:n.value,delta:t}}function Xd(n,e,t,i){return!(n in Ti)||e!=="left"&&e!=="right"||!Number.isInteger(t)||t<1||t>nn.maxReps||!Number.isInteger(i)||i<0||i>nn.maxHoldMs?null:{exercise:n,side:e,reps:t,holdMs:i}}function jp(n,e){return!n||!e||!Gn(e.start)||!Gn(e.delta)||Math.abs(e.delta)<nn.minDelta||!Xd(n.exercise,n.side,n.reps,n.holdMs)?null:{phase:"START",count:0,limit:n.reps,holdMs:n.holdMs,start:e.start,delta:e.delta,since:null,last:null,progress:0,reason:""}}function Hi(n,e){return{...n,phase:"START",since:null,last:null,progress:0,reason:e}}function Kp(n,e,t,i=!0){if(!n||n.phase==="DONE")return{state:n,event:"none"};if(!i||!Gn(e)||!Gn(t))return{state:Hi(n,"tracking"),event:"lost"};if(n.last!==null&&(t<=n.last||t-n.last>nn.maxGapMs))return{state:{...Hi(n,"gap"),last:t},event:"lost"};let s=(e-n.start)/n.delta,r={...n,last:t,progress:Zp(s),reason:""},a="none";if(s>1.28||s<-.35)return{state:{...Hi(r,"range"),last:t},event:"reset"};let o=s>=-.22&&s<=.22,l=s>=.84&&s<=1.18,c=(u,d)=>u?(r.since===null&&(r.since=t),t-r.since>=d):(r.since=null,!1);if(r.phase==="START")c(o,nn.confirmMs)&&(r.phase="OUT",r.since=null,a="ready");else if(r.phase==="OUT")c(l,nn.confirmMs)&&(r.phase=r.holdMs>0?"HOLD":"RETURN",r.since=r.holdMs>0?t:null,a="endpoint");else if(r.phase==="HOLD"){if(!l)return{state:{...Hi(r,"hold-interrupted"),last:t},event:"hold-interrupted"};c(!0,r.holdMs)&&(r.phase="RETURN",r.since=null,a="return")}else if(r.phase==="RETURN")c(o,nn.confirmMs)&&(r.count++,r.since=null,r.phase=r.count>=r.limit?"DONE":"OUT",a=r.phase==="DONE"?"complete":"rep");else return{state:Hi(r,"state"),event:"reset"};return{state:r,event:a}}var Sb="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21",Mb="https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",qd=new URLSearchParams(location.search),Ps=qd.get("sim")==="1",to=null,Cs=null;function Fc(n,e,t){let i=0;return Promise.race([n,new Promise((s,r)=>{i=window.setTimeout(()=>r(new Error(t)),e)})]).finally(()=>clearTimeout(i))}var Tb=new Function("u","return import(u)");function Eb(){if(to)return Promise.resolve(to);if(Cs)return Cs;let n=qd.get("mpbase")||Sb;return Cs=(async()=>{let t=await Tb(n+"/vision_bundle.mjs");if(!t.FilesetResolver||!t.PoseLandmarker)throw new Error("Pose SDK unavailable");let i=await t.FilesetResolver.forVisionTasks(n+"/wasm"),s=r=>({baseOptions:{modelAssetPath:qd.get("mpmodel")||Mb,delegate:r},runningMode:"VIDEO",numPoses:1,minPoseDetectionConfidence:.6,minPosePresenceConfidence:.6,minTrackingConfidence:.6,outputSegmentationMasks:!1});try{return await t.PoseLandmarker.createFromOptions(i,s("GPU"))}catch{return await t.PoseLandmarker.createFromOptions(i,s("CPU"))}})().then(t=>(to=t,Cs=null,t),t=>{throw Cs=null,t}),Cs.catch(()=>{}),Cs}function em(n){return{video:n,stream:null,mirror:!0,generation:0}}function Yd(n){n.generation++;let e=n.stream;if(n.stream=null,e)for(let t of e.getTracks())try{t.stop()}catch{}n.video.srcObject=null}async function tm(n,e,t){Yd(n);let i=n.generation;if(Ps){n.mirror=!1,await Fc(wb(),1e3,"sim");return}if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error("Open the game over HTTPS in Chrome or Safari to use the camera.");let s;try{let a=navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:e},width:{ideal:640},height:{ideal:480},frameRate:{ideal:20,max:24}}});a.then(o=>{i!==n.generation&&o.getTracks().forEach(l=>l.stop())},()=>{}),s=await Fc(a,3e4,"Camera permission timed out.")}catch(a){throw new Error(a?.name==="NotAllowedError"?"Camera permission denied. Allow it in the browser settings, then retry.":a?.name==="NotFoundError"?"No camera found on this device.":String(a?.message||"The camera could not start."))}if(i!==n.generation){s.getTracks().forEach(a=>a.stop());return}n.stream=s;let r=s.getVideoTracks()[0];if(!r)throw new Error("No video track was returned.");n.mirror=(r.getSettings?.().facingMode||e)!=="environment",n.video.classList.toggle("mirror",n.mirror),n.video.muted=!0,n.video.srcObject=s,r.addEventListener("ended",()=>{i===n.generation&&t()}),await Fc(n.video.play(),7e3,"The camera preview could not start."),await Fc(Eb(),45e3,"Body tracking did not load. Check the connection and retry, or play by touch.")}var ln={pose:"start",exercise:"knee",side:"left",t0:performance.now()};async function wb(){}var Rb={knee:[95,160],slide:[170,105],march:[95,65],ankle:[95,125]};function Ab(n){let e=Array.from({length:33},()=>({x:.5,y:.5,visibility:.2})),[t,i,s]=Vd(ln.exercise,ln.side),[r,a]=Rb[ln.exercise],o=0;if(ln.pose==="end")o=1;else if(ln.pose==="cycle"){let g=(n-ln.t0)/1e3%5.2,_=m=>m*m*(3-2*m);o=g<1.2?0:g<2?_((g-1.2)/.8):g<3.6?1:g<4.4?1-_((g-3.6)/.8):0}let l=r+(a-r)*o+(Math.random()-.5)*.8,c={x:.5,y:.52},u=-150*Math.PI/180,d={x:c.x+Math.cos(u)*.2*.75,y:c.y+Math.sin(u)*.2},h=u+l*Math.PI/180,f={x:c.x+Math.cos(h)*.22*.75,y:c.y+Math.sin(h)*.22};for(let[g,_]of[[t,d],[i,c],[s,f]])e[g]={x:_.x,y:_.y,visibility:.99};return e}var Qp=-1;function nm(n,e){if(Ps)return{landmarks:Ab(e),w:640,h:480};let t=n.video;return!n.stream||!to||t.readyState<2||t.currentTime===Qp?null:(Qp=t.currentTime,{landmarks:to.detectForVideo(t,e)?.landmarks?.[0]||null,w:t.videoWidth||640,h:t.videoHeight||480})}var Cb=[[11,12],[11,23],[12,24],[23,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];function im(n,e,t,i,s,r,a){if(n.clearRect(0,0,e,t),!i)return;let o=c=>(r?1-c.x:c.x)*e,l=(c,u,d)=>{!a(i[c])||!a(i[u])||(n.strokeStyle=d?"#5dff8c":"rgba(210,240,230,.45)",n.lineWidth=d?Math.max(4,e/100):Math.max(2,e/220),n.lineCap="round",n.beginPath(),n.moveTo(o(i[c]),i[c].y*t),n.lineTo(o(i[u]),i[u].y*t),n.stroke())};for(let[c,u]of Cb)l(c,u,!1);for(let c=1;c<s.length;c++)l(s[c-1],s[c],!0);for(let c of s){let u=i[c];a(u)&&(n.fillStyle="#eafff0",n.beginPath(),n.arc(o(u),u.y*t,Math.max(4,e/115),0,Math.PI*2),n.fill())}}var Jd=n=>n*Math.PI/180,Cr=(n,e,t)=>({x:n.x+Math.cos(Jd(e))*t,y:n.y+Math.sin(Jd(e))*t}),Uc=(n,e,t)=>n+(e-n)*t;function Zd(n,e){if(n==="slide"){let m={x:44,y:56},p=Uc(175,100,e),x=Math.sqrt(1301-1300*Math.cos(Jd(p))),T=Math.acos(Math.min(1,(676+x*x-625)/(52*x))),S={x:m.x+Math.cos(-T)*26,y:m.y+Math.sin(-T)*26},R={x:m.x+x,y:m.y},E={x:m.x-30,y:m.y};return{pts:{head:{x:E.x-9,y:E.y-2},sh:E,hip:m,knee:S,ankle:R,toe:Cr(R,-80,9)},tracked:["hip","knee","ankle"],bed:!0}}let r={x:40,y:44},a=Cr(r,-95,27),o=Cr(a,-95,9),l=0,c=90,u=0;n==="knee"&&(c=Uc(90,165,e)),n==="march"&&(l=Uc(0,-28,e)),n==="ankle"&&(u=Uc(0,-28,e));let d=Cr(r,l,26),h=l+180-c,f=Cr(d,h,25),g=Cr(f,h-90+u,9);return{pts:{head:o,sh:a,hip:r,knee:d,ankle:f,toe:g},tracked:n==="march"?["sh","hip","knee"]:n==="ankle"?["knee","ankle","toe"]:["hip","knee","ankle"]}}var Pb=[["sh","hip"],["hip","knee"],["knee","ankle"],["ankle","toe"]];function no(n,e,t,i,s,r,a,o={}){let l=Math.min(i/100,s/75),c=e+(i-100*l)/2,u=t+(s-75*l)/2,d=E=>c+E.x*l,h=E=>u+E.y*l,f=Math.max(1.5,2.6*l);n.save(),n.lineCap="round",n.lineJoin="round";let g=Zd(r,a);n.strokeStyle="rgba(200,235,235,.28)",n.lineWidth=f,n.beginPath(),g.bed?(n.moveTo(c+4*l,u+60*l),n.lineTo(c+96*l,u+60*l)):(n.moveTo(c+22*l,u+49*l),n.lineTo(c+52*l,u+49*l),n.moveTo(c+24*l,u+49*l),n.lineTo(c+24*l,u+18*l),n.moveTo(c+26*l,u+49*l),n.lineTo(c+26*l,u+72*l),n.moveTo(c+50*l,u+49*l),n.lineTo(c+50*l,u+72*l)),n.stroke();let _=(E,y,M,L)=>{for(let[A,I]of Pb){let U=E.tracked.includes(A)&&E.tracked.includes(I);n.strokeStyle=U&&L?L:y,n.lineWidth=M,n.beginPath(),n.moveTo(d(E.pts[A]),h(E.pts[A])),n.lineTo(d(E.pts[I]),h(E.pts[I])),n.stroke()}};o.ghosts!==!1&&(n.setLineDash([3*l,3*l]),_(Zd(r,0),"rgba(234,252,255,.22)",f*.7),_(Zd(r,1),"rgba(93,255,140,.35)",f*.7),n.setLineDash([])),n.fillStyle="#eafcff",n.beginPath(),n.arc(d(g.pts.head),h(g.pts.head),6*l,0,Math.PI*2),n.fill(),n.strokeStyle="#eafcff",n.lineWidth=f*1.3,n.beginPath(),n.moveTo(d(g.pts.head),h(g.pts.head)),n.lineTo(d(g.pts.sh),h(g.pts.sh)),n.stroke(),_(g,"#eafcff",f*1.3,o.color||"#5dff8c");let[m,p,x]=g.tracked.map(E=>g.pts[E]),T=Math.atan2(m.y-p.y,m.x-p.x),R=Math.atan2(x.y-p.y,x.x-p.x)-T;for(;R>Math.PI;)R-=2*Math.PI;for(;R<-Math.PI;)R+=2*Math.PI;n.strokeStyle="rgba(93,255,140,.75)",n.lineWidth=f*.8,n.beginPath(),n.arc(d(p),h(p),9*l,T,T+R,R<0),n.stroke(),n.fillStyle="#ffffff";for(let E of[m,p,x])n.beginPath(),n.arc(d(E),h(E),2.6*l,0,Math.PI*2),n.fill();n.restore()}function io(n,e=1){let s=Math.max(.5,e),r=.9,a=1.1+.9+s+r,o=Math.floor(n/a),l=n-o*a,c=u=>u*u*(3-2*u);return l<1.1?{k:0,phase:"START",cycle:o,len:a}:l<1.1+.9?{k:c((l-1.1)/.9),phase:"OUT",cycle:o,len:a}:l<1.1+.9+s?{k:1,phase:"HOLD",cycle:o,len:a}:{k:1-c((l-1.1-.9-s)/r),phase:"RETURN",cycle:o,len:a}}function sm(n,e,t,i,s,r){n.save(),n.strokeStyle="rgba(255,255,255,.18)",n.lineWidth=i*.22,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.stroke(),n.strokeStyle=r?"#b8ffcf":"#5dff8c",n.beginPath(),n.arc(e,t,i,-Math.PI/2,-Math.PI/2+Math.max(.001,s)*Math.PI*2),n.stroke(),n.restore()}var Ib=115,Db=1800*1e3,Lb=300*1e3,Qe=n=>document.getElementById(n),so=new URLSearchParams(location.search),am=Qe("video"),Is=Qe("poseCv"),om=Is.getContext("2d"),zi=em(am),lt={screen:"none",calStage:"start",voice:!1,preserve:0,notice:""},ne={config:null,start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,lastInfer:-1,started:0,lastActivity:0,lastSpeech:-1e9,background:null,bgCheckAt:0,anchor:null,modelReady:!1},ro=0;function gt(n,e){let t=Qe(n);t.textContent!==e&&(t.textContent=e)}function $n(n,e=!1){if(!(!e&&!lt.voice)&&!(!e&&performance.now()-ne.lastSpeech<2500))try{let t=window.speechSynthesis;if(!t||!window.SpeechSynthesisUtterance)return;if(e)t.cancel();else if(t.speaking)return;let i=new SpeechSynthesisUtterance(n);i.lang="en-US",i.rate=.86,i.volume=.8,t.speak(i),ne.lastSpeech=performance.now()}catch{}}function jd(){try{window.speechSynthesis?.cancel()}catch{}}var lm=["start","rx","cal","over"];function Dr(n){lt.screen=n;let e=n==="rx"?"rx":n==="cal"?"cal":n==="done"?"over":"";for(let s of lm)Qe(s).classList.toggle("hidden",s!==e);Qe("tbar").classList.toggle("hidden",n!=="play"),Qe("dock").classList.toggle("hidden",n!=="play"||Ps);let t=Qe("camStage"),i=Qe(n==="play"?"dock":"calStageHome");t.parentElement!==i&&i.appendChild(t)}var Oc=null;async function cm(){try{!Oc&&navigator.wakeLock?.request&&!document.hidden&&(Oc=await navigator.wakeLock.request("screen"))}catch{}}function Gi(){Yd(zi),cancelAnimationFrame(ro),ro=0,ne.modelReady=!1,ne.lastInfer=-1,om.clearRect(0,0,Is.width,Is.height),Oc?.release().catch(()=>{}),Oc=null}var Pr=Qe("rxFig"),$d=0;function Nb(){cancelAnimationFrame($d);let n=performance.now(),e=t=>{if(lt.screen!=="rx")return;$d=requestAnimationFrame(e);let i=Qe("rxEx").value||"knee",s=Math.min(3,Number(Qe("rxHold").value)||0),r=io((t-n)/1e3,s),a=Math.min(devicePixelRatio||1,2),o=Pr.clientWidth,l=Pr.clientHeight;Pr.width!==Math.round(o*a)&&(Pr.width=Math.round(o*a),Pr.height=Math.round(l*a));let c=Pr.getContext("2d");c.setTransform(a,0,0,a,0,0),c.clearRect(0,0,o,l),no(c,0,0,o*.62,l,i,r.k);let u=[["START","Start"],["OUT","Move"],["HOLD","Hold"],["RETURN","Return"]];c.textAlign="left",u.forEach(([d,h],f)=>{let g=d===r.phase,_=10+f*(l-14)/4;c.fillStyle=g?"#5dff8c":"rgba(255,255,255,.08)",c.beginPath(),c.roundRect(o*.66,_,o*.32,(l-14)/4-5,7),c.fill(),c.fillStyle=g?"#062a12":"rgba(234,252,255,.75)",c.font=`${g?800:600} 12px system-ui`,c.fillText(h,o*.66+10,_+(l-14)/8+1)})};$d=requestAnimationFrame(e)}function um(){Nn.stopRound(),Gi(),gt("rxErr",""),Dr("rx"),Nb(),$n("Helper: choose the exercise and repetitions already prescribed.")}function Fb(){let n=Qe("rxEx").value,e=Qe("rxSide").value,t=Qe("rxReps").value,i=Qe("rxHold").value;if(!t||i===""){gt("rxErr","Enter the prescribed repetitions and hold.");return}let s=Xd(n,e,Number(t),Number(i)*1e3);if(!s||!Qe("rxOk").checked){gt("rxErr","Choose the approved exercise, side, count and hold, and confirm the clinician\u2019s prescription.");return}lt.voice=Qe("rxVoice").checked,ne.config=s,ln.exercise=s.exercise,ln.side=s.side,lt.preserve=0,dm(0)}function dm(n){let e=ne.config;lt.preserve=n,lt.calStage="start",ln.pose="start",Object.assign(ne,{start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,background:null,anchor:null}),Qe("calRec").disabled=!0,Qe("calRetry").hidden=!0,gt("calTitle","Frame the movement."),gt("calText",`Helper: aim at the ${Ti[e.exercise].jointNames.join(", ").toLowerCase()}. ${Ti[e.exercise].view}. Then record the start position.`),gt("calRec","Record start"),gt("calErr",""),fm(null),Dr("cal"),ne.modelReady?pm():hm()}async function hm(){let n=zi.generation+1;gt("camLabel",Ps?"Simulated body":"Allow camera"),gt("calErr",""),Qe("calRetry").hidden=!0,ne.started=performance.now(),ne.lastActivity=ne.started;try{let e=Qe("rxCam").value==="environment"?"environment":"user";if(gt("camLabel",Ps?"Simulated body":"Live camera \xB7 loading tracking"),await tm(zi,e,()=>{lt.screen==="play"?(kc("Camera disconnected."),Gi()):ao("Camera disconnected. Retry with your helper.")}),n!==zi.generation)return;ne.modelReady=!0,gt("camLabel","Find the required joints"),$n("Camera on. Ask your helper to aim the phone at the required joints."),cm(),pm()}catch(e){ao(String(e?.message||"The camera could not start."))}}function ao(n){Gi(),gt("camLabel","Camera off"),gt("calErr",n),Qe("calRetry").hidden=!1,Qe("calRec").disabled=!0,lt.screen!=="cal"&&Dr("cal"),$n("The camera is unavailable. Ask your helper to check the setup.")}function fm(n){let e=ne.config?Ti[ne.config.exercise].jointNames:[],t=Qe("joints"),i=e.map((s,r)=>s+String(!!n?.visible?.[r])).join("|");t.dataset.key!==i&&(t.dataset.key=i,t.replaceChildren(...e.map((s,r)=>{let a=document.createElement("span");return a.className="joint"+(n?.visible?.[r]?" ok":""),a.textContent=(n?.visible?.[r]?"\u2713 ":"")+s,a})))}function Ub(){if(lt.screen!=="cal"||!ne.measure?.valid||performance.now()-ne.lastInfer>350)return;let n=Wd(ne.samples);if(!n){gt("calErr","Wait for a stable view.");return}if(lt.calStage==="start"){ne.start=n,lt.calStage="end",ln.pose="end",ne.samples=[],Qe("calRec").disabled=!0,gt("calTitle","Record the approved endpoint."),gt("calText","Helper: record only the endpoint prescribed for this player. Never extend farther to satisfy the game."),gt("calRec","Record endpoint"),$n("Record the approved endpoint. Do not move farther for the camera.");return}let e=$p(ne.start,n);if(!e){gt("calErr","The two positions look the same to the camera. Reposition the camera or play by touch; do not increase the range.");return}let t=jp(ne.config,e);if(!t){gt("calErr","The prescription or calibration is invalid.");return}t.count=lt.preserve,ne.cycle=t,ne.samples=[],ne.lastActivity=performance.now(),ln.pose="cycle",ln.t0=performance.now(),lt.preserve===0&&Nn.startRound("therapy"),Nn.therapy.resting=!1,Dr("play"),Ir(),$n("Return to your recorded starting position. The robot fires each time you finish a repetition.")}function kc(n){ne.cycle&&(ne.cycle=Hi(ne.cycle,"camera"),ne.needsReframe=!0,ne.manualRest=!0,lt.notice=n+" Ask your helper to reframe and record the positions again.",Ir())}function Ir(){if(lt.screen!=="play"||!ne.cycle||!ne.config)return;let n=ne.cycle,e=Ti[ne.config.exercise],t=ne.needsReframe?"Camera needs adjustment":ne.manualRest?"Resting":n.phase==="START"?"Return to start":n.phase==="OUT"?e.out:n.phase==="HOLD"?"Hold as prescribed":n.phase==="RETURN"?e.back:"Session complete";gt("tTitle",t),gt("tCount",`${n.count} / ${n.limit}`),gt("tText",lt.notice||(ne.manualRest?"Completed repetitions are saved.":"Move only within your approved range. Rest whenever you need."));let i=["START","OUT","HOLD","RETURN"],s=Qe("phases").children;for(let l=0;l<4;l++)s[l].classList.toggle("active",!ne.manualRest&&i[l]===n.phase),s[l].classList.toggle("past",i.indexOf(n.phase)>l),l===2&&(s[l].hidden=n.holdMs===0);gt("tRest",ne.needsReframe?"Reframe camera":ne.manualRest?"Resume":"Rest");let r=Qe("tFig"),a=Math.min(devicePixelRatio||1,2);r.width!==r.clientWidth*a&&(r.width=r.clientWidth*a,r.height=r.clientHeight*a);let o=r.getContext("2d");o.setTransform(a,0,0,a,0,0),o.clearRect(0,0,r.clientWidth,r.clientHeight),no(o,0,0,r.clientWidth,r.clientHeight,ne.config.exercise,ne.manualRest?0:n.progress,{color:n.phase==="HOLD"?"#b8ffcf":"#5dff8c"}),Nn.therapy.resting=ne.manualRest||ne.needsReframe||!ne.measure?.valid,Nn.therapy.progress=Nn.therapy.resting?0:n.progress}function Ob(n,e,t){if(!ne.cycle||ne.needsReframe||ne.manualRest){Ir();return}if(t){kc("The camera view or lighting changed.");return}let i=Kp(ne.cycle,n.value,e,n.valid);ne.cycle=i.state,i.event==="lost"?lt.notice="Tracking paused. Start again from the recorded position.":i.event==="reset"?lt.notice="Return to your recorded start. Do not increase the movement.":i.event==="hold-interrupted"?lt.notice="Hold interrupted. Rest, or return to your starting position.":(i.event!=="none"||n.valid)&&(lt.notice="");let s=Ti[ne.config.exercise];i.event==="ready"&&$n(s.out),i.event==="endpoint"&&(ne.lastActivity=e,Nn.tone(700,900,.12,"sine",.05),$n(ne.cycle.phase==="HOLD"?"Hold only as prescribed.":"Return to your starting position.")),i.event==="return"&&$n("Return to your starting position."),(i.event==="rep"||i.event==="complete")&&(ne.lastActivity=e,Nn.therapyFire(),$n(i.event==="complete"?"Session complete. Rest comfortably.":`${ne.cycle.count}.`)),Ir(),i.event==="complete"&&Bc(!0)}var Kd=document.createElement("canvas");Kd.width=32;Kd.height=24;var rm=Kd.getContext("2d",{willReadFrequently:!0});function kb(n){if(Ps||n-ne.bgCheckAt<300)return!1;ne.bgCheckAt=n;try{rm.drawImage(am,0,0,32,24);let e=rm.getImageData(0,0,32,24).data,t=[];for(let r=0;r<24;r++)for(let a=0;a<32;a++){if(a>3&&a<28&&r>3&&r<20)continue;let o=(r*32+a)*4;t.push(e[o]*.299+e[o+1]*.587+e[o+2]*.114|0)}let i=ne.background;if(ne.background=t,!i||i.length!==t.length)return!1;let s=0;for(let r=0;r<t.length;r++)Math.abs(t[r]-i[r])>32&&s++;return s/t.length>.48}catch{return!1}}function Bb(n,e){fm(n);let t=n.valid&&!e;if(Qe("camStage").classList.toggle("ready",t),!t){ne.samples=[],Qe("calRec").disabled=!0,gt("camLabel",e?"Camera view changed":n.reason==="small"?"Move phone closer":"Show required joints"),gt("calErr",e?"Keep the phone stationary.":n.reason==="small"?"Ask the helper to bring the phone closer.":"Adjust the phone, not your body."),e&&lt.calStage==="end"&&(ne.start=null,lt.calStage="start",ln.pose="start",gt("calRec","Record start"),gt("calTitle","Record the starting position."));return}ne.samples.push(n.value),ne.samples.length>nn.maxSamples&&ne.samples.shift();let i=Wd(ne.samples);Qe("calRec").disabled=!i,gt("camLabel",i?"Steady \xB7 ready to record":"Hold the position comfortably"),gt("calErr","")}function Hb(n){if(!ne.modelReady||!ne.config||n-ne.lastInfer<Ib)return;let e;try{e=nm(zi,n)}catch{lt.screen==="play"?(kc("Body tracking failed."),Gi()):ao("Body tracking failed. Retry the camera.");return}if(!e)return;ne.lastInfer=n;let t=Jp(e.landmarks,ne.config.exercise,ne.config.side,e.w,e.h),i=kb(n);ne.measure=t,(Is.width!==e.w||Is.height!==e.h)&&(Is.width=e.w,Is.height=e.h),im(om,e.w,e.h,e.landmarks,t.ids,zi.mirror,Gd),t.valid&&t.anchor&&ne.anchor&&Math.hypot(t.anchor.x-ne.anchor.x,t.anchor.y-ne.anchor.y)>.006&&(ne.lastActivity=n),ne.anchor=t.valid?t.anchor:null,lt.screen==="cal"?Bb(t,i):lt.screen==="play"&&(gt("camLabel",t.valid&&!i?"Joints tracked":i?"View changed":"Tracking lost"),Qe("camStage").classList.toggle("ready",t.valid&&!i),Ob(t,n,i))}function pm(){cancelAnimationFrame(ro);let n=zi.generation,e=t=>{if(!(n!==zi.generation||lt.screen!=="cal"&&lt.screen!=="play")){if(!document.hidden){if(t-ne.started>Db||t-ne.lastActivity>Lb){lt.screen==="play"?Bc(!1):ao("The camera turned off after inactivity. Retry when ready.");return}lt.screen==="play"&&ne.lastInfer>=0&&t-ne.lastInfer>700&&ne.cycle&&!ne.manualRest&&(ne.cycle=Hi(ne.cycle,"gap"),ne.measure=null,lt.notice="Tracking paused. Return to the recorded starting position.",Ir()),Hb(t)}ro=requestAnimationFrame(e)}};ro=requestAnimationFrame(e)}function zb(){if(ne.cycle){if(ne.needsReframe){dm(ne.cycle.count);return}ne.manualRest=!ne.manualRest,ne.cycle=Hi(ne.cycle,"rest"),lt.notice="",ne.manualRest?$n("Rest comfortably."):(ne.lastActivity=performance.now(),ln.t0=performance.now(),$n("Return to your recorded starting position.")),Ir()}}function Gb(n){if(ne.config)try{let e=JSON.parse(localStorage.getItem("penPatrolSessions")||"[]");e.push({at:new Date().toISOString(),exercise:ne.config.exercise,side:ne.config.side,done:n,reps:ne.config.reps}),localStorage.setItem("penPatrolSessions",JSON.stringify(e.slice(-60)))}catch{}}function Bc(n){let e=ne.cycle?.count??lt.preserve,t=ne.config?.reps??0;Gi(),Nn.stopRound(),Nn.therapy.resting=!0,Gb(e),gt("overTitle",n?"Pen clear.":"Enough for now."),gt("overWhy",`${e} / ${t} game-detected repetitions of ${ne.config?Ti[ne.config.exercise].label.toLowerCase():"the exercise"}. This is not a medical assessment. Rest comfortably.`),gt("overScoreLabel","Repetitions"),gt("overScore",`${e} / ${t}`),document.body.classList.add("therapy-done"),Dr("done"),$n(n?"Session complete. Rest comfortably.":"Camera off. Rest comfortably.",lt.voice)}function mm(){Gi(),jd(),Nn.stopRound(),document.body.classList.remove("therapy","therapy-done"),ne.cycle=null;for(let n of lm)Qe(n).classList.toggle("hidden",n!=="start");Qe("tbar").classList.add("hidden"),Qe("dock").classList.add("hidden"),lt.screen="none"}Qe("therapyBtn").addEventListener("click",um);Qe("rxBack").addEventListener("click",mm);Qe("rxGo").addEventListener("click",Fb);Qe("calRec").addEventListener("click",Ub);Qe("calRetry").addEventListener("click",()=>{lt.calStage="start",ln.pose="start",ne.start=null,ne.samples=[],gt("calRec","Record start"),hm()});Qe("calBack").addEventListener("click",()=>{lt.preserve>0?Bc(!1):(Gi(),Dr("rx"))});Qe("tRest").addEventListener("click",zb);Qe("tEnd").addEventListener("click",()=>Bc(!1));Qe("overHome").addEventListener("click",mm);Qe("again").addEventListener("click",()=>document.body.classList.remove("therapy","therapy-done"));document.addEventListener("visibilitychange",()=>{if(!document.hidden){zi.stream&&cm();return}jd(),lt.screen==="play"?(kc("The app was interrupted."),Gi()):lt.screen==="cal"&&ne.modelReady&&ao("The app was interrupted. Retry the camera.")});window.addEventListener("pagehide",()=>{jd(),Gi()});if(so.get("mode")==="therapy"){let n=(e,t)=>{t!==null&&(Qe(e).value=t)};n("rxEx",so.get("exercise")),n("rxSide",so.get("side")),n("rxReps",so.get("reps")),n("rxHold",so.get("hold")),um()}window.__therapy={ui:lt,session:ne,sim:ln};var fi=n=>document.getElementById(n),sh=fi("story"),Ds=fi("storyCv"),Me=Ds.getContext("2d"),Oe=Nn.demo,Vi=(n,e,t)=>new D(n,e,t),nh=()=>Oe.demo.hero.root.position;var gm=[],jn=()=>innerWidth>innerHeight;function ih(n,e,t,i,s=1.3){let r=jn()?50:62,a=innerWidth/innerHeight,o=Math.tan(r/2*Math.PI/180),l=jn()?.48:1,c=Math.max(2.4,e/(o*a*l)),u=o*c*a,d=o*c,h=Vi(n.x+(.5-t)*2*u,n.y+(i-.5)*2*d,n.z);Oe.cam(h.clone().add(Vi(0,0,c)),h,s)}function Qd(n=.45,e=.55){let t=nh(),i=Oe.robotX(),s=Vi((t.x-.35+i)/2,.35,(t.z+Oe.ROBOT_Z)/2);ih(s,(i-t.x)/2+1,jn()?.25:.5,jn()?e:n)}var oo=[{dur:4.6,kicker:"How it works \xB7 1 / 8",title:"A salmon pen in the fjord",body:"Farmed salmon circle inside a floating net pen, up to 200,000 fish in one.",enter(){Oe.cam(Vi(0,2.4,10),Vi(0,0,-2),9),setTimeout(()=>Oe.cam(Vi(0,.3,6.6),Vi(0,0,0),.7),60),Oe.robotY(1.2)}},{dur:5.4,kicker:"2 / 8 \xB7 the problem",title:"Sea lice",body:"Parasites about the size of a grain of rice. They graze on the salmon\u2019s skin, and they breed fast.",enter(){ih(nh().clone(),1.05,jn()?.25:.5,.42,1.6)},tick(n){let e=Oe.liceOn().length;e<3&&n>.9+e*.55&&Oe.infest(1)},callouts:[{at:()=>{let n=Oe.liceOn()[0];return n?Oe.world(n.mesh):nh()},text:"Sea louse \xB7 ~1 cm",dx:.18,dy:-.2,delay:1.4}]},{dur:6.2,kicker:"3 / 8 \xB7 the machine",title:"An underwater laser robot",body:"It hangs in the pen on a cable and rides up and down. Thousands of them now patrol Norway\u2019s pens.",enter(){Oe.robotY(.4),ih(Vi(Oe.robotX(),.6,Oe.ROBOT_Z),.95,jn()?.34:.62,.45,1.4)},callouts:[{at:()=>Oe.world(Oe.leds),text:"LEDs light the fish",dx:-.42,dy:-.12,delay:.9},{at:()=>Oe.world(Oe.lens),text:"Camera + laser lens",dx:-.42,dy:.05,delay:1.8},{at:()=>Oe.world(Oe.robot).add(Vi(0,1.3,0)),text:"Cable: moves it up and down",dx:-.36,dy:-.02,delay:2.7}]},{dur:5,kicker:"4 / 8 \xB7 it looks",title:"It finds every louse",body:"Recognition software scans each passing fish and boxes the lice it can see.",enter(){Qd(),Oe.infest(1)},tick(n){Oe.demo.boxes=Math.min(1,Math.max(0,(n-.8)/2.2))}},{dur:4.6,kicker:"5 / 8 \xB7 it aims",title:"It locks on",body:"The robot rides to the louse\u2019s depth and aims from about two metres away.",enter(){gm=Oe.liceOn();let n=gm[0];n&&(Oe.robotY(Oe.world(n.mesh).y),Oe.demo.aim={fish:Oe.demo.hero,louse:n})}},{dur:5,kicker:"6 / 8 \xB7 it fires",title:"A green pulse",body:"A short laser pulse knocks the louse off. The salmon swims on.",enter(){zc=0},tick(n){let e=Oe.liceOn();zc<2&&n>.6+zc*1.9&&e[0]&&(Oe.robotY(Oe.world(e[0].mesh).y),Oe.zap(e[0]),zc++,Oe.demo.aim=e[1]?{fish:Oe.demo.hero,louse:e[1]}:null)}},{dur:6,kicker:"7 / 8 \xB7 arcade",title:"You run the robot: tap",body:"Tap a louse and the robot fires. Miss and hit the fish, and its welfare drops.",enter(){Qd(),Oe.demo.aim=null,Oe.liceOn().length<2&&Oe.infest(2-Oe.liceOn().length)},draw(n,e,t){let i=Oe.liceOn(),s=i[0]?Oe.screen(Oe.world(i[0].mesh)):{x:e/2,y:t/2},r=n%2.2,a=s.x+40*Math.max(0,1-r/.6),o=s.y+55*Math.max(0,1-r/.6)+12;r>.6&&r<1.2&&(Me.strokeStyle=`rgba(255,255,255,${1.2-r})`,Me.lineWidth=2,Me.beginPath(),Me.arc(s.x,s.y,8+(r-.6)*60,0,Math.PI*2),Me.stroke()),Vb(a,o,r>.6&&r<.8)},tick(n){let e=n%2.2,t=Oe.liceOn();e>.65&&!eh&&t[0]&&(eh=!0,Oe.robotY(Oe.world(t[0].mesh).y),setTimeout(()=>{let i=Oe.liceOn()[0];i&&Oe.zap(i)},350)),e<.3&&(eh=!1,t.length||Oe.infest(1))}},{dur:9.5,kicker:"8 / 8 \xB7 therapy",title:"Or your movement is the trigger",body:"In Therapy mode the camera counts each prescribed repetition. Start, move, hold, return: then it fires.",enter(){Qd(.57,.74),Hc=-1,Oe.liceOn().length<2&&Oe.infest(2)},draw(n,e,t){let i=io(n,.8),s=jn()?Math.min(e*.3,220):Math.min(e*.62,260),r=s*.78,a=14,o=jn()?10:Math.max(56,t*.08);Me.fillStyle="rgba(3,22,28,.78)",th(a,o,s,r,14),Me.fill(),Me.strokeStyle="rgba(93,255,140,.5)",Me.lineWidth=1.5,th(a,o,s,r,14),Me.stroke(),no(Me,a+8,o+8,s-16,r*.62,"knee",i.k);let l=["START","OUT","HOLD","RETURN"],c=["Start","Move","Hold","Return"],u=(s-24)/4;for(let h=0;h<4;h++){let f=l[h]===i.phase,g=a+12+h*u,_=o+r*.7;Me.fillStyle=f?"#5dff8c":"rgba(255,255,255,.08)",th(g+2,_,u-4,22,7),Me.fill(),Me.fillStyle=f?"#062a12":"rgba(234,252,255,.8)",Me.font=`${f?800:600} 11px system-ui`,Me.textAlign="center",Me.fillText(c[h],g+u/2,_+15)}Me.fillStyle="#5dff8c",Me.font="900 20px system-ui",Me.textAlign="left",Me.fillText(`${Math.min(3,i.cycle)} / 3`,a+14,o+r-12),Me.fillStyle="rgba(234,252,255,.7)",Me.font="600 11px system-ui",Me.fillText("repetitions",a+62,o+r-14);let d=Oe.liceOn();if(d[0]){let h=Oe.screen(Oe.world(d[0].mesh));sm(Me,h.x,h.y,17,i.k,i.phase==="HOLD")}},tick(n){let e=io(n,.8),t=Oe.liceOn();t[0]&&(Oe.robotY(Oe.world(t[0].mesh).y),Oe.demo.aim={fish:Oe.demo.hero,louse:t[0]}),e.cycle>Hc&&(Hc>=0&&t[0]&&Oe.zap(t[0]),Hc=e.cycle,Oe.liceOn().length<2&&Oe.infest(1))}}],eh=!1,Hc=-1,zc=0;function th(n,e,t,i,s){Me.beginPath(),Me.moveTo(n+s,e),Me.arcTo(n+t,e,n+t,e+i,s),Me.arcTo(n+t,e+i,n,e+i,s),Me.arcTo(n,e+i,n,e,s),Me.arcTo(n,e,n+t,e,s),Me.closePath()}function Vb(n,e,t){Me.save(),Me.translate(n,e),Me.scale(t?.9:1,t?.9:1),Me.fillStyle="#ffffff",Me.strokeStyle="rgba(0,30,30,.6)",Me.lineWidth=2,Me.beginPath(),Me.roundRect(-5,-14,10,26,5),Me.fill(),Me.stroke(),Me.beginPath(),Me.roundRect(-9,4,22,22,8),Me.fill(),Me.stroke(),Me.restore()}function Wb(n,e,t,i,s){let r=e-n.delay;if(r<=0)return;let a=n.at(),o="isVector3"in a?Oe.screen(a):a,l=Math.min(jn()?t*.47:t-16,Math.max(16,o.x+n.dx*Math.min(t,i))),c=Math.min(i*(jn()?.85:.62),Math.max(jn()?24:70,o.y+n.dy*i)),u=Math.min(1,r/.45);Me.fillStyle="#ffffff",Me.beginPath(),Me.arc(o.x,o.y,3.5,0,Math.PI*2),Me.fill(),Me.strokeStyle=`rgba(255,255,255,${.7-r*1.4%1*.7})`,Me.lineWidth=1.5,Me.beginPath(),Me.arc(o.x,o.y,4+r*1.4%1*14,0,Math.PI*2),Me.stroke();let d=l,h=c+6;Me.strokeStyle="rgba(255,255,255,.85)",Me.lineWidth=1.4,Me.beginPath(),Me.moveTo(o.x,o.y);let f=Math.min(1,u*2);if(Me.lineTo(o.x+(d-o.x)*f,o.y+(h-o.y)*f),Me.stroke(),u<.5)return;let g=l<o.x;Me.font="700 14px system-ui, sans-serif";let _=n.text,m=_.slice(0,Math.ceil(_.length*Math.min(1,(r-.25)/.6))),p=Me.measureText(_).width,x=g?Math.max(8,d-p-6):Math.min((jn()?t*.48:t)-p-8,d);Me.beginPath(),Me.moveTo(d,h),Me.lineTo(g?x:x+p,h),Me.globalAlpha=(u-.5)*2,Me.stroke(),Me.globalAlpha=1,Me.textAlign="left",Me.lineWidth=4,Me.strokeStyle="rgba(0,30,30,.75)",Me.strokeText(m,x,h-6),Me.fillStyle=s===0?"#ffffff":"#dff8ff",Me.fillText(m,x,h-6)}var os=-1,_m=0,Vc=0,rh=0,Lr=!1,ym=fi("sKick"),vm=fi("sTitle"),xm=fi("sBody"),bm=fi("sDots");function Xb(n){ym.textContent=n.kicker,vm.replaceChildren(...n.title.split(" ").flatMap((e,t)=>{let i=document.createElement("span");return i.textContent=e,i.style.animationDelay=`${.12+t*.07}s`,t?[document.createTextNode(" "),i]:[i]})),xm.textContent=n.body;for(let e of[ym,vm,xm])e.classList.remove("in"),e.offsetWidth,e.classList.add("in");[...bm.children].forEach((e,t)=>e.classList.toggle("on",t<=os))}function Wc(n){if(n>=oo.length){oh();return}os=n,_m=performance.now()/1e3,Xb(oo[os]),oo[os].enter?.()}function Sm(n){if(!Lr)return;rh=requestAnimationFrame(Sm);let e=n/1e3,t=Vc?Math.min(.05,e-Vc):0;Vc=e;let i=oo[os],s=e-_m;i.tick?.(s,t);let r=Math.min(window.devicePixelRatio||1,2),a=innerWidth,o=innerHeight;(Ds.width!==Math.round(a*r)||Ds.height!==Math.round(o*r))&&(Ds.width=Math.round(a*r),Ds.height=Math.round(o*r)),Me.setTransform(r,0,0,r,0,0),Me.clearRect(0,0,a,o),i.callouts?.forEach((l,c)=>Wb(l,s,a,o,c)),i.draw?.(s,a,o),fi("sProg").style.transform=`scaleX(${Math.min(1,s/i.dur)})`,s>=i.dur&&Wc(os+1)}function ah(){if(!Lr){Lr=!0;try{localStorage.setItem("penPatrolIntroSeen","1")}catch{}for(let n of["start","over"])fi(n).classList.add("hidden");sh.classList.remove("hidden"),bm.replaceChildren(...oo.map(()=>document.createElement("i"))),Oe.begin(),Vc=0,Wc(0),rh=requestAnimationFrame(Sm)}}function oh(){Lr&&(Lr=!1,cancelAnimationFrame(rh),sh.classList.add("hidden"),Me.clearRect(0,0,Ds.width,Ds.height),Oe.end(),fi("start").classList.remove("hidden"))}fi("howBtn").addEventListener("click",ah);fi("sSkip").addEventListener("click",n=>{n.stopPropagation(),oh()});sh.addEventListener("click",()=>Wc(os+1));var Gc=new URLSearchParams(location.search),Mm=!1;try{Mm=!!localStorage.getItem("penPatrolIntroSeen")}catch{}(Gc.get("intro")==="1"||!Mm&&Gc.get("intro")!=="0"&&!Gc.get("mode")&&Gc.get("sim")!=="1")&&setTimeout(ah,400);window.__explainer={play:ah,stop:oh,go:n=>Wc(n),get scene(){return os},get playing(){return Lr}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
