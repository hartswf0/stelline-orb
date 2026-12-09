(()=>{var $f=0,mu=1,Jf=2;var io=1,jf=2,Vr=3,Ui=0,mn=1,Vn=2,Ws=0,Wr=1,Wn=2,gu=3,yu=4,Kf=5;var Xs=100,Qf=101,ep=102,tp=103,np=104,ip=200,sp=201,rp=202,ap=203,xu=204,vu=205,op=206,lp=207,cp=208,dp=209,up=210,hp=211,fp=212,pp=213,mp=214,xl=0,vl=1,_l=2,Rr=3,bl=4,Sl=5,Ml=6,El=7,_u=0,gp=1,yp=2,ki=0,bu=1,Su=2,Mu=3,bs=4,Eu=5,Tu=6,wu=7;var Ru=300,qs=301,Xr=302,tc=303,nc=304,Zn=1e3,Pi=1001,Tl=1002,rn=1003,xp=1004;var so=1005;var Fn=1006,ic=1007;var Qi=1008;var Xn=1009,Au=1010,Cu=1011,qr=1012,sc=1013,bi=1014,Si=1015,Mi=1016,rc=1017,ac=1018,Ys=1020,Pu=35902,Iu=35899,Lu=1021,Du=1022,Ei=1023,ji=1026,es=1027,Nu=1028,oc=1029,Ss=1030,lc=1031;var cc=1033,ro=33776,ao=33777,oo=33778,lo=33779,dc=35840,uc=35841,hc=35842,fc=35843,pc=36196,mc=37492,gc=37496,yc=37488,xc=37489,co=37490,vc=37491,_c=37808,bc=37809,Sc=37810,Mc=37811,Ec=37812,Tc=37813,wc=37814,Rc=37815,Ac=37816,Cc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,Nc=36492,Fc=36494,Uc=36495,kc=36283,Oc=36284,uo=36285,Bc=36286;var Ra=2300,wl=2301,ml=2302,nu=2303,iu=2400,su=2401,ru=2402;var vp=3200;var Hc=0,_p=1,cn="",Vt="srgb",Aa="srgb-linear",Ca="linear",At="srgb";var gl=7680;var bp=519,Sp=512,Mp=513,Ep=514,Fu=515,Tp=516,wp=517,Uu=518,ku=519,Ou=35044;var Bu="300 es",ii=2e3,Ar=2001;function tg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rp(){let n=Cr("canvas");return n.style.display="block",n}var uf={},Pr=null;function Pa(...n){let e="THREE."+n.shift();Pr?Pr("log",e,...n):console.log(e,...n)}function Ap(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Ap(n);let e="THREE."+n.shift();if(Pr)Pr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=Ap(n);let e="THREE."+n.shift();if(Pr)Pr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Os(...n){let e=n.join(" ");e in uf||(uf[e]=!0,je(...n))}function Cp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Pp={[xl]:xl,[_l]:Ml,[bl]:bl,[Rr]:Sl,[vl]:vl,[Ml]:_l,[El]:El,[Sl]:Rr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,Ma=Math.PI/180,Ir=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Hu(n,e){return(n%e+e)%e}function ig(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function sg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ea(n,e,t){return(1-t)*n+t*e}function rg(n,e,t,i){return Ea(n,e,1-Math.exp(-t*i))}function ag(n,e=1){return e-Math.abs(Hu(n,e*2)-e)}function og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function lg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function dg(n,e){return n+Math.random()*(e-n)}function ug(n){return n*(.5-Math.random())}function hg(n){n!==void 0&&(hf=n);let e=hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fg(n){return n*Ma}function pg(n){return n*Ir}function mg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,c*u,c*h,o*l);break;case"YZY":n.set(c*h,o*d,c*u,o*l);break;case"ZXZ":n.set(c*u,c*h,o*d,o*l);break;case"XZX":n.set(o*d,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*d,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*d,o*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(n,e){if(e.constructor===Float32Array)return n;let t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Vu(n,e){if(e.constructor===Float32Array)return n;let t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ht={DEG2RAD:Ma,RAD2DEG:Ir,generateUUID:ts,clamp:ft,euclideanModulo:Hu,mapLinear:ig,inverseLerp:sg,lerp:Ea,damp:rg,pingpong:ag,smoothstep:og,smootherstep:lg,randInt:cg,randFloat:dg,randFloatSpread:ug,seededRandom:hg,degToRad:fg,radToDeg:pg,isPowerOfTwo:mg,ceilPowerOfTwo:gg,floorPowerOfTwo:zu,setQuaternionFromProperEuler:yg,normalize:Vu,denormalize:Gu},$u=class $u{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$u.prototype.isVector2=!0;var de=$u,Un=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],u=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||c!==h||l!==f||d!==g){let m=c*h+l*f+d*g+u*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);p=Math.sin(p*x)/E,o=Math.sin(o*x)/E,c=c*p+h*o,l=l*p+f*o,d=d*p+g*o,u=u*p+_*o}else{c=c*p+h*o,l=l*p+f*o,d=d*p+g*o,u=u*p+_*o;let x=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=x,l*=x,d*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],u=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*u+c*f-l*h,e[t+1]=c*g+d*h+l*u-o*f,e[t+2]=l*g+d*f+o*h-c*u,e[t+3]=d*g-o*u-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),u=o(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"YZX":this._x=h*d*u+l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u-h*f*g;break;case"XZY":this._x=h*d*u-l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u+h*f*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ju=class Ju{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*d,this.y=i+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ld.copy(this).projectOnVector(e),this.sub(Ld)}reflect(e){return this.sub(Ld.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ju.prototype.isVector3=!0;var C=Ju,Ld=new C,ff=new Un,ju=class ju{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],x=s[1],E=s[4],S=s[7],w=s[2],T=s[5],y=s[8];return r[0]=a*_+o*x+c*w,r[3]=a*m+o*E+c*T,r[6]=a*p+o*S+c*y,r[1]=l*_+d*x+u*w,r[4]=l*m+d*E+u*T,r[7]=l*p+d*S+u*y,r[2]=h*_+f*x+g*w,r[5]=h*m+f*E+g*T,r[8]=h*p+f*S+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,h=o*c-d*r,f=l*r-a*c,g=t*u+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-d*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dd.makeScale(e,t)),this}rotate(e){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dd.makeRotation(-e)),this}translate(e,t){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ju.prototype.isMatrix3=!0;var rt=ju,Dd=new rt,pf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){let n={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cn?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Aa]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:At,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}var vt=xg();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr,Rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lr===void 0&&(lr=Cr("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vg=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nd(s[a].image)):r.push(Nd(s[a]))}else r=Nd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var _g=0,Fd=new C,Sn=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Fn,a=Qi,o=Ei,c=Xn,l=n.DEFAULT_ANISOTROPY,d=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=ts(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fd).x}get height(){return this.source.getSize(Fd).y}get depth(){return this.source.getSize(Fd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Ru;Sn.DEFAULT_ANISOTROPY=1;var Ku=class Ku{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,S=(f+1)/2,w=(p+1)/2,T=(d+h)/4,y=(u+_)/4,M=(g+m)/4;return E>S&&E>w?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=T/i,r=y/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=y/r,s=M/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(h-d)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ku.prototype.isVector4=!0;var Bt=Ku,Al=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Al{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ia=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ec=class ec{constructor(e,t,i,s,r,a,o,c,l,d,u,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,u,h,f,g,_,m)}set(e,t,i,s,r,a,o,c,l,d,u,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ec().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*d,f=a*u,g=o*d,_=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=h-_*l,t[9]=-o*c,t[2]=_-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*d,f=c*u,g=l*d,_=l*u;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*d,f=c*u,g=l*d,_=l*u;t[0]=h-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*d,f=a*u,g=o*d,_=o*u;t[0]=c*d,t[4]=g*l-f,t[8]=h*l+_,t[1]=c*u,t[5]=_*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=_-h*u,t[8]=g*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*u+g,t[10]=h-_*u}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=h*u+_,t[5]=a*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,Sg)}lookAt(e,t,i){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),cs.crossVectors(i,qn),cs.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),cs.crossVectors(i,qn)),cs.normalize(),Go.crossVectors(qn,cs),s[0]=cs.x,s[4]=Go.x,s[8]=qn.x,s[1]=cs.y,s[5]=Go.y,s[9]=qn.y,s[2]=cs.z,s[6]=Go.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],x=i[3],E=i[7],S=i[11],w=i[15],T=s[0],y=s[4],M=s[8],D=s[12],A=s[1],L=s[5],U=s[9],H=s[13],I=s[2],B=s[6],V=s[10],O=s[14],se=s[3],W=s[7],J=s[11],K=s[15];return r[0]=a*T+o*A+c*I+l*se,r[4]=a*y+o*L+c*B+l*W,r[8]=a*M+o*U+c*V+l*J,r[12]=a*D+o*H+c*O+l*K,r[1]=d*T+u*A+h*I+f*se,r[5]=d*y+u*L+h*B+f*W,r[9]=d*M+u*U+h*V+f*J,r[13]=d*D+u*H+h*O+f*K,r[2]=g*T+_*A+m*I+p*se,r[6]=g*y+_*L+m*B+p*W,r[10]=g*M+_*U+m*V+p*J,r[14]=g*D+_*H+m*O+p*K,r[3]=x*T+E*A+S*I+w*se,r[7]=x*y+E*L+S*B+w*W,r[11]=x*M+E*U+S*V+w*J,r[15]=x*D+E*H+S*O+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=c*f-l*h,E=o*f-l*u,S=o*h-c*u,w=a*f-l*d,T=a*h-c*d,y=a*u-o*d;return t*(_*x-m*E+p*S)-i*(g*x-m*w+p*T)+s*(g*E-_*w+p*y)-r*(g*S-_*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-i*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*o-i*a,E=t*c-s*a,S=t*l-r*a,w=i*c-s*o,T=i*l-r*o,y=s*l-r*c,M=d*_-u*g,D=d*m-h*g,A=d*p-f*g,L=u*m-h*_,U=u*p-f*_,H=h*p-f*m,I=x*H-E*U+S*L+w*A-T*D+y*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return e[0]=(o*H-c*U+l*L)*B,e[1]=(s*U-i*H-r*L)*B,e[2]=(_*y-m*T+p*w)*B,e[3]=(h*T-u*y-f*w)*B,e[4]=(c*A-a*H-l*D)*B,e[5]=(t*H-s*A+r*D)*B,e[6]=(m*S-g*y-p*E)*B,e[7]=(d*y-h*S+f*E)*B,e[8]=(a*U-o*A+l*M)*B,e[9]=(i*A-t*U-r*M)*B,e[10]=(g*T-_*S+p*x)*B,e[11]=(u*S-d*T-f*x)*B,e[12]=(o*D-a*L-c*M)*B,e[13]=(t*L-i*D+s*M)*B,e[14]=(_*E-g*w-m*x)*B,e[15]=(d*w-u*E+h*x)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,h=r*l,f=r*d,g=r*u,_=a*d,m=a*u,p=o*u,x=c*l,E=c*d,S=c*u,w=i.x,T=i.y,y=i.z;return s[0]=(1-(_+p))*w,s[1]=(f+S)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(h+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+E)*y,s[9]=(m-x)*y,s[10]=(1-(h+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),c=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let l=1/a,d=1/o,u=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=d,mi.elements[5]*=d,mi.elements[6]*=d,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=ii,c=!1){let l=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===ii)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ar)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ii,c=!1){let l=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===ii)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ar)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ec.prototype.isMatrix4=!0;var It=ec,cr=new C,mi=new It,bg=new C(0,0,0),Sg=new C(1,1,1),cs=new C,Go=new C,qn=new C,gf=new It,yf=new Un,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,xf=new C,dr=new Un,Wi=new It,Vo=new C,ma=new C,Eg=new C,Tg=new Un,vf=new C(1,0,0),_f=new C(0,1,0),bf=new C(0,0,1),Sf={type:"added"},wg={type:"removed"},ur={type:"childadded",child:null},Ud={type:"childremoved",child:null},an=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new xi,i=new Un,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new rt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.multiply(dr),this}rotateOnWorldAxis(e,t){return dr.setFromAxisAngle(e,t),this.quaternion.premultiply(dr),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(bf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vo.copy(e):Vo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(ma,Vo,this.up):Wi.lookAt(Vo,ma,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Wi),this.quaternion.premultiply(dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),ur.child=e,this.dispatchEvent(ur),ur.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wg),Ud.child=e,this.dispatchEvent(Ud),Ud.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new C(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function kd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Hu(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kd(a,r,e+1/3),this.g=kd(a,r,e),this.b=kd(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=Ip[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return vt.workingToColorSpace(bn.copy(this),e),Math.round(ft(bn.r*255,0,255))*65536+Math.round(ft(bn.g*255,0,255))*256+Math.round(ft(bn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(bn.copy(this),t);let i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Vt){vt.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,s=bn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(Wo);let i=Ea(ds.h,Wo.h,t),s=Ea(ds.s,Wo.s,t),r=Ea(ds.l,Wo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new He;He.NAMES=Ip;var La=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Da=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new C,Xi=new C,Od=new C,qi=new C,hr=new C,fr=new C,Mf=new C,Bd=new C,Hd=new C,zd=new C,Gd=new Bt,Vd=new Bt,Wd=new Bt,$i=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),Xi.subVectors(i,t),Od.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(Xi),c=gi.dot(Od),l=Xi.dot(Xi),d=Xi.dot(Od),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*c-o*d)*h,g=(a*d-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(a,qi.y),c.addScaledVector(o,qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Gd.setScalar(0),Vd.setScalar(0),Wd.setScalar(0),Gd.fromBufferAttribute(e,t),Vd.fromBufferAttribute(e,i),Wd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gd,r.x),a.addScaledVector(Vd,r.y),a.addScaledVector(Wd,r.z),a}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),Xi.subVectors(e,t),gi.cross(Xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),gi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,i),fr.subVectors(r,i),Bd.subVectors(e,i);let c=hr.dot(Bd),l=fr.dot(Bd);if(c<=0&&l<=0)return t.copy(i);Hd.subVectors(e,s);let d=hr.dot(Hd),u=fr.dot(Hd);if(d>=0&&u<=d)return t.copy(s);let h=c*u-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(hr,a);zd.subVectors(e,r);let f=hr.dot(zd),g=fr.dot(zd);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(fr,o);let m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return Mf.subVectors(r,s),o=(u-d)/(u-d+(f-g)),t.copy(s).addScaledVector(Mf,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(hr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),qo.subVectors(this.max,ga),pr.subVectors(e.a,ga),mr.subVectors(e.b,ga),gr.subVectors(e.c,ga),us.subVectors(mr,pr),hs.subVectors(gr,mr),Ds.subVectors(pr,gr);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Ds.z,Ds.y,us.z,0,-us.x,hs.z,0,-hs.x,Ds.z,0,-Ds.x,-us.y,us.x,0,-hs.y,hs.x,0,-Ds.y,Ds.x,0];return!Xd(t,pr,mr,gr,qo)||(t=[1,0,0,0,1,0,0,0,1],!Xd(t,pr,mr,gr,qo))?!1:(Yo.crossVectors(us,hs),t=[Yo.x,Yo.y,Yo.z],Xd(t,pr,mr,gr,qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new C,new C,new C,new C,new C,new C,new C,new C],yi=new C,Xo=new vi,pr=new C,mr=new C,gr=new C,us=new C,hs=new C,Ds=new C,ga=new C,qo=new C,Yo=new C,Ns=new C;function Xd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ns.fromArray(n,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),d=i.dot(Ns);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Jt=new C,Zo=new de,Ag=0,Nn=class extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ou,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?zc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.array)}};var Na=class extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fa=class extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cg=new vi,ya=new C,qd=new C,Hs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ya,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(qd)),this.expandByPoint(ya.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pg=0,ni=new It,Yd=new an,yr=new C,Yn=new vi,xa=new vi,sn=new C,Kt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tg(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return Yd.lookAt(e),Yd.updateMatrix(),this.applyMatrix4(Yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Yn.min,xa.min),Yn.expandByPoint(sn),sn.addVectors(Yn.max,xa.max),Yn.expandByPoint(sn)):(Yn.expandByPoint(xa.min),Yn.expandByPoint(xa.max))}Yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)sn.fromBufferAttribute(o,l),c&&(yr.fromBufferAttribute(e,l),sn.add(yr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new C,c[D]=new C;let d=new C,u=new C,h=new C,f=new de,g=new de,_=new de,m=new C,p=new C;function x(D,A,L){l[D]=l[A]=l[L]=1,d.fromBufferAttribute(i,D),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,L),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(d),h.sub(d),g.sub(f),_.sub(f);let U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(U),o[D].add(m),o[A].add(m),o[L].add(m),c[D].add(p),c[A].add(p),c[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,A=E.length;D<A;++D){let L=E[D],U=L.start,H=L.count;for(let I=U,B=U+H;I<B;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new C,w=new C,T=new C,y=new C;function M(D){T.fromBufferAttribute(s,D),y.copy(T);let A=o[D];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),w.crossVectors(y,A);let U=w.dot(c[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,A=i.count;D<A;++D)l[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,d=new C,u=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*d;for(let p=0;p<d;p++)h[g++]=l[f++]}return new Nn(h,d,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){let h=l[d],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],u=r[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ef(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ef(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ln=new C,Ua=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?zc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.data.array)}},Zd=new C,Ig=new C,Lg=new rt,Dn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zd.subVectors(i,t).cross(Ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Zd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(Zd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dg=0,Li=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Wr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=vu,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Dn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr,va=new C,vr=new C,_r=new C,br=new de,_a=new de,Lp=new It,$o=new C,ba=new C,Jo=new C,Tf=new de,$d=new de,wf=new de,_i=class extends an{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new Kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(t,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Ua(i,3,0,!1)),xr.setAttribute("uv",new Ua(i,2,3,!1))}this.geometry=xr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),Lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-_r.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;jo($o.set(-.5,-.5,0),_r,a,vr,s,r),jo(ba.set(.5,-.5,0),_r,a,vr,s,r),jo(Jo.set(.5,.5,0),_r,a,vr,s,r),Tf.set(0,0),$d.set(1,0),wf.set(1,1);let o=e.ray.intersectTriangle($o,ba,Jo,!1,va);if(o===null&&(jo(ba.set(-.5,.5,0),_r,a,vr,s,r),$d.set(0,1),o=e.ray.intersectTriangle($o,Jo,ba,!1,va),o===null))return;let c=e.ray.origin.distanceTo(va);c<e.near||c>e.far||t.push({distance:c,point:va.clone(),uv:$i.getInterpolation(va,$o,ba,Jo,Tf,$d,wf,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function jo(n,e,t,i,s,r){br.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_a.x=r*br.x-s*br.y,_a.y=s*br.x+r*br.y):_a.copy(br),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(Lp)}var Zi=new C,Jd=new C,Ko=new C,Qo=new C,Fr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jd.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(Jd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ko),o=Qo.dot(this.direction),c=-Qo.dot(Ko),l=Qo.lengthSq(),d=Math.abs(1-a*a),u,h,f,g;if(d>0)if(u=a*c-o,h=a*o-c,g=r*d,u>=0)if(h>=-g)if(h<=g){let _=1/d;u*=_,h*=_,f=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jd).addScaledVector(Ko,h),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,x=i.y-a.y,E=i.z-a.z,S=Math.abs(c),w=Math.abs(l),T=Math.abs(d),y,M,D,A,L,U,H,I,B,V,O,se;if(S>=w&&S>=T?(D=c,U=u,B=g,se=p,c>=0?(y=l,M=d,A=h,L=f,H=_,I=m,V=x,O=E):(y=d,M=l,A=f,L=h,H=m,I=_,V=E,O=x)):w>=T?(D=l,U=h,B=_,se=x,l>=0?(y=d,M=c,A=f,L=u,H=m,I=g,V=E,O=p):(y=c,M=d,A=u,L=f,H=g,I=m,V=p,O=E)):(D=d,U=f,B=m,se=E,d>=0?(y=c,M=l,A=u,L=h,H=g,I=_,V=p,O=x):(y=l,M=c,A=h,L=u,H=_,I=g,V=x,O=p)),D===0)return null;let W=y/D,J=M/D,K=1/D,Pe=A-W*U,ke=L-J*U,q=H-W*B,le=I-J*B,Ce=V-W*se,De=O-J*se,ye=Ce*le-De*q,Ne=Pe*De-ke*Ce,Pt=q*ke-le*Pe;if(s){if(ye<0||Ne<0||Pt<0)return null}else if((ye<0||Ne<0||Pt<0)&&(ye>0||Ne>0||Pt>0))return null;let Ve=ye+Ne+Pt;if(Ve===0)return null;let Ke=K*(ye*U+Ne*B+Pt*se);return(Ve>0?Ke<0:Ke>0)?null:this.at(Ke/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rf=new It,Fs=new Fr,el=new Hs,Af=new C,tl=new C,nl=new C,il=new C,jd=new C,sl=new C,Cf=new C,rl=new C,Te=class extends an{constructor(e=new Kt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){sl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],u=r[c];d!==0&&(jd.fromBufferAttribute(u,e),a?sl.addScaledVector(jd,d):sl.addScaledVector(jd.sub(t),d))}t.add(sl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(el.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(el,Af)===null||Fs.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(Rf.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(Rf),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,w=E;S<w;S+=3){let T=o.getX(S),y=o.getX(S+1),M=o.getX(S+2);s=al(this,p,e,i,l,d,u,T,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=al(this,a,e,i,l,d,u,x,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,w=E;S<w;S+=3){let T=S,y=S+1,M=S+2;s=al(this,p,e,i,l,d,u,T,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,E=m+1,S=m+2;s=al(this,a,e,i,l,d,u,x,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ng(n,e,t,i,s,r,a,o){let c;if(e.side===mn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ui,o),c===null)return null;rl.copy(o),rl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(rl);return l<t.near||l>t.far?null:{distance:l,point:rl.clone(),object:n}}function al(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,tl),n.getVertexPosition(c,nl),n.getVertexPosition(l,il);let d=Ng(n,e,t,i,tl,nl,il,Cf);if(d){let u=new C;$i.getBarycoord(Cf,tl,nl,il,u),s&&(d.uv=$i.getInterpolatedAttribute(s,o,c,l,u,new de)),r&&(d.uv1=$i.getInterpolatedAttribute(r,o,c,l,u,new de)),a&&(d.normal=$i.getInterpolatedAttribute(a,o,c,l,u,new C),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new C,materialIndex:0};$i.getNormal(tl,nl,il,h.normal),d.face=h,d.barycoord=u}return d}var Il=class extends Sn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=rn,d=rn,u,h){super(null,a,o,c,l,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=new Hs,Fg=new de(.5,.5),ol=new C,ps=class{constructor(e=new Dn,t=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],E=r[13],S=r[14],w=r[15];if(s[0].setComponents(l-a,f-d,p-g,w-x).normalize(),s[1].setComponents(l+a,f+d,p+g,w+x).normalize(),s[2].setComponents(l+o,f+u,p+_,w+E).normalize(),s[3].setComponents(l-o,f-u,p-_,w-E).normalize(),i)s[4].setComponents(c,h,m,S).normalize(),s[5].setComponents(l-c,f-h,p-m,w-S).normalize();else if(s[4].setComponents(l-c,f-h,p-m,w-S).normalize(),t===ii)s[5].setComponents(l+c,f+h,p+m,w+S).normalize();else if(t===Ar)s[5].setComponents(c,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=Fg.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new It,Ll=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ps),i[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ur=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},If=new It,au=new Fr,ll=new Hs,cl=new C,ka=class extends an{constructor(e=new Kt,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;If.copy(s).invert(),au.copy(e.ray).applyMatrix4(If);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=l.getX(g);cl.fromBufferAttribute(u,m),Lf(cl,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=h,_=f;g<_;g++)cl.fromBufferAttribute(u,g),Lf(cl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lf(n,e,t,i,s,r,a){let o=au.distanceSqToPoint(n);if(o<t){let c=new C;au.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends Sn{constructor(e=[],t=qs,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kn=class extends Sn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Sn{constructor(e,t,i=bi,s,r,a,o=rn,c=rn,l,d=ji,u=1){if(d!==ji&&d!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends Ki{constructor(e,t=bi,i=qs,s,r,a=rn,o=rn,c,l=ji){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class n extends Kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],u=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(u,2));function g(_,m,p,x,E,S,w,T,y,M,D){let A=S/y,L=w/M,U=S/2,H=w/2,I=T/2,B=y+1,V=M+1,O=0,se=0,W=new C;for(let J=0;J<V;J++){let K=J*L-H;for(let Pe=0;Pe<B;Pe++){let ke=Pe*A-U;W[_]=ke*x,W[m]=K*E,W[p]=I,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=T>0?1:-1,d.push(W.x,W.y,W.z),u.push(Pe/y),u.push(1-J/M),O+=1}}for(let J=0;J<M;J++)for(let K=0;K<y;K++){let Pe=h+K+B*J,ke=h+K+B*(J+1),q=h+(K+1)+B*(J+1),le=h+(K+1)+B*J;c.push(Pe,ke,le),c.push(ke,q,le),se+=6}o.addGroup(f,se,D),f+=se,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ms=class n extends Kt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],d=t/2,u=Math.PI/2*e,h=t,f=2*u+h,g=i*2+r,_=s+1,m=new C,p=new C;for(let x=0;x<=g;x++){let E=0,S=0,w=0,T=0;if(x<=i){let D=x/i,A=D*Math.PI/2;S=-d-e*Math.cos(A),w=e*Math.sin(A),T=-e*Math.cos(A),E=D*u}else if(x<=i+r){let D=(x-i)/r;S=-d+D*t,w=e,T=0,E=u+D*h}else{let D=(x-i-r)/i,A=D*Math.PI/2;S=d+e*Math.sin(A),w=e*Math.cos(A),T=e*Math.sin(A),E=u+h+D*u}let y=Math.max(0,Math.min(1,E/f)),M=0;x===0?M=.5/s:x===g&&(M=-.5/s);for(let D=0;D<=s;D++){let A=D/s,L=A*Math.PI*2,U=Math.sin(L),H=Math.cos(L);p.x=-w*H,p.y=S,p.z=w*U,o.push(p.x,p.y,p.z),m.set(-w*H,T,w*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(A+M,y)}if(x>0){let D=(x-1)*_;for(let A=0;A<s;A++){let L=D+A,U=D+A+1,H=x*_+A,I=x*_+A+1;a.push(L,U,H),a.push(U,I,H)}}}this.setIndex(a),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},zs=class n extends Kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,d=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lt=class n extends Kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],f=[],g=0,_=[],m=i/2,p=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function x(){let S=new C,w=new C,T=0,y=(t-e)/i;for(let M=0;M<=r;M++){let D=[],A=M/r,L=A*(t-e)+e;for(let U=0;U<=s;U++){let H=U/s,I=H*c+o,B=Math.sin(I),V=Math.cos(I);w.x=L*B,w.y=-A*i+m,w.z=L*V,u.push(w.x,w.y,w.z),S.set(B,y,V).normalize(),h.push(S.x,S.y,S.z),f.push(H,1-A),D.push(g++)}_.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let A=_[D][M],L=_[D+1][M],U=_[D+1][M+1],H=_[D][M+1];(e>0||D!==0)&&(d.push(A,L,H),T+=3),(t>0||D!==r-1)&&(d.push(L,U,H),T+=3)}l.addGroup(p,T,0),p+=T}function E(S){let w=g,T=new de,y=new C,M=0,D=S===!0?e:t,A=S===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),g++;let L=g;for(let U=0;U<=s;U++){let I=U/s*c+o,B=Math.cos(I),V=Math.sin(I);y.x=D*V,y.y=m*A,y.z=D*B,u.push(y.x,y.y,y.z),h.push(0,A,0),T.x=B*.5+.5,T.y=V*.5*A+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){let H=w+U,I=L+U;S===!0?d.push(I,I+1,H):d.push(I+1,I,H),M+=3}l.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class n extends lt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let d=i[s],h=i[s+1]-d,f=(a-d)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,c=new It;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Jn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dl=class extends Or{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,u){let h=(a-r)/l-(o-r)/(l+d)+(o-a)/d,f=(o-a)/d-(c-a)/(d+u)+(c-o)/u;h*=d,f*=d,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Df=new C,Nf=new C,Kd=new Wu,Qd=new Wu,eu=new Wu,Nl=class extends Jn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),l=Nf);let u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Df.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Df),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Kd.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,g,_,m),Qd.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,g,_,m),eu.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Qd.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),eu.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return i.set(Kd.calc(c),Qd.calc(c),eu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ff(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Ug(n,e){let t=1-n;return t*t*e}function kg(n,e){return 2*(1-n)*n*e}function Og(n,e){return n*n*e}function Ta(n,e,t,i){return Ug(n,e)+kg(n,t)+Og(n,i)}function Bg(n,e){let t=1-n;return t*t*t*e}function Hg(n,e){let t=1-n;return 3*t*t*n*e}function zg(n,e){return 3*(1-n)*n*n*e}function Gg(n,e){return n*n*n*e}function wa(n,e,t,i,s){return Bg(n,e)+Hg(n,t)+zg(n,i)+Gg(n,s)}var za=class extends Jn{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends Jn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y),wa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Jn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Jn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends Jn{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ta(e,s.x,r.x,a.x),Ta(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends Jn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ta(e,s.x,r.x,a.x),Ta(e,s.y,r.y,a.y),Ta(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Ff(o,c.x,l.x,d.x,u.x),Ff(o,c.y,l.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ou=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Nl,CubicBezierCurve:za,CubicBezierCurve3:Fl,EllipseCurve:Or,LineCurve:Ga,LineCurve3:Ul,QuadraticBezierCurve:Va,QuadraticBezierCurve3:kl,SplineCurve:Wa}),Ol=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ou[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let d=c[l];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ou[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gs=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ga(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Va(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new za(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Or(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Br=class extends Gs{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Gs().fromJSON(s))}return this}};function Vg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Dp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Zg(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let d=o,u=c;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<c&&(c=g),f>d&&(d=f),g>u&&(u=g)}l=Math.max(d-o,u-c),l=l!==0?32767/l:0}return Xa(r,a,t,o,c,l,0),a}function Dp(n,e,t,i,s){let r;if(s===ry(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Uf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Uf(a/i|0,n[a],n[a+1],r);return r&&Hr(r,r.next)&&(Ya(r),r=r.next),r}function Vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Hr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Qg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Xg(n,i,s,r):Wg(n)){e.push(c.i,n.i,l.i),Ya(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=qg(Vs(n),e),Xa(n,e,t,i,s,r,2)):a===2&&Yg(n,e,t,i,s,r):Xa(Vs(n),e,t,i,s,r,1);break}}}function Wg(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,d=Math.min(s,r,a),u=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&Sa(s,o,r,c,a,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,d=s.y,u=r.y,h=a.y,f=Math.min(o,c,l),g=Math.min(d,u,h),_=Math.max(o,c,l),m=Math.max(d,u,h),p=lu(f,g,e,t,i),x=lu(_,m,e,t,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=p&&S&&S.z<=x;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Sa(o,d,c,u,l,h,E.x,E.y)&&Wt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Sa(o,d,c,u,l,h,S.x,S.y)&&Wt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&Sa(o,d,c,u,l,h,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Sa(o,d,c,u,l,h,S.x,S.y)&&Wt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function qg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Hr(i,s)&&Fp(i,t,t.next,s)&&qa(i,s)&&qa(s,i)&&(e.push(i.i,t.i,s.i),Ya(t),Ya(t.next),t=n=s),t=t.next}while(t!==n);return Vs(t)}function Yg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ny(a,o)){let c=Up(a,o);a=Vs(a,a.next),c=Vs(c,c.next),Xa(a,e,t,i,s,r,0),Xa(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Zg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Dp(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(ty(l))}s.sort($g);for(let r=0;r<s.length;r++)t=Jg(s[r],t);return t}function $g(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Jg(n,e){let t=jg(n,e);if(!t)return e;let i=Up(t,n);return Vs(i,i.next),Vs(t,t.next)}function jg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Hr(n,t))return t;do{if(Hr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Np(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);qa(t,n)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Kg(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Kg(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Qg(n,e,t,i){let s=n;do s.z===0&&(s.z=lu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ey(s)}function ey(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function lu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ty(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Np(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Sa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Np(n,e,t,i,s,r,a,o)}function ny(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!iy(n,e)&&(qa(n,e)&&qa(e,n)&&sy(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Hr(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Hr(n,e){return n.x===e.x&&n.y===e.y}function Fp(n,e,t,i){let s=ul(Wt(n,e,t)),r=ul(Wt(n,e,i)),a=ul(Wt(t,i,n)),o=ul(Wt(t,i,e));return!!(s!==r&&a!==o||s===0&&dl(n,t,e)||r===0&&dl(n,i,e)||a===0&&dl(t,n,i)||o===0&&dl(t,e,i))}function dl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ul(n){return n>0?1:n<0?-1:0}function iy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Fp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qa(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function sy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Up(n,e){let t=cu(n.i,n.x,n.y),i=cu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Uf(n,e,t,i){let s=cu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ya(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ry(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var du=class{static triangulate(e,t,i=2){return Vg(e,t,i)}},ks=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kf(e),Of(i,e);let a=e.length;t.forEach(kf);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Of(i,t[c]);let o=du.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function kf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Of(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Za=class n extends Kt{constructor(e=new Br([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:ay,E,S=!1,w,T,y,M;if(p){E=p.getSpacedPoints(d),S=!0,h=!1;let te=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(d,te),T=new C,y=new C,M=new C}h||(m=0,f=0,g=0,_=0);let D=o.extractPoints(l),A=D.shape,L=D.holes;if(!ks.isClockWise(A)){A=A.reverse();for(let te=0,he=L.length;te<he;te++){let ce=L[te];ks.isClockWise(ce)&&(L[te]=ce.reverse())}}function H(te){let ce=10000000000000001e-36,Me=te[0];for(let _e=1;_e<=te.length;_e++){let Ze=_e%te.length,Ie=te[Ze],et=Ie.x-Me.x,mt=Ie.y-Me.y,dt=et*et+mt*mt,N=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Me.x),Math.abs(Me.y)),_t=ce*N*N;if(dt<=_t){te.splice(Ze,1),_e--;continue}Me=Ie}}H(A),L.forEach(H);let I=L.length,B=A;for(let te=0;te<I;te++){let he=L[te];A=A.concat(he)}function V(te,he,ce){return he||nt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(he,ce)}let O=A.length;function se(te,he,ce){let Me,_e,Ze,Ie=te.x-he.x,et=te.y-he.y,mt=ce.x-te.x,dt=ce.y-te.y,N=Ie*Ie+et*et,_t=Ie*dt-et*mt;if(Math.abs(_t)>Number.EPSILON){let ut=Math.sqrt(N),gt=Math.sqrt(mt*mt+dt*dt),be=he.x-et/ut,bt=he.y+Ie/ut,Fe=ce.x-dt/gt,tt=ce.y+mt/gt,R=((Fe-be)*dt-(tt-bt)*mt)/(Ie*dt-et*mt);Me=be+Ie*R-te.x,_e=bt+et*R-te.y;let v=Me*Me+_e*_e;if(v<=2)return new de(Me,_e);Ze=Math.sqrt(v/2)}else{let ut=!1;Ie>Number.EPSILON?mt>Number.EPSILON&&(ut=!0):Ie<-Number.EPSILON?mt<-Number.EPSILON&&(ut=!0):Math.sign(et)===Math.sign(dt)&&(ut=!0),ut?(Me=-et,_e=Ie,Ze=Math.sqrt(N)):(Me=Ie,_e=et,Ze=Math.sqrt(N/2))}return new de(Me/Ze,_e/Ze)}let W=[];for(let te=0,he=B.length,ce=he-1,Me=te+1;te<he;te++,ce++,Me++)ce===he&&(ce=0),Me===he&&(Me=0),W[te]=se(B[te],B[ce],B[Me]);let J=[],K,Pe=W.concat();for(let te=0,he=I;te<he;te++){let ce=L[te];K=[];for(let Me=0,_e=ce.length,Ze=_e-1,Ie=Me+1;Me<_e;Me++,Ze++,Ie++)Ze===_e&&(Ze=0),Ie===_e&&(Ie=0),K[Me]=se(ce[Me],ce[Ze],ce[Ie]);J.push(K),Pe=Pe.concat(K)}let ke;if(m===0)ke=ks.triangulateShape(B,L);else{let te=[],he=[];for(let ce=0;ce<m;ce++){let Me=ce/m,_e=f*Math.cos(Me*Math.PI/2),Ze=g*Math.sin(Me*Math.PI/2)+_;for(let Ie=0,et=B.length;Ie<et;Ie++){let mt=V(B[Ie],W[Ie],Ze);Ne(mt.x,mt.y,-_e),Me===0&&te.push(mt)}for(let Ie=0,et=I;Ie<et;Ie++){let mt=L[Ie];K=J[Ie];let dt=[];for(let N=0,_t=mt.length;N<_t;N++){let ut=V(mt[N],K[N],Ze);Ne(ut.x,ut.y,-_e),Me===0&&dt.push(ut)}Me===0&&he.push(dt)}}ke=ks.triangulateShape(te,he)}let q=ke.length,le=g+_;for(let te=0;te<O;te++){let he=h?V(A[te],Pe[te],le):A[te];S?(y.copy(w.normals[0]).multiplyScalar(he.x),T.copy(w.binormals[0]).multiplyScalar(he.y),M.copy(E[0]).add(y).add(T),Ne(M.x,M.y,M.z)):Ne(he.x,he.y,0)}for(let te=1;te<=d;te++)for(let he=0;he<O;he++){let ce=h?V(A[he],Pe[he],le):A[he];S?(y.copy(w.normals[te]).multiplyScalar(ce.x),T.copy(w.binormals[te]).multiplyScalar(ce.y),M.copy(E[te]).add(y).add(T),Ne(M.x,M.y,M.z)):Ne(ce.x,ce.y,u/d*te)}for(let te=m-1;te>=0;te--){let he=te/m,ce=f*Math.cos(he*Math.PI/2),Me=g*Math.sin(he*Math.PI/2)+_;for(let _e=0,Ze=B.length;_e<Ze;_e++){let Ie=V(B[_e],W[_e],Me);Ne(Ie.x,Ie.y,u+ce)}for(let _e=0,Ze=L.length;_e<Ze;_e++){let Ie=L[_e];K=J[_e];for(let et=0,mt=Ie.length;et<mt;et++){let dt=V(Ie[et],K[et],Me);S?Ne(dt.x,dt.y+E[d-1].y,E[d-1].x+ce):Ne(dt.x,dt.y,u+ce)}}}Ce(),De();function Ce(){let te=s.length/3;if(h){let he=0,ce=O*he;for(let Me=0;Me<q;Me++){let _e=ke[Me];Pt(_e[2]+ce,_e[1]+ce,_e[0]+ce)}he=d+m*2,ce=O*he;for(let Me=0;Me<q;Me++){let _e=ke[Me];Pt(_e[0]+ce,_e[1]+ce,_e[2]+ce)}}else{for(let he=0;he<q;he++){let ce=ke[he];Pt(ce[2],ce[1],ce[0])}for(let he=0;he<q;he++){let ce=ke[he];Pt(ce[0]+O*d,ce[1]+O*d,ce[2]+O*d)}}i.addGroup(te,s.length/3-te,0)}function De(){let te=s.length/3,he=0;ye(B,he),he+=B.length;for(let ce=0,Me=L.length;ce<Me;ce++){let _e=L[ce];ye(_e,he),he+=_e.length}i.addGroup(te,s.length/3-te,1)}function ye(te,he){let ce=te.length;for(;--ce>=0;){let Me=ce,_e=ce-1;_e<0&&(_e=te.length-1);for(let Ze=0,Ie=d+m*2;Ze<Ie;Ze++){let et=O*Ze,mt=O*(Ze+1),dt=he+Me+et,N=he+_e+et,_t=he+_e+mt,ut=he+Me+mt;Ve(dt,N,_t,ut)}}}function Ne(te,he,ce){c.push(te),c.push(he),c.push(ce)}function Pt(te,he,ce){Ke(te),Ke(he),Ke(ce);let Me=s.length/3,_e=x.generateTopUV(i,s,Me-3,Me-2,Me-1);Qe(_e[0]),Qe(_e[1]),Qe(_e[2])}function Ve(te,he,ce,Me){Ke(te),Ke(he),Ke(Me),Ke(he),Ke(ce),Ke(Me);let _e=s.length/3,Ze=x.generateSideWallUV(i,s,_e-6,_e-3,_e-2,_e-1);Qe(Ze[0]),Qe(Ze[1]),Qe(Ze[3]),Qe(Ze[1]),Qe(Ze[2]),Qe(Ze[3])}function Ke(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function Qe(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return oy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ou[s.type]().fromJSON(s)),new n(i,e.options)}},ay={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],d=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],d=e[i*3+1],u=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(h,1-g),new de(_,1-p)]:[new de(o,1-c),new de(d,1-u),new de(f,1-g),new de(m,1-p)]}};function oy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $a=class n extends Kt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],d=1/t,u=new C,h=new de,f=new C,g=new C,_=new C,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=t;x++){let E=i+x*d*s,S=Math.sin(E),w=Math.cos(E);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*S,u.y=e[T].y,u.z=e[T].x*w,a.push(u.x,u.y,u.z),h.x=x/t,h.y=T/(e.length-1),o.push(h.x,h.y);let y=c[3*T+0]*S,M=c[3*T+1],D=c[3*T+0]*w;l.push(y,M,D)}}for(let x=0;x<t;x++)for(let E=0;E<e.length-1;E++){let S=E+x*e.length,w=S,T=S+e.length,y=S+e.length+1,M=S+1;r.push(w,T,M),r.push(y,M,T)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Di=class n extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,u=e/o,h=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){let x=p*h-a;for(let E=0;E<l;E++){let S=E*u-r;g.push(S,-x,0),_.push(0,0,1),m.push(E/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let E=x+l*p,S=x+l*(p+1),w=x+1+l*(p+1),T=x+1+l*p;f.push(E,S,T),f.push(S,w,T)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ct=class n extends Kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,d=[],u=new C,h=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let x=[],E=p/i,S=a+E*o,w=e*Math.cos(S),T=Math.sqrt(e*e-w*w),y=0;p===0&&a===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let D=M/t,A=s+D*r;u.x=-T*Math.cos(A),u.y=w,u.z=T*Math.sin(A),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(D+y,1-E),x.push(l++)}d.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let E=d[p][x+1],S=d[p][x],w=d[p+1][x],T=d[p+1][x+1];(p!==0||a>0)&&f.push(E,S,T),(p!==i-1||c<Math.PI)&&f.push(S,w,T)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(_,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gs=class n extends Kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],d=[],u=[],h=new C,f=new C,g=new C;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(f,h).normalize(),d.push(g.x,g.y,g.z),u.push(p/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,S=(s+1)*_+m;c.push(p,x,S),c.push(x,E,S)}this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Bf(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=Zs(n[t]);for(let s in i)e[s]=i[s]}return e}function Bf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ly(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var kp={clone:Zs,merge:Mn},cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cy,this.fragmentShader=dy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=ly(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new It().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bl=class extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ja=class extends Ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Hl=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:r=e,o=2*t-i;break;case ru:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case su:a=e,c=2*i-t;break;case ru:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,x=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[d+w]+x*a[l+w]+E*a[c+w]+S*a[u+w];return r}},Vl=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(i-t)/(s-t),u=1-d;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*d;return r}},Wl=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xl=class extends ys{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*h+g*2,x=u[p],E=u[p+1],S=e*h+g*2,w=d[S],T=d[S+1],y=hy(i,t,x,w,s);r[g]=Op(y,_,E,T,m)}return r}};function Op(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function uy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function hy(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Op(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=uy(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hl(e.settings)&&(i.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hl(this.settings)&&(Hf(this.settings.inTangents,e),Hf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hl(this.settings)&&(zf(this.settings.inTangents,e),zf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){nt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ng(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,h=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[h+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function zf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=wl;var xs=class extends jn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ra;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};Yl.prototype.ValueTypeName="number";var Zl=class extends ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)Un.slerpFlat(r,0,a,l-o,a,l,c);return r}},ja=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends jn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ra;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};$l.prototype.ValueTypeName="vector";var yl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Gf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Gf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Gf(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new Jl,zr=class{constructor(e){this.manager=e!==void 0?e:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=new WeakMap,jl=class extends zr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Mr.get(a);u===void 0&&(u=[],Mr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Cr("img");function c(){d(),t&&t(this);let u=Mr.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function l(u){d(),s&&s(u),yl.remove(`image:${e}`);let h=Mr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(u)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ka=class extends zr{constructor(e){super(e)}load(e,t,i,s){let r=new Sn,a=new jl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Qa=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_s=class extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tu=new It,Vf=new C,Wf=new C,Kl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(tu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fl=new C,pl=new Un,Ci=new C,eo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fl,pl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fl,pl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new C,Xf=new de,qf=new de,pn=class extends eo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Xf,qf),t.subVectors(qf,Xf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var to=class extends eo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends Kl{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Er=-90,Tr=1,Gr=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Er,Tr,e,t);s.layers=this.layers,this.add(s);let r=new pn(Er,Tr,e,t);r.layers=this.layers,this.add(r);let a=new pn(Er,Tr,e,t);a.layers=this.layers,this.add(a);let o=new pn(Er,Tr,e,t);o.layers=this.layers,this.add(o);let c=new pn(Er,Tr,e,t);c.layers=this.layers,this.add(c);let l=new pn(Er,Tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ql=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qu="\\[\\]\\.:\\/",fy=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",py="[^"+qu.replace("\\.","")+"]",my=/((?:WC+[\/:])*)/.source.replace("WC",Yu),gy=/(WCOD+)?/.source.replace("WCOD",py),yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),vy=new RegExp("^"+my+gy+yy+xy+"$"),_y=["material","materials","bones","map"],hu=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fy,"")}static parseTrackName(e){let t=vy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_y.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=hu;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);var Yf=new It,no=class{constructor(e,t,i=0,s=1/0){this.ray=new Fr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(e,t=!0,i=[]){return fu(e,this,i,t),i.sort(Zf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)fu(e[s],this,i,t);return i.sort(Zf),i}};function Zf(n,e){return n.distance-e.distance}function fu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)fu(r[a],e,t,!0)}}var Qu=class Qu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Qu.prototype.isMatrix2=!0;var pu=Qu;function Zu(n,e,t,i){let s=by(i);switch(t){case Lu:return n*e;case Nu:return n*e/s.components*s.byteLength;case oc:return n*e/s.components*s.byteLength;case Ss:return n*e*2/s.components*s.byteLength;case lc:return n*e*2/s.components*s.byteLength;case Du:return n*e*3/s.components*s.byteLength;case Ei:return n*e*4/s.components*s.byteLength;case cc:return n*e*4/s.components*s.byteLength;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uc:case fc:return Math.max(n,16)*Math.max(e,8)/4;case dc:case hc:return Math.max(n,8)*Math.max(e,8)/2;case pc:case mc:case yc:case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gc:case co:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Fc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uo:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function by(n){switch(n){case Xn:case Au:return{byteLength:1,components:1};case qr:case Cu:case Mi:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case bi:case sc:case Si:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function om(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function My(n){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let d=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ey=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ty=`#ifdef USE_ALPHAHASH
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
#endif`,wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ay=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Py=`#ifdef USE_AOMAP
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
#endif`,Iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ly=`#ifdef USE_BATCHING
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
#endif`,Dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ny=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ky=`#ifdef USE_IRIDESCENCE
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
#endif`,Oy=`#ifdef USE_BUMPMAP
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
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yy=`#define PI 3.141592653589793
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
} // validated`,Zy=`vec3 transformedNormal = objectNormal;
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
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
}`,Sx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform float backgroundBlurriness;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,zv=`#define MATCAP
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,Jv=`#define TOON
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
}`,jv=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Ey,alphahash_pars_fragment:Ty,alphamap_fragment:wy,alphamap_pars_fragment:Ry,alphatest_fragment:Ay,alphatest_pars_fragment:Cy,aomap_fragment:Py,aomap_pars_fragment:Iy,batching_pars_vertex:Ly,batching_vertex:Dy,begin_vertex:Ny,beginnormal_vertex:Fy,bsdfs:Uy,iridescence_fragment:ky,bumpmap_pars_fragment:Oy,clipping_planes_fragment:By,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:zy,clipping_planes_vertex:Gy,color_fragment:Vy,color_pars_fragment:Wy,color_pars_vertex:Xy,color_vertex:qy,common:Yy,defaultnormal_vertex:Zy,displacementmap_pars_vertex:$y,displacementmap_vertex:Jy,emissivemap_fragment:jy,emissivemap_pars_fragment:Ky,colorspace_fragment:Qy,colorspace_pars_fragment:ex,envmap_fragment:tx,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ax,fog_pars_vertex:ox,fog_fragment:lx,fog_pars_fragment:cx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:ux,lights_lambert_fragment:hx,lights_lambert_pars_fragment:fx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:yx,lights_phong_fragment:xx,lights_phong_pars_fragment:vx,lights_physical_fragment:_x,lights_physical_pars_fragment:bx,lights_fragment_begin:Sx,lights_fragment_maps:Mx,lights_fragment_end:Ex,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Cx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ux,morphcolor_vertex:kx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Bx,morphtarget_vertex:Hx,normal_fragment_begin:zx,normal_fragment_maps:Gx,normal_pars_fragment:Vx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Jx,opaque_fragment:jx,packing:Kx,premultiplied_alpha_fragment:Qx,project_vertex:ev,dithering_fragment:tv,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:rv,shadowmap_pars_vertex:av,shadowmap_vertex:ov,shadowmask_pars_fragment:lv,skinbase_vertex:cv,skinning_pars_vertex:dv,skinning_vertex:uv,skinnormal_vertex:hv,specularmap_fragment:fv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:yv,transmission_pars_fragment:xv,uv_pars_fragment:vv,uv_pars_vertex:_v,uv_vertex:bv,worldpos_vertex:Sv,background_vert:Mv,background_frag:Ev,backgroundCube_vert:Tv,backgroundCube_frag:wv,cube_vert:Rv,cube_frag:Av,depth_vert:Cv,depth_frag:Pv,distance_vert:Iv,distance_frag:Lv,equirect_vert:Dv,equirect_frag:Nv,linedashed_vert:Fv,linedashed_frag:Uv,meshbasic_vert:kv,meshbasic_frag:Ov,meshlambert_vert:Bv,meshlambert_frag:Hv,meshmatcap_vert:zv,meshmatcap_frag:Gv,meshnormal_vert:Vv,meshnormal_frag:Wv,meshphong_vert:Xv,meshphong_frag:qv,meshphysical_vert:Yv,meshphysical_frag:Zv,meshtoon_vert:$v,meshtoon_frag:Jv,points_vert:jv,points_frag:Kv,shadow_vert:Qv,shadow_frag:e_,sprite_vert:t_,sprite_frag:n_},Re={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Bi={basic:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Mn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Mn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Mn([Re.points,Re.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Mn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Mn([Re.common,Re.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Mn([Re.sprite,Re.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Mn([Re.common,Re.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Mn([Re.lights,Re.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Bi.physical={uniforms:Mn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Gc={r:0,b:0,g:0},i_=new It,lm=new rt;lm.set(-1,0,0,0,1,0,0,0,1);function s_(n,e,t,i,s,r){let a=new He(0),o=s===!0?0:1,c,l,d=null,u=0,h=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let S=x.backgroundBlurriness>0;E=e.get(E,S)}return E}function g(x){let E=!1,S=f(x);S===null?m(a,o):S&&S.isColor&&(m(S,1),E=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,E){let S=f(E);S&&S.isCubeTexture?(l===void 0&&(l=new Te(new ln(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Zs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lm),l.material.toneMapped=vt.getTransfer(S.colorSpace)!==At,(d!==S||u!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,u=S.version,h=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Te(new Di(2,2),new Ni({name:"BackgroundMaterial",uniforms:Zs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=vt.getTransfer(S.colorSpace)!==At,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,E){x.getRGB(Gc,Xu(n)),t.buffers.color.setClear(Gc.r,Gc.g,Gc.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:_,dispose:p}}function r_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,U,H,I,B){let V=!1,O=u(L,I,H,U);r!==O&&(r=O,l(r.object)),V=f(L,I,H,B),V&&g(L,I,H,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(L,U,H,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function d(L){return n.deleteVertexArray(L)}function u(L,U,H,I){let B=I.wireframe===!0,V=i[U.id];V===void 0&&(V={},i[U.id]=V);let O=L.isInstancedMesh===!0?L.id:0,se=V[O];se===void 0&&(se={},V[O]=se);let W=se[H.id];W===void 0&&(W={},se[H.id]=W);let J=W[B];return J===void 0&&(J=h(c()),W[B]=J),J}function h(L){let U=[],H=[],I=[];for(let B=0;B<t;B++)U[B]=0,H[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,U,H,I){let B=r.attributes,V=U.attributes,O=0,se=H.getAttributes();for(let W in se)if(se[W].location>=0){let K=B[W],Pe=V[W];if(Pe===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Pe=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Pe=L.instanceColor)),K===void 0||K.attribute!==Pe||Pe&&K.data!==Pe.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(L,U,H,I){let B={},V=U.attributes,O=0,se=H.getAttributes();for(let W in se)if(se[W].location>=0){let K=V[W];K===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let Pe={};Pe.attribute=K,K&&K.data&&(Pe.data=K.data),B[W]=Pe,O++}r.attributes=B,r.attributesNum=O,r.index=I}function _(){let L=r.newAttributes;for(let U=0,H=L.length;U<H;U++)L[U]=0}function m(L){p(L,0)}function p(L,U){let H=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;H[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),B[L]!==U&&(n.vertexAttribDivisor(L,U),B[L]=U)}function x(){let L=r.newAttributes,U=r.enabledAttributes;for(let H=0,I=U.length;H<I;H++)U[H]!==L[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function E(L,U,H,I,B,V,O){O===!0?n.vertexAttribIPointer(L,U,H,B,V):n.vertexAttribPointer(L,U,H,I,B,V)}function S(L,U,H,I){_();let B=I.attributes,V=H.getAttributes(),O=U.defaultAttributeValues;for(let se in V){let W=V[se];if(W.location>=0){let J=B[se];if(J===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let K=J.normalized,Pe=J.itemSize,ke=e.get(J);if(ke===void 0)continue;let q=ke.buffer,le=ke.type,Ce=ke.bytesPerElement,De=le===n.INT||le===n.UNSIGNED_INT||J.gpuType===sc;if(J.isInterleavedBufferAttribute){let ye=J.data,Ne=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Pt=J.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ve=0;Ve<W.locationSize;Ve++)p(W.location+Ve,ye.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ve=0;Ve<W.locationSize;Ve++)E(W.location+Ve,Pe/W.locationSize,le,K,Ne*Ce,(Pt+Pe/W.locationSize*Ve)*Ce,De)}else{if(J.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)p(W.location+ye,J.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ye=0;ye<W.locationSize;ye++)E(W.location+ye,Pe/W.locationSize,le,K,Pe*Ce,Pe/W.locationSize*ye*Ce,De)}}else if(O!==void 0){let K=O[se];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}x()}function w(){D();for(let L in i){let U=i[L];for(let H in U){let I=U[H];for(let B in I){let V=I[B];for(let O in V)d(V[O].object),delete V[O];delete I[B]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let H in U){let I=U[H];for(let B in I){let V=I[B];for(let O in V)d(V[O].object),delete V[O];delete I[B]}}delete i[L.id]}function y(L){for(let U in i){let H=i[U];for(let I in H){let B=H[I];if(B[L.id]===void 0)continue;let V=B[L.id];for(let O in V)d(V[O].object),delete V[O];delete B[L.id]}}}function M(L){for(let U in i){let H=i[U],I=L.isInstancedMesh===!0?L.id:0,B=H[I];if(B!==void 0){for(let V in B){let O=B[V];for(let se in O)d(O[se].object),delete O[se];delete B[V]}delete H[I],Object.keys(H).length===0&&delete i[U]}}}function D(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function a_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let f=0;f<d;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ei&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Xn&&y!==Si&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(je("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:w,samples:T}}function l_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Dn,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||s;return s=h,i=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{let x=r?0:i,E=x*4,S=p.clippingState||null;c.value=S,S=d(g,h,E,f);for(let w=0;w!==E;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=f;E!==_;++E,S+=4)a.copy(u[E]).applyMatrix4(x,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var po=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ws});r.uniforms.tEquirect.value=t;let a=new Te(s,r),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Fn),new Gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Hp=256,c_=3,d_=20,cm=256,dm=16,u_=3,h_=new C,f_=new He,mo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new Te(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=h_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(f_));let m=new Gr(i,s,d);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hp,zu(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Xr?this._setSize(e.image.length===0?Hp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=zp(e,!1,!1),i=Math.log2(e)-c_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p_(),this._integrationMaterial=m_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-u_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(cm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function zp(n,e,t){return new po(n,{minFilter:Qi,generateMipmaps:e,type:Mi,colorSpace:Aa,depthBuffer:t})}function go(n,e,t){return new Ni({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:mn,blending:Ws,depthTest:!1,depthWrite:!1})}function p_(){return go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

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
	`)}function m_(){return go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dm}},`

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
	`)}function g_(){return go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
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
	`)}function Gp(){return go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vp(){return go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===tc||f===nc)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new po(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===tc||f===nc,_=f===qs||f===Xr;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new mo(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return g&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new mo(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,f){return f===tc?h.mapping=qs:f===nc&&(h.mapping=Xr),h}function c(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(h){let f=h.target;f.removeEventListener("dispose",d);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function x_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Os("WebGLRenderer: "+i+" extension not supported."),s}}}function v_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,E=m.count>=65535?Fa:Na,S=new E(Math.ceil(x/3)*6,1),w=S.array;if(_!==null){let y=_.array;p=_.version;for(let M=0,D=0;M<x;M+=3){let A=y[M+0],L=y[M+1],U=y[M+2];w[D++]=A,w[D++]=L,w[D++]=L,w[D++]=U,w[D++]=U,w[D++]=A}}else{p=m.version;for(let y=0,M=0;y<x;y+=3){let D=y+0,A=y+1,L=y+2;w[M++]=D,w[M++]=A,w[M++]=A,w[M++]=L,w[M++]=L,w[M++]=D}}S.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,S)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:d,getWireframeAttribute:h,dispose:f}}function __(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){n.drawElements(i,h,r,u*a),t.update(h,i,1)}function l(u,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,u*a,f),t.update(h,i,f))}function d(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function b_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function S_(n,e,t){let i=new WeakMap,s=new Bt;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==u){let D=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*w*4*u),y=new Ia(T,S,w,u);y.type=Si,y.needsUpdate=!0;let M=E*4;for(let A=0;A<u;A++){let L=m[A],U=p[A],H=x[A],I=S*w*4*A;for(let B=0;B<L.count;B++){let V=B*M;f===!0&&(s.fromBufferAttribute(L,B),T[I+V+0]=s.x,T[I+V+1]=s.y,T[I+V+2]=s.z,T[I+V+3]=0),g===!0&&(s.fromBufferAttribute(U,B),T[I+V+4]=s.x,T[I+V+5]=s.y,T[I+V+6]=s.z,T[I+V+7]=0),_===!0&&(s.fromBufferAttribute(H,B),T[I+V+8]=s.x,T[I+V+9]=s.y,T[I+V+10]=s.z,T[I+V+11]=H.itemSize===4?s.w:1)}}h={count:u,texture:y,size:new de(S,w)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function M_(n,e,t,i,s){let r=new WeakMap;function a(l){let d=s.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var E_={[bu]:"LINEAR_TONE_MAPPING",[Su]:"REINHARD_TONE_MAPPING",[Mu]:"CINEON_TONE_MAPPING",[bs]:"ACES_FILMIC_TONE_MAPPING",[Tu]:"AGX_TONE_MAPPING",[wu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function T_(n,e,t,i,s,r){let a=new $n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Kt;d.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Te(d,u),f=new to(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,x=null,E=[],S=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),c!==null&&c.setSize(w,T);for(let y=0;y<E.length;y++){let M=E[y];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){E=w,S=E.length>0&&E[0].isRenderPass===!0;let T=a.width,y=a.height;E.length>0&&o===null&&(o=new $n(T,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),c=new $n(T,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ki(T,y),r===!0&&(l.format=es,l.type=Ys)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<E.length;D++){let A=E[D];A.setSize&&A.setSize(T,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(w,T){if(m||w.toneMapping===ki&&E.length===0)return!1;if(x=T,T!==null){let y=T.width,M=T.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return S===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=ki,!0},this.hasRenderPass=function(){return S},this.end=function(w,T){w.toneMapping=p,m=!0;let y=a,M=o;for(let D=0;D<E.length;D++){let A=E[D];A.enabled!==!1&&(A.render(w,M,y,T),A.needsSwap!==!1&&(y=M,M=M===o?c:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,u.defines={},vt.getTransfer(g)===At&&(u.defines.SRGB_TRANSFER="");let D=E_[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(x),w.render(h,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}var um=new Sn,hm=new Ki(1,1),fm=new Ba(1),pm=new Ia,mm=new Cl,gm=new Oa,Wp=[],Xp=[],qp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wc(n,e){let t=Xp[e];t===void 0&&(t=new Int32Array(e),Xp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function P_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Zp.set(i),n.uniformMatrix2fv(this.addr,!1,Zp),en(t,i)}}function I_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Yp.set(i),n.uniformMatrix3fv(this.addr,!1,Yp),en(t,i)}}function L_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;qp.set(i),n.uniformMatrix4fv(this.addr,!1,qp),en(t,i)}}function D_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function k_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Xc(n){return n.version===0&&(n.compareFunction=ku,n.needsUpdate=!0),n}function z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Xc(hm):r=um,t.setTexture2D(e||r,s)}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mm,s)}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xc(fm):r=gm,t.setTextureCube(e||r,s)}function W_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pm,s)}function X_(n){switch(n){case 5126:return w_;case 35664:return R_;case 35665:return A_;case 35666:return C_;case 35674:return P_;case 35675:return I_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return F_;case 35669:case 35673:return U_;case 5125:return k_;case 36294:return O_;case 36295:return B_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(n,e){n.uniform1fv(this.addr,e)}function Y_(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function Z_(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function $_(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function J_(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function j_(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function K_(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q_(n,e){n.uniform1iv(this.addr,e)}function eb(n,e){n.uniform2iv(this.addr,e)}function tb(n,e){n.uniform3iv(this.addr,e)}function nb(n,e){n.uniform4iv(this.addr,e)}function ib(n,e){n.uniform1uiv(this.addr,e)}function sb(n,e){n.uniform2uiv(this.addr,e)}function rb(n,e){n.uniform3uiv(this.addr,e)}function ab(n,e){n.uniform4uiv(this.addr,e)}function ob(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xc(hm):a=um;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function lb(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mm,r[a])}function cb(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xc(fm):a=gm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function db(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pm,r[a])}function ub(n){switch(n){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return $_;case 35674:return J_;case 35675:return j_;case 35676:return K_;case 5124:case 35670:return Q_;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return db}}var nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}},ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function $p(n,e){n.seq.push(e),n.map[e.id]=e}function hb(n,e,t){let i=n.name,s=i.length;for(eh.lastIndex=0;;){let r=eh.exec(i),a=eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$p(t,l===void 0?new nh(o,n,e):new ih(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new sh(o),$p(t,u)),t=u}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);hb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fb=37297,pb=0;function mb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var jp=new rt;function gb(n){vt._getMatrix(jp,vt.workingColorSpace,n);let e=`mat3( ${jp.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Ca:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+mb(n.getShaderSource(e),o)}else return r}function yb(n,e){let t=gb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xb={[bu]:"Linear",[Su]:"Reinhard",[Mu]:"Cineon",[bs]:"ACESFilmic",[Tu]:"AgX",[wu]:"Neutral",[Eu]:"Custom"};function vb(n,e){let t=xb[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new C;function _b(){vt.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function Sb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fo(n){return n!==""}function Qp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function em(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(Eb,Tb)}function Tb(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rh(t)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(n){return n.replace(wb,Rb)}function Rb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Ab={[io]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Cb(n){return Ab[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pb={[Xr]:"ENVMAP_MODE_REFRACTION"};function Ib(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Pb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lb={[_u]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function Db(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lb[n.combine]||"ENVMAP_BLENDING_NONE"}function Nb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Cb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ib(t),u=Db(t),h=bb(t),f=Sb(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(_=[nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?pt.tonemapping_pars_fragment:"",t.toneMapping!==ki?vb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,yb("linearToOutputTexel",t.outputColorSpace),_b(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),a=rh(a),a=Qp(a,t),a=em(a,t),o=rh(o),o=Qp(o,t),o=em(o,t),a=tm(a),o=tm(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+_+a,E=p+m+o,S=Jp(s,s.VERTEX_SHADER,x),w=Jp(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(w)||"",I=L.trim(),B=U.trim(),V=H.trim(),O=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,w);else{let W=Kp(s,S,"vertex"),J=Kp(s,w,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+W+`
`+J)}else I!==""?je("WebGLProgram: Program Info Log:",I):(B===""||V==="")&&(se=!1);se&&(A.diagnostics={runnable:O,programLog:I,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(w),y=new Yr(s,g),M=Mb(s,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,fb)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var Fb=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new oh(e),t.set(e,i)),i}},oh=class{constructor(e){this.id=Fb++,this.code=e,this.usedTimes=0}};function Ub(n){return n===Ss||n===co||n===uo}function kb(n,e,t,i,s,r){let a=new Dr,o=new ah,c=new Set,l=[],d=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,M,D,A,L,U){let H=A.fog,I=L.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||B,V),se=h[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&je("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=J!==void 0?J.length:0,Pe=0;I.morphAttributes.position!==void 0&&(Pe=1),I.morphAttributes.normal!==void 0&&(Pe=2),I.morphAttributes.color!==void 0&&(Pe=3);let ke,q,le,Ce;if(se){let ve=Bi[se];ke=ve.vertexShader,q=ve.fragmentShader}else{ke=y.vertexShader,q=y.fragmentShader;let ve=o.getVertexShaderStage(y),ht=o.getFragmentShaderStage(y);o.update(y,ve,ht),le=ve.id,Ce=ht.id}let De=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,Pt=L.isBatchedMesh===!0,Ve=!!y.map,Ke=!!y.matcap,Qe=!!O,te=Qe&&O.isPMREMTexture===!0,he=!!y.aoMap,ce=!!y.lightMap,Me=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,Ze=!!y.displacementMap,Ie=!!y.emissiveMap,et=!!y.metalnessMap,mt=!!y.roughnessMap,dt=y.anisotropy>0,N=y.clearcoat>0,_t=y.diffuseRoughness>0,ut=y.dispersion>0,gt=y.retroreflectivity>0,be=y.iridescence>0,bt=y.sheen>0,Fe=y.transmission>0,tt=dt&&!!y.anisotropyMap,R=N&&!!y.clearcoatMap,v=N&&!!y.clearcoatNormalMap,k=N&&!!y.clearcoatRoughnessMap,ie=_t&&!!y.diffuseRoughnessMap,ee=be&&!!y.iridescenceMap,ue=be&&!!y.iridescenceThicknessMap,fe=bt&&!!y.sheenColorMap,Y=bt&&!!y.sheenRoughnessMap,j=!!y.specularMap,pe=!!y.specularColorMap,P=!!y.specularIntensityMap,$=Fe&&!!y.transmissionMap,Z=Fe&&!!y.thicknessMap,me=!!y.gradientMap,ae=!!y.alphaMap,oe=y.alphaTest>0,We=!!y.alphaHash,it=!!y.extensions,re=ki;y.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(re=n.toneMapping);let Le=te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,at={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:ke,fragmentShader:q,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:Ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Pt,batchingColor:Pt&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:Ke,envMap:Qe,envMapMode:Qe&&O.mapping,envMapPMREM:te,envMapMaxLod:te?Le.length-1:null,envMapSize:te?Le[0].width:null,aoMap:he,lightMap:ce,bumpMap:Me,normalMap:_e,displacementMap:Ze,emissiveMap:Ie,normalMapObjectSpace:_e&&y.normalMapType===_p,normalMapTangentSpace:_e&&y.normalMapType===Hc,packedNormalMap:_e&&y.normalMapType===Hc&&Ub(y.normalMap.format),metalnessMap:et,roughnessMap:mt,anisotropy:dt,anisotropyMap:tt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:_t,diffuseRoughnessMap:ie,dispersion:ut,retroreflection:gt,iridescence:be,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:bt,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:j,specularColorMap:pe,specularIntensityMap:P,transmission:Fe,transmissionMap:$,thicknessMap:Z,gradientMap:me,opaque:y.transparent===!1&&y.blending===Wr&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:We,combine:y.combine,mapUv:Ve&&f(y.map.channel),aoMapUv:he&&f(y.aoMap.channel),lightMapUv:ce&&f(y.lightMap.channel),bumpMapUv:Me&&f(y.bumpMap.channel),normalMapUv:_e&&f(y.normalMap.channel),displacementMapUv:Ze&&f(y.displacementMap.channel),emissiveMapUv:Ie&&f(y.emissiveMap.channel),metalnessMapUv:et&&f(y.metalnessMap.channel),roughnessMapUv:mt&&f(y.roughnessMap.channel),anisotropyMapUv:tt&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:pe&&f(y.specularColorMap.channel),specularIntensityMapUv:P&&f(y.specularIntensityMap.channel),transmissionMapUv:$&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(_e||dt),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ve||ae),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Pe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&vt.getTransfer(y.map.colorSpace)===At,decodeVideoTextureEmissive:Ie&&y.emissiveMap.isVideoTexture===!0&&vt.getTransfer(y.emissiveMap.colorSpace)===At,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Vn,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:it&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&y.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let M=h[y.type],D;if(M){let A=Bi[M];D=kp.clone(A.uniforms)}else D=y.uniforms;return D}function E(y,M){let D=d.get(M);return D!==void 0?++D.usedTimes:(D=new Nb(n,M,y,s),l.push(D),d.set(M,D)),D}function S(y){if(--y.usedTimes===0){let M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),d.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:T}}function Ob(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Bb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function im(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let x=n[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=m,x.group=p),e++,x}function c(h,f,g,_,m,p,x){x.reversedDepth===!0&&(m=-m);let E=o(h,f,g,_,m,p);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function l(h,f,g,_,m,p){let x=o(h,f,g,_,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function d(h,f){t.length>1&&t.sort(h||Bb),i.length>1&&i.sort(f||im),s.length>1&&s.sort(f||im)}function u(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:d}}function Hb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new sm,n.set(i,[a])):s>=r.length?(a=new sm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function zb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new He};break;case"SpotLight":t={position:new C,direction:new C,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function Gb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Vb=0;function Wb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xb(n){let e=new zb,t=Gb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let s=new C,r=new It,a=new It;function o(l){let d=0,u=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,E=0,S=0,w=0,T=0,y=0,M=0,D=0,A=0;l.sort(Wb);for(let U=0,H=l.length;U<H;U++){let I=l[U],B=I.color,V=I.intensity,O=I.distance,se=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ss?se=I.shadow.map.texture:se=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=B.r*V,u+=B.g*V,h+=B.b*V;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],V);A++}else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,K=t.get(I);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=se;let Pe=J.getViewportCount();for(let ke=0;ke<Pe;ke++)i.sunShadowMatrix[_+ke]=J.getMatrix(ke),i.sunShadowCascade[_+ke]=J._cascadeData[ke];_+=Pe,g++}i.sun[f]=W,f++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,K=t.get(I);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=W,m++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=O,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[x]=W;let J=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,J.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[x]=J.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=se,y++}x++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=W,E++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let J=I.shadow,K=t.get(I);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=I.shadow.matrix,T++}i.point[p]=W,p++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(V),W.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[S]=W,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==E||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==T||L.numSpotShadows!==y||L.numSpotMaps!==M||L.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=E,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=A,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=x,L.rectAreaLength=E,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=T,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=A,i.version=Vb++)}function c(l,d){let u=0,h=0,f=0,g=0,_=0,m=0,p=d.matrixWorldInverse;for(let x=0,E=l.length;x<E;x++){let S=l[x];if(S.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(S.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function rm(n){let e=new Xb(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function qb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rm(n),e.set(s,[o])):r>=a.length?(o=new rm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`,$b=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Jb=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],am=new It,ho=new C,th=new C;function jb(n,e,t){let i=new ps,s=new de,r=new de,a=new Bt,o=new Hl,c=new zl,l={},d=t.maxTextureSize,u={[Ui]:mn,[mn]:Ui,[Vn]:Vn},h=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Yb,fragmentShader:Zb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Te(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let p=this.type;this.render=function(T,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===jf&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let D=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ws),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=p!==this.type;H&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=T.length;I<B;I++){let V=T[I],O=V.shadow;if(O===void 0){je("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let se=O.getFrameExtents();s.multiply(se),r.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/se.x),s.x=r.x*se.x,O.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/se.y),s.y=r.y*se.y,O.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Vr){if(V.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new $n(s.x,s.y,{format:Ss,type:Mi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Ki(s.x,s.y,Si),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=ji,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn}else V.isPointLight?(O.map=new po(s.x),O.map.depthTexture=new Ba(s.x,bi)):(O.map=new $n(s.x,s.y),O.map.depthTexture=new Ki(s.x,s.y,bi)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=ji,this.type===io?(O.map.depthTexture.compareFunction=W?Uu:Fu,O.map.depthTexture.minFilter=Fn,O.map.depthTexture.magFilter=Fn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,M);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Pe=0;Pe<J;Pe++){let ke=O.getCamera(Pe);if(V.isPointLight){let q=O.camera,le=O.matrix,Ce=V.distance||q.far;Ce!==q.far&&(q.far=Ce,q.updateProjectionMatrix()),ho.setFromMatrixPosition(V.matrixWorld),q.position.copy(ho),th.copy(q.position),th.add($b[Pe]),q.up.copy(Jb[Pe]),q.lookAt(th),q.updateMatrixWorld(),le.makeTranslation(-ho.x,-ho.y,-ho.z),am.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(am,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(O.map),n.clear());let q=O.getViewport(Pe);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=O.getFrustum(Pe),S(y,M,ke,V,K,this.type)}O.isPointLightShadow!==!0&&this.type===Vr&&x(O,M),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,A,L)};function x(T,y){let M=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new $n(s.x,s.y,{format:Ss,type:Mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,M,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,M,f,_,null)}function E(T,y,M,D){let A=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,H=y.uuid,I=l[U];I===void 0&&(I={},l[U]=I);let B=I[H];B===void 0&&(B=A.clone(),I[H]=B,y.addEventListener("dispose",w)),A=B}if(A.visible=y.visible,A.wireframe=y.wireframe,D===Vr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=M}return A}function S(T,y,M,D,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Vr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let I=e.update(T),B=T.material;if(Array.isArray(B)){let V=I.groups;for(let O=0,se=V.length;O<se;O++){let W=V[O],J=B[W.materialIndex];if(J&&J.visible){let K=E(T,J,D,L);T.onBeforeShadow(n,T,y,M,I,K,W),n.renderBufferDirect(M,null,I,K,T,W),T.onAfterShadow(n,T,y,M,I,K,W)}}}else if(B.visible){let V=E(T,B,D,L);T.onBeforeShadow(n,T,y,M,I,V,null),n.renderBufferDirect(M,null,I,V,T,null),T.onAfterShadow(n,T,y,M,I,V,null)}}let H=T.children;for(let I=0,B=H.length;I<B;I++)S(H[I],y,M,D,A,L)}function w(T){T.target.removeEventListener("dispose",w);for(let M in l){let D=l[M],A=T.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function Kb(n,e){function t(){let P=!1,$=new Bt,Z=null,me=new Bt(0,0,0,0);return{setMask:function(ae){Z!==ae&&!P&&(n.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){P=ae},setClear:function(ae,oe,We,it,re){re===!0&&(ae*=it,oe*=it,We*=it),$.set(ae,oe,We,it),me.equals($)===!1&&(n.clearColor(ae,oe,We,it),me.copy($))},reset:function(){P=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,Z=null,me=null,ae=null;return{setReversed:function(oe){if($!==oe){let We=e.get("EXT_clip_control");oe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),$=oe;let it=ae;ae=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(oe){oe?ye(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(oe){Z!==oe&&!P&&(n.depthMask(oe),Z=oe)},setFunc:function(oe){if($&&(oe=Pp[oe]),me!==oe){switch(oe){case xl:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case El:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=oe}},setLocked:function(oe){P=oe},setClear:function(oe){ae!==oe&&(ae=oe,$&&(oe=1-oe),n.clearDepth(oe))},reset:function(){P=!1,Z=null,me=null,ae=null,$=!1}}}function s(){let P=!1,$=null,Z=null,me=null,ae=null,oe=null,We=null,it=null,re=null;return{setTest:function(Le){P||(Le?ye(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Le){$!==Le&&!P&&(n.stencilMask(Le),$=Le)},setFunc:function(Le,at,ve){(Z!==Le||me!==at||ae!==ve)&&(n.stencilFunc(Le,at,ve),Z=Le,me=at,ae=ve)},setOp:function(Le,at,ve){(oe!==Le||We!==at||it!==ve)&&(n.stencilOp(Le,at,ve),oe=Le,We=at,it=ve)},setLocked:function(Le){P=Le},setClear:function(Le){re!==Le&&(n.clearStencil(Le),re=Le)},reset:function(){P=!1,$=null,Z=null,me=null,ae=null,oe=null,We=null,it=null,re=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,d={},u={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,E=null,S=null,w=null,T=null,y=null,M=new He(0,0,0),D=0,A=!1,L=null,U=null,H=null,I=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,se=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=se>=2);let J=null,K={},Pe=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),q=new Bt().fromArray(Pe),le=new Bt().fromArray(ke);function Ce(P,$,Z,me){let ae=new Uint8Array(4),oe=n.createTexture();n.bindTexture(P,oe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Z;We++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D($+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return oe}let De={};De[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(Rr),Me(!1),_e(mu),ye(n.CULL_FACE),he(Ws);function ye(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Ne(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function Pt(P,$){return h[P]!==$?(n.bindFramebuffer(P,$),h[P]=$,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=$),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=$),!0):!1}function Ve(P,$){let Z=g,me=!1;if(P){Z=f.get($),Z===void 0&&(Z=[],f.set($,Z));let ae=P.textures;if(Z.length!==ae.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,We=ae.length;oe<We;oe++)Z[oe]=n.COLOR_ATTACHMENT0+oe;Z.length=ae.length,me=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,me=!0);me&&n.drawBuffers(Z)}function Ke(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let Qe={[Xs]:n.FUNC_ADD,[Qf]:n.FUNC_SUBTRACT,[ep]:n.FUNC_REVERSE_SUBTRACT};Qe[tp]=n.MIN,Qe[np]=n.MAX;let te={[ip]:n.ZERO,[sp]:n.ONE,[rp]:n.SRC_COLOR,[xu]:n.SRC_ALPHA,[up]:n.SRC_ALPHA_SATURATE,[cp]:n.DST_COLOR,[op]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[vu]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[lp]:n.ONE_MINUS_DST_ALPHA,[hp]:n.CONSTANT_COLOR,[fp]:n.ONE_MINUS_CONSTANT_COLOR,[pp]:n.CONSTANT_ALPHA,[mp]:n.ONE_MINUS_CONSTANT_ALPHA};function he(P,$,Z,me,ae,oe,We,it,re,Le){if(P===Ws){m===!0&&(Ne(n.BLEND),m=!1);return}if(m===!1&&(ye(n.BLEND),m=!0),P!==Kf){if(P!==p||Le!==A){if((x!==Xs||w!==Xs)&&(n.blendEquation(n.FUNC_ADD),x=Xs,w=Xs),Le)switch(P){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",P);break}else switch(P){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",P);break}E=null,S=null,T=null,y=null,M.set(0,0,0),D=0,p=P,A=Le}return}ae=ae||$,oe=oe||Z,We=We||me,($!==x||ae!==w)&&(n.blendEquationSeparate(Qe[$],Qe[ae]),x=$,w=ae),(Z!==E||me!==S||oe!==T||We!==y)&&(n.blendFuncSeparate(te[Z],te[me],te[oe],te[We]),E=Z,S=me,T=oe,y=We),(it.equals(M)===!1||re!==D)&&(n.blendColor(it.r,it.g,it.b,re),M.copy(it),D=re),p=P,A=!1}function ce(P,$){P.side===Vn?Ne(n.CULL_FACE):ye(n.CULL_FACE);let Z=P.side===mn;$&&(Z=!Z),Me(Z),P.blending===Wr&&P.transparent===!1?he(Ws):he(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let me=P.stencilWrite;o.setTest(me),me&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function _e(P){P!==$f?(ye(n.CULL_FACE),P!==U&&(P===mu?n.cullFace(n.BACK):P===Jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),U=P}function Ze(P){P!==H&&(O&&n.lineWidth(P),H=P)}function Ie(P,$,Z){P?(ye(n.POLYGON_OFFSET_FILL),(I!==$||B!==Z)&&(I=$,B=Z,a.getReversed()&&($=-$,Z=-Z),n.polygonOffset($,Z))):Ne(n.POLYGON_OFFSET_FILL)}function et(P){P?ye(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function mt(P){P===void 0&&(P=n.TEXTURE0+V-1),J!==P&&(n.activeTexture(P),J=P)}function dt(P,$,Z){Z===void 0&&(J===null?Z=n.TEXTURE0+V-1:Z=J);let me=K[Z];me===void 0&&(me={type:void 0,texture:void 0},K[Z]=me),(me.type!==P||me.texture!==$)&&(J!==Z&&(n.activeTexture(Z),J=Z),n.bindTexture(P,$||De[P]),me.type=P,me.texture=$)}function N(){let P=K[J];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function gt(){try{n.texSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function be(){try{n.texSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function bt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function tt(){try{n.texStorage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function R(){try{n.texStorage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function v(){try{n.texImage2D(...arguments)}catch(P){nt("WebGLState:",P)}}function k(){try{n.texImage3D(...arguments)}catch(P){nt("WebGLState:",P)}}function ie(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function ee(P,$){u[P]!==$&&(n.pixelStorei(P,$),u[P]=$)}function ue(P){q.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function fe(P){le.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),le.copy(P))}function Y(P,$){let Z=l.get($);Z===void 0&&(Z=new WeakMap,l.set($,Z));let me=Z.get(P);me===void 0&&(me=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,me,me),Z.set(P,me))}function j(P,$,Z){let ae=l.get($).get(P);c[ae]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,Z),c[ae]=Z)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},J=null,K={},h={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,E=null,S=null,w=null,T=null,y=null,M=new He(0,0,0),D=0,A=!1,L=null,U=null,H=null,I=null,B=null,q.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Ne,bindFramebuffer:Pt,drawBuffers:Ve,useProgram:Ke,setBlending:he,setMaterial:ce,setFlipSided:Me,setCullFace:_e,setLineWidth:Ze,setPolygonOffset:Ie,setScissorTest:et,activeTexture:mt,bindTexture:dt,unbindTexture:N,compressedTexImage2D:_t,compressedTexImage3D:ut,texImage2D:v,texImage3D:k,pixelStorei:ee,getParameter:ie,updateUBOMapping:Y,uniformBlockBinding:j,texStorage2D:tt,texStorage3D:R,texSubImage2D:gt,texSubImage3D:be,compressedTexSubImage2D:bt,compressedTexSubImage3D:Fe,scissor:ue,viewport:fe,reset:pe}}function Qb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,d=new WeakMap,u=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return m?new OffscreenCanvas(R,v):Cr("canvas")}function x(R,v,k){let ie=1,ee=tt(R);if((ee.width>k||ee.height>k)&&(ie=k/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ue=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);h===void 0&&(h=p(ue,fe));let Y=v?p(ue,fe):h;return Y.width=ue,Y.height=fe,Y.getContext("2d").drawImage(R,0,0,ue,fe),je("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+fe+")."),Y}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function E(R){return R.generateMipmaps}function S(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,v,k,ie,ee,ue=!1){if(R!==null){if(n[R]!==void 0)return n[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8),k===n.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),k===n.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),v===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),k===n.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),k===n.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),v===n.RGBA){let j=ue?Ca:vt.getTransfer(ee);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=j===At?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),k===n.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(R,v){let k;return R?v===null||v===bi||v===Ys?k=n.DEPTH24_STENCIL8:v===Si?k=n.DEPTH32F_STENCIL8:v===qr&&(k=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===bi||v===Ys?k=n.DEPTH_COMPONENT24:v===Si?k=n.DEPTH_COMPONENT32F:v===qr&&(k=n.DEPTH_COMPONENT16),k}function M(R,v){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==Fn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function D(R){let v=new WeakRef(R);i.get(R).__ref=v,g.add(v),_.register(R,v,v)}function A(R){let v=i.get(R).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function L(R){H(R.target)}function U(R){I(R.target)}function H(R){R.removeEventListener("dispose",L),A(R),V(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",U),A(R),se(R)}function B(){for(let R of g){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):H(v))}g.clear(),u.clear()}function V(R){let v=i.get(R);if(v.__webglInit===void 0)return;let k=R.source,ie=f.get(k);if(ie){let ee=ie[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(R),Object.keys(ie).length===0&&f.delete(k)}i.remove(R)}function O(R){let v=i.get(R);n.deleteTexture(v.__webglTexture);let k=R.source,ie=f.get(k);delete ie[v.__cacheKey],a.memory.textures--}function se(R){let v=i.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&H(k),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let ue=0;ue<v.__webglFramebuffer[ee].length;ue++)n.deleteFramebuffer(v.__webglFramebuffer[ee][ue]);else n.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[ee]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ie=R.textures;for(let ee=0,ue=ie.length;ee<ue;ee++){let fe=i.get(ie[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(R)}let W=0;function J(){W=0}function K(){return W}function Pe(R){W=R}function ke(){let R=W;return R>=s.maxTextures&&je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function q(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function le(R,v){let k=i.get(R);if(R.isVideoTexture&&bt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ie=R.image;if(ie===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,R,v);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function Ce(R,v){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ce(k,R,v);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function De(R,v){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ce(k,R,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function ye(R,v){let k=i.get(R);if(R.version>0&&k.__version!==R.version){Me(k,R,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let Ne={[Zn]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},Pt={[rn]:n.NEAREST,[xp]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[ic]:n.LINEAR_MIPMAP_NEAREST,[Qi]:n.LINEAR_MIPMAP_LINEAR},Ve={[Sp]:n.NEVER,[ku]:n.ALWAYS,[Mp]:n.LESS,[Fu]:n.LEQUAL,[Ep]:n.EQUAL,[Uu]:n.GEQUAL,[Tp]:n.GREATER,[wp]:n.NOTEQUAL};function Ke(R,v){if(v.type===Si&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Fn||v.magFilter===ic||v.magFilter===so||v.magFilter===Qi||v.minFilter===Fn||v.minFilter===ic||v.minFilter===so||v.minFilter===Qi)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ne[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ne[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ne[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Pt[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Pt[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==so&&v.minFilter!==Qi||v.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Qe(R,v){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",L),D(v));let ie=v.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let ue=q(v);if(ue!==R.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[ue].usedTimes++;let fe=ee[R.__cacheKey];fe!==void 0&&(ee[R.__cacheKey].usedTimes--,fe.usedTimes===0&&O(v)),R.__cacheKey=ue,R.__webglTexture=ee[ue].texture}return k}function te(R,v,k){return Math.floor(Math.floor(R/k)/v)}function he(R,v,k,ie){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,ie,v.data);else{ue.sort((P,$)=>P.start-$.start);let fe=0;for(let P=1;P<ue.length;P++){let $=ue[fe],Z=ue[P],me=$.start+$.count,ae=te(Z.start,v.width,4),oe=te($.start,v.width,4);Z.start<=me+1&&ae===oe&&te(Z.start+Z.count-1,v.width,4)===ae?$.count=Math.max($.count,Z.start+Z.count-$.start):(++fe,ue[fe]=Z)}ue.length=fe+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let P=0,$=ue.length;P<$;P++){let Z=ue[P],me=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),oe=me%v.width,We=Math.floor(me/v.width),it=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,We),t.texSubImage2D(n.TEXTURE_2D,0,oe,We,it,re,k,ie,v.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function ce(R,v,k){let ie=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=Qe(R,v),ue=v.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+k);let fe=i.get(ue);if(ue.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let re=vt.getPrimaries(vt.workingColorSpace),Le=v.colorSpace===cn?null:vt.getPrimaries(v.colorSpace),at=v.colorSpace===cn||re===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let j=x(v.image,!1,s.maxTextureSize);j=Fe(v,j);let pe=r.convert(v.format,v.colorSpace),P=r.convert(v.type),$=T(v.internalFormat,pe,P,v.normalized,v.colorSpace,v.isVideoTexture);Ke(ie,v);let Z,me=v.mipmaps,ae=v.isVideoTexture!==!0,oe=fe.__version===void 0||ee===!0,We=ue.dataReady,it=M(v,j);if(v.isDepthTexture)$=y(v.format===es,v.type),oe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,$,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,$,j.width,j.height,0,pe,P,null));else if(v.isDataTexture)if(me.length>0){ae&&oe&&t.texStorage2D(n.TEXTURE_2D,it,$,me[0].width,me[0].height);for(let re=0,Le=me.length;re<Le;re++)Z=me[re],ae?We&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,pe,P,Z.data):t.texImage2D(n.TEXTURE_2D,re,$,Z.width,Z.height,0,pe,P,Z.data);v.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(n.TEXTURE_2D,it,$,j.width,j.height),We&&he(v,j,pe,P)):t.texImage2D(n.TEXTURE_2D,0,$,j.width,j.height,0,pe,P,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,$,me[0].width,me[0].height,j.depth);for(let re=0,Le=me.length;re<Le;re++)if(Z=me[re],v.format!==Ei)if(pe!==null)if(ae){if(We)if(v.layerUpdates.size>0){let at=Zu(Z.width,Z.height,v.format,v.type);for(let ve of v.layerUpdates){let ht=Z.data.subarray(ve*at/Z.data.BYTES_PER_ELEMENT,(ve+1)*at/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,ve,Z.width,Z.height,1,pe,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,j.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,$,Z.width,Z.height,j.depth,0,Z.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?We&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,j.depth,pe,P,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,$,Z.width,Z.height,j.depth,0,pe,P,Z.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(n.TEXTURE_2D,it,$,me[0].width,me[0].height);for(let re=0,Le=me.length;re<Le;re++)Z=me[re],v.format!==Ei?pe!==null?ae?We&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,re,$,Z.width,Z.height,0,Z.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?We&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,pe,P,Z.data):t.texImage2D(n.TEXTURE_2D,re,$,Z.width,Z.height,0,pe,P,Z.data)}else if(v.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,$,j.width,j.height,j.depth),We)if(v.layerUpdates.size>0){let re=Zu(j.width,j.height,v.format,v.type);for(let Le of v.layerUpdates){let at=j.data.subarray(Le*re/j.data.BYTES_PER_ELEMENT,(Le+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,j.width,j.height,1,pe,P,at)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,P,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,j.width,j.height,j.depth,0,pe,P,j.data);else if(v.isData3DTexture)ae?(oe&&t.texStorage3D(n.TEXTURE_3D,it,$,j.width,j.height,j.depth),We&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,P,j.data)):t.texImage3D(n.TEXTURE_3D,0,$,j.width,j.height,j.depth,0,pe,P,j.data);else if(v.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(n.TEXTURE_2D,it,$,j.width,j.height);else{let re=j.width,Le=j.height;for(let at=0;at<it;at++)t.texImage2D(n.TEXTURE_2D,at,$,re,Le,0,pe,P,null),re>>=1,Le>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),j.parentNode!==re){re.appendChild(j),u.add(v),re.onpaint=Le=>{let at=Le.changedElements;for(let ve of u)at.includes(ve.image)&&(ve.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let at=n.RGBA,ve=n.RGBA,ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,at,ve,ht,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ae&&oe){let re=tt(me[0]);t.texStorage2D(n.TEXTURE_2D,it,$,re.width,re.height)}for(let re=0,Le=me.length;re<Le;re++)Z=me[re],ae?We&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,pe,P,Z):t.texImage2D(n.TEXTURE_2D,re,$,pe,P,Z);v.generateMipmaps=!1}else if(ae){if(oe){let re=tt(j);t.texStorage2D(n.TEXTURE_2D,it,$,re.width,re.height)}We&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,P,j)}else t.texImage2D(n.TEXTURE_2D,0,$,pe,P,j);E(v)&&v.mipmapsAutoUpdate===!0&&S(ie),fe.__version=ue.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Me(R,v,k){if(v.image.length!==6)return;let ie=Qe(R,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let ue=i.get(ee);if(ee.version!==ue.__version||ie===!0){t.activeTexture(n.TEXTURE0+k);let fe=vt.getPrimaries(vt.workingColorSpace),Y=v.colorSpace===cn?null:vt.getPrimaries(v.colorSpace),j=v.colorSpace===cn||fe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,$=[];for(let ve=0;ve<6;ve++)!pe&&!P?$[ve]=x(v.image[ve],!0,s.maxCubemapSize):$[ve]=P?v.image[ve].image:v.image[ve],$[ve]=Fe(v,$[ve]);let Z=$[0],me=r.convert(v.format,v.colorSpace),ae=r.convert(v.type),oe=T(v.internalFormat,me,ae,v.normalized,v.colorSpace),We=v.isVideoTexture!==!0,it=ue.__version===void 0||ie===!0,re=ee.dataReady,Le=M(v,Z);Ke(n.TEXTURE_CUBE_MAP,v);let at;if(v.isDepthTexture){if(oe=y(v.format===es,v.type),it)if(We)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,Z.width,Z.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,oe,Z.width,Z.height,0,me,ae,null)}else if(pe){We&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,oe,Z.width,Z.height);for(let ve=0;ve<6;ve++){at=$[ve].mipmaps;for(let ht=0;ht<at.length;ht++){let Et=at[ht];v.format!==Ei?me!==null?We?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht,0,0,Et.width,Et.height,me,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht,oe,Et.width,Et.height,0,Et.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht,0,0,Et.width,Et.height,me,ae,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht,oe,Et.width,Et.height,0,me,ae,Et.data)}}}else{if(at=v.mipmaps,We&&it){at.length>0&&Le++;let ve=tt($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,oe,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(P){We?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,$[ve].width,$[ve].height,me,ae,$[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,oe,$[ve].width,$[ve].height,0,me,ae,$[ve].data);for(let ht=0;ht<at.length;ht++){let di=at[ht].image[ve].image;We?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht+1,0,0,di.width,di.height,me,ae,di.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht+1,oe,di.width,di.height,0,me,ae,di.data)}}else{We?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me,ae,$[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,oe,me,ae,$[ve]);for(let ht=0;ht<at.length;ht++){let Et=at[ht];We?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht+1,0,0,me,ae,Et.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ht+1,oe,me,ae,Et.image[ve])}}}E(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ue.__version=ee.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function _e(R,v,k,ie,ee,ue){let fe=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),j=T(k.internalFormat,fe,Y,k.normalized,k.colorSpace),pe=i.get(v),P=i.get(k);if(P.__renderTarget=v,!pe.__hasExternalTextures){let $=Math.max(1,v.width>>ue),Z=Math.max(1,v.height>>ue);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,j,$,Z,v.depth,0,fe,Y,null):t.texImage2D(ee,ue,j,$,Z,0,fe,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),be(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,P.__webglTexture,0,gt(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,P.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(R,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let ie=v.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ue=y(v.stencilBuffer,ee),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(v),ue,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(v),ue,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ue,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{let ie=v.textures;for(let ee=0;ee<ie.length;ee++){let ue=ie[ee],fe=r.convert(ue.format,ue.colorSpace),Y=r.convert(ue.type),j=T(ue.internalFormat,fe,Y,ue.normalized,ue.colorSpace);be(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(v),j,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(R,v,k){let ie=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(v.depthTexture);ee.__renderTarget=v;let ue=ie?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||ue.width!==v.width||ue.height!==v.height)&&(ue.width=v.width,ue.height=v.height,v.depthTexture.needsUpdate=!0),ie?ye(v.depthTexture,0):le(v.depthTexture,0);let fe=ee.__webglTexture,Y=gt(v),j=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,pe=v.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ji)be(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,fe,0);else if(v.depthTexture.format===es)be(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(R){let v=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ie){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=ie}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let ie=0;ie<6;ie++)Ie(v.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Ie(v.__webglFramebuffer[0],R,0):Ie(v.__webglFramebuffer,R,0);else if(k){v.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ie]),v.__webglDepthbuffer[ie]===void 0)v.__webglDepthbuffer[ie]=n.createRenderbuffer(),Ze(v.__webglDepthbuffer[ie],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ze(v.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(R,v,k){let ie=i.get(R);v!==void 0&&_e(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&et(R)}function dt(R){let v=R.texture,k=i.get(R),ie=i.get(v);R.addEventListener("dispose",U),D(R);let ee=R.textures,ue=R.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=v.version,a.memory.textures++),ue){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let j=0;j<v.mipmaps.length;j++)k.__webglFramebuffer[Y][j]=n.createFramebuffer()}else k.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)k.__webglFramebuffer[Y]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Y=0,j=ee.length;Y<j;Y++){let pe=i.get(ee[Y]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){let j=ee[Y];k.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let pe=r.convert(j.format,j.colorSpace),P=r.convert(j.type),$=T(j.internalFormat,pe,P,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Z=gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,$,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)_e(k.__webglFramebuffer[Y][j],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else _e(k.__webglFramebuffer[Y],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,j=ee.length;Y<j;Y++){let pe=ee[Y],P=i.get(pe),$=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,P.__webglTexture),Ke($,pe),_e(k.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+Y,$,0),E(pe)&&S($)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ie.__webglTexture),Ke(Y,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)_e(k.__webglFramebuffer[j],R,v,n.COLOR_ATTACHMENT0,Y,j);else _e(k.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,Y,0);E(v)?S(Y):v.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&et(R)}function N(R){let v=R.textures;for(let k=0,ie=v.length;k<ie;k++){let ee=v[k];if(E(ee)&&ee.mipmapsAutoUpdate===!0){let ue=w(R),fe=i.get(ee).__webglTexture;t.bindTexture(ue,fe),S(ue),t.unbindTexture()}}}let _t=[];function ut(R){if(R.samples>0){if(be(R)===!1){let v=R.textures,k=R.width,ie=R.height,ee=n.COLOR_BUFFER_BIT,ue=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),Y=v.length>1;if(Y)for(let pe=0;pe<v.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<v.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let P=i.get(v[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,k,ie,0,0,k,ie,ee,n.NEAREST),c===!0&&(_t.length=0,_t.push(n.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&_t.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let pe=0;pe<v.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let P=i.get(v[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function be(R){let v=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function bt(R){let v=a.render.frame;d.get(R)!==v&&(d.set(R,v),R.update())}function Fe(R,v){let k=R.colorSpace,ie=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Aa&&k!==cn&&(vt.getTransfer(k)===At?(ie!==Ei||ee!==Xn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",k)),v}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ke,this.resetTextureUnits=J,this.getTextureUnits=K,this.setTextureUnits=Pe,this.setTexture2D=le,this.setTexture2DArray=Ce,this.setTexture3D=De,this.setTextureCube=ye,this.rebindTextures=mt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=be,this.dispose=B}function eS(n,e){function t(i,s=cn){let r,a=vt.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return n.BYTE;if(i===Cu)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===Lu)return n.ALPHA;if(i===Du)return n.RGB;if(i===Ei)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===Nu)return n.RED;if(i===oc)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===lc)return n.RG_INTEGER;if(i===cc)return n.RGBA_INTEGER;if(i===ro||i===ao||i===oo||i===lo)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===uc||i===hc||i===fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc||i===yc||i===xc||i===co||i===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pc||i===mc)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yc)return r.COMPRESSED_R11_EAC;if(i===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===co)return r.COMPRESSED_RG11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_c||i===bc||i===Sc||i===Mc||i===Ec||i===Tc||i===wc||i===Rc||i===Ac||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_c)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===Fc||i===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nc)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Oc||i===uo||i===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nS=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ni({vertexShader:tS,fragmentShader:nS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Te(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Ii{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new lh,p={},x=t.getContextAttributes(),E=null,S=null,w=[],T=[],y=new de,M=null,D=null,A=new pn;A.viewport=new Bt;let L=new pn;L.viewport=new Bt;let U=[A,L],H=new Ql,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=w[q];return le===void 0&&(le=new Nr,w[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=w[q];return le===void 0&&(le=new Nr,w[q]=le),le.getGripSpace()},this.getHand=function(q){let le=w[q];return le===void 0&&(le=new Nr,w[q]=le),le.getHandSpace()};function V(q){let le=T.indexOf(q.inputSource);if(le===-1)return;let Ce=w[le];Ce!==void 0&&(Ce.update(q.inputSource,q.frame,l||a),Ce.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",se);for(let q=0;q<w.length;q++){let le=T[q];le!==null&&(T[q]=null,w[q].disconnect(le))}I=null,B=null,m.reset();for(let q in p)delete p[q];if(e.setRenderTarget(E),f=null,h=null,u=null,s=null,S=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,De=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=x.stencil?es:ji,De=x.stencil?Ys:bi);let Ne={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new $n(h.textureWidth,h.textureHeight,{format:Ei,type:Xn,depthTexture:new Ki(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new $n(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(q){for(let le=0;le<q.removed.length;le++){let Ce=q.removed[le],De=T.indexOf(Ce);De>=0&&(T[De]=null,w[De].disconnect(Ce))}for(let le=0;le<q.added.length;le++){let Ce=q.added[le],De=T.indexOf(Ce);if(De===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=T.length){T.push(Ce),De=Ne;break}else if(T[Ne]===null){T[Ne]=Ce,De=Ne;break}if(De===-1)break}let ye=w[De];ye&&ye.connect(Ce)}}function W(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let le=q.near,Ce=q.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),H.near=L.near=A.near=le,H.far=L.far=A.far=Ce,(I!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,B=H.far),H.layers.mask=q.layers.mask|6,A.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let De=q.parent,ye=H.cameras;W(H,De);for(let Ne=0;Ne<ye.length;Ne++)W(ye[Ne],De);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),J(q,H,De)};function J(q,le,Ce){Ce===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(Ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ir*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return p[q]};let K=null;function Pe(q,le){if(d=le.getViewerPose(l||a),g=le,d!==null){let Ce=d.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let De=!1;Ce.length!==H.cameras.length&&(H.cameras.length=0,De=!0);for(let Ve=0;Ve<Ce.length;Ve++){let Ke=Ce[Ve],Qe=null;if(f!==null)Qe=f.getViewport(Ke);else{let he=u.getViewSubImage(h,Ke);Qe=he.viewport,Ve===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let te=U[Ve];te===void 0&&(te=new pn,te.layers.enable(Ve),te.viewport=new Bt,U[Ve]=te),te.matrix.fromArray(Ke.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ke.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Ve===0&&(H.matrix.copy(te.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),De===!0&&H.cameras.push(te)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ve=u.getDepthInformation(Ce[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ve=0;Ve<Ce.length;Ve++){let Ke=Ce[Ve].camera;if(Ke){let Qe=p[Ke];Qe||(Qe=new Ha,p[Ke]=Qe);let te=u.getCameraImage(Ke);Qe.sourceTexture=te}}}}for(let Ce=0;Ce<w.length;Ce++){let De=T[Ce],ye=w[Ce];De!==null&&ye!==void 0&&ye.update(De,le,l||a)}K&&K(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let ke=new om;ke.setAnimationLoop(Pe),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},iS=new It,ym=new rt;ym.set(-1,0,0,0,1,0,0,0,1);function sS(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),E=x.envMap,S=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(iS.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ym),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rS(n,e,t,i){let s={},r={};function a(x,E){let S=E.program;i.uniformBlockBinding(x,S,s[x.id])}function o(x,E){let S=s[x.id];S===void 0&&(g(x),S=c(x),s[x.id]=S,x.addEventListener("dispose",m));let w=E.program;i.updateUBOMapping(x,w);let T=e.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let E=n.createBuffer(),S=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(x){let E=s[x.id],S=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,y=S.length;T<y;T++){let M=S[T];if(Array.isArray(M))for(let D=0,A=M.length;D<A;D++)d(M[D],T,D,w);else d(M,T,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,E,S,w){if(h(x,E,S,w)===!0){let T=x.__offset,y=x.value;if(Array.isArray(y)){let M=0;for(let D=0;D<y.length;D++){let A=y[D],L=_(A,!0);u(A,x.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function u(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function h(x,E,S,w){let T=x.value,y=E+"_"+S;if(Array.isArray(T)){w[y]===void 0&&(w[y]=[]);let M=w[y],D=!1;for(let A=0;A<T.length;A++)f(T[A],M,A)===!0&&(D=!0);return D}return f(T,w,y)}function f(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let w=E[S];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){let E=x.uniforms,S=0,w=16;for(let y=0,M=E.length;y<M;y++){let D=Array.isArray(E[y])?E[y]:[E[y]];for(let A=0,L=D.length;A<L;A++){let U=D[A],H=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(E[y])||Array.isArray(U.value),B=S;for(let O=0,se=H.length;O<se;O++){let W=H[O],J=_(W,I),K=S%w,Pe=K%J.boundary,ke=K+Pe;S+=Pe,ke!==0&&w-ke<J.storage&&(S+=w-ke),O===0&&(B=S),S+=J.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let T=S%w;return T>0&&(S+=w-T),x.__size=S,x.__cache={},this}function _(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):je("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){let E=x.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var aS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function oS(){return Oi===null&&(Oi=new Il(aS,16,16,Ss,Mi),Oi.name="DFG_LUT",Oi.minFilter=Fn,Oi.magFilter=Fn,Oi.wrapS=Pi,Oi.wrapT=Pi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Zr=class{constructor(e={}){let{canvas:t=Rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Xn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([cc,lc,oc]),p=new Set([Xn,bi,qr,Ys,rc,ac]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,T=null,y=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,H=null,I=null,B=null;this._outputColorSpace=Vt;let V=0,O=0,se=null,W=-1,J=null,K=new Bt,Pe=new Bt,ke=null,q=new He(0),le=0,Ce=t.width,De=t.height,ye=1,Ne=null,Pt=null,Ve=new Bt(0,0,Ce,De),Ke=new Bt(0,0,Ce,De),Qe=!1,te=new ps,he=new Ll,ce=!1,Me=!1,_e=new It,Ze=new C,Ie=new Bt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function dt(){return se===null?ye:1}let N=i;function _t(b,F){return t.getContext(b,F)}let ut,gt,be,bt,Fe,tt,R,v,k,ie,ee,ue,fe,Y,j,pe,P,$,Z,me,ae,oe,We;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){let F="webgl2";if(N=_t(F,b),N===null)throw _t(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(b){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),nt("WebGLRenderer: "+b.message),b}function it(){ut=new x_(N),ut.init(),ae=new eS(N,ut),gt=new o_(N,ut,e,ae),be=new Kb(N,ut),gt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),H=N.createFramebuffer(),I=N.createFramebuffer(),B=N.createFramebuffer(),bt=new b_(N),Fe=new Ob,tt=new Qb(N,ut,be,Fe,gt,ae,bt),R=new y_(A),v=new My(N),oe=new r_(N,v),k=new v_(N,v,bt,oe),ie=new M_(N,k,v,oe,bt),$=new S_(N,gt,tt),j=new l_(Fe),ee=new kb(A,R,ut,gt,oe,j),ue=new sS(A,Fe),fe=new Hb,Y=new qb(ut),P=new s_(A,R,be,ie,g,c),pe=new jb(A,ie,gt),We=new rS(N,bt,gt,be),Z=new a_(N,ut,bt),me=new __(N,ut,bt),bt.programs=ee.programs,A.capabilities=gt,A.extensions=ut,A.properties=Fe,A.renderLists=fe,A.shadowMap=pe,A.state=be,A.info=bt}_!==Xn&&(D=new T_(_,t.width,t.height,o,s,r));let re=new ch(A,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=ut.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ut.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(b){b!==void 0&&(ye=b,this.setSize(Ce,De,!1))},this.getSize=function(b){return b.set(Ce,De)},this.setSize=function(b,F,X=!0){if(re.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=b,De=F,t.width=Math.floor(b*ye),t.height=Math.floor(F*ye),X===!0&&(t.style.width=b+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Ce*ye,De*ye).floor()},this.setDrawingBufferSize=function(b,F,X){Ce=b,De=F,ye=X,t.width=Math.floor(b*X),t.height=Math.floor(F*X),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===Xn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,F,X,z){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,F,X,z),be.viewport(K.copy(Ve).multiplyScalar(dt()).round())},this.getScissor=function(b){return b.copy(Ke)},this.setScissor=function(b,F,X,z){b.isVector4?Ke.set(b.x,b.y,b.z,b.w):Ke.set(b,F,X,z),be.scissor(Pe.copy(Ke).multiplyScalar(dt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(b){be.setScissorTest(Qe=b)},this.setOpaqueSort=function(b){Ne=b},this.setTransparentSort=function(b){Pt=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,X=!0){let z=0;if(b){let G=!1;if(se!==null){let Ee=se.texture.format;G=m.has(Ee)}if(G){let Ee=se.texture.type,Ue=p.has(Ee),Se=P.getClearColor(),Ae=P.getClearAlpha(),Xe=Se.r,ot=Se.g,yt=Se.b;Ue?(x[0]=Xe,x[1]=ot,x[2]=yt,x[3]=Ae,N.clearBufferuiv(N.COLOR,0,x)):(E[0]=Xe,E[1]=ot,E[2]=yt,E[3]=Ae,N.clearBufferiv(N.COLOR,0,E))}else z|=N.COLOR_BUFFER_BIT}F&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),P.dispose(),fe.dispose(),Y.dispose(),tt.dispose(),Fe.dispose(),R.dispose(),ie.dispose(),k.dispose(),oe.dispose(),We.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",da),re.removeEventListener("sessionend",hi),tn.stop()};function Le(b){b.preventDefault(),Pa("WebGLRenderer: Context Lost."),L=!0}function at(){Pa("WebGLRenderer: Context Restored."),L=!1;let b=bt.autoReset,F=pe.enabled,X=pe.autoUpdate,z=pe.needsUpdate,G=pe.type;it(),bt.autoReset=b,pe.enabled=F,pe.autoUpdate=X,pe.needsUpdate=z,pe.type=G}function ve(b){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ht(b){let F=b.target;F.removeEventListener("dispose",ht),Et(F)}function Et(b){di(b),Fe.remove(b)}function di(b){let F=Fe.get(b).programs;F!==void 0&&(F.forEach(function(X){ee.releaseProgram(X)}),b.isShaderMaterial&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,z,G,Ee){F===null&&(F=et);let Ue=G.isMesh&&G.matrixWorld.determinantAffine()<0,Se=Ai(b,F,X,z,G);be.setMaterial(z,Ue);let Ae=X.index,Xe=1;if(z.wireframe===!0){if(Ae=k.getWireframeAttribute(X),Ae===void 0)return;Xe=2}let ot=X.drawRange,yt=X.attributes.position,Oe=ot.start*Xe,xt=(ot.start+ot.count)*Xe;Ee!==null&&(Oe=Math.max(Oe,Ee.start*Xe),xt=Math.min(xt,(Ee.start+Ee.count)*Xe)),Ae!==null?(Oe=Math.max(Oe,0),xt=Math.min(xt,Ae.count)):yt!=null&&(Oe=Math.max(Oe,0),xt=Math.min(xt,yt.count));let $t=xt-Oe;if($t<0||$t===1/0)return;oe.setup(G,z,Se,X,Ae);let Nt,Lt=Z;if(Ae!==null&&(Nt=v.get(Ae),Lt=me,Lt.setIndex(Nt)),G.isMesh)z.wireframe===!0?(be.setLineWidth(z.wireframeLinewidth*dt()),Lt.setMode(N.LINES)):Lt.setMode(N.TRIANGLES);else if(G.isLine){let xn=z.linewidth;xn===void 0&&(xn=1),be.setLineWidth(xn*dt()),G.isLineSegments?Lt.setMode(N.LINES):G.isLineLoop?Lt.setMode(N.LINE_LOOP):Lt.setMode(N.LINE_STRIP)}else G.isPoints?Lt.setMode(N.POINTS):G.isSprite&&Lt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Lt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let xn=G._multiDrawStarts,Be=G._multiDrawCounts,In=G._multiDrawCount,Tt=Ae?v.get(Ae).bytesPerElement:1,Is=Fe.get(z).currentProgram.getUniforms();for(let vn=0;vn<In;vn++)Is.setValue(N,"_gl_DrawID",vn),Lt.render(xn[vn]/Tt,Be[vn])}else if(G.isInstancedMesh)Lt.renderInstances(Oe,$t,G.count);else if(X.isInstancedBufferGeometry){let xn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Be=Math.min(X.instanceCount,xn);Lt.renderInstances(Oe,$t,Be)}else Lt.render(Oe,$t)};function ui(b,F,X,z){U!==null&&b.isNodeMaterial&&U.setObject(z,b),ce===!0&&j.setState(b,X,!1),b.transparent===!0&&b.side===Vn&&b.forceSinglePass===!1?(b.side=mn,b.needsUpdate=!0,zn(b,F,z),b.side=Ui,b.needsUpdate=!0,zn(b,F,z),b.side=Vn):zn(b,F,z)}this.compile=function(b,F,X=null){X===null&&(X=b),U!==null&&U.renderStart(b,F,X),T=Y.get(X),T.init(F),M.push(T),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Me=this.localClippingEnabled,ce=j.init(this.clippingPlanes,Me),ce===!0&&j.setGlobalState(this.clippingPlanes,F),U!==null&&pe.render(T.state.shadowsArray,X,F);let z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Ee=G.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let Se=Ee[Ue];ui(Se,X,F,G),z.add(Se)}else ui(Ee,X,F,G),z.add(Ee)}),T=M.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(b,F,X=null){let z=this.compile(b,F,X);return new Promise(G=>{function Ee(){if(z.forEach(function(Ue){let Ae=Fe.get(Ue).currentProgram;(Ae===void 0||Ae.isReady())&&z.delete(Ue)}),z.size===0){G(b);return}setTimeout(Ee,10)}ut.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Bn=null;function Hn(b){Bn&&Bn(b)}function da(){tn.stop()}function hi(){tn.start()}let tn=new om;tn.setAnimationLoop(Hn),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(b){Bn=b,re.setAnimationLoop(b),b===null?tn.stop():tn.start()},re.addEventListener("sessionstart",da),re.addEventListener("sessionend",hi),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(b,F);let X=re.enabled===!0&&re.isPresenting===!0,z=D!==null&&(se===null||X)&&D.begin(A,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,F,se),T=Y.get(b,M.length),T.init(F),T.state.textureUnits=tt.getTextureUnits(),M.push(T),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):te.setFromProjectionMatrix(_e,ii,F.reversedDepth),Me=this.localClippingEnabled,ce=j.init(this.clippingPlanes,Me),w=fe.get(b,y.length),w.init(),y.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ue=A.xr.getDepthSensingMesh();Ue!==null&&yn(Ue,F,-1/0,A.sortObjects)}yn(b,F,0,A.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(Ne,Pt),mt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,mt&&P.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&j.beginShadows();let G=T.state.shadowsArray;if(pe.render(G,b,F),ce===!0&&j.endShadows(),(z&&D.hasRenderPass())===!1){let Ue=w.opaque,Se=w.transmissive;if(T.setupLights(),F.isArrayCamera){let Ae=F.cameras;if(Se.length>0)for(let Xe=0,ot=Ae.length;Xe<ot;Xe++){let yt=Ae[Xe];fi(Ue,Se,b,yt)}mt&&P.render(b);for(let Xe=0,ot=Ae.length;Xe<ot;Xe++){let yt=Ae[Xe];ua(w,b,yt,yt.viewport)}}else Se.length>0&&fi(Ue,Se,b,F),mt&&P.render(b),ua(w,b,F)}se!==null&&O===0&&(tt.updateMultisampleRenderTarget(se),tt.updateRenderTargetMipmap(se)),z&&D.end(A),b.isScene===!0&&b.onAfterRender(A,b,F),oe.resetDefaultState(),W=-1,J=null,M.pop(),M.length>0?(T=M[M.length-1],tt.setTextureUnits(T.state.textureUnits),ce===!0&&j.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,U!==null&&U.renderEnd()};function yn(b,F,X,z){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Ue=F.isArrayCamera?he:te;if(!b.frustumCulled||b.intersectsFrustum(Ue)){z&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);let Se=ie.update(b),Ae=b.material;Ae.visible&&w.push(b,Se,Ae,X,Ie.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Ue=F.isArrayCamera?he:te;if(!b.frustumCulled||b.intersectsFrustum(Ue)){let Se=ie.update(b),Ae=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ie.copy(Se.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(Ae)){let Xe=Se.groups;for(let ot=0,yt=Xe.length;ot<yt;ot++){let Oe=Xe[ot],xt=Ae[Oe.materialIndex];xt&&xt.visible&&w.push(b,Se,xt,X,Ie.z,Oe,F)}}else Ae.visible&&w.push(b,Se,Ae,X,Ie.z,null,F)}}}let Ee=b.children;for(let Ue=0,Se=Ee.length;Ue<Se;Ue++)yn(Ee[Ue],F,X,z)}function ua(b,F,X,z){let{opaque:G,transmissive:Ee,transparent:Ue}=b;T.setupLightsView(X),ce===!0&&j.setGlobalState(A.clippingPlanes,X),z&&be.viewport(K.copy(z)),G.length>0&&An(G,F,X),Ee.length>0&&An(Ee,F,X),Ue.length>0&&An(Ue,F,X),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function fi(b,F,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Oe=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new $n(1,1,{generateMipmaps:!0,type:Oe?Mi:Xn,minFilter:Qi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Ee=T.state.transmissionRenderTarget[z.id],Ue=z.viewport||K;Ee.setSize(Ue.z*A.transmissionResolutionScale,Ue.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Ae=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor(q),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),mt&&P.render(X);let ot=A.toneMapping;A.toneMapping=ki;let yt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ce===!0&&j.setGlobalState(A.clippingPlanes,z),An(b,X,z),tt.updateMultisampleRenderTarget(Ee),tt.updateRenderTargetMipmap(Ee),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let xt=0,$t=F.length;xt<$t;xt++){let Nt=F[xt],{object:Lt,geometry:xn,material:Be,group:In}=Nt;if(Be.side===Vn&&Lt.layers.test(z.layers)){let Tt=Be.side;Be.side=mn,Be.needsUpdate=!0,Cn(Lt,X,z,xn,Be,In),Be.side=Tt,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(tt.updateMultisampleRenderTarget(Ee),tt.updateRenderTargetMipmap(Ee))}A.setRenderTarget(Se,Ae,Xe),A.setClearColor(q,le),yt!==void 0&&(z.viewport=yt),A.toneMapping=ot}function An(b,F,X){let z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,Ee=b.length;G<Ee;G++){let Ue=b[G],{object:Se,geometry:Ae,group:Xe}=Ue,ot=Ue.material;ot.allowOverride===!0&&z!==null&&(ot=z),Se.layers.test(X.layers)&&Cn(Se,F,X,Ae,ot,Xe)}}function Cn(b,F,X,z,G,Ee){U!==null&&G.isNodeMaterial&&U.setObject(b,G),b.onBeforeRender(A,F,X,z,G,Ee),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(A,F,X,z,b,Ee),G.transparent===!0&&G.side===Vn&&G.forceSinglePass===!1?(G.side=mn,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Ee),G.side=Ui,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Ee),G.side=Vn):A.renderBufferDirect(X,F,z,G,b,Ee),b.onAfterRender(A,F,X,z,G,Ee)}function ha(b){let F=0;for(let X of b)X.texture!==null&&F++;return F}function zn(b,F,X){F.isScene!==!0&&(F=et);let z=Fe.get(b),G=T.state.lights,Ee=T.state.shadowsArray,Ue=G.state.version,Se=ee.getParameters(b,G.state,Ee,F,X,T.state.lightProbeGridArray),Ae=ee.getProgramCacheKey(Se),Xe=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let ot=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=R.get(b.envMap||z.environment,ot),z.envMapRotation=z.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",ht),Xe=new Map,z.programs=Xe,z.programVariants=new Map);let yt=Xe.get(Ae);if(yt!==void 0){if(z.currentProgram===yt&&z.lightsStateVersion===Ue)return fa(b,Se),yt}else Se.uniforms=ee.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,X,Se),b.onBeforeCompile(Se,A),yt=ee.acquireProgram(Se,Ae),Xe.set(Ae,yt),z.uniforms=Se.uniforms;let Oe=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Oe.clippingPlanes=j.uniform),fa(b,Se),z.needsLights=Gn(b),z.lightsStateVersion=Ue,z.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.sunLights.value=G.state.sun,Oe.sunLightShadows.value=G.state.sunShadow,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.sunShadowMatrix.value=G.state.sunShadowMatrix,Oe.sunShadowCascade.value=G.state.sunShadowCascade,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=ha(T.state.lightProbeGridArray),z.currentProgram=yt,z.uniformsList=null,yt}function ei(b,F,X,z,G){let Ee=Fe.get(b),Ue=Ee.currentProgram.id+","+z+","+G,Se=Ee.programVariants.get(Ue);return Se===void 0?(Se=zn(b,F,X),Ee.programVariants.set(Ue,Se)):(Ee.currentProgram=Se,Ee.uniformsList=null,Ee.outputColorSpace=z,Ee.toneMapping=G),Se}function Pn(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Yr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function fa(b,F){let X=Fe.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Ai(b,F,X,z,G){F.isScene!==!0&&(F=et),tt.resetTextureUnits();let Ee=F.fog,Ue=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,Se=se===null?A.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:vt.workingColorSpace,Ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Xe=R.get(z.envMap||Ue,Ae),ot=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,yt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Oe=!!X.morphAttributes.position,xt=!!X.morphAttributes.normal,$t=!!X.morphAttributes.color,Nt=ki;z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xn=Lt!==void 0?Lt.length:0,Be=Fe.get(z),In=T.state.lights;if(ce===!0&&(Me===!0||b!==J)){let Gt=b===J&&z.id===W;j.setState(z,b,Gt)}let Tt=!1,Is=!1;z.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==In.state.version||G.isBatchedMesh&&Be.batching===!1||!G.isBatchedMesh&&Be.batching===!0||G.isBatchedMesh&&Be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Be.instancing===!1||!G.isInstancedMesh&&Be.instancing===!0||G.isSkinnedMesh&&Be.skinning===!1||!G.isSkinnedMesh&&Be.skinning===!0||G.isInstancedMesh&&Be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Be.instancingMorph===!1&&G.morphTexture!==null||Be.envMap!==Xe||z.fog===!0&&Be.fog!==Ee||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==j.numPlanes||Be.numIntersection!==j.numIntersection)||Be.vertexAlphas!==ot||Be.vertexTangents!==yt||Be.morphTargets!==Oe||Be.morphNormals!==xt||Be.morphColors!==$t||Be.morphTargetsCount!==xn||Be.numLightProbeGrids!==ha(T.state.lightProbeGridArray)?Tt=!0:(Be.outputColorSpace!==Se||Be.toneMapping!==Nt)&&(Is=!0):(Tt=!0,Be.__version=z.version);let vn=Be.currentProgram;(Tt===!0||Is===!0)&&(vn=Is===!0?ei(z,F,G,Se,Nt):zn(z,F,G),U&&z.isNodeMaterial&&U.onUpdateProgram(z,vn,Be));let zo=!1,ls=!1,Ls=!1,St=vn.getUniforms(),fn=Be.uniforms;if(be.useProgram(vn.program)&&(zo=!0,ls=!0,Ls=!0),z.id!==W&&(W=z.id,ls=!0),zo||J!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),St.setValue(N,"projectionMatrix",b.projectionMatrix),St.setValue(N,"viewMatrix",b.matrixWorldInverse);let nn=St.map.cameraPosition;nn!==void 0&&nn.setValue(N,Ze.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&St.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,ls=!0,Ls=!0)}if(Be.needsLights&&(In.state.sunShadowMap.length>0&&St.setValue(N,"sunShadowMap",In.state.sunShadowMap,tt),In.state.directionalShadowMap.length>0&&St.setValue(N,"directionalShadowMap",In.state.directionalShadowMap,tt),In.state.spotShadowMap.length>0&&St.setValue(N,"spotShadowMap",In.state.spotShadowMap,tt),In.state.pointShadowMap.length>0&&St.setValue(N,"pointShadowMap",In.state.pointShadowMap,tt)),G.isSkinnedMesh){St.setOptional(N,G,"bindMatrix"),St.setOptional(N,G,"bindMatrixInverse");let Gt=G.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),St.setValue(N,"boneTexture",Gt.boneTexture,tt))}G.isBatchedMesh&&(St.setOptional(N,G,"batchingTexture"),St.setValue(N,"batchingTexture",G._matricesTexture,tt),St.setOptional(N,G,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",G._indirectTexture,tt),St.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",G._colorsTexture,tt));let pi=X.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&$.update(G,X,vn),(ls||Be.receiveShadow!==G.receiveShadow)&&(Be.receiveShadow=G.receiveShadow,St.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(fn.envMapIntensity.value=F.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=oS()),ls){if(St.setValue(N,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&ti(fn,Ls),Ee&&z.fog===!0&&ue.refreshFogUniforms(fn,Ee),ue.refreshMaterialUniforms(fn,z,ye,De,T.state.transmissionRenderTarget[b.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Gt=S,nn=0;for(let Vi of T.state.lightProbeGridArray)Vi.texture!==null&&(Gt.textures[nn]=Vi.texture,Gt.min[nn]=Vi.boundingBox.min,Gt.max[nn]=Vi.boundingBox.max,Gt.resolution[nn]=Vi.resolution,nn++);for(let Vi in Gt)Gt[Vi].length=nn;fn.probesSH.value=Gt.textures,fn.probesMin.value=Gt.min,fn.probesMax.value=Gt.max,fn.probesResolution.value=Gt.resolution}Yr.upload(N,Pn(Be),fn,tt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Yr.upload(N,Pn(Be),fn,tt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&St.setValue(N,"center",G.center),St.setValue(N,"modelViewMatrix",G.modelViewMatrix),St.setValue(N,"normalMatrix",G.normalMatrix),St.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Gt=z.uniformsGroups;for(let nn=0,Vi=Gt.length;nn<Vi;nn++){let df=Gt[nn];We.update(df,vn),We.bind(df,vn)}}return vn}function ti(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Gn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,F,X){let z=Fe.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Fe.get(b.texture).__webglTexture=F,Fe.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let X=Fe.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){se=b,V=F,O=X;let z=null,G=!1,Ee=!1;if(b){let Se=Fe.get(b);if(Se.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(N.FRAMEBUFFER,Se.__webglFramebuffer),K.copy(b.viewport),Pe.copy(b.scissor),ke=b.scissorTest,be.viewport(K),be.scissor(Pe),be.setScissorTest(ke),W=-1;return}else if(Se.__webglFramebuffer===void 0)tt.setupRenderTarget(b);else if(Se.__hasExternalTextures)tt.rebindTextures(b,Fe.get(b.texture).__webglTexture,Fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ot=b.depthTexture;if(Se.__boundDepthTexture!==ot){if(ot!==null&&Fe.has(ot)&&(b.width!==ot.image.width||b.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(b)}}let Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Ee=!0);let Xe=Fe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?z=Xe[F][X]:z=Xe[F],G=!0):b.samples>0&&tt.useMultisampledRTT(b)===!1?z=Fe.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?z=Xe[X]:z=Xe,K.copy(b.viewport),Pe.copy(b.scissor),ke=b.scissorTest}else K.copy(Ve).multiplyScalar(ye).floor(),Pe.copy(Ke).multiplyScalar(ye).floor(),ke=Qe;if(X!==0&&(z=H),be.bindFramebuffer(N.FRAMEBUFFER,z)&&be.drawBuffers(b,z),be.viewport(K),be.scissor(Pe),be.setScissorTest(ke),G){let Se=Fe.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,X)}else if(Ee){let Se=F;for(let Ae=0;Ae<b.textures.length;Ae++){let Xe=Fe.get(b.textures[Ae]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ae,Xe.__webglTexture,X,Se)}}else if(b!==null&&X!==0){let Se=Fe.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Se.__webglTexture,X)}W=-1};function pa(b){let F=Fe.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=gt.textureFormatReadable(b.format),F.__typeReadable=gt.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,X,z,G,Ee,Ue,Se=0){if(!(b&&b.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){be.bindFramebuffer(N.FRAMEBUFFER,Ae);try{let Xe=b.textures[Se],ot=Xe.format,yt=Xe.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Se);let Oe=pa(Xe);if(Oe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G&&N.readPixels(F,X,z,G,ae.convert(ot),ae.convert(yt),Ee)}finally{let Xe=se!==null?Fe.get(se).__webglFramebuffer:null;be.bindFramebuffer(N.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,z,G,Ee,Ue,Se=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G){be.bindFramebuffer(N.FRAMEBUFFER,Ae);let Xe=b.textures[Se],ot=Xe.format,yt=Xe.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Se);let Oe=pa(Xe);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,Ee.byteLength,N.STREAM_READ),N.readPixels(F,X,z,G,ae.convert(ot),ae.convert(yt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let $t=se!==null?Fe.get(se).__webglFramebuffer:null;be.bindFramebuffer(N.FRAMEBUFFER,$t);let Nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Cp(N,Nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ee),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(xt),N.deleteSync(Nt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,X=0){let z=Math.pow(2,-X),G=Math.floor(b.image.width*z),Ee=Math.floor(b.image.height*z),Ue=F!==null?F.x:0,Se=F!==null?F.y:0;tt.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Ue,Se,G,Ee),be.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,z=null,G=0,Ee=0){let Ue,Se,Ae,Xe,ot,yt,Oe,xt,$t,Nt=b.isCompressedTexture?b.mipmaps[Ee]:b.image;if(X!==null)Ue=X.max.x-X.min.x,Se=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,Xe=X.min.x,ot=X.min.y,yt=X.isBox3?X.min.z:0;else{let St=Math.pow(2,-G);Ue=Math.floor(Nt.width*St),Se=Math.floor(Nt.height*St),b.isDataArrayTexture?Ae=Nt.depth:b.isData3DTexture?Ae=Math.floor(Nt.depth*St):Ae=1,Xe=0,ot=0,yt=0}z!==null?(Oe=z.x,xt=z.y,$t=z.z):(Oe=0,xt=0,$t=0);let Lt=ae.convert(F.format),xn=ae.convert(F.type),Be;F.isData3DTexture?(tt.setTexture3D(F,0),Be=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(tt.setTexture2DArray(F,0),Be=N.TEXTURE_2D_ARRAY):(tt.setTexture2D(F,0),Be=N.TEXTURE_2D),be.activeTexture(N.TEXTURE0),be.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),be.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),be.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let In=be.getParameter(N.UNPACK_ROW_LENGTH),Tt=be.getParameter(N.UNPACK_IMAGE_HEIGHT),Is=be.getParameter(N.UNPACK_SKIP_PIXELS),vn=be.getParameter(N.UNPACK_SKIP_ROWS),zo=be.getParameter(N.UNPACK_SKIP_IMAGES);be.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),be.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),be.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),be.pixelStorei(N.UNPACK_SKIP_ROWS,ot),be.pixelStorei(N.UNPACK_SKIP_IMAGES,yt);let ls=b.isDataArrayTexture||b.isData3DTexture,Ls=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let St=Fe.get(b),fn=Fe.get(F),pi=Fe.get(St.__renderTarget),Gt=Fe.get(fn.__renderTarget);be.bindFramebuffer(N.READ_FRAMEBUFFER,pi.__webglFramebuffer),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let nn=0;nn<Ae;nn++)ls&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(b).__webglTexture,G,yt+nn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,Ee,$t+nn)),N.blitFramebuffer(Xe,ot,Xe+Ue,ot+Se,Oe,xt,Oe+Ue,xt+Se,N.DEPTH_BUFFER_BIT,N.NEAREST);be.bindFramebuffer(N.READ_FRAMEBUFFER,null),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Fe.has(b)){let St=Fe.get(b),fn=Fe.get(F);be.bindFramebuffer(N.READ_FRAMEBUFFER,I),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let pi=0;pi<Ae;pi++)ls?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,G,yt+pi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,G),Ls?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,Ee,$t+pi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,Ee),G!==0?N.blitFramebuffer(Xe,ot,Xe+Ue,ot+Se,Oe,xt,Oe+Ue,xt+Se,N.COLOR_BUFFER_BIT,N.NEAREST):Ls?N.copyTexSubImage3D(Be,Ee,Oe,xt,$t+pi,Xe,ot,Ue,Se):N.copyTexSubImage2D(Be,Ee,Oe,xt,Xe,ot,Ue,Se);be.bindFramebuffer(N.READ_FRAMEBUFFER,null),be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ls?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Be,Ee,Oe,xt,$t,Ue,Se,Ae,Lt,xn,Nt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Be,Ee,Oe,xt,$t,Ue,Se,Ae,Lt,Nt.data):N.texSubImage3D(Be,Ee,Oe,xt,$t,Ue,Se,Ae,Lt,xn,Nt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ee,Oe,xt,Ue,Se,Lt,xn,Nt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ee,Oe,xt,Nt.width,Nt.height,Lt,Nt.data):N.texSubImage2D(N.TEXTURE_2D,Ee,Oe,xt,Ue,Se,Lt,xn,Nt);be.pixelStorei(N.UNPACK_ROW_LENGTH,In),be.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt),be.pixelStorei(N.UNPACK_SKIP_PIXELS,Is),be.pixelStorei(N.UNPACK_SKIP_ROWS,vn),be.pixelStorei(N.UNPACK_SKIP_IMAGES,zo),Ee===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Be),be.unbindTexture()},this.initRenderTarget=function(b){Fe.get(b).__webglFramebuffer===void 0&&tt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?tt.setTextureCube(b,0):b.isData3DTexture?tt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?tt.setTexture2DArray(b,0):tt.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){V=0,O=0,se=null,be.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};function lS(n,e,t){if(e<=n)return t<e?0:1;let i=(t-n)/(e-n);return i=i<0?0:i>1?1:i,i*i*(3-2*i)}function cS(n,e,t,i){if(n.kind==="axis-band"){let x=n.axis==="x"?e:n.axis==="z"?i:t,E=n.min,S=n.max;return x<E?E-x:x>S?x-S:-Math.min(x-E,S-x)}if(n.kind==="ellipsoid"){let[x,E,S]=n.center,[w,T,y]=n.radii;return(Math.sqrt(((e-x)/w)**2+((t-E)/T)**2+((i-S)/y)**2)-1)*Math.min(w,T,y)}let[s,r,a]=n.start,[o,c,l]=n.end,d=o-s,u=c-r,h=l-a,f=d*d+u*u+h*h,g=f>0?((e-s)*d+(t-r)*u+(i-a)*h)/f:0;g=g<0?0:g>1?1:g;let _=Math.sqrt((e-(s+d*g))**2+(t-(r+u*g))**2+(i-(a+h*g))**2),m=n.startRadius,p=n.endRadius;return _-(m+(p-m)*g)}function dS(n,e,t,i){let s=cS(n,e,t,i);return n.softness<=0?s<=0?1:0:1-lS(-n.softness*.5,n.softness*.5,s)}function uS(n,e,t){let i=n.getAttribute("position"),s=new Float32Array(i.count*3),r=new He(e),a=new He,o=new He,c=t.map(l=>new He(l.color));for(let l=0;l<i.count;l+=1){let d=i.getX(l),u=i.getY(l),h=i.getZ(l);o.copy(r);for(let f=0;f<t.length;f+=1){let g=dS(t[f],d,u,h);g<=0||(a.copy(c[f]),o.lerp(a,g))}s[l*3]=o.r,s[l*3+1]=o.g,s[l*3+2]=o.b}n.setAttribute("color",new Nn(s,3))}function hS(n,e){let t=new Br;if(n.length>0){t.moveTo(n[0][0],n[0][1]);for(let i=1;i<n.length;i+=1)t.lineTo(n[i][0],n[i][1])}for(let i of e??[]){if(i.length<3)continue;let s=new Gs;s.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r+=1)s.lineTo(i[r][0],i[r][1]);s.closePath(),t.holes.push(s)}return t}function fS(n,e,t,i,s=24){let r=[];for(let a=0;a<s;a+=1){let o=a/s*Math.PI*2;r.push([n+Math.cos(o)*t,e+Math.sin(o)*i])}return r}function Ms(n){let e=[...n.holes??[],...(n.ovalHoles??[]).map(i=>fS(i.cx,i.cy,i.rx,i.ry))],t=hS(n.points,e);return new Za(t,{depth:n.depth,bevelEnabled:!1,steps:1})}function pS(n){let e=n.points.map(([t,i])=>new de(Math.max(1e-4,t),i));return new $a(e,n.segments??24)}function mS(n){let e=2166136261;for(let t=0;t<n.length;t+=1)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function wt(n,e,t){if(typeof n=="number")return n;if(n&&typeof n=="object"){let i=n;for(let s of e)if(typeof i[s]=="number")return i[s]}return t}function gS(n){let e=/^#[0-9a-f]{3}$/i.test(n)?"#"+n.slice(1).split("").map(i=>i+i).join(""):n,t=/^#[0-9a-f]{6}$/i.test(e)?Number.parseInt(e.slice(1),16):9075295;return[Jr(t>>16&255),Jr(t>>8&255),Jr(t&255)]}function yS(n){let e=n.colorVariation?.palette;if(Array.isArray(e)&&e.length>0)return e.filter(s=>typeof s=="string");let t=n.albedo?.secondary;return[n.baseColor??n.color??n.albedo?.dominant,...Array.isArray(t)?t:[]].filter(s=>typeof s=="string"&&s.startsWith("#"))}function Yt(n){return Math.max(0,Math.min(1,n))}function Jr(n){return Math.max(30,Math.min(240,Math.round(n)))}function xS(n){return Math.max(.02,Math.min(1,n))}function xm(n){return Math.max(1,Math.min(2.5,n))}function vS(n){return n>=.5?1:0}function _S(n){let e=typeof n.baseColor=="string"?n.baseColor:"#8A7A5F";return new He().setStyle(e,Vt)}function vm(n){return n*n*(3-2*n)}function qc(n,e,t,i,s){let r=(n%i+i)%i,a=(e%s+s)%s,o=Math.imul(r+t*17,374761393)^Math.imul(a+t*31,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967295}function bS(n,e,t,i,s){let r=n*i,a=e*s,o=Math.floor(r),c=Math.floor(a),l=vm(r-o),d=vm(a-c),u=qc(o,c,t,i,s),h=qc(o+1,c,t,i,s),f=qc(o,c+1,t,i,s),g=qc(o+1,c+1,t,i,s);return Ht.lerp(Ht.lerp(u,h,l),Ht.lerp(f,g,l),d)}function SS(n){let t=(Array.isArray(n.surfaceFrequencyBands)?n.surfaceFrequencyBands:[]).flatMap(i=>{if(!i||typeof i!="object")return[];let s=i,r=typeof s.frequency=="number"?s.frequency:0,a=typeof s.amplitude=="number"?s.amplitude:0;if(r<=0||a<=0)return[];let o=Array.isArray(s.stretch)?s.stretch:[1,1],c=`${String(s.pattern??"")} ${String(s.role??"")}`.toLowerCase();return[{frequency:r,amplitude:a,stretchX:typeof o[0]=="number"?Math.max(.1,o[0]):1,stretchY:typeof o[1]=="number"?Math.max(.1,o[1]):1,ridge:/(ridge|groove|grain|fiber|striated|crack)/.test(c)}]});return t.length>0?t:[{frequency:2,amplitude:.42,stretchX:1,stretchY:1,ridge:!1},{frequency:12,amplitude:.22,stretchX:1,stretchY:1,ridge:!1},{frequency:56,amplitude:.08,stretchX:1,stretchY:1,ridge:!1}]}function dh(n,e,t,i){let s=0,r=0;for(let a=0;a<t.length;a+=1){let o=t[a],c=Math.max(1,Math.round(o.frequency*o.stretchX)),l=Math.max(1,Math.round(o.frequency*o.stretchY)),d=bS(n,e,i+a*1013,c,l);o.ridge&&(d=1-Math.abs(d*2-1)),s+=d*o.amplitude,r+=o.amplitude}return r>0?Yt(s/r):.5}function MS(n,e){if(n.length===1)return n[0];let t=Yt(e)*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),s=t-i,r=n[i],a=n[i+1];return[Math.round(Ht.lerp(r[0],a[0],s)),Math.round(Ht.lerp(r[1],a[1],s)),Math.round(Ht.lerp(r[2],a[2],s))]}function _m(n){let e=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);return e?[Jr(Number(e[1])),Jr(Number(e[2])),Jr(Number(e[3]))]:[138,122,95]}function ES(n,e,t){let i=n.stops.length>=2?n.stops:[{offset:0,color:"rgba(138,122,95,1)"},{offset:1,color:"rgba(138,122,95,1)"}],s;if(n.type==="radial"){let[d,u]=n.axis,h=e-d,f=t-u,g=Math.max(.001,Math.hypot(Math.max(d,1-d),Math.max(u,1-u)));s=Yt(Math.hypot(h,f)/g)}else{let[d,u]=n.axis,h=(e-.5)*d+(t-.5)*u,f=.5*(Math.abs(d)+Math.abs(u))||.5;s=Yt(h/f+.5)}let r=s*(i.length-1),a=Math.min(i.length-2,Math.max(0,Math.floor(r))),o=r-a,c=_m(i[a].color),l=_m(i[a+1].color);return[Ht.lerp(c[0],l[0],o),Ht.lerp(c[1],l[1],o),Ht.lerp(c[2],l[2],o)]}function xo(n,e,t,i,s){n[e]=Math.max(0,Math.min(255,Math.round(t))),n[e+1]=Math.max(0,Math.min(255,Math.round(i))),n[e+2]=Math.max(0,Math.min(255,Math.round(s))),n[e+3]=255}function vo(n){let e=document.createElement("canvas");return e.width=n,e.height=n,e}function _o(n,e,t,i){let s=new kn(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[2,2];return s.colorSpace=e,s.wrapS=Zn,s.wrapT=Zn,s.repeat.set(typeof a[0]=="number"?a[0]:2,typeof a[1]=="number"?a[1]:2),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function bo(n,e){let t=n.referencePbr;if(!t||typeof t!="object"||t.usable===!1)return null;let i=typeof t.confidence=="number"?t.confidence:typeof t.estimatedFidelity=="number"?t.estimatedFidelity:0,s=typeof t.targetThreshold=="number"?t.targetThreshold:.7;if(i<s)return null;let r=t.maps;if(!r||typeof r!="object")return null;let a=r[e];if(!a||typeof a!="object")return null;let o=a,c=typeof o.url=="string"&&o.url.trim()?o.url:o.path;return typeof c=="string"&&c.trim()?c:null}function So(n,e,t,i){let s=new Ka().load(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[1,1];return s.colorSpace=e,s.wrapS=Zn,s.wrapT=Zn,s.repeat.set(typeof a[0]=="number"?a[0]:1,typeof a[1]=="number"?a[1]:1),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function TS(n,e){let t=bo(n,"albedo"),i=bo(n,"roughness"),s=bo(n,"height"),r=bo(n,"normal"),a=bo(n,"ao");return!t||!i||!s||!r||!a?null:{albedo:So(t,Vt,n,e),roughness:So(i,cn,n,e),height:So(s,cn,n,e),normal:So(r,cn,n,e),ao:So(a,cn,n,e),source:"reference-pixel-extraction"}}function wS(n,e,t){if(typeof document>"u")return null;let i=(t.qualityPriority??"reference-fidelity")==="reference-fidelity",s=t.textureSize??e.textureResolution,r=typeof s=="number"&&Number.isFinite(s)?s:i?1024:512,a=Math.max(256,Math.min(2048,2**Math.round(Math.log2(r)))),o={albedo:vo(a),roughness:vo(a),height:vo(a),normal:vo(a),ao:vo(a)},c={albedo:o.albedo.getContext("2d"),roughness:o.roughness.getContext("2d"),height:o.height.getContext("2d"),normal:o.normal.getContext("2d"),ao:o.ao.getContext("2d")};if(!c.albedo||!c.roughness||!c.height||!c.normal||!c.ao)return null;let l={albedo:c.albedo.createImageData(a,a),roughness:c.roughness.createImageData(a,a),height:c.height.createImageData(a,a),normal:c.normal.createImageData(a,a),ao:c.ao.createImageData(a,a)},d=mS(n),u=SS(e),h=new Float32Array(a*a),f=new Float32Array(a*a),g=yS(e),_=typeof e.baseColor=="string"?e.baseColor:"#8A7A5F",m=(g.length>=2?g:[_,"#6E614B","#A08F70"]).map(gS),p=Yt(wt(e.roughness,["base"],.76)),x=Yt(wt(e.roughness,["variation"],.18)),E=Yt(wt(e.colorVariation,["amplitude","variation"],.18)),S=Yt(wt(e.colorVariation,["heightCorrelation"],.3)),w=e.colorGradient;for(let M=0;M<a;M+=1){let D=M/a;for(let A=0;A<a;A+=1){let L=A/a,U=M*a+A,H=dh(L,D,u,d+101),I=dh(L,D,u,d+7001),B=dh(L,D,u,d+15013);h[U]=H,f[U]=Yt(p+(I-.5)*x*2);let V;if(w)V=ES(w,L,D);else{let O=Yt(.5+(B-.5)*E*2+(H-.5)*S);V=MS(m,O)}xo(l.albedo.data,U*4,V[0],V[1],V[2])}}let T=Math.max(.05,wt(e.normal,["strength","amplitude"],.35)),y=Yt(wt(e.ambientOcclusion,["cavityStrength","strength"],.35));for(let M=0;M<a;M+=1){let D=(M-1+a)%a*a,A=(M+1)%a*a;for(let L=0;L<a;L+=1){let U=(L-1+a)%a,H=(L+1)%a,I=M*a+L,B=h[I],V=(h[M*a+H]-h[M*a+U])*T*6,O=(h[A+L]-h[D+L])*T*6,se=1/Math.sqrt(V*V+O*O+1),W=-V*se,J=-O*se,K=se,Pe=(h[M*a+U]+h[M*a+H]+h[D+L]+h[A+L])*.25,ke=Math.max(0,Pe-B),q=Yt(1-y*(ke*12+(1-B)*.16)),le=I*4,Ce=B*255,De=f[I]*255;xo(l.height.data,le,Ce,Ce,Ce),xo(l.roughness.data,le,De,De,De),xo(l.normal.data,le,(W*.5+.5)*255,(J*.5+.5)*255,(K*.5+.5)*255),xo(l.ao.data,le,q*255,q*255,q*255)}}return c.albedo.putImageData(l.albedo,0,0),c.roughness.putImageData(l.roughness,0,0),c.height.putImageData(l.height,0,0),c.normal.putImageData(l.normal,0,0),c.ao.putImageData(l.ao,0,0),{albedo:_o(o.albedo,Vt,e,t),roughness:_o(o.roughness,cn,e,t),height:_o(o.height,cn,e,t),normal:_o(o.normal,cn,e,t),ao:_o(o.ao,cn,e,t),source:"procedural"}}function $s(n,e,t,i=!1){let r=e.textureless?.declared===!0?null:TS(e,t)??wS(n,e,t),a=new Ja({color:r?16777215:_S(e),roughness:r?1:Yt(wt(e.roughness,["base"],.76)),metalness:vS(wt(e.metalness,["base"],0)),clearcoat:Yt(wt(e.clearcoat,["base","amount"],0)),clearcoatRoughness:Yt(wt(e.clearcoatRoughness,["base"],.25)),transmission:Yt(wt(e.transmission,["base","amount"],0)),ior:xm(wt(e.ior,["base","value"],1.5)),thickness:Math.max(0,wt(e.thickness,["base","amount"],0)),attenuationDistance:Math.max(.001,wt(e.attenuationDistance,["base","value"],1/0)),attenuationColor:new He(typeof e.attenuationColor=="string"?e.attenuationColor:"#ffffff"),sheen:Yt(wt(e.sheen,["base","amount"],0)),sheenColor:new He(typeof e.sheenColor=="string"?e.sheenColor:"#ffffff"),sheenRoughness:Yt(wt(e.sheenRoughness,["base"],1)),iridescence:Yt(wt(e.iridescence,["base","amount"],0)),iridescenceIOR:xm(wt(e.iridescenceIOR,["base","value"],1.3)),anisotropy:Yt(wt(e.anisotropy,["base","amount"],0)),anisotropyRotation:wt(e.anisotropy,["rotation"],0),specularIntensity:xS(wt(e.specularF0??e.f0??e.specularIntensity,["base","value"],1)),specularColor:new He(typeof e.specularColor=="string"?e.specularColor:"#ffffff"),emissive:new He(typeof e.emissive=="string"?e.emissive:"#000000"),emissiveIntensity:Math.max(0,wt(e.emissiveIntensity,["base"],1)),opacity:Yt(wt(e.opacity,["base"],1)),transparent:wt(e.transmission,["base","amount"],0)>0||wt(e.opacity,["base"],1)<1,alphaTest:Math.max(0,wt(e.alpha,["cutoff","alphaTest"],0)),wireframe:t.wireframe??!1,side:e.doubleSided===!0?Vn:Ui,flatShading:e.flatShading===!0});if(r){a.map=r.albedo,a.roughnessMap=r.roughness,a.normalMap=r.normal,a.normalScale.setScalar(Math.max(.05,wt(e.normal,["strength","amplitude"],.35))),a.aoMap=r.ao,a.aoMap.channel=0,a.aoMapIntensity=wt(e.ambientOcclusion,["cavityStrength","strength"],.35);let o=i||e.denseMesh===!0||e.geometryDensity==="dense"||e.topologyClass==="dense",c=Math.max(0,wt(e.bump,["amplitude","strength"],0)),l=o?Math.max(.05,c):c;l>0&&(a.bumpMap=r.height,a.bumpScale=l);let d=Math.max(0,wt(e.displacement,["amplitude","strength"],0)),u=o?Math.max(.005,d):d;u>0&&(a.displacementMap=r.height,a.displacementScale=u,a.displacementBias=-u*.5)}return a.envMapIntensity=wt(e,["envMapIntensity"],.8),a.userData.sculptMaterial=e,a.userData.proceduralMapsIndependent=!0,a.userData.pbrConstraints={albedoRange:[30,240],binaryMetalness:!0,f0Range:[.02,1],iorRange:[1,2.5]},a.userData.pbrTextureSource=r?.source??"flat-fallback",a.userData.referencePbr=e.referencePbr??null,a.userData.referenceMaterialId=e.referenceMaterialId??e.materialReference?.profileId??null,a.userData.materialEvidence=e.materialEvidence??null,a.userData.validationViews=e.materialReference?.validationViews??[],a.needsUpdate=!0,a}function bm(n,e){return Array.isArray(n)&&n.length===3&&n.every(t=>typeof t=="number")?new C(n[0],n[1],n[2]):new C(e[0],e[1],e[2])}function Sm(n,e){return typeof n=="number"&&Number.isFinite(n)?n:e}function Ft(n){if(!n||typeof n!="object")return null;let e=n,t=bm(e.localStart,[0,0,0]),s=bm(e.localEnd,[0,1,0]).clone().sub(t),r=s.length();if(r<=1e-4)return null;let a=s.clone().normalize(),o=new Un().setFromUnitVectors(new C(0,1,0),a),c=Math.max(.005,Sm(e.baseRadius,.06)),l=Math.max(.003,Sm(e.endRadius,c*.55));return{start:t,midpoint:s.multiplyScalar(.5),quaternion:o,length:r,baseRadius:c,endRadius:l}}function Mm(n={}){let e=new $e;e.name="Atlantic Salmon",e.userData.reconstructionEvidence={itemFamily:null,subtype:null,componentAdapter:null,route:null,exactnessTier:null,referenceCamera:{solved:!1,fovDegrees:40,aspect:1,orientation:{yaw:0,pitch:0,roll:0},positionHint:[0,0,3],note:"For likeness work, solve the reference camera (forge/stage1_intake/solve_camera_pose.py) so the review render aligns with the photo and the reference can be projected. Confirm by overlay review."},approximationNotes:[]},e.userData.materialPipeline={},e.userData.materialReferenceRegistry=null;let t={};t.skin=$s("skin",{id:"skin",name:"Wet salmon skin (vertex-painted countershade)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#ffffff",color:"#ffffff",albedo:{dominant:"#3A5851",secondary:["#4A665C","#617C6F","#2F4A41"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#3A5851","#4A665C","#617C6F","#2F4A41","#7C998D"],pattern:"reference-derived pixel palette",amplitude:.13,heightCorrelation:.42},roughness:{base:.69,variation:.107,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"dorsal-speckles",region:"dorsal-flank",kind:"spot-pattern",color:"#1d2622"},{id:"lateral-line",region:"mid-flank",kind:"line",color:"#6f817b"},{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#ADBAB8","#405B4F","#9AAFAA","#A3AFAF","#979C9A"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["salmon_ref_iso.png: scale pattern period is 1-2 px at 640x480 source resolution (below texel evidence threshold)","identity is the dorsal/ventral countershade boundary, carried by vertexPaint (vertex_region_gate)","extract_pbr_evidence confidence 0.86 recorded in material-evidence/skin-report.json (maps not used)"]}},n),t.fin=$s("fin",{id:"fin",name:"Fin membrane",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#575b4b",color:"#575b4b",albedo:{dominant:"#565C49",secondary:["#646A56","#484D3C","#36382E"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#565C49","#646A56","#484D3C","#36382E","#757C67"],pattern:"reference-derived pixel palette",amplitude:.098,heightCorrelation:.42},roughness:{base:.702,variation:.065,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#585A4C","#626855","#616653","#4A4D40","#393935"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-fin.png: fin rays ~1 px wide at source resolution; crop bleeds background at edges","extract_pbr_evidence confidence 0.847 recorded in material-evidence/fin-report.json (maps not used)"]}},n),t.eye=$s("eye",{id:"eye",name:"Eye (amber iris)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#6e7a6a",color:"#6e7a6a",albedo:{dominant:"#556758",secondary:["#2D3D31","#405244","#131712"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#556758","#2D3D31","#405244","#131712","#6D7C68"],pattern:"reference-derived pixel palette",amplitude:.176,heightCorrelation:.42},roughness:{base:.69,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#4C5F55","#596957","#4B5548","#4C544E","#4A5B51"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-eye.png: 28x20 px crop, iris reads as flat pale ring","extract_pbr_evidence confidence 0.86 recorded in material-evidence/eye-report.json (maps not used)"]}},n),t.pupil=$s("pupil",{id:"pupil",name:"Pupil",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#1c231a",color:"#1c231a",albedo:{dominant:"#0E120D",secondary:["#171E16","#2A3227","#5D6B56"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0E120D","#171E16","#2A3227","#5D6B56","#43503E"],pattern:"reference-derived pixel palette",amplitude:.161,heightCorrelation:.42},roughness:{base:.686,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#5F6D57","#525F4E","#21291F","#151914","#111210"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-pupil.png: 8x7 px flat dark disc","extract_pbr_evidence confidence 0.847 recorded in material-evidence/pupil-report.json (maps not used)"]}},n),t.mouth=$s("mouth",{id:"mouth",name:"Mouth slit",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#2b3733",color:"#2b3733",albedo:{dominant:"#14191A",secondary:["#546B63","#060C0C","#3B4F47"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#14191A","#546B63","#060C0C","#3B4F47","#293230"],pattern:"reference-derived pixel palette",amplitude:.169,heightCorrelation:.42},roughness:{base:.691,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#1D2726","#2C3832","#3A4C46","#272F2E","#404147"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-mouth.png: 1-2 px dark line","extract_pbr_evidence confidence 0.86 recorded in material-evidence/mouth-report.json (maps not used)"]}},n),t.louse=$s("louse",{id:"louse",name:"Sea louse carapace",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#726753",color:"#726753",albedo:{dominant:"#B1BAB5",secondary:["#989F99","#717872","#47453D"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#B1BAB5","#989F99","#717872","#47453D","#D4D5CE"],pattern:"reference-derived pixel palette",amplitude:.194,heightCorrelation:.42},roughness:{base:.697,variation:.055,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:.05,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"plastic",texturePalette:["#91A5A3","#ABB8B3","#B2B2AD","#A1A7A1","#B0B9B4"],proceduralTexture:"flat-clearcoat",clearcoat:{base:.2,variation:0},clearcoatRoughness:{base:.3,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.7,textureless:{declared:!0,evidence:["warm-pixel sample: lice are 3-6 px blobs, no internal detail","extract_pbr_evidence confidence 0.86 recorded in material-evidence/louse-report.json (maps not used)"]}},n),t.jaw=$s("jaw",{id:"jaw",name:"Lower jaw skin (pale)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#c3ccca",color:"#c3ccca",albedo:{dominant:"#0C0C0F",secondary:["#151418","#050508","#202A2A"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0C0C0F","#151418","#050508","#202A2A","#3E4F4F"],pattern:"reference-derived pixel palette",amplitude:.082,heightCorrelation:.42},roughness:{base:.68,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#212527","#3F4441","#646968","#646A69","#919997"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-jaw.png: flat pale region, no visible grain","extract_pbr_evidence confidence 0.838 recorded in material-evidence/jaw-report.json (maps not used)"]}},n);let i={root:e},s={},r={},a={},o={},c=Ft(null),l=new $e;l.name="Salmon body__pivot",l.scale.set(1,1,1),c?(l.position.copy(c.start),l.rotation.set(1.5707963267948966,0,0)):(l.position.set(0,0,0),l.rotation.set(1.5707963267948966,0,0)),l.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},l.userData.actionProfile={animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},(i.root??e).add(l),i.root=l;let d=c?new lt(c.endRadius,c.baseRadius,c.length,8,4):pS({points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28});c||d.scale(.55,1,1),uS(d,"#c3ccca",[{id:"dorsal-dark",kind:"axis-band",color:"#305049",softness:.04,axis:"z",min:-.2,max:-.035},{id:"flank-mid",kind:"axis-band",color:"#8fa39d",softness:.03,axis:"z",min:-.035,max:.02},{id:"head-teal",kind:"ellipsoid",color:"#4f6e66",softness:.04,center:[0,.38,-.01],radii:[.08,.12,.1]},{id:"lower-jaw-pale",kind:"ellipsoid",color:"#e6e8e2",softness:.015,center:[0,.44,.045],radii:[.04,.06,.03]}]);let u=new Te(d,t.skin??new Ye({color:8947848}));u.name="Salmon body",u.material=u.material.clone(),u.material.vertexColors=!0,u.material.color.setRGB(1,1,1),c&&(u.position.copy(c.midpoint),u.quaternion.copy(c.quaternion)),u.castShadow=n.castShadow??!0,u.receiveShadow=n.receiveShadow??!0,u.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},l.add(u),s.root=u,a.root={type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o.root??(o.root=[]),o.root.push(l);let h=Ft(null),f=new $e;f.name="Caudal fin__pivot",f.scale.set(1,1,1),h?(f.position.copy(h.start),f.rotation.set(-1.5708,-1.5708,0)):(f.position.set(.004,-.415,0),f.rotation.set(-1.5708,-1.5708,0)),f.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.userData.actionProfile={animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(f),i["caudal-fin"]=f;let g=h?new lt(h.endRadius,h.baseRadius,h.length,8,4):Ms({points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008});h||g.scale(1,1,1);let _=new Te(g,t.fin??new Ye({color:8947848}));_.name="Caudal fin",h&&(_.position.copy(h.midpoint),_.quaternion.copy(h.quaternion)),_.castShadow=n.castShadow??!0,_.receiveShadow=n.receiveShadow??!0,_.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.add(_),s["caudal-fin"]=_,a["caudal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["caudal-fin"]??(o["caudal-fin"]=[]),o["caudal-fin"].push(f);let m=Ft(null),p=new $e;p.name="Dorsal fin__pivot",p.scale.set(1,1,1),m?(p.position.copy(m.start),p.rotation.set(-1.5708,-1.5708,0)):(p.position.set(.003,-.2,-.105),p.rotation.set(-1.5708,-1.5708,0)),p.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(p),i["dorsal-fin"]=p;let x=m?new lt(m.endRadius,m.baseRadius,m.length,8,4):Ms({points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006});m||x.scale(1,1,1);let E=new Te(x,t.fin??new Ye({color:8947848}));E.name="Dorsal fin",m&&(E.position.copy(m.midpoint),E.quaternion.copy(m.quaternion)),E.castShadow=n.castShadow??!0,E.receiveShadow=n.receiveShadow??!0,E.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.add(E),s["dorsal-fin"]=E,a["dorsal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["dorsal-fin"]??(o["dorsal-fin"]=[]),o["dorsal-fin"].push(p);let S=Ft(null),w=new $e;w.name="Adipose fin__pivot",w.scale.set(1,1,1),S?(w.position.copy(S.start),w.rotation.set(-1.5708,-1.5708,0)):(w.position.set(.003,-.3,-.058),w.rotation.set(-1.5708,-1.5708,0)),w.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},w.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(w),i["adipose-fin"]=w;let T=S?new lt(S.endRadius,S.baseRadius,S.length,8,4):Ms({points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006});S||T.scale(1,1,1);let y=new Te(T,t.fin??new Ye({color:8947848}));y.name="Adipose fin",S&&(y.position.copy(S.midpoint),y.quaternion.copy(S.quaternion)),y.castShadow=n.castShadow??!0,y.receiveShadow=n.receiveShadow??!0,y.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},w.add(y),s["adipose-fin"]=y,a["adipose-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["adipose-fin"]??(o["adipose-fin"]=[]),o["adipose-fin"].push(w);let M=Ft(null),D=new $e;D.name="Anal fin__pivot",D.scale.set(1,1,1),M?(D.position.copy(M.start),D.rotation.set(-1.5708,-1.5708,0)):(D.position.set(.003,-.27,.06),D.rotation.set(-1.5708,-1.5708,0)),D.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},D.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(D),i["anal-fin"]=D;let A=M?new lt(M.endRadius,M.baseRadius,M.length,8,4):Ms({points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006});M||A.scale(1,1,1);let L=new Te(A,t.fin??new Ye({color:8947848}));L.name="Anal fin",M&&(L.position.copy(M.midpoint),L.quaternion.copy(M.quaternion)),L.castShadow=n.castShadow??!0,L.receiveShadow=n.receiveShadow??!0,L.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},D.add(L),s["anal-fin"]=L,a["anal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["anal-fin"]??(o["anal-fin"]=[]),o["anal-fin"].push(D);let U=Ft(null),H=new $e;H.name="Pectoral fin L__pivot",H.scale.set(1,1,1),U?(H.position.copy(U.start),H.rotation.set(-0,-1.4208,1.5708)):(H.position.set(.062,.19,.085),H.rotation.set(-0,-1.4208,1.5708)),H.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(H),i["pectoral-fin-l"]=H;let I=U?new lt(U.endRadius,U.baseRadius,U.length,8,4):Ms({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});U||I.scale(1,1,1);let B=new Te(I,t.fin??new Ye({color:8947848}));B.name="Pectoral fin L",U&&(B.position.copy(U.midpoint),B.quaternion.copy(U.quaternion)),B.castShadow=n.castShadow??!0,B.receiveShadow=n.receiveShadow??!0,B.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.add(B),s["pectoral-fin-l"]=B,a["pectoral-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-l"]??(o["pectoral-fin-l"]=[]),o["pectoral-fin-l"].push(H);let V=Ft(null),O=new $e;O.name="Pelvic fin L__pivot",O.scale.set(1,1,1),V?(O.position.copy(V.start),O.rotation.set(-0,-1.4808,1.5708)):(O.position.set(.0434,-.06,.1),O.rotation.set(-0,-1.4808,1.5708)),O.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},O.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(O),i["pelvic-fin-l"]=O;let se=V?new lt(V.endRadius,V.baseRadius,V.length,8,4):Ms({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});V||se.scale(1,1,1);let W=new Te(se,t.fin??new Ye({color:8947848}));W.name="Pelvic fin L",V&&(W.position.copy(V.midpoint),W.quaternion.copy(V.quaternion)),W.castShadow=n.castShadow??!0,W.receiveShadow=n.receiveShadow??!0,W.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},O.add(W),s["pelvic-fin-l"]=W,a["pelvic-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-l"]??(o["pelvic-fin-l"]=[]),o["pelvic-fin-l"].push(O);let J=Ft(null),K=new $e;K.name="Eye L__pivot",K.scale.set(1,1,1),J?(K.position.copy(J.start),K.rotation.set(0,0,0)):(K.position.set(.0446,.385,-.03),K.rotation.set(0,0,0)),K.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(K),i["eye-l"]=K;let Pe=J?new lt(J.endRadius,J.baseRadius,J.length,8,4):new Ct(.5,16,10);J||Pe.scale(.024,.042,.042);let ke=new Te(Pe,t.eye??new Ye({color:8947848}));ke.name="Eye L",J&&(ke.position.copy(J.midpoint),ke.quaternion.copy(J.quaternion)),ke.castShadow=n.castShadow??!0,ke.receiveShadow=n.receiveShadow??!0,ke.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.add(ke),s["eye-l"]=ke,a["eye-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-l"]??(o["eye-l"]=[]),o["eye-l"].push(K);let q=Ft(null),le=new $e;le.name="Pupil L__pivot",le.scale.set(1,1,1),q?(le.position.copy(q.start),le.rotation.set(0,0,0)):(le.position.set(.0536,.389,-.03),le.rotation.set(0,0,0)),le.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},le.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(le),i["pupil-l"]=le;let Ce=q?new lt(q.endRadius,q.baseRadius,q.length,8,4):new Ct(.5,16,10);q||Ce.scale(.012,.022,.022);let De=new Te(Ce,t.pupil??new Ye({color:8947848}));De.name="Pupil L",q&&(De.position.copy(q.midpoint),De.quaternion.copy(q.quaternion)),De.castShadow=n.castShadow??!0,De.receiveShadow=n.receiveShadow??!0,De.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},le.add(De),s["pupil-l"]=De,a["pupil-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-l"]??(o["pupil-l"]=[]),o["pupil-l"].push(le);let ye=Ft(null),Ne=new $e;Ne.name="Pectoral fin R__pivot",Ne.scale.set(1,1,1),ye?(Ne.position.copy(ye.start),Ne.rotation.set(-3.14159,-1.4208,-1.5708)):(Ne.position.set(-.062,.19,.085),Ne.rotation.set(-3.14159,-1.4208,-1.5708)),Ne.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},Ne.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(Ne),i["pectoral-fin-r"]=Ne;let Pt=ye?new lt(ye.endRadius,ye.baseRadius,ye.length,8,4):Ms({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});ye||Pt.scale(1,1,1);let Ve=new Te(Pt,t.fin??new Ye({color:8947848}));Ve.name="Pectoral fin R",ye&&(Ve.position.copy(ye.midpoint),Ve.quaternion.copy(ye.quaternion)),Ve.castShadow=n.castShadow??!0,Ve.receiveShadow=n.receiveShadow??!0,Ve.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},Ne.add(Ve),s["pectoral-fin-r"]=Ve,a["pectoral-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-r"]??(o["pectoral-fin-r"]=[]),o["pectoral-fin-r"].push(Ne);let Ke=Ft(null),Qe=new $e;Qe.name="Pelvic fin R__pivot",Qe.scale.set(1,1,1),Ke?(Qe.position.copy(Ke.start),Qe.rotation.set(-3.14159,-1.4808,-1.5708)):(Qe.position.set(-.0434,-.06,.1),Qe.rotation.set(-3.14159,-1.4808,-1.5708)),Qe.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},Qe.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(Qe),i["pelvic-fin-r"]=Qe;let te=Ke?new lt(Ke.endRadius,Ke.baseRadius,Ke.length,8,4):Ms({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});Ke||te.scale(1,1,1);let he=new Te(te,t.fin??new Ye({color:8947848}));he.name="Pelvic fin R",Ke&&(he.position.copy(Ke.midpoint),he.quaternion.copy(Ke.quaternion)),he.castShadow=n.castShadow??!0,he.receiveShadow=n.receiveShadow??!0,he.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},Qe.add(he),s["pelvic-fin-r"]=he,a["pelvic-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-r"]??(o["pelvic-fin-r"]=[]),o["pelvic-fin-r"].push(Qe);let ce=Ft(null),Me=new $e;Me.name="Eye R__pivot",Me.scale.set(1,1,1),ce?(Me.position.copy(ce.start),Me.rotation.set(0,0,0)):(Me.position.set(-.0446,.385,-.03),Me.rotation.set(0,0,0)),Me.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Me.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(Me),i["eye-r"]=Me;let _e=ce?new lt(ce.endRadius,ce.baseRadius,ce.length,8,4):new Ct(.5,16,10);ce||_e.scale(.024,.042,.042);let Ze=new Te(_e,t.eye??new Ye({color:8947848}));Ze.name="Eye R",ce&&(Ze.position.copy(ce.midpoint),Ze.quaternion.copy(ce.quaternion)),Ze.castShadow=n.castShadow??!0,Ze.receiveShadow=n.receiveShadow??!0,Ze.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Me.add(Ze),s["eye-r"]=Ze,a["eye-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-r"]??(o["eye-r"]=[]),o["eye-r"].push(Me);let Ie=Ft(null),et=new $e;et.name="Pupil R__pivot",et.scale.set(1,1,1),Ie?(et.position.copy(Ie.start),et.rotation.set(0,0,0)):(et.position.set(-.0536,.389,-.03),et.rotation.set(0,0,0)),et.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},et.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(et),i["pupil-r"]=et;let mt=Ie?new lt(Ie.endRadius,Ie.baseRadius,Ie.length,8,4):new Ct(.5,16,10);Ie||mt.scale(.012,.022,.022);let dt=new Te(mt,t.pupil??new Ye({color:8947848}));dt.name="Pupil R",Ie&&(dt.position.copy(Ie.midpoint),dt.quaternion.copy(Ie.quaternion)),dt.castShadow=n.castShadow??!0,dt.receiveShadow=n.receiveShadow??!0,dt.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},et.add(dt),s["pupil-r"]=dt,a["pupil-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-r"]??(o["pupil-r"]=[]),o["pupil-r"].push(et);let N=Ft(null),_t=new $e;_t.name="Lower jaw (pale, hooked)__pivot",_t.scale.set(1,1,1),N?(_t.position.copy(N.start),_t.rotation.set(.1,0,0)):(_t.position.set(0,.405,.042),_t.rotation.set(.1,0,0)),_t.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},_t.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},(i.root??e).add(_t),i["lower-jaw"]=_t;let ut=N?new lt(N.endRadius,N.baseRadius,N.length,8,4):new Ct(.5,16,10);N||ut.scale(.082,.17,.05);let gt=new Te(ut,t.jaw??new Ye({color:8947848}));gt.name="Lower jaw (pale, hooked)",N&&(gt.position.copy(N.midpoint),gt.quaternion.copy(N.quaternion)),gt.castShadow=n.castShadow??!0,gt.receiveShadow=n.receiveShadow??!0,gt.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},_t.add(gt),s["lower-jaw"]=gt,a["lower-jaw"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["lower-jaw"]??(o["lower-jaw"]=[]),o["lower-jaw"].push(_t);let bt=Ft({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),Fe=new $e;Fe.name="Mouth line L__pivot",Fe.scale.set(1,1,1),bt?(Fe.position.copy(bt.start),Fe.rotation.set(0,0,0)):(Fe.position.set(.0568,.35,.05),Fe.rotation.set(0,0,0)),Fe.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},Fe.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(Fe),i["mouth-line-l"]=Fe;let tt=bt?new lt(bt.endRadius,bt.baseRadius,bt.length,8,4):new lt(.5,.5,1,10,4);bt||tt.scale(1,1,1);let R=new Te(tt,t.mouth??new Ye({color:8947848}));R.name="Mouth line L",bt&&(R.position.copy(bt.midpoint),R.quaternion.copy(bt.quaternion)),R.castShadow=n.castShadow??!0,R.receiveShadow=n.receiveShadow??!0,R.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},Fe.add(R),s["mouth-line-l"]=R,a["mouth-line-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-l"]??(o["mouth-line-l"]=[]),o["mouth-line-l"].push(Fe);let k=Ft({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),ie=new $e;ie.name="Mouth line R__pivot",ie.scale.set(1,1,1),k?(ie.position.copy(k.start),ie.rotation.set(0,0,0)):(ie.position.set(-.0568,.35,.05),ie.rotation.set(0,0,0)),ie.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},ie.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(ie),i["mouth-line-r"]=ie;let ee=k?new lt(k.endRadius,k.baseRadius,k.length,8,4):new lt(.5,.5,1,10,4);k||ee.scale(1,1,1);let ue=new Te(ee,t.mouth??new Ye({color:8947848}));ue.name="Mouth line R",k&&(ue.position.copy(k.midpoint),ue.quaternion.copy(k.quaternion)),ue.castShadow=n.castShadow??!0,ue.receiveShadow=n.receiveShadow??!0,ue.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},ie.add(ue),s["mouth-line-r"]=ue,a["mouth-line-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-r"]??(o["mouth-line-r"]=[]),o["mouth-line-r"].push(ie);let fe=Ft(null),Y=new $e;Y.name="Sea louse 1__pivot",Y.scale.set(1,1,1),fe?(Y.position.copy(fe.start),Y.rotation.set(0,0,0)):(Y.position.set(.071,.08,-.06),Y.rotation.set(0,0,0)),Y.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Y),i["louse-01"]=Y;let j=fe?new lt(fe.endRadius,fe.baseRadius,fe.length,8,4):new Ct(.5,16,10);fe||j.scale(.008,.024,.015);let pe=new Te(j,t.louse??new Ye({color:8947848}));pe.name="Sea louse 1",fe&&(pe.position.copy(fe.midpoint),pe.quaternion.copy(fe.quaternion)),pe.castShadow=n.castShadow??!0,pe.receiveShadow=n.receiveShadow??!0,pe.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.add(pe),s["louse-01"]=pe,a["louse-01"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-01"]??(o["louse-01"]=[]),o["louse-01"].push(Y);let P=Ft(null),$=new $e;$.name="Sea louse 2__pivot",$.scale.set(1,1,1),P?($.position.copy(P.start),$.rotation.set(0,0,0)):($.position.set(.0708,-.05,-.03),$.rotation.set(0,0,0)),$.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},$.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add($),i["louse-02"]=$;let Z=P?new lt(P.endRadius,P.baseRadius,P.length,8,4):new Ct(.5,16,10);P||Z.scale(.008,.024,.015);let me=new Te(Z,t.louse??new Ye({color:8947848}));me.name="Sea louse 2",P&&(me.position.copy(P.midpoint),me.quaternion.copy(P.quaternion)),me.castShadow=n.castShadow??!0,me.receiveShadow=n.receiveShadow??!0,me.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},$.add(me),s["louse-02"]=me,a["louse-02"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-02"]??(o["louse-02"]=[]),o["louse-02"].push($);let ae=Ft(null),oe=new $e;oe.name="Sea louse 3__pivot",oe.scale.set(1,1,1),ae?(oe.position.copy(ae.start),oe.rotation.set(0,0,0)):(oe.position.set(.0771,.02,.02),oe.rotation.set(0,0,0)),oe.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},oe.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(oe),i["louse-03"]=oe;let We=ae?new lt(ae.endRadius,ae.baseRadius,ae.length,8,4):new Ct(.5,16,10);ae||We.scale(.008,.024,.015);let it=new Te(We,t.louse??new Ye({color:8947848}));it.name="Sea louse 3",ae&&(it.position.copy(ae.midpoint),it.quaternion.copy(ae.quaternion)),it.castShadow=n.castShadow??!0,it.receiveShadow=n.receiveShadow??!0,it.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},oe.add(it),s["louse-03"]=it,a["louse-03"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-03"]??(o["louse-03"]=[]),o["louse-03"].push(oe);let re=Ft(null),Le=new $e;Le.name="Sea louse 4__pivot",Le.scale.set(1,1,1),re?(Le.position.copy(re.start),Le.rotation.set(0,0,0)):(Le.position.set(.0674,-.12,-.01),Le.rotation.set(0,0,0)),Le.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Le.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Le),i["louse-04"]=Le;let at=re?new lt(re.endRadius,re.baseRadius,re.length,8,4):new Ct(.5,16,10);re||at.scale(.008,.024,.015);let ve=new Te(at,t.louse??new Ye({color:8947848}));ve.name="Sea louse 4",re&&(ve.position.copy(re.midpoint),ve.quaternion.copy(re.quaternion)),ve.castShadow=n.castShadow??!0,ve.receiveShadow=n.receiveShadow??!0,ve.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Le.add(ve),s["louse-04"]=ve,a["louse-04"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-04"]??(o["louse-04"]=[]),o["louse-04"].push(Le);let ht=Ft(null),Et=new $e;Et.name="Sea louse 5__pivot",Et.scale.set(1,1,1),ht?(Et.position.copy(ht.start),Et.rotation.set(0,0,0)):(Et.position.set(.0713,.2,-.05),Et.rotation.set(0,0,0)),Et.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Et.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Et),i["louse-05"]=Et;let di=ht?new lt(ht.endRadius,ht.baseRadius,ht.length,8,4):new Ct(.5,16,10);ht||di.scale(.008,.024,.015);let ui=new Te(di,t.louse??new Ye({color:8947848}));ui.name="Sea louse 5",ht&&(ui.position.copy(ht.midpoint),ui.quaternion.copy(ht.quaternion)),ui.castShadow=n.castShadow??!0,ui.receiveShadow=n.receiveShadow??!0,ui.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Et.add(ui),s["louse-05"]=ui,a["louse-05"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-05"]??(o["louse-05"]=[]),o["louse-05"].push(Et);let Bn=Ft(null),Hn=new $e;Hn.name="Sea louse 6__pivot",Hn.scale.set(1,1,1),Bn?(Hn.position.copy(Bn.start),Hn.rotation.set(0,0,0)):(Hn.position.set(.0735,.1,.05),Hn.rotation.set(0,0,0)),Hn.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Hn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Hn),i["louse-06"]=Hn;let da=Bn?new lt(Bn.endRadius,Bn.baseRadius,Bn.length,8,4):new Ct(.5,16,10);Bn||da.scale(.008,.024,.015);let hi=new Te(da,t.louse??new Ye({color:8947848}));hi.name="Sea louse 6",Bn&&(hi.position.copy(Bn.midpoint),hi.quaternion.copy(Bn.quaternion)),hi.castShadow=n.castShadow??!0,hi.receiveShadow=n.receiveShadow??!0,hi.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Hn.add(hi),s["louse-06"]=hi,a["louse-06"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-06"]??(o["louse-06"]=[]),o["louse-06"].push(Hn);let tn=Ft(null),yn=new $e;yn.name="Sea louse 7__pivot",yn.scale.set(1,1,1),tn?(yn.position.copy(tn.start),yn.rotation.set(0,0,0)):(yn.position.set(-.064,-.02,-.07),yn.rotation.set(0,0,0)),yn.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},yn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(yn),i["louse-07"]=yn;let ua=tn?new lt(tn.endRadius,tn.baseRadius,tn.length,8,4):new Ct(.5,16,10);tn||ua.scale(.008,.024,.015);let fi=new Te(ua,t.louse??new Ye({color:8947848}));fi.name="Sea louse 7",tn&&(fi.position.copy(tn.midpoint),fi.quaternion.copy(tn.quaternion)),fi.castShadow=n.castShadow??!0,fi.receiveShadow=n.receiveShadow??!0,fi.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},yn.add(fi),s["louse-07"]=fi,a["louse-07"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-07"]??(o["louse-07"]=[]),o["louse-07"].push(yn);let An=Ft(null),Cn=new $e;Cn.name="Sea louse 8__pivot",Cn.scale.set(1,1,1),An?(Cn.position.copy(An.start),Cn.rotation.set(0,0,0)):(Cn.position.set(-.0788,.12,-0),Cn.rotation.set(0,0,0)),Cn.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Cn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Cn),i["louse-08"]=Cn;let ha=An?new lt(An.endRadius,An.baseRadius,An.length,8,4):new Ct(.5,16,10);An||ha.scale(.008,.024,.015);let zn=new Te(ha,t.louse??new Ye({color:8947848}));zn.name="Sea louse 8",An&&(zn.position.copy(An.midpoint),zn.quaternion.copy(An.quaternion)),zn.castShadow=n.castShadow??!0,zn.receiveShadow=n.receiveShadow??!0,zn.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Cn.add(zn),s["louse-08"]=zn,a["louse-08"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-08"]??(o["louse-08"]=[]),o["louse-08"].push(Cn);let ei=Ft(null),Pn=new $e;Pn.name="Sea louse 9__pivot",Pn.scale.set(1,1,1),ei?(Pn.position.copy(ei.start),Pn.rotation.set(0,0,0)):(Pn.position.set(-.0601,-.15,-.04),Pn.rotation.set(0,0,0)),Pn.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Pn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Pn),i["louse-09"]=Pn;let fa=ei?new lt(ei.endRadius,ei.baseRadius,ei.length,8,4):new Ct(.5,16,10);ei||fa.scale(.008,.024,.015);let Ai=new Te(fa,t.louse??new Ye({color:8947848}));Ai.name="Sea louse 9",ei&&(Ai.position.copy(ei.midpoint),Ai.quaternion.copy(ei.quaternion)),Ai.castShadow=n.castShadow??!0,Ai.receiveShadow=n.receiveShadow??!0,Ai.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Pn.add(Ai),s["louse-09"]=Ai,a["louse-09"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-09"]??(o["louse-09"]=[]),o["louse-09"].push(Pn);let ti=Ft(null),Gn=new $e;Gn.name="Sea louse 10__pivot",Gn.scale.set(1,1,1),ti?(Gn.position.copy(ti.start),Gn.rotation.set(0,0,0)):(Gn.position.set(-.0713,.27,-.02),Gn.rotation.set(0,0,0)),Gn.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Gn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Gn),i["louse-10"]=Gn;let pa=ti?new lt(ti.endRadius,ti.baseRadius,ti.length,8,4):new Ct(.5,16,10);ti||pa.scale(.008,.024,.015);let b=new Te(pa,t.louse??new Ye({color:8947848}));return b.name="Sea louse 10",ti&&(b.position.copy(ti.midpoint),b.quaternion.copy(ti.quaternion)),b.castShadow=n.castShadow??!0,b.receiveShadow=n.receiveShadow??!0,b.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Gn.add(b),s["louse-10"]=b,a["louse-10"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-10"]??(o["louse-10"]=[]),o["louse-10"].push(Gn),e.userData.sculptRuntime={nodes:i,meshes:s,sockets:r,colliders:a,destructionGroups:o},e.userData.lookDevTargets={qualityPriority:"reference-fidelity",materialPass:{albedoPaletteRequired:!0,roughnessVariationRequired:!0,normalOrBumpRequired:!0,localOverridesRequired:!0,minimumTextureResolution:1024,preferredTextureResolution:2048,independentMapChannels:["albedo","roughness","height","normal","ambient-occlusion"],requiredSurfaceFrequencyBands:["macro","meso","micro"],geometryReliefRequiredWhenSilhouetteAffected:!0,referencePbrExtraction:{requiredWhenSourceImagePresent:!0,targetThreshold:.7,stopOnLowConfidence:!0,script:"forge/stage1_intake/extract_pbr_evidence.py",acceptedLimitation:"single-image extraction is reference-derived inference, not exact photogrammetry"},mustAvoid:["single flat albedo per material","uniform roughness","albedo texture reused as roughness/height/normal/AO","single-frequency random noise","plastic-looking smooth bark, stone, cloth, foliage, or aged material","local color/detail described only in prose without material masks","claiming exact PBR recovery when confidence is below the target threshold"]},lightingPass:{requiredTerms:["key light","fill light","rim or environment light","exposure","tone mapping","background","contact shadow"],mustAvoid:["ambient-only lighting","flat value range","missing contact shadow","reference lighting copied without separating material readability"]},screenshotReview:["Compare albedo palette and local color zones.","Compare roughness/normal/bump response under light.","Compare cavity dirt, edge wear, stains, moss, scratches, or other local masks.","Compare key/fill/rim structure, exposure, tone mapping, background, and contact shadows.","Capture a neutral-light render to verify material readability without reference lighting.","Capture a grazing-light close-up to expose flat normals, uniform roughness, tiling, and plastic highlights.","Capture a reference-matched render from the same camera framing as the source."]},e.userData.actionReadiness={note:"Use root.userData.sculptRuntime.nodes for transforms, sockets for attachments, colliders for physics proxies, and destructionGroups for breakable sets."},e}function Em(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,n),s.addColorStop(.45,e),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new kn(t)}function Tm(){let n=new $e;n.name="laser-robot";let e=new Ye({color:1382427,metalness:.35,roughness:.55}),t=new Ye({color:3817800,metalness:.5,roughness:.4}),i=new Ye({color:5989484,metalness:.7,roughness:.3}),s=.2,r=.9,a=new _i(new si({map:Em("rgba(90,170,255,.85)","rgba(40,110,255,.35)"),blending:Wn,transparent:!0,depthWrite:!1,opacity:.55}));a.scale.set(.95,1.85,1),a.position.z=-.25,a.name="halo",n.add(a),n.add(new Te(new ms(s,r,8,24),e));for(let p of[-1,1]){let x=new Te(new ln(.035,r+.1,.07),t);x.position.set(p*(s-.004),0,.03),n.add(x)}let o=new Te(new ln(.012,r*.95,.01),t);o.position.set(0,-.08,s-.002),n.add(o);let c=new Te(new lt(.05,.065,.1,16),i);c.position.y=r/2+s+.03,n.add(c);let l=new Te(new lt(.009,.009,12,6),new Ye({color:657930}));l.position.y=r/2+s+6,n.add(l);let d=new $e;d.name="leds";let u=new on({color:14676479});for(let p=0;p<3;p++)for(let x of[-1,1]){let E=new Te(new Ct(.026,12,8),u);E.position.set(x*.048,.42-p*.085,s-.01),d.add(E)}n.add(d);let h=new Te(new gs(.058,.014,10,24),i);h.position.set(0,.07,s-.005),n.add(h);let f=new Te(new Ct(.042,16,12),new on({color:2779964}));f.position.set(0,.07,s-.012),f.name="lens",n.add(f);let g=new _i(new si({map:Em("rgba(220,255,230,1)","rgba(70,255,120,.6)"),blending:Wn,transparent:!0,depthWrite:!1,opacity:0}));g.scale.setScalar(.26),g.position.set(0,.07,s+.03),g.name="lensGlow",n.add(g);let _=new Te(new gs(.07,.016,10,24),i);_.position.set(0,-.3,s-.005),n.add(_);let m=new Te(new zs(.06,20),new Ye({color:660504,roughness:.1,metalness:.2}));return m.position.set(0,-.3,s-.012),n.add(m),n}var RS=7,mh=3,wm=3.2,Nm=1,AS=34,ta=2.6,Ts=-2.8,Dt=n=>document.getElementById(n),wn=Dt("scene"),ri={score:Dt("score"),wave:Dt("wave"),bar:Dt("liceBar"),level:Dt("liceLevel"),start:Dt("start"),over:Dt("over"),overScore:Dt("overScore"),overWhy:Dt("overWhy"),welfare:Dt("welfare")},na=new Zr({canvas:wn,antialias:!0,powerPreference:"high-performance"});na.setPixelRatio(Math.min(window.devicePixelRatio||1,2));na.toneMapping=bs;na.toneMappingExposure=1.05;na.outputColorSpace=Vt;var Xt=new Bs,Fm=new He("#0d4a57");Xt.background=Fm;Xt.fog=new La(Fm,.085);var kt=new pn(52,1,.05,60);kt.position.set(0,0,6.2);kt.lookAt(0,0,0);var gh=new C(0,0,6.2),yh=new C(0,0,0),En={pos:gh.clone(),look:yh.clone(),tPos:gh.clone(),tLook:yh.clone(),ease:2.2,shake:0};Xt.add(new _s(10479342,666163,1.5));var Um=new Fi(14285823,2);Um.position.set(-2,8,4);Xt.add(Um);var _h=new Fi(16777215,.55);_h.position.copy(kt.position);Xt.add(_h);function CS(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="rgba(190,230,230,0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(0,64),e.lineTo(64,0),e.lineTo(128,64),e.lineTo(64,128),e.closePath(),e.stroke();let t=new kn(n);return t.wrapS=t.wrapT=Zn,t.repeat.set(26,8),t.colorSpace=Vt,t}var km=new Te(new lt(11,11,14,48,1,!0),new on({map:CS(),transparent:!0,side:mn,depthWrite:!1,fog:!0}));km.position.set(0,0,-2);Xt.add(km);function PS(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(220,255,255,0.55)"),t.addColorStop(1,"rgba(220,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,256);let i=e.createLinearGradient(0,0,64,0);return i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.5,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=i,e.fillRect(0,0,64,256),new kn(n)}var IS=PS(),Om=[];for(let n=0;n<6;n++){let e=new Te(new Di(1.2+Math.random(),9),new on({map:IS,transparent:!0,blending:Wn,depthWrite:!1,opacity:.25,fog:!1}));e.position.set(-5+n*2+Math.random(),2.5,-4-Math.random()*3),e.rotation.z=-.25+Math.random()*.1,e.userData.phase=Math.random()*10,Om.push(e),Xt.add(e)}var bh=500,Sh=new Kt,Jc=new Float32Array(bh*3);for(let n=0;n<bh;n++)Jc[n*3]=(Math.random()-.5)*16,Jc[n*3+1]=(Math.random()-.5)*10,Jc[n*3+2]=-9+Math.random()*13;Sh.setAttribute("position",new Nn(Jc,3));var LS=new ka(Sh,new Ur({color:13627376,size:.03,transparent:!0,opacity:.6,depthWrite:!1}));Xt.add(LS);var jt=Tm(),ns=1,is=1.1;jt.position.set(ns,0,is);jt.scale.setScalar(.85);Xt.add(jt);var ai=jt.getObjectByName("lens"),DS=jt.getObjectByName("lensGlow"),Bm=jt.getObjectByName("leds"),uh=Bm.children.map(n=>{let e=n.material.clone();return n.material=e,e}),Rm=new He(14676479),NS=new He(2901074),FS=new He(8380671),Mo=0,Mh=new Te(new Di(40,Nm*2),new on({color:4652922,transparent:!0,opacity:.035,depthWrite:!1,blending:Wn}));Mh.position.set(-1.5,0,-1.5);Xt.add(Mh);var Eh=Mm({}),US=Eh.userData.sculptRuntime,kS=Object.keys(US.nodes).filter(n=>n.startsWith("louse-")).sort(),Hm=new Ye({color:16747050,emissive:5905920,roughness:.55});function Yc(n,e){let t=null;return n.traverse(i=>{!t&&i.name===e&&(t=i)}),t}var Tn=[];function OS(n){let e=Eh.clone(!0);e.scale.setScalar(1.75);let t=new $e;t.add(e),Xt.add(t);let i=[];for(let r of kS){let a=Yc(e,`Sea louse ${Number(r.split("-")[1])}__pivot`);if(!a)continue;let o=a.children.find(c=>c.isMesh);o&&(o.material=Hm,o.scale.multiplyScalar(2.3),a.visible=!1,i.push({mesh:o,node:a,on:!1,pop:0,side:Math.sign(a.position.x)||1,baseZ:o.rotation.z,seed:Math.random()*10}))}let s={root:t,model:e,tail:Yc(e,"Caudal fin__pivot"),pects:[Yc(e,"Pectoral fin L__pivot"),Yc(e,"Pectoral fin R__pivot")].filter(Boolean),lice:i,dir:n%2?1:-1,speed:.6+Math.random()*.5,y:0,z:0,phase:Math.random()*10,scorch:0};return id(s,!0),s}function id(n,e){n.y=Ts+.4+Math.random()*(ta-Ts-.8),n.z=-2.4+Math.random()*2.2,n.speed=(.55+Math.random()*.55)*VS();let t=Kr(n.z)+1.2,i=e?(Math.random()*2-1)*t:-n.dir*t;n.root.position.set(i,n.y,n.z),n.root.rotation.set(0,n.dir>0?Math.PI/2:-Math.PI/2,0)}function Kr(n){let e=kt.position.z-n;return 2*Math.tan(Ht.degToRad(kt.fov/2))*e*kt.aspect/2}function js(n){return n.dir>0?-1:1}var jc=new on({color:6160268,transparent:!0,opacity:0,blending:Wn,depthWrite:!1}),wi=new Te(new lt(.045,.045,1,10,1,!0),jc),xh=new on({color:15400943,transparent:!0,opacity:0,blending:Wn,depthWrite:!1});wi.add(new Te(new lt(.014,.014,1,6,1,!0),xh));Xt.add(wi);var zm=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(120,255,160,0.8)"),t.addColorStop(1,"rgba(0,255,90,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new kn(n)})(),Ao=new _i(new si({map:zm,blending:Wn,depthWrite:!1,transparent:!0,opacity:0}));Ao.scale.setScalar(.9);Xt.add(Ao);var BS=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");return e.strokeStyle="rgba(170,255,200,1)",e.lineWidth=7,e.shadowColor="rgba(90,255,140,1)",e.shadowBlur=12,e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.stroke(),new kn(n)})(),Kc=[];function Zc(n,e=.9,t=16777215){let i=new _i(new si({map:BS,color:t,blending:Wn,transparent:!0,depthWrite:!1}));i.position.copy(n),Xt.add(i),Kc.push({s:i,life:.38,max:.38,size:e})}var wo=new _i(new si({map:zm,blending:Wn,depthWrite:!1,transparent:!0,opacity:0}));wo.scale.setScalar(.35);Xt.add(wo);var Th=new C,wh=new C,HS=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let e=n.getContext("2d");return e.strokeStyle="rgba(220,255,255,.9)",e.lineWidth=2,e.beginPath(),e.arc(16,16,12,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,.8)",e.beginPath(),e.arc(12,11,3,0,Math.PI*2),e.fill(),new kn(n)})(),Ro=[];function Am(n,e=.05){if(Ro.length>70)return;let t=new _i(new si({map:HS,transparent:!0,depthWrite:!1,opacity:.8}));t.position.copy(n).add(new C((Math.random()-.5)*.1,0,(Math.random()-.5)*.1)),t.scale.setScalar(e*(.6+Math.random()*.8)),Xt.add(t),Ro.push({s:t,life:2+Math.random(),vy:.45+Math.random()*.35,seed:Math.random()*10})}var Qc=[];function Ti(n,e,t="#b8ffcf",i=20){Qc.push({text:n,at:e.clone(),born:performance.now()/1e3,t:0,color:t,size:i})}var ed=[],zS=new Ct(.025,6,4),GS=new on({color:16765562}),td=[];function hh(n,e=16765562,t=10){for(let i=0;i<t;i++){let s=new Te(zS,e===16765562?GS:new on({color:e}));s.position.copy(n),Xt.add(s),ed.push({p:s,v:new C((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2),life:.5+Math.random()*.3})}}var Kn=null;function Hi(n,e,t,i="sine",s=.12){if(!Kn)return;let r=Kn.createOscillator(),a=Kn.createGain();r.type=i,r.frequency.setValueAtTime(n,Kn.currentTime),r.frequency.exponentialRampToValueAtTime(e,Kn.currentTime+t),a.gain.setValueAtTime(s,Kn.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,Kn.currentTime+t),r.connect(a).connect(Kn.destination),r.start(),r.stop(Kn.currentTime+t)}var Co=n=>{try{navigator.vibrate?.(n)}catch{}},ne={running:!1,score:0,best:Number(localStorage.getItem("penPatrolBest")||0),wave:1,elapsed:0,spawnTimer:0,robotTargetY:0,pending:null,beamT:0,welfare:100,combo:0,mode:"arcade",paused:!1},ze={progress:0,resting:!0,target:null,trigger:"tap",holdS:0,armed:!0,lockT:0,markP:.93,markAt:0,lastShot:0,shots:0,hits:0};function VS(){return 1+(ne.wave-1)*.12}function WS(){return Math.max(.45,2.1-(ne.wave-1)*.22)}function Rh(){let n=0;for(let e of Tn)for(let t of e.lice)t.on&&n++;return n}function Ah(){let n=[...Tn].sort(()=>Math.random()-.5);for(let e of n){let t=js(e),i=e.lice.filter(r=>!r.on&&(r.side===t||Math.random()<.25));if(!i.length)continue;let s=i[Math.random()*i.length|0];s.on=!0,s.pop=0,s.node.visible=!0;return}}function ws(){ri.score.textContent=String(ne.score),ri.wave.textContent=String(ne.wave);let n=Rh()/Tn.length,e=Math.min(1,n/mh);ri.bar.style.width=`${(e*100).toFixed(1)}%`,ri.bar.style.background=e<.5?"#46ff7a":e<.8?"#ffd23f":"#ff5a3c",ri.level.textContent=n.toFixed(2),ri.welfare.textContent=`${Math.round(ne.welfare)}%`,ri.welfare.parentElement.hidden=ne.welfare>=100,sd(),XS.style.setProperty("--d",ne.running&&ne.mode==="arcade"?String(Math.max(0,(e-.6)/.4)):"0")}function sd(){let n=document.body.classList;n.toggle("playing",ne.running&&ne.mode==="arcade"&&!ne.paused),n.toggle("paused",ne.running&&ne.paused)}var XS=Dt("danger"),Eo=Dt("banner");function Ch(n,e=""){Eo.querySelector("b").textContent=n,Eo.querySelector("span").textContent=e,Eo.classList.remove("go"),Eo.offsetWidth,Eo.classList.add("go")}var Qr=new de,Ot=new C;function jr(n){return n.getWorldPosition(Ot),Ot.project(kt),{x:(Ot.x*.5+.5)*wn.clientWidth,y:(-Ot.y*.5+.5)*wn.clientHeight,behind:Ot.z>1}}var Js=new no;function Gm(n,e){if(ne.running&&ne.mode==="therapy"){Lh();return}if(!ne.running||ne.mode!=="arcade")return;let t=wn.getBoundingClientRect(),i=n-t.left,s=e-t.top,r=null;for(let l of Tn){let d=js(l);for(let u of l.lice){if(!u.on||u.side!==d)continue;let h=jr(u.mesh);if(h.behind)continue;let f=Math.hypot(h.x-i,h.y-s);f<AS&&(!r||f<r.d)&&(r={f:l,l:u,d:f})}}if(r){r.l.mesh.getWorldPosition(Ot),Cm({fish:r.f,louse:r.l,point:Ot.clone()});return}Qr.set(i/t.width*2-1,-(s/t.height)*2+1),Js.setFromCamera(Qr,kt);let a=Js.intersectObjects(Tn.map(l=>l.root),!0);if(a.length){let l=Tn.find(d=>{let u=a[0].object;for(;u;){if(u===d.root)return!0;u=u.parent}return!1});Cm({fish:l,louse:null,point:a[0].point.clone(),local:l.root.worldToLocal(a[0].point.clone())});return}let o=new Dn(new C(0,0,1),-is),c=new C;Js.ray.intersectPlane(o,c),ne.robotTargetY=Ht.clamp(c.y,Ts,ta)}function Cm(n){ne.pending=n,ne.robotTargetY=Ht.clamp(n.point.y,Ts,ta),Hi(520,600,.05,"triangle",.05)}function Ph(n){let e=new C;ai.getWorldPosition(e);let t=n.louse?n.louse.mesh.getWorldPosition(new C):n.local?n.fish.root.localToWorld(n.local.clone()):n.point,i=e.distanceTo(t);if(wi.scale.set(1,i,1),wi.position.copy(e).add(t).multiplyScalar(.5),wi.quaternion.setFromUnitVectors(new C(0,1,0),t.clone().sub(e).normalize()),ne.beamT=.3,Ao.position.copy(t),Th.copy(e),wh.copy(t),Zc(e,.35,10354619),n.louse&&n.louse.on){n.louse.on=!1,n.louse.node.visible=!1;let s=new Te(n.louse.mesh.geometry,Hm);n.louse.mesh.getWorldQuaternion(s.quaternion),n.louse.mesh.getWorldScale(s.scale),s.position.copy(t),Xt.add(s),td.push({o:s,v:new C((Math.random()-.5)*.4,.3,.6),life:1.2}),hh(t),Zc(t,.9),ne.combo++;let r=10*Math.min(5,ne.combo);if(ne.score+=r,Ti(ne.combo>1?`+${r} \xD7${Math.min(5,ne.combo)}`:`+${r}`,t,"#b8ffcf",ne.combo>1?24:20),document.body.classList.remove("show-hint"),n.fish.lice.every(a=>!a.on)){let a=n.fish.root.position.clone().add(new C(0,.35,.3));Ti("CLEAN \u2713",a,"#7dffb0",18),hh(n.fish.root.position,8257456,14),Zc(n.fish.root.position,1.8,8257456)}Hi(1800,240,.18,"sawtooth",.07),Co(18)}else ne.combo=0,ne.welfare=Math.max(0,ne.welfare-12),n.fish.scorch=1,hh(t,16734780,6),Zc(t,.7,16738890),En.shake=.12,Ti("\u221212% welfare",t,"#ff8f78",16),Hi(180,90,.25,"square",.08),Co([40,40,40]),ne.welfare<=0&&Ih("Fish welfare reached 0%. A laser that hurts the salmon is worse than the lice.");ws()}var Po=!1,vh={x:0,y:0,t:0};wn.addEventListener("pointerdown",n=>{wn.setPointerCapture(n.pointerId),Po=!1,vh={x:n.clientX,y:n.clientY,t:performance.now()}});wn.addEventListener("pointermove",n=>{if(!(!(n.buttons&1)&&n.pointerType==="mouse")&&(Math.hypot(n.clientX-vh.x,n.clientY-vh.y)>14&&(Po=!0),Po&&ne.running&&ne.mode==="arcade")){let e=wn.getBoundingClientRect();Qr.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Js.setFromCamera(Qr,kt);let t=new C;Js.ray.intersectPlane(new Dn(new C(0,0,1),-is),t),ne.robotTargetY=Ht.clamp(t.y,Ts,ta),ne.pending=null}});wn.addEventListener("pointerup",n=>{Po||Gm(n.clientX,n.clientY),Po=!1});function rd(n="arcade"){if(!Kn)try{Kn=new(window.AudioContext||window.webkitAudioContext)}catch{Kn=null}if(Kn?.resume(),Object.assign(ne,{running:!0,paused:!1,score:0,wave:1,elapsed:0,spawnTimer:.6,pending:null,welfare:100,combo:0,robotTargetY:0,mode:n}),document.body.classList.toggle("show-hint",n==="arcade"),Dt("pause").classList.add("hidden"),ze.target=null,ze.progress=0,Object.assign(ze,{armed:!0,lockT:0,shots:0,hits:0,lastShot:0}),n==="therapy")for(let e of Tn)qm(e),e.hold=void 0;document.body.classList.toggle("therapy",n==="therapy");for(let e of Tn){for(let t of e.lice)t.on=!1,t.node.visible=!1;id(e,!0)}for(let e=0;e<3;e++)Ah();ri.start.classList.add("hidden"),ri.over.classList.add("hidden"),ws(),Ch(n==="therapy"?"Therapy":"Wave 1",n==="therapy"?ze.trigger==="auto"?"Aim with your leg \xB7 hold to fire":"Aim with your leg \xB7 tap to fire":"Tap the orange lice")}function Ih(n){if(!ne.running)return;ne.running=!1,ne.paused=!1,Dt("pause").classList.add("hidden"),document.body.classList.remove("show-hint");let e=ne.score>ne.best;e&&(ne.best=ne.score,localStorage.setItem("penPatrolBest",String(ne.best))),ri.overScore.textContent=String(ne.score),Dt("overBestBox").textContent=e?"New best":ne.best>0?`Best ${ne.best}`:"",Wm(),ri.overWhy.textContent=n,Dt("overTrace").textContent="",Dt("overTitle").textContent="Round over",Dt("overScoreLabel").textContent="Score",ri.over.classList.remove("hidden"),ws(),Hi(400,80,.6,"triangle",.1),Co([80,60,160])}Dt("play").addEventListener("click",()=>rd("arcade"));Dt("again").addEventListener("click",()=>rd("arcade"));function Vm(){!ne.running||ne.mode!=="arcade"||ne.paused||(ne.paused=!0,ne.pending=null,Dt("pause").classList.remove("hidden"),sd())}function qS(){ne.paused&&(ne.paused=!1,Dt("pause").classList.add("hidden"),sd())}Dt("pauseBtn").addEventListener("click",Vm);Dt("resume").addEventListener("click",qS);Dt("quit").addEventListener("click",()=>{ne.paused=!1,Ih("You ended the round.")});document.addEventListener("visibilitychange",()=>{document.hidden&&(nd=0,Vm())});function Wm(){let n=Dt("startBest");n.hidden=ne.best<=0,n.textContent=`Best ${ne.best}`}Wm();var YS=.09;function Xm(){let n=wn.clientHeight||1,e=wn.clientWidth||1,t=r=>{Qr.set((e-80)/e*2-1,-(r/n)*2+1),Js.setFromCamera(Qr,kt);let a=new C;return Js.ray.intersectPlane(new Dn(new C(0,0,1),-is),a),a.y},i=Math.min(ta-.5,t(n*.2));return[Math.max(Ts+.5,t(n-230)),i]}var ea=n=>{let[e,t]=Xm();return e+(t-e)*n},Io=n=>{let[e,t]=Xm();return(n-e)/(t-e)};function qm(n){for(let e of n.lice)e.on=!1,e.node.visible=!1}function Pm(){let n=ze.target?.fish;n&&(n.hold=void 0,n.dir=-1);let e=Tn.filter(l=>l!==n),t=e[Math.random()*e.length|0];qm(t),t.dir=1;let i=js(t),s=t.lice.filter(l=>l.side===i),r=s[Math.random()*s.length|0];r.on=!0,r.pop=0,r.node.visible=!0,ze.markP=.92+Math.random()*.08,t.root.updateMatrixWorld(!0);let a=r.mesh.getWorldPosition(Ot).y-t.root.position.y,o=-.3-Math.random()*.5,c=ns-Math.min(3.6,Kr(o)*(.75+Math.random()*.25));t.hold=new C(c,ea(ze.markP)-a,o),t.z=t.hold.z,t.root.position.set(c-Kr(t.hold.z)-1.5,t.hold.y,t.hold.z),t.y=t.hold.y,ze.target={fish:t,louse:r},ze.lockT=0,ze.markAt=performance.now()/1e3}function Ks(){let n=ze.target;if(!n||!n.louse.on||ze.resting||!ze.armed)return!1;let e=n.louse.mesh.getWorldPosition(Ot).y;return Math.abs(Io(e)-Io(ai.getWorldPosition(Ym).y))<YS}var Ym=new C;function ZS(n){let e=ze.resting?0:Math.max(-.1,Math.min(1,ze.progress));ne.robotTargetY=ea(e),!ze.armed&&!ze.resting&&ze.progress<.25&&(ze.armed=!0,Hi(440,880,.12,"triangle",.05),Ti("Reloaded",ai.getWorldPosition(new C).add(new C(-.6,.3,0)),"#9dffbb",16),Pm()),ze.armed&&!ze.target&&Pm();let t=ze.target;if(t?.fish.hold){let s=ai.getWorldPosition(Ym).y-jt.position.y,r=ea(ze.markP)+s-t.louse.mesh.getWorldPosition(Ot).y;t.fish.hold.y+=r*Math.min(1,n*4)}let i=Math.max(.35,ze.holdS);Ks()?(ze.lockT<i&&ze.lockT+n>=i&&(Hi(1200,1200,.08,"square",.04),Co(12)),ze.lockT+=n,ze.trigger==="auto"&&ze.lockT>=i&&Lh()):ze.lockT=Math.max(0,ze.lockT-n*2)}function Lh(){if(!ne.running||ne.paused)return;let n=performance.now()/1e3;if(n-ze.lastShot<.35||ze.resting)return;let e=ai.getWorldPosition(new C);if(!ze.armed){Ti("Lower to reload \u2193",e.clone().add(new C(-.8,.2,0)),"#ffd28a",17),Hi(220,200,.08,"sine",.04);return}let t=ze.target,i=Math.max(.35,ze.holdS);if(t&&Ks()&&ze.lockT<i){Ti("Hold it\u2026",e.clone().add(new C(-.8,.25,0)),"#ffffff",17);return}if(ze.lastShot=n,ze.shots++,t&&Ks()){ze.hits++;let o=n-ze.markAt<6+i?1:0;ne.combo=Math.max(0,ne.combo),Ph({fish:t.fish,louse:t.louse,point:t.louse.mesh.getWorldPosition(new C)}),o&&(ne.score+=5),ze.armed=!1,ze.lockT=0;let c=t.fish;c.hold=void 0,c.dir=-1,ze.target=null,setTimeout(()=>Ti("Lower to reload \u2193",ai.getWorldPosition(new C).add(new C(-.8,-.3,0)),"#ffd28a",16),450),ws();return}let s=e.clone().add(new C(-Kr(is)*2.2,0,0)),r=e.distanceTo(s);wi.scale.set(1,r,1),wi.position.copy(e).add(s).multiplyScalar(.5),wi.quaternion.setFromUnitVectors(new C(0,1,0),s.clone().sub(e).normalize()),ne.beamT=.2,Th.copy(e),wh.copy(s),ne.combo=0;let a="Miss";t&&(a=Io(t.louse.mesh.getWorldPosition(Ot).y)-Io(e.y)>0?"Miss \xB7 a bit higher \u2191":"Miss \xB7 a bit lower \u2193"),Ti(a,e.clone().add(new C(-1,.25,0)),"#ffd28a",17),Hi(300,160,.12,"sawtooth",.04)}function Zm(n){ne.running&&Ti(`Rep ${n} \u2713`,ai.getWorldPosition(new C).add(new C(-.3,.7,0)),"#b8ffcf",18)}function $S(){return Zm(0),!1}function $m(){ne.running=!1,ne.paused=!1,ne.pending=null,ze.target=null,document.body.classList.remove("show-hint"),sd()}var zt={active:!1,boxes:0,aim:null,hero:null};function Im(){for(let n of Tn)for(let e of n.lice)e.on=!1,e.node.visible=!1}var Jm={begin(){$m(),Object.assign(ne,{score:0,combo:0,welfare:100,wave:1}),zt.active=!0,zt.boxes=0,zt.aim=null,document.body.classList.add("demo"),Im();let n=Tn[0];n.dir=1,n.root.rotation.set(0,Math.PI/2,0),n.hold=new C(ns-2.1,.15,-.1),n.root.position.set(ns-6,.15,-.1),n.y=.15,zt.hero=n,ne.robotTargetY=.9,ws()},end(){zt.active=!1,zt.aim=null,zt.boxes=0,document.body.classList.remove("demo"),zt.hero&&(zt.hero.hold=void 0,id(zt.hero,!0),zt.hero=null),Im(),Jm.cam(gh,yh,2.2),ne.robotTargetY=0},cam(n,e,t=2.2){En.tPos.copy(n),En.tLook.copy(e),En.ease=t},infest(n){let e=zt.hero,t=js(e),s=e.lice.filter(r=>!r.on&&r.side===t).slice(0,n);for(let r of s)r.on=!0,r.pop=0,r.node.visible=!0;return s},liceOn(){return zt.hero?zt.hero.lice.filter(n=>n.on&&n.side===js(zt.hero)):[]},zap(n){let e=zt.hero;Ph({fish:e,louse:n,point:n.mesh.getWorldPosition(new C)})},robotY(n){ne.robotTargetY=n},world(n){return n.getWorldPosition(new C)},screen(n){return Ot.copy(n).project(kt),{x:(Ot.x*.5+.5)*wn.clientWidth,y:(-Ot.y*.5+.5)*wn.clientHeight}},robot:jt,lens:ai,leds:Bm,demo:zt,ROBOT_Z:is,robotX:()=>ns,pop:Ti},To=Dt("fx"),xe=To.getContext("2d"),Es=new vi().setFromObject(Eh);Es.min.multiplyScalar(1.75);Es.max.multiplyScalar(1.75);var fh=new C,JS=1.8,$c=new Map,Lm=null,ph=0;function jS(n,e,t){for(let i=Qc.length-1;i>=0;i--){let s=Qc[i];if(s.t=t-s.born,s.t>1.1){Qc.splice(i,1);continue}Ot.copy(s.at).project(kt);let r=(Ot.x*.5+.5)*n,a=(-Ot.y*.5+.5)*e-s.t*46,o=s.t<.12?jm(s.t/.12):1;xe.globalAlpha=Math.min(1,(1.1-s.t)*3),xe.font=`900 ${Math.round(s.size*o)}px system-ui, sans-serif`,xe.textAlign="center",xe.lineWidth=4,xe.strokeStyle="rgba(0,30,30,.7)",xe.strokeText(s.text,r,a),xe.fillStyle=s.color,xe.fillText(s.text,r,a)}xe.globalAlpha=1}function jm(n){return 1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2)}function KS(n){let e=Math.min(window.devicePixelRatio||1,2),t=wn.clientWidth,i=wn.clientHeight;if((To.width!==Math.round(t*e)||To.height!==Math.round(i*e))&&(To.width=Math.round(t*e),To.height=Math.round(i*e)),xe.setTransform(e,0,0,e,0,0),xe.clearRect(0,0,t,i),jS(t,i,n),!ne.running&&!zt.active)return;if(zt.boxes>0){xe.lineWidth=1.6,xe.strokeStyle="rgba(255,74,74,.92)";let x=0;for(let E of Tn){if(!zt.active&&Math.abs(E.root.position.y-jt.position.y)>JS)continue;let S=js(E);for(let w of E.lice){if(!w.on||w.side!==S)continue;let T=jr(w.mesh);if(T.behind)continue;let y=Math.min(1,Math.max(0,zt.boxes*6-x++));if(y<=0)continue;let M=$c.get(w)??n;$c.set(w,M);let D=Math.min(1,(n-M)/.25)*y,A=9+(1-D)*10;xe.globalAlpha=D,xe.strokeRect(T.x-A,T.y-A,A*2,A*2),xe.globalAlpha=1}}}for(let[x]of $c)x.on||$c.delete(x);let s=zt.active?zt.aim:ne.pending?{fish:ne.pending.fish,louse:ne.pending.louse}:ze.target,r=s?s.louse||s.fish:null;r!==Lm&&(Lm=r,ph=n);let a=ne.mode==="therapy"&&!zt.active;if(a&&QS(t,n),!s)return;let o=Math.min(1,(n-ph)/.22),c=1/0,l=1/0,d=-1/0,u=-1/0;s.fish.root.updateMatrixWorld();for(let x=0;x<8;x++){fh.set(x&1?Es.max.x:Es.min.x,x&2?Es.max.y:Es.min.y,x&4?Es.max.z:Es.min.z).applyMatrix4(s.fish.root.matrixWorld).project(kt);let E=(fh.x*.5+.5)*t,S=(-fh.y*.5+.5)*i;c=Math.min(c,E),d=Math.max(d,E),l=Math.min(l,S),u=Math.max(u,S)}let h=8+(1-o)*40,f=Math.min(18,(d-c)/4);c-=h,l-=h,d+=h,u+=h,xe.globalAlpha=o,xe.strokeStyle="rgba(255,255,255,.92)",xe.lineWidth=2.5,xe.beginPath();for(let[x,E,S,w]of[[c,l,1,1],[d,l,-1,1],[c,u,1,-1],[d,u,-1,-1]])xe.moveTo(x+S*f,E),xe.lineTo(x,E),xe.lineTo(x,E+w*f);xe.stroke();let g=jr(ai),_=s.louse?jr(s.louse.mesh):{x:(c+d)/2,y:(l+u)/2,behind:!1},m=ai.getWorldPosition(new C).distanceTo(s.louse?s.louse.mesh.getWorldPosition(Ot):s.fish.root.position),p=Math.min(1,Math.max(0,(n-ph-.1)/.35));xe.globalAlpha=1,a||(xe.setLineDash([4,5]),xe.lineDashOffset=-n*30,xe.lineWidth=1.2,xe.strokeStyle="rgba(255,255,255,.6)",xe.beginPath(),xe.moveTo(g.x,g.y),xe.lineTo(g.x+(_.x-g.x)*p,g.y+(_.y-g.y)*p),xe.stroke(),xe.setLineDash([]),xe.globalAlpha=p,xe.fillStyle="#fff",xe.font="700 15px system-ui, sans-serif",xe.textAlign="center",xe.fillText(`${m.toFixed(1)}m`,(g.x+_.x)/2,(g.y+_.y)/2-8),xe.globalAlpha=1),a&&eM(s,_,n)}function QS(n,e){let t=jr(ai),i=Ks(),s=!ze.resting&&ze.armed;xe.save();let r=xe.createLinearGradient(t.x,0,0,0),a=i?"93,255,140":s?"255,255,255":"255,210,138";r.addColorStop(0,`rgba(${a},${i?.95:.6})`),r.addColorStop(1,`rgba(${a},0)`),xe.strokeStyle=r,xe.lineWidth=i?3:1.5,xe.setLineDash(i?[]:[10,8]),xe.lineDashOffset=-e*40,xe.beginPath(),xe.moveTo(t.x-14,t.y),xe.lineTo(0,t.y),xe.stroke(),xe.setLineDash([]);let o=Dm(ea(1)),c=Dm(ea(.92)),l=Math.min(n-8,t.x+30);if(xe.fillStyle="rgba(93,255,140,.22)",xe.fillRect(l-3,o,6,c-o),xe.strokeStyle="rgba(93,255,140,.7)",xe.lineWidth=1,xe.strokeRect(l-3,o,6,c-o),!ze.armed&&!ze.resting){let d=t.y+70+Math.sin(e*6)*6;xe.fillStyle="#ffd28a",xe.font="900 15px system-ui, sans-serif",xe.textAlign="right",xe.fillText("Lower to reload \u2193",t.x-26,d)}xe.restore()}function Dm(n){return Ot.set(ns,n,is).project(kt),(-Ot.y*.5+.5)*wn.clientHeight}function eM(n,e,t){if(!n.louse||n!==ze.target)return;let i=Math.max(.35,ze.holdS),s=Math.min(1,ze.lockT/i);if(xe.strokeStyle="rgba(255,255,255,.25)",xe.lineWidth=4,xe.beginPath(),xe.arc(e.x,e.y,20,0,Math.PI*2),xe.stroke(),s>0&&(xe.strokeStyle="#5dff8c",xe.beginPath(),xe.arc(e.x,e.y,20,-Math.PI/2,-Math.PI/2+s*Math.PI*2),xe.stroke()),s>=1&&Ks()){let r=26+4*Math.sin(t*12);xe.strokeStyle="rgba(93,255,140,.75)",xe.lineWidth=2,xe.beginPath(),xe.arc(e.x,e.y,r,0,Math.PI*2),xe.stroke(),xe.font="900 18px system-ui, sans-serif",xe.textAlign="center",xe.lineWidth=4,xe.strokeStyle="rgba(0,30,30,.7)";let a=ze.trigger==="auto"?"FIRE":"TAP!";xe.strokeText(a,e.x,e.y-36),xe.fillStyle="#b8ffcf",xe.fillText(a,e.x,e.y-36)}else ze.holdS>0&&s>0&&Ks()&&(xe.font="800 14px system-ui, sans-serif",xe.textAlign="center",xe.fillStyle="#fff",xe.fillText(`hold ${Math.max(0,i-ze.lockT).toFixed(1)}s`,e.x,e.y-32))}function Km(){let n=window.innerWidth,e=window.innerHeight;na.setSize(n,e,!1),kt.aspect=n/e,kt.fov=n<e?62:50,kt.updateProjectionMatrix();let t=e/(2*Math.tan(Ht.degToRad(kt.fov/2))*(kt.position.z-is));ns=Kr(is)-Math.max(.32,36/t),jt.position.x=ns}window.addEventListener("resize",Km);Km();for(let n=0;n<RS;n++)Tn.push(OS(n));var nd=0;function Qm(n){requestAnimationFrame(Qm);let e=n/1e3,t=nd&&!ne.paused?Math.min(.05,e-nd):0;nd=e;for(let l of Om)l.material.opacity=.16+.1*Math.sin(e*.7+l.userData.phase);let i=Sh.attributes.position;for(let l=0;l<bh;l++){let d=i.getY(l)-t*.08;d<-5&&(d=5),i.setY(l,d),i.setX(l,i.getX(l)+Math.sin(e*.5+l)*t*.03)}i.needsUpdate=!0;for(let l of Tn){l.phase+=t*(4+l.speed*3);let d=Kr(l.z)+1.4;l.hold?(l.root.position.x+=(l.hold.x+Math.sin(e*.35)*.08-l.root.position.x)*Math.min(1,t*2),l.root.position.z+=(l.hold.z-l.root.position.z)*Math.min(1,t*2),l.y=l.hold.y):l.root.position.x+=l.dir*l.speed*t,l.root.position.y=l.y+Math.sin(l.phase*.25)*.12,l.root.rotation.y=(l.dir>0?Math.PI/2:-Math.PI/2)+Math.sin(l.phase)*.06,l.tail&&(l.tail.rotation.y=Math.sin(l.phase)*.45);for(let u of l.pects)u.rotation.x=Math.sin(l.phase*.8)*.15;for(let u of l.lice)u.on&&(u.pop<1&&(u.pop=Math.min(1,u.pop+t*3),u.node.scale.setScalar(Math.max(.05,jm(u.pop)))),u.mesh.rotation.z=u.baseZ+Math.sin(e*7+u.seed)*.28);l.scorch>0&&(l.scorch=Math.max(0,l.scorch-t*1.5),l.model.position.x=Math.sin(e*60)*.03*l.scorch),!l.hold&&l.dir*l.root.position.x>d&&(l.dir*=-1,id(l,!1))}let s=ne.robotTargetY-jt.position.y,r=ne.mode==="therapy"&&ne.running,a=Ht.clamp(s*(r?14:7),-(r?9:wm),r?9:wm);Mo+=(a-Mo)*Math.min(1,t*(r?16:9)),jt.position.y+=Ht.clamp(Mo*t,-Math.abs(s),Math.abs(s)),jt.rotation.z=Ht.clamp(Mo*.05,-.12,.12)+Math.sin(e*.9)*.015,jt.position.x=ns+Math.sin(e*1.3)*.02,Mh.position.y=jt.position.y,Math.abs(Mo)>.4&&Math.random()<t*14&&Am(Ot.set(jt.position.x,jt.position.y+.7,jt.position.z),.05),Math.random()<t*.8&&Am(Ot.set((Math.random()-.5)*6,Ts,-1-Math.random()*2),.04);let o=1-Math.exp(-t*En.ease);if(En.pos.lerp(En.tPos,o),En.look.lerp(En.tLook,o),En.shake=Math.max(0,En.shake-t*.6),kt.position.copy(En.pos),En.shake>0&&kt.position.add(Ot.set(Math.sin(e*71)*En.shake,Math.sin(e*53)*En.shake,0)),kt.lookAt(En.look),kt.updateMatrixWorld(),_h.position.copy(kt.position),ne.running&&ne.mode==="therapy")ZS(t);else if(ne.running){ne.elapsed+=t;let l=1+Math.floor(ne.elapsed/25);if(l!==ne.wave&&(ne.wave=l,Ch(`Wave ${l}`,"The lice are breeding faster"),Hi(300,900,.3,"triangle",.06),ws()),ne.spawnTimer-=t,ne.spawnTimer<=0&&(ne.spawnTimer=WS()*(.7+Math.random()*.6),Ah(),ws()),ne.pending){let d=ne.pending,u=d.louse?d.louse.mesh.getWorldPosition(Ot).y:d.local?d.fish.root.localToWorld(Ot.copy(d.local)).y:d.point.y;ne.robotTargetY=Ht.clamp(u,Ts,ta),Math.abs(jt.position.y-u)<Nm*.35&&(ne.pending=null,d.louse&&(!d.louse.on||d.louse.side!==js(d.fish))?(Ti("It got away",d.fish.root.position,"#ffd38f",16),ne.combo=0):Ph(d))}Rh()/Tn.length>=mh&&Ih(`The pen passed ${mh.toFixed(1)} lice per fish. In Norway the legal limit is far lower \u2014 0.5 adult female lice per fish.`)}if(ne.beamT>0){let l=1-ne.beamT/.3;wi.scale.x=wi.scale.z=1.8-1.4*l,wo.material.opacity=l<.35?1:0,wo.position.lerpVectors(Th,wh,Math.min(1,l/.3)),ne.beamT-=t,jc.opacity=Math.max(0,ne.beamT/.3)*.8,xh.opacity=Math.max(0,ne.beamT/.3),Ao.material.opacity=jc.opacity}else jc.opacity=0,xh.opacity=0,Ao.material.opacity=0,wo.material.opacity=0;for(let l=Kc.length-1;l>=0;l--){let d=Kc[l];d.life-=t;let u=1-d.life/d.max;d.s.scale.setScalar(d.size*(.15+.85*(1-(1-u)*(1-u)))),d.s.material.opacity=Math.max(0,1-u),d.life<=0&&(Xt.remove(d.s),d.s.material.dispose(),Kc.splice(l,1))}for(let l=Ro.length-1;l>=0;l--){let d=Ro[l];d.life-=t,d.s.position.y+=d.vy*t,d.s.position.x+=Math.sin(e*3+d.seed)*t*.08,d.s.material.opacity=Math.min(.8,d.life),d.life<=0&&(Xt.remove(d.s),d.s.material.dispose(),Ro.splice(l,1))}for(let l=ed.length-1;l>=0;l--){let d=ed[l];d.life-=t,d.v.y-=t*1.5,d.p.position.addScaledVector(d.v,t),d.p.scale.setScalar(Math.max(.01,d.life*2)),d.life<=0&&(Xt.remove(d.p),ed.splice(l,1))}for(let l=td.length-1;l>=0;l--){let d=td[l];d.life-=t,d.v.y-=t*.9,d.o.position.addScaledVector(d.v,t),d.o.rotation.x+=t*6,d.o.scale.multiplyScalar(1-t*.6),d.life<=0&&(Xt.remove(d.o),td.splice(l,1))}let c=!!ne.pending||ne.mode==="therapy"&&ne.running&&ze.progress>.05&&!ze.resting;for(let l=0;l<uh.length;l++)c?uh[l].color.copy(Math.sin(e*30)>0?Rm:FS):uh[l].color.lerpColors(NS,Rm,.35+.65*Math.max(0,Math.sin(e*3.2-l*.9)));DS.material.opacity=Math.max(ne.beamT/.3,ne.mode==="therapy"&&!ze.resting?ze.progress*.8:0),KS(e),na.render(Xt,kt)}requestAnimationFrame(Qm);ws();var dn={startRound:rd,stopRound:$m,therapy:ze,therapyFire:$S,therapyRep:Zm,therapyShoot:Lh,tone:Hi,buzz:Co,banner:Ch,demo:Jm,get score(){return ne.score},get running(){return ne.running}};window.__penPatrol={yAt:ea,progAt:Io,onTarget:Ks,lens:ai,beam:wi,robot:jt,state:ne,therapy:ze,fishes:Tn,spawnLouse:Ah,startRound:rd,screenOf:jr,onTap:Gm,liceTotal:Rh};var oi=Object.freeze({knee:{label:"Seated knee extension",view:"Side view",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Extend within approved range",back:"Return to start"},slide:{label:"Heel slide",view:"Side view of bed",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Slide within approved range",back:"Slide back to start"},march:{label:"Seated hip flexion",view:"Side view",joints:[11,23,25],jointNames:["Shoulder","Hip","Knee"],out:"Move within approved range",back:"Return to start"},ankle:{label:"Ankle movement",view:"Side view of lower leg and foot",joints:[25,27,31],jointNames:["Knee","Ankle","Foot"],out:"Move ankle within approved range",back:"Return to start"}}),Zt=Object.freeze({maxReps:30,maxHoldMs:1e4,maxGapMs:500,confirmMs:240,minDelta:6,margin:.025,minVisibility:.65,maxSamples:12,minSamples:6,maxSpread:7}),Qn=Number.isFinite,e0=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function Dh(n){return!!n&&Qn(n.x)&&Qn(n.y)&&Qn(n.visibility)&&n.visibility>=Zt.minVisibility&&n.x>Zt.margin&&n.x<1-Zt.margin&&n.y>Zt.margin&&n.y<1-Zt.margin}function Nh(n,e){let t=oi[n];return!t||e!=="left"&&e!=="right"?[]:t.joints.map(i=>i+(e==="right"?1:0))}function tM(n,e,t,i,s){if(!n||!e||!t||!Qn(i)||!Qn(s)||i<=0||s<=0)return null;let r=(n.x-e.x)*i,a=(n.y-e.y)*s,o=(t.x-e.x)*i,c=(t.y-e.y)*s,l=Math.hypot(r,a),d=Math.hypot(o,c);return l<4||d<4?null:Math.acos(e0((r*o+a*c)/(l*d),-1,1))*180/Math.PI}function t0(n,e,t,i,s){let r=Nh(e,t);if(r.length!==3||!Array.isArray(n)||n.length<33)return{valid:!1,reason:"joints",ids:r,visible:r.map(()=>!1)};let a=r.map(u=>n[u]),o=a.map(Dh);if(!o.every(Boolean))return{valid:!1,reason:"joints",ids:r,visible:o};let c=Math.max(...a.map(u=>u.x))-Math.min(...a.map(u=>u.x)),l=Math.max(...a.map(u=>u.y))-Math.min(...a.map(u=>u.y));if(Math.hypot(c,l)<.105)return{valid:!1,reason:"small",ids:r,visible:o};let d=tM(a[0],a[1],a[2],i,s);return{valid:Qn(d),reason:Qn(d)?"":"geometry",value:d??void 0,ids:r,visible:o,anchor:{x:a[0].x,y:a[0].y}}}function Fh(n){if(!Array.isArray(n)||n.length<Zt.minSamples||n.length>Zt.maxSamples||!n.every(Qn))return null;let e=n.slice().sort((i,s)=>i-s),t=e[e.length-1]-e[0];return t>Zt.maxSpread?null:{value:e[Math.floor(e.length/2)],spread:t}}function n0(n,e){if(!n||!e||![n.value,e.value,n.spread,e.spread].every(Qn))return null;let t=e.value-n.value;return Math.abs(t)<Math.max(Zt.minDelta,n.spread*2.5,e.spread*2.5)?null:{start:n.value,delta:t}}function Uh(n,e,t,i){return!(n in oi)||e!=="left"&&e!=="right"||!Number.isInteger(t)||t<1||t>Zt.maxReps||!Number.isInteger(i)||i<0||i>Zt.maxHoldMs?null:{exercise:n,side:e,reps:t,holdMs:i}}function i0(n,e){return!n||!e||!Qn(e.start)||!Qn(e.delta)||Math.abs(e.delta)<Zt.minDelta||!Uh(n.exercise,n.side,n.reps,n.holdMs)?null:{phase:"START",count:0,limit:n.reps,holdMs:n.holdMs,start:e.start,delta:e.delta,since:null,last:null,progress:0,reason:""}}function ss(n,e){return{...n,phase:"START",since:null,last:null,progress:0,reason:e}}function s0(n,e,t,i=!0){if(!n||n.phase==="DONE")return{state:n,event:"none"};if(!i||!Qn(e)||!Qn(t))return{state:ss(n,"tracking"),event:"lost"};if(n.last!==null&&(t<=n.last||t-n.last>Zt.maxGapMs))return{state:{...ss(n,"gap"),last:t},event:"lost"};let s=(e-n.start)/n.delta,r={...n,last:t,progress:e0(s),reason:""},a="none";if(s>1.28||s<-.35)return{state:{...ss(r,"range"),last:t},event:"reset"};let o=s>=-.22&&s<=.22,c=s>=.84&&s<=1.18,l=(d,u)=>d?(r.since===null&&(r.since=t),t-r.since>=u):(r.since=null,!1);if(r.phase==="START")l(o,Zt.confirmMs)&&(r.phase="OUT",r.since=null,a="ready");else if(r.phase==="OUT")l(c,Zt.confirmMs)&&(r.phase=r.holdMs>0?"HOLD":"RETURN",r.since=r.holdMs>0?t:null,a="endpoint");else if(r.phase==="HOLD"){if(!c)return{state:{...ss(r,"hold-interrupted"),last:t},event:"hold-interrupted"};l(!0,r.holdMs)&&(r.phase="RETURN",r.since=null,a="return")}else if(r.phase==="RETURN")l(o,Zt.confirmMs)&&(r.count++,r.since=null,r.phase=r.count>=r.limit?"DONE":"OUT",a=r.phase==="DONE"?"complete":"rep");else return{state:ss(r,"state"),event:"reset"};return{state:r,event:a}}var iM="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21",sM="https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",kh=new URLSearchParams(location.search),er=kh.get("sim")==="1",Lo=null,Qs=null;function ad(n,e,t){let i=0;return Promise.race([n,new Promise((s,r)=>{i=window.setTimeout(()=>r(new Error(t)),e)})]).finally(()=>clearTimeout(i))}var rM=new Function("u","return import(u)");function aM(){if(Lo)return Promise.resolve(Lo);if(Qs)return Qs;let n=kh.get("mpbase")||iM;return Qs=(async()=>{let t=await rM(n+"/vision_bundle.mjs");if(!t.FilesetResolver||!t.PoseLandmarker)throw new Error("Pose SDK unavailable");let i=await t.FilesetResolver.forVisionTasks(n+"/wasm"),s=r=>({baseOptions:{modelAssetPath:kh.get("mpmodel")||sM,delegate:r},runningMode:"VIDEO",numPoses:1,minPoseDetectionConfidence:.6,minPosePresenceConfidence:.6,minTrackingConfidence:.6,outputSegmentationMasks:!1});try{return await t.PoseLandmarker.createFromOptions(i,s("GPU"))}catch{return await t.PoseLandmarker.createFromOptions(i,s("CPU"))}})().then(t=>(Lo=t,Qs=null,t),t=>{throw Qs=null,t}),Qs.catch(()=>{}),Qs}function a0(n){return{video:n,stream:null,mirror:!0,generation:0}}function Oh(n){n.generation++;let e=n.stream;if(n.stream=null,e)for(let t of e.getTracks())try{t.stop()}catch{}n.video.srcObject=null}async function o0(n,e,t){Oh(n);let i=n.generation;if(er){n.mirror=!1,await ad(oM(),1e3,"sim");return}if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error("Open the game over HTTPS in Chrome or Safari to use the camera.");let s;try{let a=navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:e},width:{ideal:640},height:{ideal:480},frameRate:{ideal:20,max:24}}});a.then(o=>{i!==n.generation&&o.getTracks().forEach(c=>c.stop())},()=>{}),s=await ad(a,3e4,"Camera permission timed out.")}catch(a){throw new Error(a?.name==="NotAllowedError"?"Camera permission denied. Allow it in the browser settings, then retry.":a?.name==="NotFoundError"?"No camera found on this device.":String(a?.message||"The camera could not start."))}if(i!==n.generation){s.getTracks().forEach(a=>a.stop());return}n.stream=s;let r=s.getVideoTracks()[0];if(!r)throw new Error("No video track was returned.");n.mirror=(r.getSettings?.().facingMode||e)!=="environment",n.video.classList.toggle("mirror",n.mirror),n.video.muted=!0,n.video.srcObject=s,r.addEventListener("ended",()=>{i===n.generation&&t()}),await ad(n.video.play(),7e3,"The camera preview could not start."),await ad(aM(),45e3,"Body tracking did not load. Check the connection and retry, or play by touch.")}var qt={pose:"start",exercise:"knee",side:"left",t0:performance.now()};async function oM(){}var lM={knee:[95,160],slide:[170,105],march:[95,65],ankle:[95,125]};function cM(n){let e=Array.from({length:33},()=>({x:.5,y:.5,visibility:.2})),[t,i,s]=Nh(qt.exercise,qt.side),[r,a]=lM[qt.exercise],o=0;if(qt.pose==="end")o=1;else if(qt.pose==="cycle"){let g=(n-qt.t0)/1e3%5.2,_=m=>m*m*(3-2*m);o=g<1.2?0:g<2?_((g-1.2)/.8):g<3.6?1:g<4.4?1-_((g-3.6)/.8):0}let c=r+(a-r)*o+(Math.random()-.5)*.8,l={x:.5,y:.52},d=-150*Math.PI/180,u={x:l.x+Math.cos(d)*.2*.75,y:l.y+Math.sin(d)*.2},h=d+c*Math.PI/180,f={x:l.x+Math.cos(h)*.22*.75,y:l.y+Math.sin(h)*.22};for(let[g,_]of[[t,u],[i,l],[s,f]])e[g]={x:_.x,y:_.y,visibility:.99};return e}var r0=-1;function l0(n,e){if(er)return{landmarks:cM(e),w:640,h:480};let t=n.video;return!n.stream||!Lo||t.readyState<2||t.currentTime===r0?null:(r0=t.currentTime,{landmarks:Lo.detectForVideo(t,e)?.landmarks?.[0]||null,w:t.videoWidth||640,h:t.videoHeight||480})}var dM=[[11,12],[11,23],[12,24],[23,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];function c0(n,e,t,i,s,r,a){if(n.clearRect(0,0,e,t),!i)return;let o=l=>(r?1-l.x:l.x)*e,c=(l,d,u)=>{!a(i[l])||!a(i[d])||(n.strokeStyle=u?"#5dff8c":"rgba(210,240,230,.45)",n.lineWidth=u?Math.max(4,e/100):Math.max(2,e/220),n.lineCap="round",n.beginPath(),n.moveTo(o(i[l]),i[l].y*t),n.lineTo(o(i[d]),i[d].y*t),n.stroke())};for(let[l,d]of dM)c(l,d,!1);for(let l=1;l<s.length;l++)c(s[l-1],s[l],!0);for(let l of s){let d=i[l];a(d)&&(n.fillStyle="#eafff0",n.beginPath(),n.arc(o(d),d.y*t,Math.max(4,e/115),0,Math.PI*2),n.fill())}}var Hh=n=>n*Math.PI/180,ia=(n,e,t)=>({x:n.x+Math.cos(Hh(e))*t,y:n.y+Math.sin(Hh(e))*t}),od=(n,e,t)=>n+(e-n)*t;function Bh(n,e){if(n==="slide"){let m={x:44,y:56},p=od(175,100,e),x=Math.sqrt(1301-1300*Math.cos(Hh(p))),E=Math.acos(Math.min(1,(676+x*x-625)/(52*x))),S={x:m.x+Math.cos(-E)*26,y:m.y+Math.sin(-E)*26},w={x:m.x+x,y:m.y},T={x:m.x-30,y:m.y};return{pts:{head:{x:T.x-9,y:T.y-2},sh:T,hip:m,knee:S,ankle:w,toe:ia(w,-80,9)},tracked:["hip","knee","ankle"],bed:!0}}let r={x:40,y:44},a=ia(r,-95,27),o=ia(a,-95,9),c=0,l=90,d=0;n==="knee"&&(l=od(90,165,e)),n==="march"&&(c=od(0,-28,e)),n==="ankle"&&(d=od(0,-28,e));let u=ia(r,c,26),h=c+180-l,f=ia(u,h,25),g=ia(f,h-90+d,9);return{pts:{head:o,sh:a,hip:r,knee:u,ankle:f,toe:g},tracked:n==="march"?["sh","hip","knee"]:n==="ankle"?["knee","ankle","toe"]:["hip","knee","ankle"]}}var uM=[["sh","hip"],["hip","knee"],["knee","ankle"],["ankle","toe"]];function ld(n,e,t,i,s,r,a,o={}){let c=Math.min(i/100,s/75),l=e+(i-100*c)/2,d=t+(s-75*c)/2,u=T=>l+T.x*c,h=T=>d+T.y*c,f=Math.max(1.5,2.6*c);n.save(),n.lineCap="round",n.lineJoin="round";let g=Bh(r,a);n.strokeStyle="rgba(200,235,235,.28)",n.lineWidth=f,n.beginPath(),g.bed?(n.moveTo(l+4*c,d+60*c),n.lineTo(l+96*c,d+60*c)):(n.moveTo(l+22*c,d+49*c),n.lineTo(l+52*c,d+49*c),n.moveTo(l+24*c,d+49*c),n.lineTo(l+24*c,d+18*c),n.moveTo(l+26*c,d+49*c),n.lineTo(l+26*c,d+72*c),n.moveTo(l+50*c,d+49*c),n.lineTo(l+50*c,d+72*c)),n.stroke();let _=(T,y,M,D)=>{for(let[A,L]of uM){let U=T.tracked.includes(A)&&T.tracked.includes(L);n.strokeStyle=U&&D?D:y,n.lineWidth=M,n.beginPath(),n.moveTo(u(T.pts[A]),h(T.pts[A])),n.lineTo(u(T.pts[L]),h(T.pts[L])),n.stroke()}};o.ghosts!==!1&&(n.setLineDash([3*c,3*c]),_(Bh(r,0),"rgba(234,252,255,.22)",f*.7),_(Bh(r,1),"rgba(93,255,140,.35)",f*.7),n.setLineDash([])),n.fillStyle="#eafcff",n.beginPath(),n.arc(u(g.pts.head),h(g.pts.head),6*c,0,Math.PI*2),n.fill(),n.strokeStyle="#eafcff",n.lineWidth=f*1.3,n.beginPath(),n.moveTo(u(g.pts.head),h(g.pts.head)),n.lineTo(u(g.pts.sh),h(g.pts.sh)),n.stroke(),_(g,"#eafcff",f*1.3,o.color||"#5dff8c");let[m,p,x]=g.tracked.map(T=>g.pts[T]),E=Math.atan2(m.y-p.y,m.x-p.x),w=Math.atan2(x.y-p.y,x.x-p.x)-E;for(;w>Math.PI;)w-=2*Math.PI;for(;w<-Math.PI;)w+=2*Math.PI;n.strokeStyle="rgba(93,255,140,.75)",n.lineWidth=f*.8,n.beginPath(),n.arc(u(p),h(p),9*c,E,E+w,w<0),n.stroke(),n.fillStyle="#ffffff";for(let T of[m,p,x])n.beginPath(),n.arc(u(T),h(T),2.6*c,0,Math.PI*2),n.fill();n.restore()}function Do(n,e=1){let s=Math.max(.5,e),r=.9,a=1.1+.9+s+r,o=Math.floor(n/a),c=n-o*a,l=d=>d*d*(3-2*d);return c<1.1?{k:0,phase:"START",cycle:o,len:a}:c<1.1+.9?{k:l((c-1.1)/.9),phase:"OUT",cycle:o,len:a}:c<1.1+.9+s?{k:1,phase:"HOLD",cycle:o,len:a}:{k:1-l((c-1.1-.9-s)/r),phase:"RETURN",cycle:o,len:a}}function d0(n,e,t,i,s,r){n.save(),n.strokeStyle="rgba(255,255,255,.18)",n.lineWidth=i*.22,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.stroke(),n.strokeStyle=r?"#b8ffcf":"#5dff8c",n.beginPath(),n.arc(e,t,i,-Math.PI/2,-Math.PI/2+Math.max(.001,s)*Math.PI*2),n.stroke(),n.restore()}var zi=document.createElement("canvas");zi.className="coachcv";zi.setAttribute("aria-hidden","true");var Rs=null;function hM(){return Rs||(Rs=new Zr({canvas:zi,antialias:!0,alpha:!1,powerPreference:"high-performance"}),Rs.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Rs.toneMapping=bs,Rs.toneMappingExposure=1,Rs.outputColorSpace=Vt,Rs)}var un=new Bs,v0=new He("#1b5566");un.background=v0;un.fog=new Da(v0,6,22);var As=new pn(38,1,.05,60);un.add(new _s(13496306,2438202,1.6));var _0=new Fi(16773596,2.4);_0.position.set(2.5,5,3);un.add(_0);var b0=new Fi(9430783,1.2);b0.position.set(-3,2.5,-3);un.add(b0);function fM(){let n=document.createElement("canvas");n.width=256,n.height=256;let e=n.getContext("2d");for(let i=0;i<8;i++){let s=92+i*37%23;e.fillStyle=`rgb(${s+20},${s},${s-22})`,e.fillRect(0,i*32,256,30),e.fillStyle="rgba(40,28,18,.55)",e.fillRect(0,i*32+30,256,2);for(let r=0;r<40;r++)e.fillStyle=`rgba(60,40,25,${.05+Math.random()*.08})`,e.fillRect(Math.random()*256,i*32+Math.random()*30,20+Math.random()*60,1)}let t=new kn(n);return t.wrapS=t.wrapT=Zn,t.repeat.set(2,2),t.colorSpace=Vt,t}var S0=new Te(new ln(4.2,.12,4.2),new Ye({map:fM(),roughness:.9}));S0.position.y=-.06;un.add(S0);var md=new Te(new zs(30,48),new Ye({color:870999,roughness:.25,metalness:.1}));md.rotation.x=-Math.PI/2;md.position.y=-.35;un.add(md);var Vh=new Te(new gs(4.5,.12,8,48),new Ye({color:2830390,roughness:.6}));Vh.rotation.x=Math.PI/2;Vh.position.set(-1.5,-.25,-9);un.add(Vh);for(let n=0;n<12;n++){let e=n/12*Math.PI*2,t=new Te(new lt(.04,.04,.9,6),new Ye({color:3817800}));t.position.set(-1.5+Math.cos(e)*4.5,.15,-9+Math.sin(e)*4.5),un.add(t)}for(let[n,e,t,i]of[[-9,-18,7,6],[-2,-21,9,7],[7,-19,6.5,6],[13,-15,5,5]]){let s=new Te(new kr(i,t,7),new Ye({color:1456706,roughness:1,flatShading:!0}));s.position.set(n,t/2-.4,e),un.add(s)}var ud=new Ye({color:9071178,roughness:.7}),Uo=new $e;{let n=new Te(new ln(.46,.05,.44),ud);n.position.set(0,.45,-.02),Uo.add(n);let e=new Te(new ln(.46,.5,.04),ud);e.position.set(0,.72,-.24),Uo.add(e);for(let[t,i]of[[-.2,-.22],[.2,-.22],[-.2,.18],[.2,.18]]){let s=new Te(new ln(.04,.45,.04),ud);s.position.set(t,.225,i),Uo.add(s)}}un.add(Uo);var hd=new $e;{let n=new Te(new ln(.62,.1,1.9),new Ye({color:4157299,roughness:.8}));n.position.set(0,.45,.15),hd.add(n);for(let e of[-.7,1]){let t=new Te(new ln(.5,.4,.06),ud);t.position.set(0,.2,e),hd.add(t)}}un.add(hd);var Oo=new Ye({color:14274500,roughness:.65}),gd=new Ye({color:3042168,roughness:.8}),sa=new Ye({color:3227722,roughness:.85}),Wh=new Ye({color:1909544,roughness:.6}),Xh=n=>{let e=n.clone();return e.emissive=new He(2948980),e.emissiveIntensity=.55,e},cd=Xh(sa),YT=Xh(gd),pM=Xh(Wh);function fd(n,e,t){let i=new Te(new ms(e,Math.max(.01,n-2*e),6,14),t);return i.position.y=-n/2,i}var u0=.43,h0=.42;function f0(n){let e=new $e;e.position.set(n,-.02,.02);let t=fd(u0,.078,sa);e.add(t);let i=new $e;i.position.y=-u0,e.add(i);let s=fd(h0,.06,sa);i.add(s);let r=new $e;r.position.y=-h0,i.add(r);let a=new Te(new ln(.1,.07,.24),Wh);return a.position.set(0,-.03,.07),r.add(a),{hip:e,knee:i,ankle:r,thigh:t,shin:s,foot:a}}var Cs=new $e,ir=new $e;Cs.add(ir);var yd=new Te(new ms(.15,.3,6,16),gd);yd.scale.set(1,1,.72);yd.position.y=.28;ir.add(yd);var M0=new Te(new Ct(.105,20,14),Oo);M0.position.y=.7;ir.add(M0);var E0=new Te(new lt(.045,.05,.08,10),Oo);E0.position.y=.6;ir.add(E0);var T0=new Te(new Ct(.15,16,12),sa);T0.scale.set(1.08,.62,.78);Cs.add(T0);var sr={left:f0(.1),right:f0(-.1)};Cs.add(sr.left.hip,sr.right.hip);function p0(n){let e=new $e;e.position.set(n,.5,0),e.add(fd(.28,.048,gd));let t=new $e;t.position.y=-.28,e.add(t),t.add(fd(.25,.04,Oo));let i=new Te(new Ct(.045,10,8),Oo);return i.position.y=-.26,t.add(i),ir.add(e),{sh:e,el:t}}var tr={left:p0(.2),right:p0(-.2)};un.add(Cs);var On=new $e;{let n=new Te(new ln(.075,.155,.009),new Ye({color:1382427,roughness:.4}));On.add(n);let e=new Te(new Di(.066,.142),new on({color:4652922}));e.position.z=.0051,On.add(e)}On.scale.setScalar(1.35);un.add(On);var pd=new $e;for(let n of[0,2.1,4.2]){let e=new Te(new lt(.01,.01,.8,6),new Ye({color:546}));e.position.set(Math.cos(n)*.12,.38,Math.sin(n)*.12),e.rotation.set(Math.sin(n)*.3,0,-Math.cos(n)*.3),pd.add(e)}un.add(pd);var ko=new Te(new Ct(.05,12,8),Oo);ko.scale.set(1,1.3,.7);un.add(ko);var No=new Te(new kr(.42,1,24,1,!0),new on({color:10354619,transparent:!0,opacity:.08,side:Vn,depthWrite:!1}));un.add(No);var zh=Ht.degToRad,dd=Ht.lerp,m0={march:28,slide:75};function g0(n,e,t){if(n==="slide"){let i=t!==null?2*t:dd(4,4+m0.slide,e);return{hip:i/2,knee:i,ankle:0}}if(n==="march"){let i=90+(t!==null?t:dd(0,m0.march,e));return{hip:i,knee:i,ankle:0}}return n==="knee"?{hip:90,knee:dd(90,18,e),ankle:0}:{hip:90,knee:90,ankle:dd(0,24,e)}}function y0(n,e){n.hip.rotation.x=-zh(e.hip),n.knee.rotation.x=zh(e.knee),n.ankle.rotation.x=-zh(e.ankle)}var ct={exercise:"knee",side:"left",highlight:!0,holdS:1,place:null,mode:"demo",pose:0,live:null,t0:performance.now(),phase:"START",cycle:0,orbit:0},nr=null,Fo=0,w0=[];function Ps(){return ct.exercise==="slide"}function R0(){let n=Ps();if(Uo.visible=!n,hd.visible=n,n){Cs.position.set(0,.62,-.55),Cs.rotation.set(-Math.PI/2,0,0),ir.rotation.set(0,0,0);for(let s of Object.values(tr))s.sh.rotation.set(0,0,0),s.el.rotation.set(0,0,0);tr.left.sh.rotation.z=.12,tr.right.sh.rotation.z=-.12}else Cs.position.set(0,.56,0),Cs.rotation.set(0,0,0),ir.rotation.set(-.06,0,0),tr.left.sh.rotation.set(-.25,0,.12),tr.right.sh.rotation.set(-.25,0,-.12),tr.left.el.rotation.set(-.9,0,0),tr.right.el.rotation.set(-.9,0,0);let e=sr[ct.side],t=sr[ct.side==="left"?"right":"left"],i=ct.highlight;for(let s of[e,t])s.thigh.material=sa,s.shin.material=sa,s.foot.material=Wh;yd.material=gd,i&&((ct.exercise==="knee"||ct.exercise==="slide")&&(e.thigh.material=cd,e.shin.material=cd),ct.exercise==="march"&&(e.thigh.material=cd),ct.exercise==="ankle"&&(e.shin.material=cd,e.foot.material=pM))}var Gh=new C,x0=new Un;function mM(n){let e=ct.place,t=ct.side==="left"?1:-1;if(On.visible=!!e,pd.visible=e==="prop",ko.visible=e==="help"||e==="leg",No.visible=e==="prop"||e==="help",!e)return;if(e==="leg"){let r=sr[ct.side].hip;r.updateMatrixWorld(!0),On.position.copy(Gh.set(0,-.24,.09).applyMatrix4(r.matrixWorld)),r.getWorldQuaternion(x0),On.quaternion.copy(x0).multiply(new Un().setFromEuler(new xi(0,0,0))),ko.position.copy(Gh.set(-.1*t,-.26,.05).applyMatrix4(r.matrixWorld));return}let i=new C(0,Ps()?.6:.55,Ps()?.25:.15);e==="prop"?(pd.position.set(t*2,0,Ps()?.4:.6),On.position.set(t*2,.86,Ps()?.4:.6)):(On.position.set(t*1.55+Math.sin(n*.7)*.01,1.05+Math.sin(n*1.1)*.01,.9),ko.position.copy(On.position).add(Gh.set(0,-.07,-.02))),On.lookAt(i),On.rotateY(Math.PI);let s=On.position.distanceTo(i);No.scale.set(1,s,1),No.position.copy(On.position).lerp(i,.5),No.quaternion.setFromUnitVectors(new C(0,-1,0),i.clone().sub(On.position).normalize())}function gM(n){let e=ct.side==="left"?1:-1,t=zi.clientWidth||1,i=zi.clientHeight||1;As.aspect=t/i;let s=ct.place==="prop"||ct.place==="help",r=t<i,a=(s?4.4:Ps()?3:2.5)*(r?1.25:1);ct.orbit=Math.sin(n*.18)*.12;let o=.95+ct.orbit,c=new C(s?e*.7:0,Ps()?.6:.5,Ps()?.2:.25);As.position.set(c.x+e*Math.sin(o)*a,c.y+.55,c.z+Math.cos(o)*a),As.lookAt(c),As.fov=r?46:t>i*1.6?44:36,!r&&t>i*1.6&&nr?.id==="obView"?As.setViewOffset(t,i,t*.24,0,t,i):As.clearViewOffset(),As.updateProjectionMatrix()}function A0(n){if(Fo=requestAnimationFrame(A0),!nr||!nr.isConnected||nr.offsetParent===null)return;let e=hM(),t=nr.clientWidth,i=nr.clientHeight;(zi.width!==Math.round(t*e.getPixelRatio())||zi.height!==Math.round(i*e.getPixelRatio()))&&e.setSize(t,i,!1);let s=n/1e3,r=0;if(ct.mode==="demo"){let o=Do((n-ct.t0)/1e3,ct.holdS);if(r=o.k,o.phase!==ct.phase||o.cycle!==ct.cycle){ct.phase=o.phase,ct.cycle=o.cycle;for(let c of w0)c(o.phase,o.cycle)}}else ct.mode==="pose"&&(r=ct.pose);let a=ct.side==="left"?"right":"left";y0(sr[ct.side],g0(ct.exercise,r,ct.mode==="live"?ct.live??0:null)),y0(sr[a],g0(ct.exercise,0,null)),mM(s),gM(s),md.position.y=-.35+Math.sin(s*.8)*.015,e.render(un,As)}var hn={mount(n){if(nr=n,!n){cancelAnimationFrame(Fo),Fo=0,zi.remove();return}zi.parentElement!==n&&n.appendChild(zi),Fo||(Fo=requestAnimationFrame(A0))},set(n){let e=n.exercise&&n.exercise!==ct.exercise||n.mode&&n.mode!==ct.mode||n.holdS!==void 0&&n.holdS!==ct.holdS;Object.assign(ct,n),e&&(ct.t0=performance.now(),ct.cycle=0,ct.phase="START"),R0()},restart(){ct.t0=performance.now(),ct.cycle=0},onPhase(n){w0.push(n)},get phase(){return ct.phase},get cycle(){return ct.cycle}};R0();window.__coach={st:ct,api:hn};var yM=new URLSearchParams(location.search),I0=yM.get("sim")==="1",C0=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},L0=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],xM=(n,e)=>Math.acos(Math.max(-1,Math.min(1,L0(n,e))))*180/Math.PI,Rt={g:null,t:-1,on:!1,denied:!1,ref:null,end:null},P0=!1;function vM(n){let e=n.accelerationIncludingGravity;if(!e||e.x==null||e.y==null||e.z==null)return;let t=C0([e.x,e.y,e.z]);Rt.g=Rt.g?C0(Rt.g.map((i,s)=>i+(t[s]-i)*.25)):t,Rt.t=performance.now()}async function D0(){if(I0)return Rt.on=!0,!0;if(Rt.on)return!0;try{let n=window.DeviceMotionEvent;if(!n)throw new Error("none");if(typeof n.requestPermission=="function"&&await n.requestPermission()==="denied")throw new Error("denied")}catch{return Rt.denied=!0,!1}return P0||(addEventListener("devicemotion",vM),P0=!0),Rt.on=!0,!0}function qh(){Rt.ref=null,Rt.end=null}var _M={march:20,slide:30,knee:0,ankle:0};function bM(n){let e=0;if(qt.pose==="end")e=1;else if(qt.pose==="cycle"){let i=(n-qt.t0)/1e3%5.2,s=r=>r*r*(3-2*r);e=i<1.2?0:i<2?s((i-1.2)/.8):i<3.6?1:i<4.4?1-s((i-3.6)/.8):0}let t=((_M[qt.exercise]||20)*e+(Math.random()-.5)*.4)*Math.PI/180;return[0,Math.sin(t),Math.cos(t)]}function N0(n){I0&&(Rt.g=bM(n),Rt.t=n);let e=Rt.g;if(!Rt.on||!e||n-Rt.t>500)return{valid:!1,deg:0,reason:"sensor"};Rt.ref||(Rt.ref=e.slice());let t=xM(e,Rt.ref);if(Rt.end){let i=Rt.end.map((s,r)=>s-Rt.ref[r]);L0(e.map((s,r)=>s-Rt.ref[r]),i)<0&&(t=-t)}return{valid:!0,deg:t,reason:""}}function Yh(n){Rt.g&&(n==="start"?(Rt.ref=Rt.g.slice(),Rt.end=null):Rt.end=Rt.g.slice())}var F0=["march","slide"];var SM=115,MM=1800*1e3,EM=300*1e3,qe=n=>document.getElementById(n),rr=new URLSearchParams(location.search),H0=qe("video"),ar=qe("poseCv"),z0=ar.getContext("2d"),rs=a0(H0),st={screen:"none",calStage:"start",voice:!1,preserve:0,notice:""},Q={config:null,start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,lastInfer:-1,started:0,lastActivity:0,lastSpeech:-1e9,background:null,bgCheckAt:0,anchor:null,modelReady:!1},Bo=0;function Je(n,e){let t=qe(n);t.textContent!==e&&(t.textContent=e)}function Rn(n,e=!1){if(!(!e&&!st.voice)&&!(!e&&performance.now()-Q.lastSpeech<2500))try{let t=window.speechSynthesis;if(!t||!window.SpeechSynthesisUtterance)return;if(e)t.cancel();else if(t.speaking)return;let i=new SpeechSynthesisUtterance(n);i.lang="en-US",i.rate=.86,i.volume=.8,t.speak(i),Q.lastSpeech=performance.now()}catch{}}function Sd(){try{window.speechSynthesis?.cancel()}catch{}}var G0=["start","ob","cal","over"];function aa(n){st.screen=n;let e=n==="ob"?"ob":n==="cal"?"cal":n==="done"?"over":"";for(let s of G0)qe(s).classList.toggle("hidden",s!==e);qe("tbar").classList.toggle("hidden",n!=="play"),qe("dock").classList.toggle("hidden",n!=="play"||er||gn()),hn.mount(n==="ob"?qe("obView"):n==="cal"?qe("calCoach"):null);let t=qe("camStage"),i=qe(n==="play"?"dock":"calStageHome");t.parentElement!==i&&i.appendChild(t)}var bd=null;async function Jh(){try{!bd&&navigator.wakeLock?.request&&!document.hidden&&(bd=await navigator.wakeLock.request("screen"))}catch{}}function as(){Oh(rs),cancelAnimationFrame(Bo),Bo=0,Q.modelReady=!1,Q.lastInfer=-1,z0.clearRect(0,0,ar.width,ar.height),bd?.release().catch(()=>{}),bd=null}var Zh=["move","side","dose","place"],xd=["knee","march","slide","ankle"],U0={knee:"Sitting. Straighten the knee, hold if prescribed, lower it.",march:"Sitting. Lift the thigh off the chair, hold if prescribed, lower it.",slide:"Lying on your back. Slide the heel in, then back out.",ankle:"Sitting. Lift the toes, hold if prescribed, lower them."},TM={knee:["Rest","Straighten the knee","Hold","Lower it"],march:["Rest","Lift the thigh","Hold","Lower it"],slide:["Rest","Slide the heel in","Hold","Slide it back out"],ankle:["Rest","Lift the toes","Hold","Lower them"]},wM={START:0,OUT:1,HOLD:2,RETURN:3},_d=[{id:"leg",title:"On my leg",text:"Hold it flat on your thigh. It feels your leg move. No camera."},{id:"prop",title:"Propped up",text:"Lean it up about three big steps away, side-on. The front camera watches."},{id:"help",title:"Someone holds it",text:"A helper points the back camera at you from the side."}],ge={step:"move",exercise:"knee",side:null,reps:0,hold:0,ok:!1,place:null};function gn(){return ge.place==="leg"}function RM(n){return _d.filter(e=>e.id!=="leg"||F0.includes(n))}function V0(){dn.stopRound(),as(),aa("ob"),Gi(ge.step)}function Gi(n){ge.step=n;for(let t of document.querySelectorAll("#ob [data-step]"))t.hidden=t.dataset.step!==n;[...qe("obSteps").children].forEach((t,i)=>t.classList.toggle("on",i<=Zh.indexOf(n)));let e=oi[ge.exercise];if(n==="move")Je("obTitle","Which movement was prescribed?"),Je("exName",e.label),Je("exHow",U0[ge.exercise]),hn.set({exercise:ge.exercise,side:ge.side||"left",holdS:1,place:null,mode:"demo",highlight:!0}),Rn(`${e.label}. ${U0[ge.exercise]}`);else if(n==="side"){Je("obTitle","Which leg?"),hn.set({exercise:ge.exercise,side:ge.side||"left",place:null,mode:"demo"});for(let t of document.querySelectorAll("[data-side]"))t.classList.toggle("sel",t.dataset.side===ge.side);Rn("Which leg?")}else if(n==="dose")Je("obTitle","How many, and how long a hold?"),hn.set({exercise:ge.exercise,side:ge.side,holdS:Math.max(.5,ge.hold),place:null,mode:"demo"}),oa(),Rn("Set the repetitions and hold your clinician prescribed.");else{Je("obTitle","Where will the phone be?");let t=RM(ge.exercise);(!ge.place||!t.some(i=>i.id===ge.place))&&(ge.place=t[0].id),qe("places").replaceChildren(...t.map(i=>{let s=document.createElement("button");return s.className="placecard"+(i.id===ge.place?" sel":""),s.dataset.place=i.id,s.setAttribute("aria-pressed",String(i.id===ge.place)),s.innerHTML="<b></b>",s.querySelector("b").textContent=i.title,s.setAttribute("aria-label",`${i.title}. ${i.text}`),s.addEventListener("click",()=>{ge.place=i.id,Gi("place")}),s})),Je("placeHow",_d.find(i=>i.id===ge.place).text),Je("placeNote",t.length<_d.length?`${e.label} doesn\u2019t move the thigh, so it needs a camera.`:""),Je("placeErr",""),hn.set({exercise:ge.exercise,side:ge.side,holdS:Math.max(.5,ge.hold),place:ge.place,mode:"demo"}),Rn(_d.find(i=>i.id===ge.place).text)}Md()}function oa(){Je("repsVal",ge.reps?String(ge.reps):"\u2013"),Je("holdVal",ge.hold?`${ge.hold} s`:"None"),qe("repsDown").disabled=ge.reps<=1,qe("repsUp").disabled=ge.reps>=Zt.maxReps,qe("holdDown").disabled=ge.hold<=0,qe("holdUp").disabled=ge.hold>=10,qe("okCard").classList.toggle("sel",ge.ok),qe("okCard").setAttribute("aria-pressed",String(ge.ok));let n=[!ge.reps&&"repetitions",!ge.ok&&"clinician approval"].filter(Boolean);qe("doseGo").disabled=n.length>0,Je("doseErr",n.length?"Still needed: "+n.join(", ")+".":"")}function Md(){if(st.screen!=="ob")return;let n=wM[hn.phase],e=TM[ge.exercise][n];n===2&&ge.step==="dose"&&(e=ge.hold?`Hold ${ge.hold} s`:"No hold"),ge.step==="dose"&&ge.reps&&(e+=` \xB7 rep ${Math.min(ge.reps,hn.cycle+1)} of ${ge.reps}`),ge.step==="side"&&!ge.side&&(e=(hn.cycle%2?"Right leg":"Left leg")+" \xB7 "+e),Je("obCue",e)}hn.onPhase((n,e)=>{st.screen==="ob"&&ge.step==="side"&&!ge.side&&hn.set({side:e%2?"right":"left"}),Md()});function Ed(n,e){let t=qe(n),i=0,s=0,r=()=>{clearTimeout(i),i=0};t.addEventListener("pointerdown",a=>{a.preventDefault(),e(),s=420;let o=()=>{i=window.setTimeout(()=>{e(),s=Math.max(70,s*.7),o()},s)};o()});for(let a of["pointerup","pointerleave","pointercancel"])t.addEventListener(a,r);t.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),e())})}Ed("repsUp",()=>{ge.reps=Math.min(Zt.maxReps,ge.reps+1),oa(),Md()});Ed("repsDown",()=>{ge.reps=Math.max(1,ge.reps-1),oa(),Md()});Ed("holdUp",()=>{ge.hold=Math.min(10,ge.hold+1),hn.set({holdS:Math.max(.5,ge.hold)}),oa()});Ed("holdDown",()=>{ge.hold=Math.max(0,ge.hold-1),hn.set({holdS:Math.max(.5,ge.hold)}),oa()});qe("okCard").addEventListener("click",()=>{ge.ok=!ge.ok,oa()});function jh(n){let e=(xd.indexOf(ge.exercise)+n+xd.length)%xd.length;ge.exercise=xd[e],Gi("move")}qe("exPrev").addEventListener("click",()=>jh(-1));qe("exNext").addEventListener("click",()=>jh(1));{let n=0;qe("obView").addEventListener("pointerdown",e=>{n=e.clientX}),qe("obView").addEventListener("pointerup",e=>{ge.step==="move"&&Math.abs(e.clientX-n)>50&&jh(e.clientX<n?1:-1)})}qe("moveGo").addEventListener("click",()=>Gi("side"));for(let n of document.querySelectorAll("[data-side]"))n.addEventListener("click",()=>{ge.side=n.dataset.side,hn.set({side:ge.side});for(let e of document.querySelectorAll("[data-side]"))e.classList.toggle("sel",e===n);setTimeout(()=>{ge.step==="side"&&Gi("dose")},350)});qe("doseGo").addEventListener("click",()=>{qe("doseGo").disabled||Gi("place")});qe("obBack").addEventListener("click",()=>{let n=Zh.indexOf(ge.step);n<=0?q0():Gi(Zh[n-1])});qe("obVoice").addEventListener("click",()=>{st.voice=!st.voice,qe("obVoice").setAttribute("aria-pressed",String(st.voice)),qe("obVoice").classList.toggle("sel",st.voice),st.voice?Rn(qe("obTitle").textContent||"",!0):Sd()});qe("placeGo").addEventListener("click",async()=>{let n=Uh(ge.exercise,ge.side||"",ge.reps,ge.hold*1e3);if(!n||!ge.ok){Gi("dose");return}if(ge.place==="leg"&&!await D0()){ge.place="prop",Gi("place"),Je("placeErr","This phone won\u2019t share its motion sensor. Prop it up instead.");return}Q.config=n,qt.exercise=n.exercise,qt.side=n.side,st.preserve=0,Kh(0)});function Kh(n){let e=Q.config;st.preserve=n,st.calStage="start",qt.pose="start",Object.assign(Q,{start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,background:null,anchor:null}),qe("calRec").disabled=!0,qe("calRetry").hidden=!0;let t=gn();qe("cal").classList.toggle("leg",t),Je("calTitle",t?"Rest your leg, phone flat on your thigh.":"Show the coach\u2019s start position."),Je("calText",t?"Hold the phone with one hand, screen up. The coach moves with your leg. Then record the start.":`Helper: aim at the ${oi[e.exercise].jointNames.join(", ").toLowerCase()}. ${oi[e.exercise].view}. Then record the start.`),Je("calRec","Record start"),Je("calErr",""),X0(null),aa("cal"),hn.set({exercise:e.exercise,side:e.side,place:ge.place,mode:t?"live":"pose",pose:0,live:0,highlight:!0}),t?(qh(),Q.modelReady=!0,Q.started=performance.now(),Q.lastActivity=Q.started,Jh(),$h()):Q.modelReady?$h():W0()}async function W0(){let n=rs.generation+1;Je("camLabel",er?"Simulated body":"Allow camera"),Je("calErr",""),qe("calRetry").hidden=!0,Q.started=performance.now(),Q.lastActivity=Q.started;try{let e=ge.place==="help"?"environment":"user";if(Je("camLabel",er?"Simulated body":"Live camera \xB7 loading tracking"),await o0(rs,e,()=>{st.screen==="play"?(Td("Camera disconnected."),as()):Ho("Camera disconnected. Retry with your helper.")}),n!==rs.generation)return;Q.modelReady=!0,Je("camLabel","Find the required joints"),Rn("Camera on. Ask your helper to aim the phone at the required joints."),Jh(),$h()}catch(e){Ho(String(e?.message||"The camera could not start."))}}function Ho(n){as(),Je("camLabel","Camera off"),Je("calErr",n),qe("calRetry").hidden=!1,qe("calRec").disabled=!0,st.screen!=="cal"&&aa("cal"),Rn("The camera is unavailable. Ask your helper to check the setup.")}function X0(n){let e=gn()?["Motion sensor"]:Q.config?oi[Q.config.exercise].jointNames:[],t=qe("joints"),i=e.map((s,r)=>s+String(!!n?.visible?.[r])).join("|");t.dataset.key!==i&&(t.dataset.key=i,t.replaceChildren(...e.map((s,r)=>{let a=document.createElement("span");return a.className="joint"+(n?.visible?.[r]?" ok":""),a.textContent=(n?.visible?.[r]?"\u2713 ":"")+s,a})))}function AM(){if(st.screen!=="cal"||!Q.measure?.valid||performance.now()-Q.lastInfer>350)return;let n=Fh(Q.samples);if(!n){Je("calErr","Wait for a stable view.");return}if(st.calStage==="start"){gn()?(Yh("start"),Q.start={value:0,spread:n.spread}):Q.start=n,st.calStage="end",qt.pose="end",Q.samples=[],qe("calRec").disabled=!0,gn()||hn.set({pose:1}),Je("calTitle",gn()?"Now move to your prescribed end point.":"Now the coach\u2019s end position."),Je("calText","Only as far as prescribed. Never farther to satisfy the game."),Je("calRec","Record endpoint"),Rn("Record the approved endpoint. Do not move farther for the camera.");return}gn()&&Yh("end");let e=n0(Q.start,n);if(!e){gn()&&(qh(),st.calStage="start",qt.pose="start",Q.start=null,Q.samples=[],Je("calRec","Record start"),Je("calTitle","Rest your leg, phone flat on your thigh.")),Je("calErr",gn()?"The phone barely tilted between the two positions. Keep it flat on the thigh and record again; do not increase the range.":"The two positions look the same to the camera. Reposition the camera or play by touch; do not increase the range.");return}let t=i0(Q.config,e);if(!t){Je("calErr","The prescription or calibration is invalid.");return}t.count=st.preserve,Q.cycle=t,Q.samples=[],Q.lastActivity=performance.now(),qt.pose="cycle",qt.t0=performance.now(),dn.therapy.trigger=ge.place==="prop"?"auto":"tap",dn.therapy.holdS=Q.config.holdMs/1e3,st.preserve===0&&dn.startRound("therapy"),dn.therapy.resting=!1,aa("play"),ra(),Rn(ge.place==="prop"?"Lift to aim the robot at the louse. Hold it there and the laser fires. Lower to reload.":"Lift to aim the robot at the louse. Hold, then tap to fire. Lower to reload.")}function Td(n){Q.cycle&&(Q.cycle=ss(Q.cycle,"camera"),Q.needsReframe=!0,Q.manualRest=!0,st.notice=n+(gn()?" Record the start and end positions again.":" Ask your helper to reframe and record the positions again."),ra())}function ra(){if(st.screen!=="play"||!Q.cycle||!Q.config)return;let n=Q.cycle,e=oi[Q.config.exercise],t=Q.needsReframe?gn()?"Record the positions again":"Camera needs adjustment":Q.manualRest?"Resting":n.phase==="START"?"Return to start":n.phase==="OUT"?e.out:n.phase==="HOLD"?"Hold as prescribed":n.phase==="RETURN"?e.back:"Session complete";Je("tTitle",t),Je("tCount",`${n.count} / ${n.limit}`),Je("tText",st.notice||(Q.manualRest?"Completed repetitions are saved.":dn.therapy.trigger==="auto"?"Lift to aim, hold, and it fires. Lower to reload. Only within your approved range.":"Lift to aim, hold, tap to fire. Lower to reload. Only within your approved range."));let i=["START","OUT","HOLD","RETURN"],s=qe("phases").children;for(let c=0;c<4;c++)s[c].classList.toggle("active",!Q.manualRest&&i[c]===n.phase),s[c].classList.toggle("past",i.indexOf(n.phase)>c),c===2&&(s[c].hidden=n.holdMs===0);Je("tRest",Q.needsReframe?gn()?"Record again":"Reframe camera":Q.manualRest?"Resume":"Rest");let r=qe("tFig"),a=Math.min(devicePixelRatio||1,2);r.width!==r.clientWidth*a&&(r.width=r.clientWidth*a,r.height=r.clientHeight*a);let o=r.getContext("2d");o.setTransform(a,0,0,a,0,0),o.clearRect(0,0,r.clientWidth,r.clientHeight),ld(o,0,0,r.clientWidth,r.clientHeight,Q.config.exercise,Q.manualRest?0:n.progress,{color:n.phase==="HOLD"?"#b8ffcf":"#5dff8c"}),dn.therapy.resting=Q.manualRest||Q.needsReframe||!Q.measure?.valid,dn.therapy.progress=dn.therapy.resting?0:n.progress}function k0(n,e,t){if(!Q.cycle||Q.needsReframe||Q.manualRest){ra();return}if(t){Td("The camera view or lighting changed.");return}let i=s0(Q.cycle,n.value,e,n.valid);Q.cycle=i.state,i.event==="lost"?st.notice="Tracking paused. Start again from the recorded position.":i.event==="reset"?st.notice="Return to your recorded start. Do not increase the movement.":i.event==="hold-interrupted"?st.notice="Hold interrupted. Rest, or return to your starting position.":(i.event!=="none"||n.valid)&&(st.notice="");let s=oi[Q.config.exercise];i.event==="ready"&&Rn(s.out),i.event==="endpoint"&&(Q.lastActivity=e,dn.tone(700,900,.12,"sine",.05),Rn(Q.cycle.phase==="HOLD"?"Hold only as prescribed.":"Return to your starting position.")),i.event==="return"&&Rn("Return to your starting position."),(i.event==="rep"||i.event==="complete")&&(Q.lastActivity=e,dn.therapyRep(Q.cycle.count),Rn(i.event==="complete"?"Session complete. Rest comfortably.":`${Q.cycle.count}.`)),ra(),i.event==="complete"&&wd(!0)}var Qh=document.createElement("canvas");Qh.width=32;Qh.height=24;var O0=Qh.getContext("2d",{willReadFrequently:!0});function CM(n){if(er||n-Q.bgCheckAt<300)return!1;Q.bgCheckAt=n;try{O0.drawImage(H0,0,0,32,24);let e=O0.getImageData(0,0,32,24).data,t=[];for(let r=0;r<24;r++)for(let a=0;a<32;a++){if(a>3&&a<28&&r>3&&r<20)continue;let o=(r*32+a)*4;t.push(e[o]*.299+e[o+1]*.587+e[o+2]*.114|0)}let i=Q.background;if(Q.background=t,!i||i.length!==t.length)return!1;let s=0;for(let r=0;r<t.length;r++)Math.abs(t[r]-i[r])>32&&s++;return s/t.length>.48}catch{return!1}}function B0(n,e){X0(n);let t=n.valid&&!e;if(qe("camStage").classList.toggle("ready",t),!t){Q.samples=[],qe("calRec").disabled=!0,Je("camLabel",e?"Camera view changed":n.reason==="small"?"Move phone closer":"Show required joints"),Je("calErr",e?"Keep the phone stationary.":n.reason==="small"?"Ask the helper to bring the phone closer.":"Adjust the phone, not your body."),e&&st.calStage==="end"&&(Q.start=null,st.calStage="start",qt.pose="start",Je("calRec","Record start"),Je("calTitle","Record the starting position."));return}Q.samples.push(n.value),Q.samples.length>Zt.maxSamples&&Q.samples.shift();let i=Fh(Q.samples);qe("calRec").disabled=!i,Je("camLabel",i?"Steady \xB7 ready to record":"Hold the position comfortably"),Je("calErr","")}function PM(n){if(!Q.modelReady||!Q.config||n-Q.lastInfer<SM)return;if(gn()){let s=N0(n);Q.lastInfer=n;let r={valid:s.valid,reason:s.valid?"":"sensor",ids:[],visible:[s.valid],value:s.valid?s.deg:void 0};Q.measure=r,s.valid&&Math.abs(s.deg-(Q.anchor?.x??s.deg))>1.5&&(Q.lastActivity=n),Q.anchor=s.valid?{x:s.deg,y:0}:null,st.screen==="cal"?(hn.set({live:Math.max(0,s.deg)}),B0(r,!1),s.valid||Je("calErr",Rt.on?"No motion reading yet. Keep the phone flat on the thigh, or go back and prop it up.":"The motion sensor is off.")):st.screen==="play"&&k0(r,n,!1);return}let e;try{e=l0(rs,n)}catch{st.screen==="play"?(Td("Body tracking failed."),as()):Ho("Body tracking failed. Retry the camera.");return}if(!e)return;Q.lastInfer=n;let t=t0(e.landmarks,Q.config.exercise,Q.config.side,e.w,e.h),i=CM(n);Q.measure=t,(ar.width!==e.w||ar.height!==e.h)&&(ar.width=e.w,ar.height=e.h),c0(z0,e.w,e.h,e.landmarks,t.ids,rs.mirror,Dh),t.valid&&t.anchor&&Q.anchor&&Math.hypot(t.anchor.x-Q.anchor.x,t.anchor.y-Q.anchor.y)>.006&&(Q.lastActivity=n),Q.anchor=t.valid?t.anchor:null,st.screen==="cal"?B0(t,i):st.screen==="play"&&(Je("camLabel",t.valid&&!i?"Joints tracked":i?"View changed":"Tracking lost"),qe("camStage").classList.toggle("ready",t.valid&&!i),k0(t,n,i))}function $h(){cancelAnimationFrame(Bo);let n=rs.generation,e=t=>{if(!(n!==rs.generation||st.screen!=="cal"&&st.screen!=="play")){if(!document.hidden){if(t-Q.started>MM||t-Q.lastActivity>EM){st.screen==="play"?wd(!1):Ho(gn()?"Paused after inactivity. Retry when ready.":"The camera turned off after inactivity. Retry when ready.");return}st.screen==="play"&&Q.lastInfer>=0&&t-Q.lastInfer>700&&Q.cycle&&!Q.manualRest&&(Q.cycle=ss(Q.cycle,"gap"),Q.measure=null,st.notice="Tracking paused. Return to the recorded starting position.",ra()),PM(t)}Bo=requestAnimationFrame(e)}};Bo=requestAnimationFrame(e)}function IM(){if(Q.cycle){if(Q.needsReframe){Kh(Q.cycle.count);return}Q.manualRest=!Q.manualRest,Q.cycle=ss(Q.cycle,"rest"),st.notice="",Q.manualRest?Rn("Rest comfortably."):(Q.lastActivity=performance.now(),qt.t0=performance.now(),Rn("Return to your recorded starting position.")),ra()}}function LM(n){if(Q.config)try{let e=JSON.parse(localStorage.getItem("penPatrolSessions")||"[]");e.push({at:new Date().toISOString(),exercise:Q.config.exercise,side:Q.config.side,done:n,reps:Q.config.reps,place:ge.place}),localStorage.setItem("penPatrolSessions",JSON.stringify(e.slice(-60)))}catch{}}function wd(n){let e=Q.cycle?.count??st.preserve,t=Q.config?.reps??0;as(),dn.stopRound(),dn.therapy.resting=!0,LM(e),Je("overTitle",n?"Pen clear.":"Enough for now.");let i=dn.therapy;Je("overWhy",`${e} / ${t} game-detected repetitions of ${Q.config?oi[Q.config.exercise].label.toLowerCase():"the exercise"}. Lice zapped: ${i.hits} of ${i.shots} shots. This is not a medical assessment. Rest comfortably.`),Je("overTrace","Saved on this phone only: date, exercise, side, phone placement and count."),Je("overScoreLabel","Repetitions"),Je("overScore",`${e} / ${t}`),document.body.classList.add("therapy-done"),aa("done"),Rn(n?"Session complete. Rest comfortably.":gn()?"Rest comfortably.":"Camera off. Rest comfortably.",st.voice)}function q0(){as(),Sd(),dn.stopRound(),document.body.classList.remove("therapy","therapy-done"),Q.cycle=null;for(let n of G0)qe(n).classList.toggle("hidden",n!=="start");qe("tbar").classList.add("hidden"),qe("dock").classList.add("hidden"),st.screen="none"}qe("therapyBtn").addEventListener("click",()=>{ge.step="move",V0()});qe("calRec").addEventListener("click",AM);qe("calRetry").addEventListener("click",()=>{if(gn()){Kh(st.preserve);return}st.calStage="start",qt.pose="start",Q.start=null,Q.samples=[],Je("calRec","Record start"),W0()});qe("calBack").addEventListener("click",()=>{st.preserve>0?wd(!1):(as(),aa("ob"),Gi("place"))});qe("tRest").addEventListener("click",IM);var vd=0;qe("tEnd").addEventListener("click",()=>{if(performance.now()-vd<3e3){vd=0,wd(!1);return}vd=performance.now(),Je("tEnd","Tap again to end"),setTimeout(()=>{performance.now()-vd>=2900&&Je("tEnd","End")},3e3)});qe("overHome").addEventListener("click",q0);qe("again").addEventListener("click",()=>document.body.classList.remove("therapy","therapy-done"));document.addEventListener("visibilitychange",()=>{if(!document.hidden){rs.stream&&Jh();return}Sd(),st.screen==="play"?(Td("The app was interrupted."),as()):st.screen==="cal"&&Q.modelReady&&Ho(gn()?"The app was interrupted. Record the positions again.":"The app was interrupted. Retry the camera.")});window.addEventListener("pagehide",()=>{Sd(),as()});if(rr.get("mode")==="therapy"){let n=rr.get("exercise"),e=rr.get("side"),t=Number(rr.get("reps")),i=Number(rr.get("hold")),s=rr.get("place");n&&n in oi&&(ge.exercise=n),(e==="left"||e==="right")&&(ge.side=e),Number.isInteger(t)&&t>=1&&t<=Zt.maxReps&&(ge.reps=t),Number.isInteger(i)&&i>=0&&i<=10&&(ge.hold=i),(s==="leg"||s==="prop"||s==="help")&&(ge.place=s),ge.step=rr.get("exercise")?ge.side?"dose":"side":"move",V0()}window.__therapy={ui:st,session:Q,sim:qt,ob:ge,tilt:Rt};var ci=n=>document.getElementById(n),DM=(n,e)=>{let t=ci(n);t.textContent!==e&&(t.textContent=e)},j0=ci("story"),or=ci("storyCv"),we=or.getContext("2d"),Ge=dn.demo,os=(n,e,t)=>new C(n,e,t),sf=()=>Ge.demo.hero.root.position;var Y0=[],li=()=>innerWidth>innerHeight;function rf(n,e,t,i,s=1.3){let r=li()?50:62,a=innerWidth/innerHeight,o=Math.tan(r/2*Math.PI/180),c=li()?.48:1,l=Math.max(2.4,e/(o*a*c)),d=o*l*a,u=o*l,h=os(n.x+(.5-t)*2*d,n.y+(i-.5)*2*u,n.z);Ge.cam(h.clone().add(os(0,0,l)),h,s)}function ef(n=.45,e=.55){let t=sf(),i=Ge.robotX(),s=os((t.x-.35+i)/2,.35,(t.z+Ge.ROBOT_Z)/2);rf(s,(i-t.x)/2+1,li()?.25:.5,li()?e:n)}var la=[{dur:4.6,kicker:"How it works",title:"A salmon pen in the fjord",body:"Farmed salmon circle inside a floating net pen, up to 200,000 fish in one.",enter(){Ge.cam(os(0,2.4,10),os(0,0,-2),9),setTimeout(()=>Ge.cam(os(0,.3,6.6),os(0,0,0),.7),60),Ge.robotY(1.2)}},{dur:5.4,kicker:"The problem",title:"Sea lice",body:"Parasites about the size of a grain of rice. They graze on the salmon\u2019s skin, and they breed fast.",enter(){rf(sf().clone(),1.05,li()?.25:.5,.42,1.6)},tick(n){let e=Ge.liceOn().length;e<3&&n>.9+e*.55&&Ge.infest(1)},callouts:[{at:()=>{let n=Ge.liceOn()[0];return n?Ge.world(n.mesh):sf()},text:"Sea louse \xB7 ~1 cm",dx:.18,dy:-.2,delay:1.4}]},{dur:6.2,kicker:"The machine",title:"An underwater laser robot",body:"It hangs in the pen on a cable and rides up and down. Thousands of them now patrol Norway\u2019s pens.",enter(){Ge.robotY(.4),rf(os(Ge.robotX(),.6,Ge.ROBOT_Z),.95,li()?.34:.62,.45,1.4)},callouts:[{at:()=>Ge.world(Ge.leds),text:"LEDs light the fish",dx:-.42,dy:-.12,delay:.9},{at:()=>Ge.world(Ge.lens),text:"Camera + laser lens",dx:-.42,dy:.05,delay:1.8},{at:()=>Ge.world(Ge.robot).add(os(0,1.3,0)),text:"Cable: moves it up and down",dx:-.36,dy:-.02,delay:2.7}]},{dur:5,kicker:"It looks",title:"It finds every louse",body:"Recognition software scans each passing fish and boxes the lice it can see.",enter(){ef(),Ge.infest(1)},tick(n){Ge.demo.boxes=Math.min(1,Math.max(0,(n-.8)/2.2))}},{dur:4.6,kicker:"It aims",title:"It locks on",body:"The robot rides to the louse\u2019s depth and aims from about two metres away.",enter(){Y0=Ge.liceOn();let n=Y0[0];n&&(Ge.robotY(Ge.world(n.mesh).y),Ge.demo.aim={fish:Ge.demo.hero,louse:n})}},{dur:5,kicker:"It fires",title:"A green pulse",body:"A short laser pulse knocks the louse off. The salmon swims on.",enter(){Ad=0},tick(n){let e=Ge.liceOn();Ad<2&&n>.6+Ad*1.9&&e[0]&&(Ge.robotY(Ge.world(e[0].mesh).y),Ge.zap(e[0]),Ad++,Ge.demo.aim=e[1]?{fish:Ge.demo.hero,louse:e[1]}:null)}},{dur:6,kicker:"Arcade",title:"You run the robot: tap",body:"Tap a louse and the robot fires. Miss and hit the fish, and its welfare drops.",enter(){ef(),Ge.demo.aim=null,Ge.liceOn().length<2&&Ge.infest(2-Ge.liceOn().length)},draw(n,e,t){let i=Ge.liceOn(),s=i[0]?Ge.screen(Ge.world(i[0].mesh)):{x:e/2,y:t/2},r=n%2.2,a=s.x+40*Math.max(0,1-r/.6),o=s.y+55*Math.max(0,1-r/.6)+12;r>.6&&r<1.2&&(we.strokeStyle=`rgba(255,255,255,${1.2-r})`,we.lineWidth=2,we.beginPath(),we.arc(s.x,s.y,8+(r-.6)*60,0,Math.PI*2),we.stroke()),NM(a,o,r>.6&&r<.8)},tick(n){let e=n%2.2,t=Ge.liceOn();e>.65&&!tf&&t[0]&&(tf=!0,Ge.robotY(Ge.world(t[0].mesh).y),setTimeout(()=>{let i=Ge.liceOn()[0];i&&Ge.zap(i)},350)),e<.3&&(tf=!1,t.length||Ge.infest(1))}},{dur:9.5,kicker:"Therapy",title:"Or your movement is the trigger",body:"In Therapy mode the camera counts each prescribed repetition. Start, move, hold, return: then it fires.",enter(){ef(.57,.74),Rd=-1,Ge.liceOn().length<2&&Ge.infest(2)},draw(n,e,t){let i=Do(n,.8),s=li()?Math.min(e*.3,220):Math.min(e*.62,260),r=s*.78,a=14,o=li()?10:Math.max(56,t*.08);we.fillStyle="rgba(3,22,28,.78)",nf(a,o,s,r,14),we.fill(),we.strokeStyle="rgba(93,255,140,.5)",we.lineWidth=1.5,nf(a,o,s,r,14),we.stroke(),ld(we,a+8,o+8,s-16,r*.62,"knee",i.k);let c=["START","OUT","HOLD","RETURN"],l=["Start","Move","Hold","Return"],d=(s-24)/4;for(let h=0;h<4;h++){let f=c[h]===i.phase,g=a+12+h*d,_=o+r*.7;we.fillStyle=f?"#5dff8c":"rgba(255,255,255,.08)",nf(g+2,_,d-4,22,7),we.fill(),we.fillStyle=f?"#062a12":"rgba(234,252,255,.8)",we.font=`${f?800:600} 11px system-ui`,we.textAlign="center",we.fillText(l[h],g+d/2,_+15)}we.fillStyle="#5dff8c",we.font="900 20px system-ui",we.textAlign="left",we.fillText(`${Math.min(3,i.cycle)} / 3`,a+14,o+r-12),we.fillStyle="rgba(234,252,255,.7)",we.font="600 11px system-ui",we.fillText("repetitions",a+62,o+r-14);let u=Ge.liceOn();if(u[0]){let h=Ge.screen(Ge.world(u[0].mesh));d0(we,h.x,h.y,17,i.k,i.phase==="HOLD")}},tick(n){let e=Do(n,.8),t=Ge.liceOn();t[0]&&(Ge.robotY(Ge.world(t[0].mesh).y),Ge.demo.aim={fish:Ge.demo.hero,louse:t[0]}),e.cycle>Rd&&(Rd>=0&&t[0]&&Ge.zap(t[0]),Rd=e.cycle,Ge.liceOn().length<2&&Ge.infest(1))}}],tf=!1,Rd=-1,Ad=0;function nf(n,e,t,i,s){we.beginPath(),we.moveTo(n+s,e),we.arcTo(n+t,e,n+t,e+i,s),we.arcTo(n+t,e+i,n,e+i,s),we.arcTo(n,e+i,n,e,s),we.arcTo(n,e,n+t,e,s),we.closePath()}function NM(n,e,t){we.save(),we.translate(n,e),we.scale(t?.9:1,t?.9:1),we.fillStyle="#ffffff",we.strokeStyle="rgba(0,30,30,.6)",we.lineWidth=2,we.beginPath(),we.roundRect(-5,-14,10,26,5),we.fill(),we.stroke(),we.beginPath(),we.roundRect(-9,4,22,22,8),we.fill(),we.stroke(),we.restore()}function FM(n,e,t,i,s){let r=e-n.delay;if(r<=0)return;let a=n.at(),o="isVector3"in a?Ge.screen(a):a,c=Math.min(li()?t*.47:t-16,Math.max(16,o.x+n.dx*Math.min(t,i))),l=Math.min(i*(li()?.85:.62),Math.max(li()?24:70,o.y+n.dy*i)),d=Math.min(1,r/.45);we.fillStyle="#ffffff",we.beginPath(),we.arc(o.x,o.y,3.5,0,Math.PI*2),we.fill(),we.strokeStyle=`rgba(255,255,255,${.7-r*1.4%1*.7})`,we.lineWidth=1.5,we.beginPath(),we.arc(o.x,o.y,4+r*1.4%1*14,0,Math.PI*2),we.stroke();let u=c,h=l+6;we.strokeStyle="rgba(255,255,255,.85)",we.lineWidth=1.4,we.beginPath(),we.moveTo(o.x,o.y);let f=Math.min(1,d*2);if(we.lineTo(o.x+(u-o.x)*f,o.y+(h-o.y)*f),we.stroke(),d<.5)return;let g=c<o.x;we.font="700 14px system-ui, sans-serif";let _=n.text,m=_.slice(0,Math.ceil(_.length*Math.min(1,(r-.25)/.6))),p=we.measureText(_).width,x=g?Math.max(8,u-p-6):Math.min((li()?t*.48:t)-p-8,u);we.beginPath(),we.moveTo(u,h),we.lineTo(g?x:x+p,h),we.globalAlpha=(d-.5)*2,we.stroke(),we.globalAlpha=1,we.textAlign="left",we.lineWidth=4,we.strokeStyle="rgba(0,30,30,.75)",we.strokeText(m,x,h-6),we.fillStyle=s===0?"#ffffff":"#dff8ff",we.fillText(m,x,h-6)}var Ri=-1,K0=0,Pd=0,af=0,ca=!1,Z0=ci("sKick"),$0=ci("sTitle"),J0=ci("sBody"),of=ci("sDots");function UM(n){Z0.textContent=n.kicker,$0.replaceChildren(...n.title.split(" ").flatMap((e,t)=>{let i=document.createElement("span");return i.textContent=e,i.style.animationDelay=`${.12+t*.07}s`,t?[document.createTextNode(" "),i]:[i]})),J0.textContent=n.body;for(let e of[Z0,$0,J0])e.classList.remove("in"),e.offsetWidth,e.classList.add("in");[...of.children].forEach((e,t)=>{e.classList.toggle("on",t<Ri),e.style.setProperty("--p",t<Ri?"1":"0")}),DM("sNext",Ri===la.length-1?"Done":"Next")}function Id(n){if(n>=la.length){cf();return}Ri=n,K0=performance.now()/1e3,UM(la[Ri]),la[Ri].enter?.()}function Q0(n){if(!ca)return;af=requestAnimationFrame(Q0);let e=n/1e3,t=Pd?Math.min(.05,e-Pd):0;Pd=e;let i=la[Ri],s=e-K0;i.tick?.(s,t);let r=Math.min(window.devicePixelRatio||1,2),a=innerWidth,o=innerHeight;(or.width!==Math.round(a*r)||or.height!==Math.round(o*r))&&(or.width=Math.round(a*r),or.height=Math.round(o*r)),we.setTransform(r,0,0,r,0,0),we.clearRect(0,0,a,o),i.callouts?.forEach((c,l)=>FM(c,s,a,o,l)),i.draw?.(s,a,o),of.children[Ri]?.style.setProperty("--p",String(Math.min(1,s/i.dur))),s>=i.dur&&Id(Ri+1)}function lf(){if(!ca){ca=!0;try{localStorage.setItem("penPatrolIntroSeen","1")}catch{}for(let n of["start","over"])ci(n).classList.add("hidden");j0.classList.remove("hidden"),of.replaceChildren(...la.map(()=>document.createElement("i"))),Ge.begin(),Pd=0,Id(0),af=requestAnimationFrame(Q0)}}function cf(){ca&&(ca=!1,cancelAnimationFrame(af),j0.classList.add("hidden"),we.clearRect(0,0,or.width,or.height),Ge.end(),ci("start").classList.remove("hidden"))}ci("howBtn").addEventListener("click",lf);ci("sSkip").addEventListener("click",n=>{n.stopPropagation(),cf()});ci("sNext").addEventListener("click",()=>Id(Ri+1));var Cd=new URLSearchParams(location.search),eg=!1;try{eg=!!localStorage.getItem("penPatrolIntroSeen")}catch{}(Cd.get("intro")==="1"||!eg&&Cd.get("intro")!=="0"&&!Cd.get("mode")&&Cd.get("sim")!=="1")&&setTimeout(lf,400);window.__explainer={play:lf,stop:cf,go:n=>Id(n),get scene(){return Ri},get playing(){return ca}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
