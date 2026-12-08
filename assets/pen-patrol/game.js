(()=>{var Xf=0,pu=1,qf=2;var ja=1,Yf=2,Or=3,Di=0,mn=1,Gn=2,Hs=0,Br=1,Vn=2,mu=3,gu=4,Zf=5;var zs=100,Jf=101,$f=102,jf=103,Kf=104,Qf=200,ep=201,tp=202,np=203,yu=204,xu=205,ip=206,sp=207,rp=208,ap=209,op=210,lp=211,cp=212,dp=213,up=214,hl=0,fl=1,pl=2,Sr=3,ml=4,gl=5,yl=6,xl=7,vu=0,hp=1,fp=2,Ni=0,_u=1,bu=2,Su=3,ms=4,Mu=5,Eu=6,Tu=7;var wu=300,Gs=301,Hr=302,Jl=303,$l=304,Zn=1e3,Ri=1001,vl=1002,rn=1003,pp=1004;var Ka=1005;var Dn=1006,jl=1007;var Ji=1008;var Wn=1009,Ru=1010,Au=1011,zr=1012,Kl=1013,_i=1014,bi=1015,Si=1016,Ql=1017,ec=1018,Vs=1020,Cu=35902,Pu=35899,Iu=1021,Lu=1022,Mi=1023,Yi=1026,$i=1027,Du=1028,tc=1029,gs=1030,nc=1031;var ic=1033,Qa=33776,eo=33777,to=33778,no=33779,sc=35840,rc=35841,ac=35842,oc=35843,lc=36196,cc=37492,dc=37496,uc=37488,hc=37489,io=37490,fc=37491,pc=37808,mc=37809,gc=37810,yc=37811,xc=37812,vc=37813,_c=37814,bc=37815,Sc=37816,Mc=37817,Ec=37818,Tc=37819,wc=37820,Rc=37821,Ac=36492,Cc=36494,Pc=36495,Ic=36283,Lc=36284,so=36285,Dc=36286;var ba=2300,_l=2301,cl=2302,tu=2303,nu=2400,iu=2401,su=2402;var mp=3200;var Nc=0,gp=1,cn="",zt="srgb",Sa="srgb-linear",Ma="linear",Rt="srgb";var dl=7680;var yp=519,xp=512,vp=513,_p=514,Nu=515,bp=516,Sp=517,Fu=518,Uu=519,ku=35044;var Ou="300 es",ii=2e3,Mr=2001;function Y0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Z0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mp(){let n=Er("canvas");return n.style.display="block",n}var of={},Tr=null;function Ea(...n){let e="THREE."+n.shift();Tr?Tr("log",e,...n):console.log(e,...n)}function Ep(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Ep(n);let e="THREE."+n.shift();if(Tr)Tr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=Ep(n);let e="THREE."+n.shift();if(Tr)Tr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ns(...n){let e=n.join(" ");e in of||(of[e]=!0,Je(...n))}function Tp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var wp={[hl]:hl,[pl]:yl,[ml]:ml,[Sr]:gl,[fl]:fl,[yl]:pl,[xl]:xl,[gl]:Sr},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,ya=Math.PI/180,wr=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Bu(n,e){return(n%e+e)%e}function J0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $0(n,e,t){return n!==e?(t-n)/(e-n):0}function xa(n,e,t){return(1-t)*n+t*e}function j0(n,e,t,i){return xa(n,e,1-Math.exp(-t*i))}function K0(n,e=1){return e-Math.abs(Bu(n,e*2)-e)}function Q0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function tg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ng(n,e){return n+Math.random()*(e-n)}function ig(n){return n*(.5-Math.random())}function sg(n){n!==void 0&&(lf=n);let e=lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rg(n){return n*ya}function ag(n){return n*wr}function og(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function lg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),u=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*u,l*h,o*c);break;case"YZY":n.set(l*h,o*d,l*u,o*c);break;case"ZXZ":n.set(l*u,l*h,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*d,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zu(n,e){if(e.constructor===Float32Array)return n;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gu(n,e){if(e.constructor===Float32Array)return n;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var kt={DEG2RAD:ya,RAD2DEG:wr,generateUUID:ji,clamp:ht,euclideanModulo:Bu,mapLinear:J0,inverseLerp:$0,lerp:xa,damp:j0,pingpong:K0,smoothstep:Q0,smootherstep:eg,randInt:tg,randFloat:ng,randFloatSpread:ig,seededRandom:sg,degToRad:rg,radToDeg:ag,isPowerOfTwo:og,ceilPowerOfTwo:lg,floorPowerOfTwo:Hu,setQuaternionFromProperEuler:cg,normalize:Gu,denormalize:zu},Zu=class Zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;var de=Zu,Nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==f||d!==g){let m=l*h+c*f+d*g+u*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,l=l*p+h*o,c=c*p+f*o,d=d*p+g*o,u=u*p+_*o}else{l=l*p+h*o,c=c*p+f*o,d=d*p+g*o,u=u*p+_*o;let v=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=v,c*=v,d*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-o*f,e[t+2]=c*g+d*f+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ju=class Ju{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*d,this.y=i+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Id.copy(this).projectOnVector(e),this.sub(Id)}reflect(e){return this.sub(Id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ju.prototype.isVector3=!0;var P=Ju,Id=new P,cf=new Nn,$u=class $u{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],E=s[4],S=s[7],R=s[2],T=s[5],y=s[8];return r[0]=a*_+o*v+l*R,r[3]=a*m+o*E+l*T,r[6]=a*p+o*S+l*y,r[1]=c*_+d*v+u*R,r[4]=c*m+d*E+u*T,r[7]=c*p+d*S+u*y,r[2]=h*_+f*v+g*R,r[5]=h*m+f*E+g*T,r[8]=h*p+f*S+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,f=c*r-a*l,g=t*u+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-d*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ld.makeScale(e,t)),this}rotate(e){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ld.makeRotation(-e)),this}translate(e,t){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ld.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$u.prototype.isMatrix3=!0;var st=$u,Ld=new st,df=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let n={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cn?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sa]:{primaries:e,whitePoint:i,transfer:Ma,toXYZ:df,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:df,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var xt=dg();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=Er("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ug=0,Rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dd(s[a].image)):r.push(Dd(s[a]))}else r=Dd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Dd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var hg=0,Nd=new P,Mn=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=Dn,a=Ji,o=Mi,l=Wn,c=n.DEFAULT_ANISOTROPY,d=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ji(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nd).x}get height(){return this.source.getSize(Nd).y}get depth(){return this.source.getSize(Nd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=wu;Mn.DEFAULT_ANISOTROPY=1;var ju=class ju{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(f+1)/2,R=(p+1)/2,T=(d+h)/4,y=(u+_)/4,M=(g+m)/4;return E>S&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=T/i,r=y/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=M/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=M/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(h-d)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ju.prototype.isVector4=!0;var Ot=ju,Sl=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Sl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ta=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Zl=class Zl{constructor(e,t,i,s,r,a,o,l,c,d,u,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,u,h,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,d,u,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*d,f=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*d,f=l*u,g=c*d,_=c*u;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*d,f=l*u,g=c*d,_=c*u;t[0]=h-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*d,f=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-h*u,t[8]=g*u+f,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-_*u}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+_,t[5]=a*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,pg)}lookAt(e,t,i){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),is.crossVectors(i,qn),is.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),is.crossVectors(i,qn)),is.normalize(),Uo.crossVectors(qn,is),s[0]=is.x,s[4]=Uo.x,s[8]=qn.x,s[1]=is.y,s[5]=Uo.y,s[9]=qn.y,s[2]=is.z,s[6]=Uo.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],E=i[7],S=i[11],R=i[15],T=s[0],y=s[4],M=s[8],D=s[12],A=s[1],L=s[5],U=s[9],H=s[13],I=s[2],B=s[6],V=s[10],O=s[14],ie=s[3],W=s[7],$=s[11],K=s[15];return r[0]=a*T+o*A+l*I+c*ie,r[4]=a*y+o*L+l*B+c*W,r[8]=a*M+o*U+l*V+c*$,r[12]=a*D+o*H+l*O+c*K,r[1]=d*T+u*A+h*I+f*ie,r[5]=d*y+u*L+h*B+f*W,r[9]=d*M+u*U+h*V+f*$,r[13]=d*D+u*H+h*O+f*K,r[2]=g*T+_*A+m*I+p*ie,r[6]=g*y+_*L+m*B+p*W,r[10]=g*M+_*U+m*V+p*$,r[14]=g*D+_*H+m*O+p*K,r[3]=v*T+E*A+S*I+R*ie,r[7]=v*y+E*L+S*B+R*W,r[11]=v*M+E*U+S*V+R*$,r[15]=v*D+E*H+S*O+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=l*f-c*h,E=o*f-c*u,S=o*h-l*u,R=a*f-c*d,T=a*h-l*d,y=a*u-o*d;return t*(_*v-m*E+p*S)-i*(g*v-m*R+p*T)+s*(g*E-_*R+p*y)-r*(g*S-_*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-i*a,E=t*l-s*a,S=t*c-r*a,R=i*l-s*o,T=i*c-r*o,y=s*c-r*l,M=d*_-u*g,D=d*m-h*g,A=d*p-f*g,L=u*m-h*_,U=u*p-f*_,H=h*p-f*m,I=v*H-E*U+S*L+R*A-T*D+y*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return e[0]=(o*H-l*U+c*L)*B,e[1]=(s*U-i*H-r*L)*B,e[2]=(_*y-m*T+p*R)*B,e[3]=(h*T-u*y-f*R)*B,e[4]=(l*A-a*H-c*D)*B,e[5]=(t*H-s*A+r*D)*B,e[6]=(m*S-g*y-p*E)*B,e[7]=(d*y-h*S+f*E)*B,e[8]=(a*U-o*A+c*M)*B,e[9]=(i*A-t*U-r*M)*B,e[10]=(g*T-_*S+p*v)*B,e[11]=(u*S-d*T-f*v)*B,e[12]=(o*D-a*L-l*M)*B,e[13]=(t*L-i*D+s*M)*B,e[14]=(_*E-g*R-m*v)*B,e[15]=(d*R-u*E+h*v)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,f=r*d,g=r*u,_=a*d,m=a*u,p=o*u,v=l*c,E=l*d,S=l*u,R=i.x,T=i.y,y=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+S)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(h+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+E)*y,s[9]=(m-v)*y,s[10]=(1-(h+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,d=1/o,u=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=d,pi.elements[5]*=d,pi.elements[6]*=d,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ii,l=!1){let c=this.elements,d=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ii)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Mr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ii,l=!1){let c=this.elements,d=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ii)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Mr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Zl.prototype.isMatrix4=!0;var Pt=Zl,sr=new P,pi=new Pt,fg=new P(0,0,0),pg=new P(1,1,1),is=new P,Uo=new P,qn=new P,hf=new Pt,ff=new Nn,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mg=0,pf=new P,rr=new Nn,Hi=new Pt,ko=new P,ca=new P,gg=new P,yg=new Nn,mf=new P(1,0,0),gf=new P(0,1,0),yf=new P(0,0,1),xf={type:"added"},xg={type:"removed"},ar={type:"childadded",child:null},Fd={type:"childremoved",child:null},an=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new yi,i=new Nn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new st}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ko.copy(e):ko.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ca,ko,this.up):Hi.lookAt(ko,ca,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Hi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),ar.child=e,this.dispatchEvent(ar),ar.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xg),Fd.child=e,this.dispatchEvent(Fd),Fd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new P(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Ud(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=Bu(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ud(a,r,e+1/3),this.g=Ud(a,r,e),this.b=Ud(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Rp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return xt.workingToColorSpace(Sn.copy(this),e),Math.round(ht(Sn.r*255,0,255))*65536+Math.round(ht(Sn.g*255,0,255))*256+Math.round(ht(Sn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=zt){xt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Oo);let i=xa(ss.h,Oo.h,t),s=xa(ss.s,Oo.s,t),r=xa(ss.l,Oo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Be;Be.NAMES=Rp;var wa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ra=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new P,zi=new P,kd=new P,Gi=new P,or=new P,lr=new P,vf=new P,Od=new P,Bd=new P,Hd=new P,zd=new Ot,Gd=new Ot,Vd=new Ot,Xi=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mi.subVectors(s,t),zi.subVectors(i,t),kd.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(zi),l=mi.dot(kd),c=zi.dot(zi),d=zi.dot(kd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(c*l-o*d)*h,g=(a*d-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return zd.setScalar(0),Gd.setScalar(0),Vd.setScalar(0),zd.fromBufferAttribute(e,t),Gd.fromBufferAttribute(e,i),Vd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zd,r.x),a.addScaledVector(Gd,r.y),a.addScaledVector(Vd,r.z),a}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),zi.subVectors(e,t),mi.cross(zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),mi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),Od.subVectors(e,i);let l=or.dot(Od),c=lr.dot(Od);if(l<=0&&c<=0)return t.copy(i);Bd.subVectors(e,s);let d=or.dot(Bd),u=lr.dot(Bd);if(d>=0&&u<=d)return t.copy(s);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(or,a);Hd.subVectors(e,r);let f=or.dot(Hd),g=lr.dot(Hd);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(lr,o);let m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return vf.subVectors(r,s),o=(u-d)/(u-d+(f-g)),t.copy(s).addScaledVector(vf,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Ho.subVectors(this.max,da),cr.subVectors(e.a,da),dr.subVectors(e.b,da),ur.subVectors(e.c,da),rs.subVectors(dr,cr),as.subVectors(ur,dr),Cs.subVectors(cr,ur);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Cs.z,Cs.y,rs.z,0,-rs.x,as.z,0,-as.x,Cs.z,0,-Cs.x,-rs.y,rs.x,0,-as.y,as.x,0,-Cs.y,Cs.x,0];return!Wd(t,cr,dr,ur,Ho)||(t=[1,0,0,0,1,0,0,0,1],!Wd(t,cr,dr,ur,Ho))?!1:(zo.crossVectors(rs,as),t=[zo.x,zo.y,zo.z],Wd(t,cr,dr,ur,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new P,new P,new P,new P,new P,new P,new P,new P],gi=new P,Bo=new xi,cr=new P,dr=new P,ur=new P,rs=new P,as=new P,Cs=new P,da=new P,Ho=new P,zo=new P,Ps=new P;function Wd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ps.fromArray(n,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),d=i.dot(Ps);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var jt=new P,Go=new de,_g=0,Ln=class extends Ai{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=bi,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.array)}};var Aa=class extends Ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ca=class extends Ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends Ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},bg=new xi,ua=new P,Xd=new P,Us=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Xd)),this.expandByPoint(ua.copy(e.center).sub(Xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sg=0,ni=new Pt,qd=new an,hr=new P,Yn=new xi,ha=new xi,sn=new P,Kt=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?Ca:Aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return qd.lookAt(e),qd.updateMatrix(),this.applyMatrix4(qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Yn.min,ha.min),Yn.expandByPoint(sn),sn.addVectors(Yn.max,ha.max),Yn.expandByPoint(sn)):(Yn.expandByPoint(ha.min),Yn.expandByPoint(ha.max))}Yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)sn.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),sn.add(hr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new P,l[D]=new P;let d=new P,u=new P,h=new P,f=new de,g=new de,_=new de,m=new P,p=new P;function v(D,A,L){c[D]=c[A]=c[L]=1,d.fromBufferAttribute(i,D),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,L),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),u.sub(d),h.sub(d),g.sub(f),_.sub(f);let U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(U),o[D].add(m),o[A].add(m),o[L].add(m),l[D].add(p),l[A].add(p),l[L].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,A=E.length;D<A;++D){let L=E[D],U=L.start,H=L.count;for(let I=U,B=U+H;I<B;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new P,R=new P,T=new P,y=new P;function M(D){T.fromBufferAttribute(s,D),y.copy(T);let A=o[D];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),R.crossVectors(y,A);let U=R.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,A=i.count;D<A;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,d=new P,u=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new Ln(h,d,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ku,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function _f(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ji()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var In=new P,Pa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.data.array)}},Yd=new P,Mg=new P,Eg=new st,zn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yd.subVectors(i,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Yd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Eg.getNormalMatrix(e),s=this.coplanarPoint(Yd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tg=0,Ci=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Br,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=xu,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=class extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,fa=new P,pr=new P,mr=new P,gr=new de,pa=new de,Ap=new Pt,Vo=new P,ma=new P,Wo=new P,bf=new de,Zd=new de,Sf=new de,vi=class extends an{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new El(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Pa(i,3,0,!1)),fr.setAttribute("uv",new Pa(i,2,3,!1))}this.geometry=fr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),Ap.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Xo(Vo.set(-.5,-.5,0),mr,a,pr,s,r),Xo(ma.set(.5,-.5,0),mr,a,pr,s,r),Xo(Wo.set(.5,.5,0),mr,a,pr,s,r),bf.set(0,0),Zd.set(1,0),Sf.set(1,1);let o=e.ray.intersectTriangle(Vo,ma,Wo,!1,fa);if(o===null&&(Xo(ma.set(-.5,.5,0),mr,a,pr,s,r),Zd.set(0,1),o=e.ray.intersectTriangle(Vo,Wo,ma,!1,fa),o===null))return;let l=e.ray.origin.distanceTo(fa);l<e.near||l>e.far||t.push({distance:l,point:fa.clone(),uv:Xi.getInterpolation(fa,Vo,ma,Wo,bf,Zd,Sf,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Xo(n,e,t,i,s,r){gr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(pa.x=r*gr.x-s*gr.y,pa.y=s*gr.x+r*gr.y):pa.copy(gr),n.copy(e),n.x+=pa.x,n.y+=pa.y,n.applyMatrix4(Ap)}var Wi=new P,Jd=new P,qo=new P,Yo=new P,Pr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jd.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(Jd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qo),o=Yo.dot(this.direction),l=-Yo.dot(qo),c=Yo.lengthSq(),d=Math.abs(1-a*a),u,h,f,g;if(d>0)if(u=a*l-o,h=a*o-l,g=r*d,u>=0)if(h>=-g)if(h<=g){let _=1/d;u*=_,h*=_,f=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jd).addScaledVector(qo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,E=i.z-a.z,S=Math.abs(l),R=Math.abs(c),T=Math.abs(d),y,M,D,A,L,U,H,I,B,V,O,ie;if(S>=R&&S>=T?(D=l,U=u,B=g,ie=p,l>=0?(y=c,M=d,A=h,L=f,H=_,I=m,V=v,O=E):(y=d,M=c,A=f,L=h,H=m,I=_,V=E,O=v)):R>=T?(D=c,U=h,B=_,ie=v,c>=0?(y=d,M=l,A=f,L=u,H=m,I=g,V=E,O=p):(y=l,M=d,A=u,L=f,H=g,I=m,V=p,O=E)):(D=d,U=f,B=m,ie=E,d>=0?(y=l,M=c,A=u,L=h,H=g,I=_,V=p,O=v):(y=c,M=l,A=h,L=u,H=_,I=g,V=v,O=p)),D===0)return null;let W=y/D,$=M/D,K=1/D,Ce=A-W*U,Ue=L-$*U,q=H-W*B,le=I-$*B,Ae=V-W*ie,Le=O-$*ie,ye=Ae*le-Le*q,De=Ce*Le-Ue*Ae,Ct=q*Ue-le*Ce;if(s){if(ye<0||De<0||Ct<0)return null}else if((ye<0||De<0||Ct<0)&&(ye>0||De>0||Ct>0))return null;let ze=ye+De+Ct;if(ze===0)return null;let $e=K*(ye*U+De*B+Ct*ie);return(ze>0?$e<0:$e>0)?null:this.at($e/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mf=new Pt,Is=new Pr,Zo=new Us,Ef=new P,Jo=new P,$o=new P,jo=new P,$d=new P,Ko=new P,Tf=new P,Qo=new P,Ee=class extends an{constructor(e=new Kt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],u=r[l];d!==0&&($d.fromBufferAttribute(u,e),a?Ko.addScaledVector($d,d):Ko.addScaledVector($d.sub(t),d))}t.add(Ko)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Zo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Zo,Ef)===null||Is.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(Mf.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Mf),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=E;S<R;S+=3){let T=o.getX(S),y=o.getX(S+1),M=o.getX(S+2);s=el(this,p,e,i,c,d,u,T,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=el(this,a,e,i,c,d,u,v,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=E;S<R;S+=3){let T=S,y=S+1,M=S+2;s=el(this,p,e,i,c,d,u,T,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,E=m+1,S=m+2;s=el(this,a,e,i,c,d,u,v,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wg(n,e,t,i,s,r,a,o){let l;if(e.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:n}}function el(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Jo),n.getVertexPosition(l,$o),n.getVertexPosition(c,jo);let d=wg(n,e,t,i,Jo,$o,jo,Tf);if(d){let u=new P;Xi.getBarycoord(Tf,Jo,$o,jo,u),s&&(d.uv=Xi.getInterpolatedAttribute(s,o,l,c,u,new de)),r&&(d.uv1=Xi.getInterpolatedAttribute(r,o,l,c,u,new de)),a&&(d.normal=Xi.getInterpolatedAttribute(a,o,l,c,u,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new P,materialIndex:0};Xi.getNormal(Jo,$o,jo,h.normal),d.face=h,d.barycoord=u}return d}var Tl=class extends Mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=rn,d=rn,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=new Us,Rg=new de(.5,.5),tl=new P,ls=class{constructor(e=new zn,t=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],E=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,f-d,p-g,R-v).normalize(),s[1].setComponents(c+a,f+d,p+g,R+v).normalize(),s[2].setComponents(c+o,f+u,p+_,R+E).normalize(),s[3].setComponents(c-o,f-u,p-_,R-E).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,f-h,p-m,R-S).normalize();else if(s[4].setComponents(c-l,f-h,p-m,R-S).normalize(),t===ii)s[5].setComponents(c+l,f+h,p+m,R+S).normalize();else if(t===Mr)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Rg.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new Pt,wl=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ls),i[s].setFromProjectionMatrix(wf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ir=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rf=new Pt,ru=new Pr,nl=new Us,il=new P,Ia=class extends an{constructor(e=new Kt,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;Rf.copy(s).invert(),ru.copy(e.ray).applyMatrix4(Rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){let m=c.getX(g);il.fromBufferAttribute(u,m),Af(il,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=h,_=f;g<_;g++)il.fromBufferAttribute(u,g),Af(il,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Af(n,e,t,i,s,r,a){let o=ru.distanceSqToPoint(n);if(o<t){let l=new P;ru.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var La=class extends Mn{constructor(e=[],t=Gs,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fn=class extends Mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Mn{constructor(e,t,i=_i,s,r,a,o=rn,l=rn,c,d=Yi,u=1){if(d!==Yi&&d!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Zi{constructor(e,t=_i,i=Gs,s,r,a=rn,o=rn,l,c=Yi){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class n extends Kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(u,2));function g(_,m,p,v,E,S,R,T,y,M,D){let A=S/y,L=R/M,U=S/2,H=R/2,I=T/2,B=y+1,V=M+1,O=0,ie=0,W=new P;for(let $=0;$<V;$++){let K=$*L-H;for(let Ce=0;Ce<B;Ce++){let Ue=Ce*A-U;W[_]=Ue*v,W[m]=K*E,W[p]=I,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=T>0?1:-1,d.push(W.x,W.y,W.z),u.push(Ce/y),u.push(1-$/M),O+=1}}for(let $=0;$<M;$++)for(let K=0;K<y;K++){let Ce=h+K+B*$,Ue=h+K+B*($+1),q=h+(K+1)+B*($+1),le=h+(K+1)+B*$;l.push(Ce,Ue,le),l.push(Ue,q,le),ie+=6}o.addGroup(f,ie,D),f+=ie,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cs=class n extends Kt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,f=2*u+h,g=i*2+r,_=s+1,m=new P,p=new P;for(let v=0;v<=g;v++){let E=0,S=0,R=0,T=0;if(v<=i){let D=v/i,A=D*Math.PI/2;S=-d-e*Math.cos(A),R=e*Math.sin(A),T=-e*Math.cos(A),E=D*u}else if(v<=i+r){let D=(v-i)/r;S=-d+D*t,R=e,T=0,E=u+D*h}else{let D=(v-i-r)/i,A=D*Math.PI/2;S=d+e*Math.sin(A),R=e*Math.cos(A),T=e*Math.sin(A),E=u+h+D*u}let y=Math.max(0,Math.min(1,E/f)),M=0;v===0?M=.5/s:v===g&&(M=-.5/s);for(let D=0;D<=s;D++){let A=D/s,L=A*Math.PI*2,U=Math.sin(L),H=Math.cos(L);p.x=-R*H,p.y=S,p.z=R*U,o.push(p.x,p.y,p.z),m.set(-R*H,T,R*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,y)}if(v>0){let D=(v-1)*_;for(let A=0;A<s;A++){let L=D+A,U=D+A+1,H=v*_+A,I=v*_+A+1;a.push(L,U,H),a.push(U,I,H)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ks=class n extends Kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,d=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ot=class n extends Kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],f=[],g=0,_=[],m=i/2,p=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(f,2));function v(){let S=new P,R=new P,T=0,y=(t-e)/i;for(let M=0;M<=r;M++){let D=[],A=M/r,L=A*(t-e)+e;for(let U=0;U<=s;U++){let H=U/s,I=H*l+o,B=Math.sin(I),V=Math.cos(I);R.x=L*B,R.y=-A*i+m,R.z=L*V,u.push(R.x,R.y,R.z),S.set(B,y,V).normalize(),h.push(S.x,S.y,S.z),f.push(H,1-A),D.push(g++)}_.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let A=_[D][M],L=_[D+1][M],U=_[D+1][M+1],H=_[D][M+1];(e>0||D!==0)&&(d.push(A,L,H),T+=3),(t>0||D!==r-1)&&(d.push(L,U,H),T+=3)}c.addGroup(p,T,0),p+=T}function E(S){let R=g,T=new de,y=new P,M=0,D=S===!0?e:t,A=S===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),g++;let L=g;for(let U=0;U<=s;U++){let I=U/s*l+o,B=Math.cos(I),V=Math.sin(I);y.x=D*V,y.y=m*A,y.z=D*B,u.push(y.x,y.y,y.z),h.push(0,A,0),T.x=B*.5+.5,T.y=V*.5*A+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){let H=R+U,I=L+U;S===!0?d.push(I,I+1,H):d.push(I+1,I,H),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lr=class n extends ot{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],h=i[s+1]-d,f=(a-d)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],a=[],o=new P,l=new Pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends $n{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends Dr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,f*=d,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Cf=new P,Pf=new P,jd=new Vu,Kd=new Vu,Qd=new Vu,Al=class extends $n{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Pf.subVectors(s[0],s[1]).add(s[0]),c=Pf);let u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Cf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),jd.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,_,m),Kd.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,_,m),Qd.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(jd.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Kd.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Qd.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return i.set(jd.calc(l),Kd.calc(l),Qd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function If(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Ag(n,e){let t=1-n;return t*t*e}function Cg(n,e){return 2*(1-n)*n*e}function Pg(n,e){return n*n*e}function va(n,e,t,i){return Ag(n,e)+Cg(n,t)+Pg(n,i)}function Ig(n,e){let t=1-n;return t*t*t*e}function Lg(n,e){let t=1-n;return 3*t*t*n*e}function Dg(n,e){return 3*(1-n)*n*n*e}function Ng(n,e){return n*n*n*e}function _a(n,e,t,i,s){return Ig(n,e)+Lg(n,t)+Dg(n,i)+Ng(n,s)}var Fa=class extends $n{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends $n{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y),_a(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends $n{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends $n{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends $n{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends $n{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y),va(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(If(o,l.x,c.x,d.x,u.x),If(o,l.y,c.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},au=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Al,CubicBezierCurve:Fa,CubicBezierCurve3:Cl,EllipseCurve:Dr,LineCurve:Ua,LineCurve3:Pl,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Il,SplineCurve:Oa}),Ll=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new au[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new au[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Os=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ua(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ka(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Fa(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Oa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Dr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nr=class extends Os{constructor(e){super(e),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Os().fromJSON(s))}return this}};function Fg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Cp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Hg(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,u=l;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<l&&(l=g),f>d&&(d=f),g>u&&(u=g)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return Ba(r,a,t,o,l,c,0),a}function Cp(n,e,t,i,s){let r;if(s===jg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Lf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Lf(a/i|0,n[a],n[a+1],r);return r&&Fr(r,r.next)&&(za(r),r=r.next),r}function Bs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ba(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Xg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?kg(n,i,s,r):Ug(n)){e.push(l.i,n.i,c.i),za(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Og(Bs(n),e),Ba(n,e,t,i,s,r,2)):a===2&&Bg(n,e,t,i,s,r):Ba(Bs(n),e,t,i,s,r,1);break}}}function Ug(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&ga(s,o,r,l,a,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(d,u,h),_=Math.max(o,l,c),m=Math.max(d,u,h),p=ou(f,g,e,t,i),v=ou(_,m,e,t,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=p&&S&&S.z<=v;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&ga(o,d,l,u,c,h,E.x,E.y)&&Gt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ga(o,d,l,u,c,h,S.x,S.y)&&Gt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=m&&E!==s&&E!==a&&ga(o,d,l,u,c,h,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ga(o,d,l,u,c,h,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Og(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Fr(i,s)&&Ip(i,t,t.next,s)&&Ha(i,s)&&Ha(s,i)&&(e.push(i.i,t.i,s.i),za(t),za(t.next),t=n=s),t=t.next}while(t!==n);return Bs(t)}function Bg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zg(a,o)){let l=Lp(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Ba(a,e,t,i,s,r,0),Ba(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Hg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Cp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Yg(c))}s.sort(zg);for(let r=0;r<s.length;r++)t=Gg(s[r],t);return t}function zg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Gg(n,e){let t=Vg(n,e);if(!t)return e;let i=Lp(t,n);return Bs(i,i.next),Bs(t,t.next)}function Vg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Fr(n,t))return t;do{if(Fr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Pp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Ha(t,n)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Wg(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Wg(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function Xg(n,e,t,i){let s=n;do s.z===0&&(s.z=ou(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qg(s)}function qg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ou(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Yg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Pp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ga(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Pp(n,e,t,i,s,r,a,o)}function Zg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jg(n,e)&&(Ha(n,e)&&Ha(e,n)&&$g(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||Fr(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fr(n,e){return n.x===e.x&&n.y===e.y}function Ip(n,e,t,i){let s=rl(Gt(n,e,t)),r=rl(Gt(n,e,i)),a=rl(Gt(t,i,n)),o=rl(Gt(t,i,e));return!!(s!==r&&a!==o||s===0&&sl(n,t,e)||r===0&&sl(n,i,e)||a===0&&sl(t,n,i)||o===0&&sl(t,e,i))}function sl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function rl(n){return n>0?1:n<0?-1:0}function Jg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ip(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ha(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function $g(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Lp(n,e){let t=lu(n.i,n.x,n.y),i=lu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lf(n,e,t,i){let s=lu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var cu=class{static triangulate(e,t,i=2){return Fg(e,t,i)}},Ds=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Df(e),Nf(i,e);let a=e.length;t.forEach(Df);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nf(i,t[l]);let o=cu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Df(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Nf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ga=class n extends Kt{constructor(e=new Nr([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Kg,E,S=!1,R,T,y,M;if(p){E=p.getSpacedPoints(d),S=!0,h=!1;let te=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(d,te),T=new P,y=new P,M=new P}h||(m=0,f=0,g=0,_=0);let D=o.extractPoints(c),A=D.shape,L=D.holes;if(!Ds.isClockWise(A)){A=A.reverse();for(let te=0,he=L.length;te<he;te++){let ce=L[te];Ds.isClockWise(ce)&&(L[te]=ce.reverse())}}function H(te){let ce=10000000000000001e-36,Se=te[0];for(let ve=1;ve<=te.length;ve++){let qe=ve%te.length,Pe=te[qe],Ke=Pe.x-Se.x,pt=Pe.y-Se.y,ct=Ke*Ke+pt*pt,N=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Se.x),Math.abs(Se.y)),vt=ce*N*N;if(ct<=vt){te.splice(qe,1),ve--;continue}Se=Pe}}H(A),L.forEach(H);let I=L.length,B=A;for(let te=0;te<I;te++){let he=L[te];A=A.concat(he)}function V(te,he,ce){return he||et("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(he,ce)}let O=A.length;function ie(te,he,ce){let Se,ve,qe,Pe=te.x-he.x,Ke=te.y-he.y,pt=ce.x-te.x,ct=ce.y-te.y,N=Pe*Pe+Ke*Ke,vt=Pe*ct-Ke*pt;if(Math.abs(vt)>Number.EPSILON){let dt=Math.sqrt(N),mt=Math.sqrt(pt*pt+ct*ct),_e=he.x-Ke/dt,_t=he.y+Pe/dt,Ne=ce.x-ct/mt,Qe=ce.y+pt/mt,w=((Ne-_e)*ct-(Qe-_t)*pt)/(Pe*ct-Ke*pt);Se=_e+Pe*w-te.x,ve=_t+Ke*w-te.y;let x=Se*Se+ve*ve;if(x<=2)return new de(Se,ve);qe=Math.sqrt(x/2)}else{let dt=!1;Pe>Number.EPSILON?pt>Number.EPSILON&&(dt=!0):Pe<-Number.EPSILON?pt<-Number.EPSILON&&(dt=!0):Math.sign(Ke)===Math.sign(ct)&&(dt=!0),dt?(Se=-Ke,ve=Pe,qe=Math.sqrt(N)):(Se=Pe,ve=Ke,qe=Math.sqrt(N/2))}return new de(Se/qe,ve/qe)}let W=[];for(let te=0,he=B.length,ce=he-1,Se=te+1;te<he;te++,ce++,Se++)ce===he&&(ce=0),Se===he&&(Se=0),W[te]=ie(B[te],B[ce],B[Se]);let $=[],K,Ce=W.concat();for(let te=0,he=I;te<he;te++){let ce=L[te];K=[];for(let Se=0,ve=ce.length,qe=ve-1,Pe=Se+1;Se<ve;Se++,qe++,Pe++)qe===ve&&(qe=0),Pe===ve&&(Pe=0),K[Se]=ie(ce[Se],ce[qe],ce[Pe]);$.push(K),Ce=Ce.concat(K)}let Ue;if(m===0)Ue=Ds.triangulateShape(B,L);else{let te=[],he=[];for(let ce=0;ce<m;ce++){let Se=ce/m,ve=f*Math.cos(Se*Math.PI/2),qe=g*Math.sin(Se*Math.PI/2)+_;for(let Pe=0,Ke=B.length;Pe<Ke;Pe++){let pt=V(B[Pe],W[Pe],qe);De(pt.x,pt.y,-ve),Se===0&&te.push(pt)}for(let Pe=0,Ke=I;Pe<Ke;Pe++){let pt=L[Pe];K=$[Pe];let ct=[];for(let N=0,vt=pt.length;N<vt;N++){let dt=V(pt[N],K[N],qe);De(dt.x,dt.y,-ve),Se===0&&ct.push(dt)}Se===0&&he.push(ct)}}Ue=Ds.triangulateShape(te,he)}let q=Ue.length,le=g+_;for(let te=0;te<O;te++){let he=h?V(A[te],Ce[te],le):A[te];S?(y.copy(R.normals[0]).multiplyScalar(he.x),T.copy(R.binormals[0]).multiplyScalar(he.y),M.copy(E[0]).add(y).add(T),De(M.x,M.y,M.z)):De(he.x,he.y,0)}for(let te=1;te<=d;te++)for(let he=0;he<O;he++){let ce=h?V(A[he],Ce[he],le):A[he];S?(y.copy(R.normals[te]).multiplyScalar(ce.x),T.copy(R.binormals[te]).multiplyScalar(ce.y),M.copy(E[te]).add(y).add(T),De(M.x,M.y,M.z)):De(ce.x,ce.y,u/d*te)}for(let te=m-1;te>=0;te--){let he=te/m,ce=f*Math.cos(he*Math.PI/2),Se=g*Math.sin(he*Math.PI/2)+_;for(let ve=0,qe=B.length;ve<qe;ve++){let Pe=V(B[ve],W[ve],Se);De(Pe.x,Pe.y,u+ce)}for(let ve=0,qe=L.length;ve<qe;ve++){let Pe=L[ve];K=$[ve];for(let Ke=0,pt=Pe.length;Ke<pt;Ke++){let ct=V(Pe[Ke],K[Ke],Se);S?De(ct.x,ct.y+E[d-1].y,E[d-1].x+ce):De(ct.x,ct.y,u+ce)}}}Ae(),Le();function Ae(){let te=s.length/3;if(h){let he=0,ce=O*he;for(let Se=0;Se<q;Se++){let ve=Ue[Se];Ct(ve[2]+ce,ve[1]+ce,ve[0]+ce)}he=d+m*2,ce=O*he;for(let Se=0;Se<q;Se++){let ve=Ue[Se];Ct(ve[0]+ce,ve[1]+ce,ve[2]+ce)}}else{for(let he=0;he<q;he++){let ce=Ue[he];Ct(ce[2],ce[1],ce[0])}for(let he=0;he<q;he++){let ce=Ue[he];Ct(ce[0]+O*d,ce[1]+O*d,ce[2]+O*d)}}i.addGroup(te,s.length/3-te,0)}function Le(){let te=s.length/3,he=0;ye(B,he),he+=B.length;for(let ce=0,Se=L.length;ce<Se;ce++){let ve=L[ce];ye(ve,he),he+=ve.length}i.addGroup(te,s.length/3-te,1)}function ye(te,he){let ce=te.length;for(;--ce>=0;){let Se=ce,ve=ce-1;ve<0&&(ve=te.length-1);for(let qe=0,Pe=d+m*2;qe<Pe;qe++){let Ke=O*qe,pt=O*(qe+1),ct=he+Se+Ke,N=he+ve+Ke,vt=he+ve+pt,dt=he+Se+pt;ze(ct,N,vt,dt)}}}function De(te,he,ce){l.push(te),l.push(he),l.push(ce)}function Ct(te,he,ce){$e(te),$e(he),$e(ce);let Se=s.length/3,ve=v.generateTopUV(i,s,Se-3,Se-2,Se-1);je(ve[0]),je(ve[1]),je(ve[2])}function ze(te,he,ce,Se){$e(te),$e(he),$e(Se),$e(he),$e(ce),$e(Se);let ve=s.length/3,qe=v.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);je(qe[0]),je(qe[1]),je(qe[3]),je(qe[1]),je(qe[2]),je(qe[3])}function $e(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function je(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Qg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new au[s.type]().fromJSON(s)),new n(i,e.options)}},Kg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],u=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-u),new de(h,1-g),new de(_,1-p)]:[new de(o,1-l),new de(d,1-u),new de(f,1-g),new de(m,1-p)]}};function Qg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Va=class n extends Kt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/t,u=new P,h=new de,f=new P,g=new P,_=new P,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let E=i+v*d*s,S=Math.sin(E),R=Math.cos(E);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*S,u.y=e[T].y,u.z=e[T].x*R,a.push(u.x,u.y,u.z),h.x=v/t,h.y=T/(e.length-1),o.push(h.x,h.y);let y=l[3*T+0]*S,M=l[3*T+1],D=l[3*T+0]*R;c.push(y,M,D)}}for(let v=0;v<t;v++)for(let E=0;E<e.length-1;E++){let S=E+v*e.length,R=S,T=S+e.length,y=S+e.length+1,M=S+1;r.push(R,T,M),r.push(y,M,T)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Pi=class n extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){let v=p*h-a;for(let E=0;E<c;E++){let S=E*u-r;g.push(S,-v,0),_.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let E=v+c*p,S=v+c*(p+1),R=v+1+c*(p+1),T=v+1+c*p;f.push(E,S,T),f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var At=class n extends Kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],u=new P,h=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],E=p/i,S=a+E*o,R=e*Math.cos(S),T=Math.sqrt(e*e-R*R),y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let D=M/t,A=s+D*r;u.x=-T*Math.cos(A),u.y=R,u.z=T*Math.sin(A),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(D+y,1-E),v.push(c++)}d.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let E=d[p][v+1],S=d[p][v],R=d[p+1][v],T=d[p+1][v+1];(p!==0||a>0)&&f.push(E,S,T),(p!==i-1||l<Math.PI)&&f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ds=class n extends Kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],u=[],h=new P,f=new P,g=new P;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),g.subVectors(f,h).normalize(),d.push(g.x,g.y,g.z),u.push(p/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(p,v,S),l.push(v,E,S)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ff(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function Ff(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ey(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Dp={clone:Ws,merge:En},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ny=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ny,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new P().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dl=class extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends Xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nl=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function al(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:r=e,o=2*t-i;break;case su:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,l=2*i-t;break;case su:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[d+R]+v*a[c+R]+E*a[l+R]+S*a[u+R];return r}},kl=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}},Ol=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends us{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*h+g*2,v=u[p],E=u[p+1],S=e*h+g*2,R=d[S],T=d[S+1],y=sy(i,t,v,R,s);r[g]=Np(y,_,E,T,m)}return r}};function Np(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function iy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function sy(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Np(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=iy(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),al(e.settings)&&(i.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ba:t=this.InterpolantFactoryMethodDiscrete;break;case _l:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;al(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;al(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Z0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,h=u-i,f=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function kf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=_l;var hs=class extends jn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ba;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};Hl.prototype.ValueTypeName="color";var zl=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};zl.prototype.ValueTypeName="number";var Gl=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xa=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends jn{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ba;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};Vl.prototype.ValueTypeName="vector";var ul={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Of(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Of(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Of(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new Wl,Ur=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,Xl=class extends Ur{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ul.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=xr.get(a);u===void 0&&(u=[],xr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Er("img");function l(){d(),t&&t(this);let u=xr.get(this)||[];for(let h=0;h<u.length;h++){let f=u[h];f.onLoad&&f.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),ul.remove(`image:${e}`);let h=xr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(u)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ul.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var qa=class extends Ur{constructor(e){super(e)}load(e,t,i,s){let r=new Mn,a=new Xl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ya=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ps=class extends Ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},eu=new Pt,Bf=new P,Hf=new P,ql=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new P,ll=new Nn,wi=new P,Za=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,ll,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ol,ll,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new P,zf=new de,Gf=new de,pn=class extends Za{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,zf,Gf),t.subVectors(Gf,zf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ja=class extends Za{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends ql{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vr=-90,_r=1,kr=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(vr,_r,e,t);s.layers=this.layers,this.add(s);let r=new pn(vr,_r,e,t);r.layers=this.layers,this.add(r);let a=new pn(vr,_r,e,t);a.layers=this.layers,this.add(a);let o=new pn(vr,_r,e,t);o.layers=this.layers,this.add(o);let l=new pn(vr,_r,e,t);l.layers=this.layers,this.add(l);let c=new pn(vr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yl=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xu="\\[\\]\\.:\\/",ry=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",ay="[^"+Xu.replace("\\.","")+"]",oy=/((?:WC+[\/:])*)/.source.replace("WC",qu),ly=/(WCOD+)?/.source.replace("WCOD",ay),cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),uy=new RegExp("^"+oy+ly+cy+dy+"$"),hy=["material","materials","bones","map"],uu=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ry,"")}static parseTrackName(e){let t=uy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=uu;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var Vf=new Pt,$a=class{constructor(e,t,i=0,s=1/0){this.ray=new Pr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(e,t=!0,i=[]){return hu(e,this,i,t),i.sort(Wf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)hu(e[s],this,i,t);return i.sort(Wf),i}};function Wf(n,e){return n.distance-e.distance}function hu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)hu(r[a],e,t,!0)}}var Ku=class Ku{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ku.prototype.isMatrix2=!0;var fu=Ku;function Yu(n,e,t,i){let s=fy(i);switch(t){case Iu:return n*e;case Du:return n*e/s.components*s.byteLength;case tc:return n*e/s.components*s.byteLength;case gs:return n*e*2/s.components*s.byteLength;case nc:return n*e*2/s.components*s.byteLength;case Lu:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case ic:return n*e*4/s.components*s.byteLength;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:case oc:return Math.max(n,16)*Math.max(e,8)/4;case sc:case ac:return Math.max(n,8)*Math.max(e,8)/2;case lc:case cc:case uc:case hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:case io:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case so:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fy(n){switch(n){case Wn:case Ru:return{byteLength:1,components:1};case zr:case Au:case Si:return{byteLength:2,components:1};case Ql:case ec:return{byteLength:2,components:4};case _i:case Kl:case bi:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function im(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function my(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){let g=u[h],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yy=`#ifdef USE_ALPHAHASH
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
#endif`,xy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,by=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sy=`#ifdef USE_AOMAP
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
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ey=`#ifdef USE_BATCHING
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
#endif`,Ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ay=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cy=`#ifdef USE_IRIDESCENCE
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
#endif`,Py=`#ifdef USE_BUMPMAP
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
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,By=`#define PI 3.141592653589793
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
} // validated`,Hy=`vec3 transformedNormal = objectNormal;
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
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yy=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hx=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,Ev=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`uniform float scale;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Nv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,kv=`#define PHONG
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,Hv=`#define STANDARD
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
}`,zv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Vv=`uniform float size;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:gy,alphahash_pars_fragment:yy,alphamap_fragment:xy,alphamap_pars_fragment:vy,alphatest_fragment:_y,alphatest_pars_fragment:by,aomap_fragment:Sy,aomap_pars_fragment:My,batching_pars_vertex:Ey,batching_vertex:Ty,begin_vertex:wy,beginnormal_vertex:Ry,bsdfs:Ay,iridescence_fragment:Cy,bumpmap_pars_fragment:Py,clipping_planes_fragment:Iy,clipping_planes_pars_fragment:Ly,clipping_planes_pars_vertex:Dy,clipping_planes_vertex:Ny,color_fragment:Fy,color_pars_fragment:Uy,color_pars_vertex:ky,color_vertex:Oy,common:By,defaultnormal_vertex:Hy,displacementmap_pars_vertex:zy,displacementmap_vertex:Gy,emissivemap_fragment:Vy,emissivemap_pars_fragment:Wy,colorspace_fragment:Xy,colorspace_pars_fragment:qy,envmap_fragment:Yy,envmap_common_pars_fragment:Zy,envmap_pars_fragment:Jy,envmap_pars_vertex:$y,envmap_physical_pars_fragment:ox,envmap_vertex:jy,fog_vertex:Ky,fog_pars_vertex:Qy,fog_fragment:ex,fog_pars_fragment:tx,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ax,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:dx,lights_phong_pars_fragment:ux,lights_physical_fragment:hx,lights_physical_pars_fragment:fx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:yx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:bx,map_fragment:Sx,map_pars_fragment:Mx,map_particle_fragment:Ex,map_particle_pars_fragment:Tx,metalnessmap_fragment:wx,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Ax,morphcolor_vertex:Cx,morphnormal_vertex:Px,morphtarget_pars_vertex:Ix,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Nx,normal_pars_fragment:Fx,normal_pars_vertex:Ux,normal_vertex:kx,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:zx,iridescence_pars_fragment:Gx,opaque_fragment:Vx,packing:Wx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:Kx,shadowmap_vertex:Qx,shadowmask_pars_fragment:ev,skinbase_vertex:tv,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:ov,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:dv,uv_pars_fragment:uv,uv_pars_vertex:hv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:yv,backgroundCube_frag:xv,cube_vert:vv,cube_frag:_v,depth_vert:bv,depth_frag:Sv,distance_vert:Mv,distance_frag:Ev,equirect_vert:Tv,equirect_frag:wv,linedashed_vert:Rv,linedashed_frag:Av,meshbasic_vert:Cv,meshbasic_frag:Pv,meshlambert_vert:Iv,meshlambert_frag:Lv,meshmatcap_vert:Dv,meshmatcap_frag:Nv,meshnormal_vert:Fv,meshnormal_frag:Uv,meshphong_vert:kv,meshphong_frag:Ov,meshphysical_vert:Bv,meshphysical_frag:Hv,meshtoon_vert:zv,meshtoon_frag:Gv,points_vert:Vv,points_frag:Wv,shadow_vert:Xv,shadow_frag:qv,sprite_vert:Yv,sprite_frag:Zv},we={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ui={basic:{uniforms:En([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:En([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:En([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:En([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:En([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Be(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:En([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:En([we.points,we.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:En([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:En([we.common,we.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:En([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:En([we.sprite,we.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:En([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:En([we.lights,we.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ui.physical={uniforms:En([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Uc={r:0,b:0,g:0},Jv=new Pt,sm=new st;sm.set(-1,0,0,0,1,0,0,0,1);function $v(n,e,t,i,s,r){let a=new Be(0),o=s===!0?0:1,l,c,d=null,u=0,h=null;function f(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let S=v.backgroundBlurriness>0;E=e.get(E,S)}return E}function g(v){let E=!1,S=f(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,E){let S=f(E);S&&S.isCubeTexture?(c===void 0&&(c=new Ee(new ln(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Ws(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sm),c.material.toneMapped=xt.getTransfer(S.colorSpace)!==Rt,(d!==S||u!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,h=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ee(new Pi(2,2),new Ii({name:"BackgroundMaterial",uniforms:Ws(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=xt.getTransfer(S.colorSpace)!==Rt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,u=S.version,h=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,E){v.getRGB(Uc,Wu(n)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function jv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,U,H,I,B){let V=!1,O=u(L,I,H,U);r!==O&&(r=O,c(r.object)),V=f(L,I,H,B),V&&g(L,I,H,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(L,U,H,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function d(L){return n.deleteVertexArray(L)}function u(L,U,H,I){let B=I.wireframe===!0,V=i[U.id];V===void 0&&(V={},i[U.id]=V);let O=L.isInstancedMesh===!0?L.id:0,ie=V[O];ie===void 0&&(ie={},V[O]=ie);let W=ie[H.id];W===void 0&&(W={},ie[H.id]=W);let $=W[B];return $===void 0&&($=h(l()),W[B]=$),$}function h(L){let U=[],H=[],I=[];for(let B=0;B<t;B++)U[B]=0,H[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,U,H,I){let B=r.attributes,V=U.attributes,O=0,ie=H.getAttributes();for(let W in ie)if(ie[W].location>=0){let K=B[W],Ce=V[W];if(Ce===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),K===void 0||K.attribute!==Ce||Ce&&K.data!==Ce.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function g(L,U,H,I){let B={},V=U.attributes,O=0,ie=H.getAttributes();for(let W in ie)if(ie[W].location>=0){let K=V[W];K===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let Ce={};Ce.attribute=K,K&&K.data&&(Ce.data=K.data),B[W]=Ce,O++}r.attributes=B,r.attributesNum=O,r.index=I}function _(){let L=r.newAttributes;for(let U=0,H=L.length;U<H;U++)L[U]=0}function m(L){p(L,0)}function p(L,U){let H=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;H[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),B[L]!==U&&(n.vertexAttribDivisor(L,U),B[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let H=0,I=U.length;H<I;H++)U[H]!==L[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function E(L,U,H,I,B,V,O){O===!0?n.vertexAttribIPointer(L,U,H,B,V):n.vertexAttribPointer(L,U,H,I,B,V)}function S(L,U,H,I){_();let B=I.attributes,V=H.getAttributes(),O=U.defaultAttributeValues;for(let ie in V){let W=V[ie];if(W.location>=0){let $=B[ie];if($===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let K=$.normalized,Ce=$.itemSize,Ue=e.get($);if(Ue===void 0)continue;let q=Ue.buffer,le=Ue.type,Ae=Ue.bytesPerElement,Le=le===n.INT||le===n.UNSIGNED_INT||$.gpuType===Kl;if($.isInterleavedBufferAttribute){let ye=$.data,De=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Ct=$.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let ze=0;ze<W.locationSize;ze++)p(W.location+ze,ye.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ze=0;ze<W.locationSize;ze++)m(W.location+ze);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ze=0;ze<W.locationSize;ze++)E(W.location+ze,Ce/W.locationSize,le,K,De*Ae,(Ct+Ce/W.locationSize*ze)*Ae,Le)}else{if($.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)p(W.location+ye,$.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ye=0;ye<W.locationSize;ye++)E(W.location+ye,Ce/W.locationSize,le,K,Ce*Ae,Ce/W.locationSize*ye*Ae,Le)}}else if(O!==void 0){let K=O[ie];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}v()}function R(){D();for(let L in i){let U=i[L];for(let H in U){let I=U[H];for(let B in I){let V=I[B];for(let O in V)d(V[O].object),delete V[O];delete I[B]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let H in U){let I=U[H];for(let B in I){let V=I[B];for(let O in V)d(V[O].object),delete V[O];delete I[B]}}delete i[L.id]}function y(L){for(let U in i){let H=i[U];for(let I in H){let B=H[I];if(B[L.id]===void 0)continue;let V=B[L.id];for(let O in V)d(V[O].object),delete V[O];delete B[L.id]}}}function M(L){for(let U in i){let H=i[U],I=L.isInstancedMesh===!0?L.id:0,B=H[I];if(B!==void 0){for(let V in B){let O=B[V];for(let ie in O)d(O[ie].object),delete O[ie];delete B[V]}delete H[I],Object.keys(H).length===0&&delete i[U]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Kv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Mi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Wn&&y!==bi&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:S,maxSamples:R,samples:T}}function e_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new zn,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||i!==0||s;return s=h,i=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{let v=r?0:i,E=v*4,S=p.clippingState||null;l.value=S,S=d(g,h,E,f);for(let R=0;R!==E;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,S=f;E!==_;++E,S+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var oo=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Hs});r.uniforms.tEquirect.value=t;let a=new Ee(s,r),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=Dn),new kr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Up=256,t_=3,n_=20,rm=256,am=16,i_=3,s_=new P,r_=new Be,lo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Ee(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=s_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(r_));let m=new kr(i,s,d);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Up,Hu(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===Hr?this._setSize(e.image.length===0?Up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kp(e,!1,!1),i=Math.log2(e)-t_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gs||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Op()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=o_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/am);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-i_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function kp(n,e,t){return new oo(n,{minFilter:Ji,generateMipmaps:e,type:Si,colorSpace:Sa,depthBuffer:t})}function co(n,e,t){return new Ii({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:mn,blending:Hs,depthTest:!1,depthWrite:!1})}function a_(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function o_(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function l_(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n_}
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
	`)}function Op(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bp(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function c_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Jl||f===$l)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new oo(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Jl||f===$l,_=f===Gs||f===Hr;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new lo(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new lo(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,f){return f===Jl?h.mapping=Gs:f===$l&&(h.mapping=Hr),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(h){let f=h.target;f.removeEventListener("dispose",d);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function d_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ns("WebGLRenderer: "+i+" extension not supported."),s}}}function u_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,E=m.count>=65535?Ca:Aa,S=new E(Math.ceil(v/3)*6,1),R=S.array;if(_!==null){let y=_.array;p=_.version;for(let M=0,D=0;M<v;M+=3){let A=y[M+0],L=y[M+1],U=y[M+2];R[D++]=A,R[D++]=L,R[D++]=L,R[D++]=U,R[D++]=U,R[D++]=A}}else{p=m.version;for(let y=0,M=0;y<v;y+=3){let D=y+0,A=y+1,L=y+2;R[M++]=D,R[M++]=A,R[M++]=A,R[M++]=L,R[M++]=L,R[M++]=D}}S.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,S)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:h,dispose:f}}function h_(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*a),t.update(h,i,1)}function c(u,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,u*a,f),t.update(h,i,f))}function d(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function f_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function p_(n,e,t){let i=new WeakMap,s=new Ot;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==u){let D=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*R*4*u),y=new Ta(T,S,R,u);y.type=bi,y.needsUpdate=!0;let M=E*4;for(let A=0;A<u;A++){let L=m[A],U=p[A],H=v[A],I=S*R*4*A;for(let B=0;B<L.count;B++){let V=B*M;f===!0&&(s.fromBufferAttribute(L,B),T[I+V+0]=s.x,T[I+V+1]=s.y,T[I+V+2]=s.z,T[I+V+3]=0),g===!0&&(s.fromBufferAttribute(U,B),T[I+V+4]=s.x,T[I+V+5]=s.y,T[I+V+6]=s.z,T[I+V+7]=0),_===!0&&(s.fromBufferAttribute(H,B),T[I+V+8]=s.x,T[I+V+9]=s.y,T[I+V+10]=s.z,T[I+V+11]=H.itemSize===4?s.w:1)}}h={count:u,texture:y,size:new de(S,R)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function m_(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var g_={[_u]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[ms]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function y_(n,e,t,i,s,r){let a=new Jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Kt;d.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new St([0,2,0,0,2,0],2));let u=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ee(d,u),f=new Ja(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,E=[],S=!1;this.setSize=function(R,T){a.setSize(R,T),o!==null&&o.setSize(R,T),l!==null&&l.setSize(R,T);for(let y=0;y<E.length;y++){let M=E[y];M.setSize&&M.setSize(R,T)}},this.setEffects=function(R){E=R,S=E.length>0&&E[0].isRenderPass===!0;let T=a.width,y=a.height;E.length>0&&o===null&&(o=new Jn(T,y,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(T,y,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Zi(T,y),r===!0&&(c.format=$i,c.type=Vs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<E.length;D++){let A=E[D];A.setSize&&A.setSize(T,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(R,T){if(m||R.toneMapping===Ni&&E.length===0)return!1;if(v=T,T!==null){let y=T.width,M=T.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return S===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Ni,!0},this.hasRenderPass=function(){return S},this.end=function(R,T){R.toneMapping=p,m=!0;let y=a,M=o;for(let D=0;D<E.length;D++){let A=E[D];A.enabled!==!1&&(A.render(R,M,y,T),A.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,u.defines={},xt.getTransfer(g)===Rt&&(u.defines.SRGB_TRANSFER="");let D=g_[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(v),R.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),u.dispose()}}var om=new Mn,lm=new Zi(1,1),cm=new Da(1),dm=new Ta,um=new Ml,hm=new La,Hp=[],zp=[],Gp=new Float32Array(16),Vp=new Float32Array(9),Wp=new Float32Array(4);function Wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Oc(n,e){let t=zp[e];t===void 0&&(t=new Int32Array(e),zp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function x_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Wp.set(i),n.uniformMatrix2fv(this.addr,!1,Wp),en(t,i)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Vp.set(i),n.uniformMatrix3fv(this.addr,!1,Vp),en(t,i)}}function E_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Gp.set(i),n.uniformMatrix4fv(this.addr,!1,Gp),en(t,i)}}function T_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function C_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Bc(n){return n.version===0&&(n.compareFunction=Uu,n.needsUpdate=!0),n}function D_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bc(lm):r=om,t.setTexture2D(e||r,s)}function N_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||um,s)}function F_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bc(cm):r=hm,t.setTextureCube(e||r,s)}function U_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dm,s)}function k_(n){switch(n){case 5126:return x_;case 35664:return v_;case 35665:return __;case 35666:return b_;case 35674:return S_;case 35675:return M_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return w_;case 35668:case 35672:return R_;case 35669:case 35673:return A_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(n,e){n.uniform1fv(this.addr,e)}function B_(n,e){let t=Wr(e,this.size,2);n.uniform2fv(this.addr,t)}function H_(n,e){let t=Wr(e,this.size,3);n.uniform3fv(this.addr,t)}function z_(n,e){let t=Wr(e,this.size,4);n.uniform4fv(this.addr,t)}function G_(n,e){let t=Wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function V_(n,e){let t=Wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W_(n,e){let t=Wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X_(n,e){n.uniform1iv(this.addr,e)}function q_(n,e){n.uniform2iv(this.addr,e)}function Y_(n,e){n.uniform3iv(this.addr,e)}function Z_(n,e){n.uniform4iv(this.addr,e)}function J_(n,e){n.uniform1uiv(this.addr,e)}function $_(n,e){n.uniform2uiv(this.addr,e)}function j_(n,e){n.uniform3uiv(this.addr,e)}function K_(n,e){n.uniform4uiv(this.addr,e)}function Q_(n,e,t){let i=this.cache,s=e.length,r=Oc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bc(lm):a=om;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eb(n,e,t){let i=this.cache,s=e.length,r=Oc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||um,r[a])}function tb(n,e,t){let i=this.cache,s=e.length,r=Oc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bc(cm):a=hm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nb(n,e,t){let i=this.cache,s=e.length,r=Oc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dm,r[a])}function ib(n){switch(n){case 5126:return O_;case 35664:return B_;case 35665:return H_;case 35666:return z_;case 35674:return G_;case 35675:return V_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return Y_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return $_;case 36295:return j_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}var th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=k_(t.type)}},nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ib(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function Xp(n,e){n.seq.push(e),n.map[e.id]=e}function sb(n,e,t){let i=n.name,s=i.length;for(Qu.lastIndex=0;;){let r=Qu.exec(i),a=Qu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xp(t,c===void 0?new th(o,n,e):new nh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ih(o),Xp(t,u)),t=u}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function qp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rb=37297,ab=0;function ob(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Yp=new st;function lb(n){xt._getMatrix(Yp,xt.workingColorSpace,n);let e=`mat3( ${Yp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Ma:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ob(n.getShaderSource(e),o)}else return r}function cb(n,e){let t=lb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var db={[_u]:"Linear",[bu]:"Reinhard",[Su]:"Cineon",[ms]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[Mu]:"Custom"};function ub(n,e){let t=db[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new P;function hb(){xt.getLuminanceCoefficients(kc);let n=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function pb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ao(n){return n!==""}function Jp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $p(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(n){return n.replace(gb,yb)}function yb(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(n){return n.replace(xb,vb)}function vb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var _b={[ja]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function bb(n){return _b[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sb={[Hr]:"ENVMAP_MODE_REFRACTION"};function Mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Sb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Eb={[vu]:"ENVMAP_BLENDING_MULTIPLY",[hp]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};function Tb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Eb[n.combine]||"ENVMAP_BLENDING_NONE"}function wb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Mb(t),u=Tb(t),h=fb(t),f=pb(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(_=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?ft.tonemapping_pars_fragment:"",t.toneMapping!==Ni?ub("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,cb("linearToOutputTexel",t.outputColorSpace),hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=sh(a),a=Jp(a,t),a=$p(a,t),o=sh(o),o=Jp(o,t),o=$p(o,t),a=jp(a),o=jp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,E=p+m+o,S=qp(s,s.VERTEX_SHADER,v),R=qp(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(R)||"",I=L.trim(),B=U.trim(),V=H.trim(),O=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,R);else{let W=Zp(s,S,"vertex"),$=Zp(s,R,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+W+`
`+$)}else I!==""?Je("WebGLProgram: Program Info Log:",I):(B===""||V==="")&&(ie=!1);ie&&(A.diagnostics={runnable:O,programLog:I,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(R),y=new Gr(s,g),M=mb(s,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,rb)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=R,this}var Rb=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ah(e),t.set(e,i)),i}},ah=class{constructor(e){this.id=Rb++,this.code=e,this.usedTimes=0}};function Ab(n){return n===gs||n===io||n===so}function Cb(n,e,t,i,s,r){let a=new Ar,o=new rh,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,D,A,L,U){let H=A.fog,I=L.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||B,V),ie=h[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&Je("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=$!==void 0?$.length:0,Ce=0;I.morphAttributes.position!==void 0&&(Ce=1),I.morphAttributes.normal!==void 0&&(Ce=2),I.morphAttributes.color!==void 0&&(Ce=3);let Ue,q,le,Ae;if(ie){let xe=Ui[ie];Ue=xe.vertexShader,q=xe.fragmentShader}else{Ue=y.vertexShader,q=y.fragmentShader;let xe=o.getVertexShaderStage(y),ut=o.getFragmentShaderStage(y);o.update(y,xe,ut),le=xe.id,Ae=ut.id}let Le=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,ze=!!y.map,$e=!!y.matcap,je=!!O,te=je&&O.isPMREMTexture===!0,he=!!y.aoMap,ce=!!y.lightMap,Se=!!y.bumpMap&&y.wireframe===!1,ve=!!y.normalMap,qe=!!y.displacementMap,Pe=!!y.emissiveMap,Ke=!!y.metalnessMap,pt=!!y.roughnessMap,ct=y.anisotropy>0,N=y.clearcoat>0,vt=y.diffuseRoughness>0,dt=y.dispersion>0,mt=y.retroreflectivity>0,_e=y.iridescence>0,_t=y.sheen>0,Ne=y.transmission>0,Qe=ct&&!!y.anisotropyMap,w=N&&!!y.clearcoatMap,x=N&&!!y.clearcoatNormalMap,k=N&&!!y.clearcoatRoughnessMap,ne=vt&&!!y.diffuseRoughnessMap,Q=_e&&!!y.iridescenceMap,ue=_e&&!!y.iridescenceThicknessMap,fe=_t&&!!y.sheenColorMap,Y=_t&&!!y.sheenRoughnessMap,j=!!y.specularMap,pe=!!y.specularColorMap,C=!!y.specularIntensityMap,J=Ne&&!!y.transmissionMap,Z=Ne&&!!y.thicknessMap,me=!!y.gradientMap,ae=!!y.alphaMap,oe=y.alphaTest>0,Ge=!!y.alphaHash,nt=!!y.extensions,se=Ni;y.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ie=te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,rt={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Ue,fragmentShader:q,defines:y.defines,customVertexShaderID:le,customFragmentShaderID:Ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:$e,envMap:je,envMapMode:je&&O.mapping,envMapPMREM:te,envMapMaxLod:te?Ie.length-1:null,envMapSize:te?Ie[0].width:null,aoMap:he,lightMap:ce,bumpMap:Se,normalMap:ve,displacementMap:qe,emissiveMap:Pe,normalMapObjectSpace:ve&&y.normalMapType===gp,normalMapTangentSpace:ve&&y.normalMapType===Nc,packedNormalMap:ve&&y.normalMapType===Nc&&Ab(y.normalMap.format),metalnessMap:Ke,roughnessMap:pt,anisotropy:ct,anisotropyMap:Qe,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:vt,diffuseRoughnessMap:ne,dispersion:dt,retroreflection:mt,iridescence:_e,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:_t,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:j,specularColorMap:pe,specularIntensityMap:C,transmission:Ne,transmissionMap:J,thicknessMap:Z,gradientMap:me,opaque:y.transparent===!1&&y.blending===Br&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:Ge,combine:y.combine,mapUv:ze&&f(y.map.channel),aoMapUv:he&&f(y.aoMap.channel),lightMapUv:ce&&f(y.lightMap.channel),bumpMapUv:Se&&f(y.bumpMap.channel),normalMapUv:ve&&f(y.normalMap.channel),displacementMapUv:qe&&f(y.displacementMap.channel),emissiveMapUv:Pe&&f(y.emissiveMap.channel),metalnessMapUv:Ke&&f(y.metalnessMap.channel),roughnessMapUv:pt&&f(y.roughnessMap.channel),anisotropyMapUv:Qe&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:pe&&f(y.specularColorMap.channel),specularIntensityMapUv:C&&f(y.specularIntensityMap.channel),transmissionMapUv:J&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ve||ct),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(ze||ae),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&ve===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:Pe&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gn,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&y.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=h[y.type],D;if(M){let A=Ui[M];D=Dp.clone(A.uniforms)}else D=y.uniforms;return D}function E(y,M){let D=d.get(M);return D!==void 0?++D.usedTimes:(D=new wb(n,M,y,s),c.push(D),d.set(M,D)),D}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:T}}function Pb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ib(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function em(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function l(h,f,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let E=o(h,f,g,_,m,p);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(h,f,g,_,m,p){let v=o(h,f,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function d(h,f){t.length>1&&t.sort(h||Ib),i.length>1&&i.sort(f||Qp),s.length>1&&s.sort(f||Qp)}function u(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function Lb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new em,n.set(i,[a])):s>=r.length?(a=new em,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Db(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Be};break;case"SpotLight":t={position:new P,direction:new P,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Nb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Fb=0;function Ub(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kb(n){let e=new Db,t=Nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Pt,a=new Pt;function o(c){let d=0,u=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,E=0,S=0,R=0,T=0,y=0,M=0,D=0,A=0;c.sort(Ub);for(let U=0,H=c.length;U<H;U++){let I=c[U],B=I.color,V=I.intensity,O=I.distance,ie=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gs?ie=I.shadow.map.texture:ie=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=B.r*V,u+=B.g*V,h+=B.b*V;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],V);A++}else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,K=t.get(I);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=ie;let Ce=$.getViewportCount();for(let Ue=0;Ue<Ce;Ue++)i.sunShadowMatrix[_+Ue]=$.getMatrix(Ue),i.sunShadowCascade[_+Ue]=$._cascadeData[Ue];_+=Ce,g++}i.sun[f]=W,f++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,K=t.get(I);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=I.shadow.matrix,R++}i.directional[m]=W,m++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=O,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[v]=W;let $=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,$.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[v]=$.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=ie,y++}v++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=W,E++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let $=I.shadow,K=t.get(I);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=ie,i.pointShadowMatrix[p]=I.shadow.matrix,T++}i.point[p]=W,p++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(V),W.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[S]=W,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==E||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==R||L.numPointShadows!==T||L.numSpotShadows!==y||L.numSpotMaps!==M||L.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=A,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=v,L.rectAreaLength=E,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=R,L.numPointShadows=T,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=A,i.version=Fb++)}function l(c,d){let u=0,h=0,f=0,g=0,_=0,m=0,p=d.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let S=c[v];if(S.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let R=i.directional[h];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),h++}else if(S.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function tm(n){let e=new kb(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ob(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new tm(n),e.set(s,[o])):r>=a.length?(o=new tm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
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
}`,zb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Gb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],nm=new Pt,ro=new P,eh=new P;function Vb(n,e,t){let i=new ls,s=new de,r=new de,a=new Ot,o=new Nl,l=new Fl,c={},d=t.maxTextureSize,u={[Di]:mn,[mn]:Di,[Gn]:Gn},h=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Bb,fragmentShader:Hb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ee(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let p=this.type;this.render=function(T,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Yf&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let D=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=p!==this.type;H&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=T.length;I<B;I++){let V=T[I],O=V.shadow;if(O===void 0){Je("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ie=O.getFrameExtents();s.multiply(ie),r.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ie.x),s.x=r.x*ie.x,O.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ie.y),s.y=r.y*ie.y,O.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Or){if(V.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Jn(s.x,s.y,{format:gs,type:Si,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Zi(s.x,s.y,bi),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=Yi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn}else V.isPointLight?(O.map=new oo(s.x),O.map.depthTexture=new Da(s.x,_i)):(O.map=new Jn(s.x,s.y),O.map.depthTexture=new Zi(s.x,s.y,_i)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=Yi,this.type===ja?(O.map.depthTexture.compareFunction=W?Fu:Nu,O.map.depthTexture.minFilter=Dn,O.map.depthTexture.magFilter=Dn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,M);let K=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Ce=0;Ce<$;Ce++){let Ue=O.getCamera(Ce);if(V.isPointLight){let q=O.camera,le=O.matrix,Ae=V.distance||q.far;Ae!==q.far&&(q.far=Ae,q.updateProjectionMatrix()),ro.setFromMatrixPosition(V.matrixWorld),q.position.copy(ro),eh.copy(q.position),eh.add(zb[Ce]),q.up.copy(Gb[Ce]),q.lookAt(eh),q.updateMatrixWorld(),le.makeTranslation(-ro.x,-ro.y,-ro.z),nm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(nm,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(O.map),n.clear());let q=O.getViewport(Ce);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=O.getFrustum(Ce),S(y,M,Ue,V,K,this.type)}O.isPointLightShadow!==!0&&this.type===Or&&v(O,M),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(D,A,L)};function v(T,y){let M=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Jn(s.x,s.y,{format:gs,type:Si}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,M,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,M,f,_,null)}function E(T,y,M,D){let A=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,H=y.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let B=I[H];B===void 0&&(B=A.clone(),I[H]=B,y.addEventListener("dispose",R)),A=B}if(A.visible=y.visible,A.wireframe=y.wireframe,D===Or?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=M}return A}function S(T,y,M,D,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Or)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let I=e.update(T),B=T.material;if(Array.isArray(B)){let V=I.groups;for(let O=0,ie=V.length;O<ie;O++){let W=V[O],$=B[W.materialIndex];if($&&$.visible){let K=E(T,$,D,L);T.onBeforeShadow(n,T,y,M,I,K,W),n.renderBufferDirect(M,null,I,K,T,W),T.onAfterShadow(n,T,y,M,I,K,W)}}}else if(B.visible){let V=E(T,B,D,L);T.onBeforeShadow(n,T,y,M,I,V,null),n.renderBufferDirect(M,null,I,V,T,null),T.onAfterShadow(n,T,y,M,I,V,null)}}let H=T.children;for(let I=0,B=H.length;I<B;I++)S(H[I],y,M,D,A,L)}function R(T){T.target.removeEventListener("dispose",R);for(let M in c){let D=c[M],A=T.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function Wb(n,e){function t(){let C=!1,J=new Ot,Z=null,me=new Ot(0,0,0,0);return{setMask:function(ae){Z!==ae&&!C&&(n.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){C=ae},setClear:function(ae,oe,Ge,nt,se){se===!0&&(ae*=nt,oe*=nt,Ge*=nt),J.set(ae,oe,Ge,nt),me.equals(J)===!1&&(n.clearColor(ae,oe,Ge,nt),me.copy(J))},reset:function(){C=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,Z=null,me=null,ae=null;return{setReversed:function(oe){if(J!==oe){let Ge=e.get("EXT_clip_control");oe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),J=oe;let nt=ae;ae=null,this.setClear(nt)}},getReversed:function(){return J},setTest:function(oe){oe?ye(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(oe){Z!==oe&&!C&&(n.depthMask(oe),Z=oe)},setFunc:function(oe){if(J&&(oe=wp[oe]),me!==oe){switch(oe){case hl:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case pl:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case ml:n.depthFunc(n.EQUAL);break;case gl:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=oe}},setLocked:function(oe){C=oe},setClear:function(oe){ae!==oe&&(ae=oe,J&&(oe=1-oe),n.clearDepth(oe))},reset:function(){C=!1,Z=null,me=null,ae=null,J=!1}}}function s(){let C=!1,J=null,Z=null,me=null,ae=null,oe=null,Ge=null,nt=null,se=null;return{setTest:function(Ie){C||(Ie?ye(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Ie){J!==Ie&&!C&&(n.stencilMask(Ie),J=Ie)},setFunc:function(Ie,rt,xe){(Z!==Ie||me!==rt||ae!==xe)&&(n.stencilFunc(Ie,rt,xe),Z=Ie,me=rt,ae=xe)},setOp:function(Ie,rt,xe){(oe!==Ie||Ge!==rt||nt!==xe)&&(n.stencilOp(Ie,rt,xe),oe=Ie,Ge=rt,nt=xe)},setLocked:function(Ie){C=Ie},setClear:function(Ie){se!==Ie&&(n.clearStencil(Ie),se=Ie)},reset:function(){C=!1,J=null,Z=null,me=null,ae=null,oe=null,Ge=null,nt=null,se=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},u={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,E=null,S=null,R=null,T=null,y=null,M=new Be(0,0,0),D=0,A=!1,L=null,U=null,H=null,I=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ie=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=ie>=2);let $=null,K={},Ce=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),q=new Ot().fromArray(Ce),le=new Ot().fromArray(Ue);function Ae(C,J,Z,me){let ae=new Uint8Array(4),oe=n.createTexture();n.bindTexture(C,oe),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<Z;Ge++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(J+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return oe}let Le={};Le[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(Sr),Se(!1),ve(pu),ye(n.CULL_FACE),he(Hs);function ye(C){d[C]!==!0&&(n.enable(C),d[C]=!0)}function De(C){d[C]!==!1&&(n.disable(C),d[C]=!1)}function Ct(C,J){return h[C]!==J?(n.bindFramebuffer(C,J),h[C]=J,C===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=J),C===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=J),!0):!1}function ze(C,J){let Z=g,me=!1;if(C){Z=f.get(J),Z===void 0&&(Z=[],f.set(J,Z));let ae=C.textures;if(Z.length!==ae.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ge=ae.length;oe<Ge;oe++)Z[oe]=n.COLOR_ATTACHMENT0+oe;Z.length=ae.length,me=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,me=!0);me&&n.drawBuffers(Z)}function $e(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let je={[zs]:n.FUNC_ADD,[Jf]:n.FUNC_SUBTRACT,[$f]:n.FUNC_REVERSE_SUBTRACT};je[jf]=n.MIN,je[Kf]=n.MAX;let te={[Qf]:n.ZERO,[ep]:n.ONE,[tp]:n.SRC_COLOR,[yu]:n.SRC_ALPHA,[op]:n.SRC_ALPHA_SATURATE,[rp]:n.DST_COLOR,[ip]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[xu]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[sp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[cp]:n.ONE_MINUS_CONSTANT_COLOR,[dp]:n.CONSTANT_ALPHA,[up]:n.ONE_MINUS_CONSTANT_ALPHA};function he(C,J,Z,me,ae,oe,Ge,nt,se,Ie){if(C===Hs){m===!0&&(De(n.BLEND),m=!1);return}if(m===!1&&(ye(n.BLEND),m=!0),C!==Zf){if(C!==p||Ie!==A){if((v!==zs||R!==zs)&&(n.blendEquation(n.FUNC_ADD),v=zs,R=zs),Ie)switch(C){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFunc(n.ONE,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",C);break}else switch(C){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mu:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",C);break}E=null,S=null,T=null,y=null,M.set(0,0,0),D=0,p=C,A=Ie}return}ae=ae||J,oe=oe||Z,Ge=Ge||me,(J!==v||ae!==R)&&(n.blendEquationSeparate(je[J],je[ae]),v=J,R=ae),(Z!==E||me!==S||oe!==T||Ge!==y)&&(n.blendFuncSeparate(te[Z],te[me],te[oe],te[Ge]),E=Z,S=me,T=oe,y=Ge),(nt.equals(M)===!1||se!==D)&&(n.blendColor(nt.r,nt.g,nt.b,se),M.copy(nt),D=se),p=C,A=!1}function ce(C,J){C.side===Gn?De(n.CULL_FACE):ye(n.CULL_FACE);let Z=C.side===mn;J&&(Z=!Z),Se(Z),C.blending===Br&&C.transparent===!1?he(Hs):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let me=C.stencilWrite;o.setTest(me),me&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Pe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function ve(C){C!==Xf?(ye(n.CULL_FACE),C!==U&&(C===pu?n.cullFace(n.BACK):C===qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),U=C}function qe(C){C!==H&&(O&&n.lineWidth(C),H=C)}function Pe(C,J,Z){C?(ye(n.POLYGON_OFFSET_FILL),(I!==J||B!==Z)&&(I=J,B=Z,a.getReversed()&&(J=-J,Z=-Z),n.polygonOffset(J,Z))):De(n.POLYGON_OFFSET_FILL)}function Ke(C){C?ye(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function pt(C){C===void 0&&(C=n.TEXTURE0+V-1),$!==C&&(n.activeTexture(C),$=C)}function ct(C,J,Z){Z===void 0&&($===null?Z=n.TEXTURE0+V-1:Z=$);let me=K[Z];me===void 0&&(me={type:void 0,texture:void 0},K[Z]=me),(me.type!==C||me.texture!==J)&&($!==Z&&(n.activeTexture(Z),$=Z),n.bindTexture(C,J||Le[C]),me.type=C,me.texture=J)}function N(){let C=K[$];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function dt(){try{n.compressedTexImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function mt(){try{n.texSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function _e(){try{n.texSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function Qe(){try{n.texStorage2D(...arguments)}catch(C){et("WebGLState:",C)}}function w(){try{n.texStorage3D(...arguments)}catch(C){et("WebGLState:",C)}}function x(){try{n.texImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function k(){try{n.texImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function ne(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function Q(C,J){u[C]!==J&&(n.pixelStorei(C,J),u[C]=J)}function ue(C){q.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function fe(C){le.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),le.copy(C))}function Y(C,J){let Z=c.get(J);Z===void 0&&(Z=new WeakMap,c.set(J,Z));let me=Z.get(C);me===void 0&&(me=n.getUniformBlockIndex(J,C.name),n.uniformBlockBinding(J,me,me),Z.set(C,me))}function j(C,J,Z){let ae=c.get(J).get(C);l[ae]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,Z),l[ae]=Z)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},$=null,K={},h={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,E=null,S=null,R=null,T=null,y=null,M=new Be(0,0,0),D=0,A=!1,L=null,U=null,H=null,I=null,B=null,q.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:De,bindFramebuffer:Ct,drawBuffers:ze,useProgram:$e,setBlending:he,setMaterial:ce,setFlipSided:Se,setCullFace:ve,setLineWidth:qe,setPolygonOffset:Pe,setScissorTest:Ke,activeTexture:pt,bindTexture:ct,unbindTexture:N,compressedTexImage2D:vt,compressedTexImage3D:dt,texImage2D:x,texImage3D:k,pixelStorei:Q,getParameter:ne,updateUBOMapping:Y,uniformBlockBinding:j,texStorage2D:Qe,texStorage3D:w,texSubImage2D:mt,texSubImage3D:_e,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ne,scissor:ue,viewport:fe,reset:pe}}function Xb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,d=new WeakMap,u=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):Er("canvas")}function v(w,x,k){let ne=1,Q=Qe(w);if((Q.width>k||Q.height>k)&&(ne=k/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ue=Math.floor(ne*Q.width),fe=Math.floor(ne*Q.height);h===void 0&&(h=p(ue,fe));let Y=x?p(ue,fe):h;return Y.width=ue,Y.height=fe,Y.getContext("2d").drawImage(w,0,0,ue,fe),Je("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+fe+")."),Y}else return"data"in w&&Je("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function E(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,x,k,ne,Q,ue=!1){if(w!==null){if(n[w]!==void 0)return n[w];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8),k===n.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),k===n.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),x===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),x===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),k===n.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),k===n.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){let j=ue?Ma:xt.getTransfer(Q);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=j===Rt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),k===n.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(w,x){let k;return w?x===null||x===_i||x===Vs?k=n.DEPTH24_STENCIL8:x===bi?k=n.DEPTH32F_STENCIL8:x===zr&&(k=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===_i||x===Vs?k=n.DEPTH_COMPONENT24:x===bi?k=n.DEPTH_COMPONENT32F:x===zr&&(k=n.DEPTH_COMPONENT16),k}function M(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==rn&&w.minFilter!==Dn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);i.get(w).__ref=x,g.add(x),_.register(w,x,x)}function A(w){let x=i.get(w).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function L(w){H(w.target)}function U(w){I(w.target)}function H(w){w.removeEventListener("dispose",L),A(w),V(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&u.delete(w)}function I(w){w.removeEventListener("dispose",U),A(w),ie(w)}function B(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):H(x))}g.clear(),u.clear()}function V(w){let x=i.get(w);if(x.__webglInit===void 0)return;let k=w.source,ne=f.get(k);if(ne){let Q=ne[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(w),Object.keys(ne).length===0&&f.delete(k)}i.remove(w)}function O(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let k=w.source,ne=f.get(k);delete ne[x.__cacheKey],a.memory.textures--}function ie(w){let x=i.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&H(k),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let ue=0;ue<x.__webglFramebuffer[Q].length;ue++)n.deleteFramebuffer(x.__webglFramebuffer[Q][ue]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=w.textures;for(let Q=0,ue=ne.length;Q<ue;Q++){let fe=i.get(ne[Q]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(w)}let W=0;function $(){W=0}function K(){return W}function Ce(w){W=w}function Ue(){let w=W;return w>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function q(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function le(w,x){let k=i.get(w);if(w.isVideoTexture&&_t(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let ne=w.image;if(ne===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,w,x);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+x)}function Ae(w,x){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ce(k,w,x);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+x)}function Le(w,x){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ce(k,w,x);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+x)}function ye(w,x){let k=i.get(w);if(w.version>0&&k.__version!==w.version){Se(k,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+x)}let De={[Zn]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[vl]:n.MIRRORED_REPEAT},Ct={[rn]:n.NEAREST,[pp]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[jl]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},ze={[xp]:n.NEVER,[Uu]:n.ALWAYS,[vp]:n.LESS,[Nu]:n.LEQUAL,[_p]:n.EQUAL,[Fu]:n.GEQUAL,[bp]:n.GREATER,[Sp]:n.NOTEQUAL};function $e(w,x){if(x.type===bi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Dn||x.magFilter===jl||x.magFilter===Ka||x.magFilter===Ji||x.minFilter===Dn||x.minFilter===jl||x.minFilter===Ka||x.minFilter===Ji)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,De[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,De[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,De[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Ct[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Ct[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ze[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===rn||x.minFilter!==Ka&&x.minFilter!==Ji||x.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function je(w,x){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",L),D(x));let ne=x.source,Q=f.get(ne);Q===void 0&&(Q={},f.set(ne,Q));let ue=q(x);if(ue!==w.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ue].usedTimes++;let fe=Q[w.__cacheKey];fe!==void 0&&(Q[w.__cacheKey].usedTimes--,fe.usedTimes===0&&O(x)),w.__cacheKey=ue,w.__webglTexture=Q[ue].texture}return k}function te(w,x,k){return Math.floor(Math.floor(w/k)/x)}function he(w,x,k,ne){let ue=w.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,k,ne,x.data);else{ue.sort((C,J)=>C.start-J.start);let fe=0;for(let C=1;C<ue.length;C++){let J=ue[fe],Z=ue[C],me=J.start+J.count,ae=te(Z.start,x.width,4),oe=te(J.start,x.width,4);Z.start<=me+1&&ae===oe&&te(Z.start+Z.count-1,x.width,4)===ae?J.count=Math.max(J.count,Z.start+Z.count-J.start):(++fe,ue[fe]=Z)}ue.length=fe+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let C=0,J=ue.length;C<J;C++){let Z=ue[C],me=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),oe=me%x.width,Ge=Math.floor(me/x.width),nt=ae,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(n.TEXTURE_2D,0,oe,Ge,nt,se,k,ne,x.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function ce(w,x,k){let ne=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=n.TEXTURE_3D);let Q=je(w,x),ue=x.source;t.bindTexture(ne,w.__webglTexture,n.TEXTURE0+k);let fe=i.get(ue);if(ue.version!==fe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let se=xt.getPrimaries(xt.workingColorSpace),Ie=x.colorSpace===cn?null:xt.getPrimaries(x.colorSpace),rt=x.colorSpace===cn||se===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let j=v(x.image,!1,s.maxTextureSize);j=Ne(x,j);let pe=r.convert(x.format,x.colorSpace),C=r.convert(x.type),J=T(x.internalFormat,pe,C,x.normalized,x.colorSpace,x.isVideoTexture);$e(ne,x);let Z,me=x.mipmaps,ae=x.isVideoTexture!==!0,oe=fe.__version===void 0||Q===!0,Ge=ue.dataReady,nt=M(x,j);if(x.isDepthTexture)J=y(x.format===$i,x.type),oe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,J,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,pe,C,null));else if(x.isDataTexture)if(me.length>0){ae&&oe&&t.texStorage2D(n.TEXTURE_2D,nt,J,me[0].width,me[0].height);for(let se=0,Ie=me.length;se<Ie;se++)Z=me[se],ae?Ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,pe,C,Z.data);x.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(n.TEXTURE_2D,nt,J,j.width,j.height),Ge&&he(x,j,pe,C)):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,pe,C,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,J,me[0].width,me[0].height,j.depth);for(let se=0,Ie=me.length;se<Ie;se++)if(Z=me[se],x.format!==Mi)if(pe!==null)if(ae){if(Ge)if(x.layerUpdates.size>0){let rt=Yu(Z.width,Z.height,x.format,x.type);for(let xe of x.layerUpdates){let ut=Z.data.subarray(xe*rt/Z.data.BYTES_PER_ELEMENT,(xe+1)*rt/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,xe,Z.width,Z.height,1,pe,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,pe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,J,Z.width,Z.height,j.depth,0,Z.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,pe,C,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,J,Z.width,Z.height,j.depth,0,pe,C,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(n.TEXTURE_2D,nt,J,me[0].width,me[0].height);for(let se=0,Ie=me.length;se<Ie;se++)Z=me[se],x.format!==Mi?pe!==null?ae?Ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,Z.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Z.width,Z.height,pe,C,Z.data):t.texImage2D(n.TEXTURE_2D,se,J,Z.width,Z.height,0,pe,C,Z.data)}else if(x.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,J,j.width,j.height,j.depth),Ge)if(x.layerUpdates.size>0){let se=Yu(j.width,j.height,x.format,x.type);for(let Ie of x.layerUpdates){let rt=j.data.subarray(Ie*se/j.data.BYTES_PER_ELEMENT,(Ie+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,j.width,j.height,1,pe,C,rt)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,C,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,j.width,j.height,j.depth,0,pe,C,j.data);else if(x.isData3DTexture)ae?(oe&&t.texStorage3D(n.TEXTURE_3D,nt,J,j.width,j.height,j.depth),Ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,C,j.data)):t.texImage3D(n.TEXTURE_3D,0,J,j.width,j.height,j.depth,0,pe,C,j.data);else if(x.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(n.TEXTURE_2D,nt,J,j.width,j.height);else{let se=j.width,Ie=j.height;for(let rt=0;rt<nt;rt++)t.texImage2D(n.TEXTURE_2D,rt,J,se,Ie,0,pe,C,null),se>>=1,Ie>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),u.add(x),se.onpaint=Ie=>{let rt=Ie.changedElements;for(let xe of u)rt.includes(xe.image)&&(xe.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let rt=n.RGBA,xe=n.RGBA,ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,rt,xe,ut,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ae&&oe){let se=Qe(me[0]);t.texStorage2D(n.TEXTURE_2D,nt,J,se.width,se.height)}for(let se=0,Ie=me.length;se<Ie;se++)Z=me[se],ae?Ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,pe,C,Z):t.texImage2D(n.TEXTURE_2D,se,J,pe,C,Z);x.generateMipmaps=!1}else if(ae){if(oe){let se=Qe(j);t.texStorage2D(n.TEXTURE_2D,nt,J,se.width,se.height)}Ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,C,j)}else t.texImage2D(n.TEXTURE_2D,0,J,pe,C,j);E(x)&&x.mipmapsAutoUpdate===!0&&S(ne),fe.__version=ue.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Se(w,x,k){if(x.image.length!==6)return;let ne=je(w,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);let ue=i.get(Q);if(Q.version!==ue.__version||ne===!0){t.activeTexture(n.TEXTURE0+k);let fe=xt.getPrimaries(xt.workingColorSpace),Y=x.colorSpace===cn?null:xt.getPrimaries(x.colorSpace),j=x.colorSpace===cn||fe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=x.isCompressedTexture||x.image[0].isCompressedTexture,C=x.image[0]&&x.image[0].isDataTexture,J=[];for(let xe=0;xe<6;xe++)!pe&&!C?J[xe]=v(x.image[xe],!0,s.maxCubemapSize):J[xe]=C?x.image[xe].image:x.image[xe],J[xe]=Ne(x,J[xe]);let Z=J[0],me=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),oe=T(x.internalFormat,me,ae,x.normalized,x.colorSpace),Ge=x.isVideoTexture!==!0,nt=ue.__version===void 0||ne===!0,se=Q.dataReady,Ie=M(x,Z);$e(n.TEXTURE_CUBE_MAP,x);let rt;if(x.isDepthTexture){if(oe=y(x.format===$i,x.type),nt)if(Ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,Z.width,Z.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,Z.width,Z.height,0,me,ae,null)}else if(pe){Ge&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,oe,Z.width,Z.height);for(let xe=0;xe<6;xe++){rt=J[xe].mipmaps;for(let ut=0;ut<rt.length;ut++){let Mt=rt[ut];x.format!==Mi?me!==null?Ge?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut,0,0,Mt.width,Mt.height,me,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut,oe,Mt.width,Mt.height,0,Mt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut,0,0,Mt.width,Mt.height,me,ae,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut,oe,Mt.width,Mt.height,0,me,ae,Mt.data)}}}else{if(rt=x.mipmaps,Ge&&nt){rt.length>0&&Ie++;let xe=Qe(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,oe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(C){Ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,J[xe].width,J[xe].height,me,ae,J[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,J[xe].width,J[xe].height,0,me,ae,J[xe].data);for(let ut=0;ut<rt.length;ut++){let ci=rt[ut].image[xe].image;Ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut+1,0,0,ci.width,ci.height,me,ae,ci.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut+1,oe,ci.width,ci.height,0,me,ae,ci.data)}}else{Ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,me,ae,J[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,me,ae,J[xe]);for(let ut=0;ut<rt.length;ut++){let Mt=rt[ut];Ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut+1,0,0,me,ae,Mt.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ut+1,oe,me,ae,Mt.image[xe])}}}E(x)&&x.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ue.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ve(w,x,k,ne,Q,ue){let fe=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),j=T(k.internalFormat,fe,Y,k.normalized,k.colorSpace),pe=i.get(x),C=i.get(k);if(C.__renderTarget=x,!pe.__hasExternalTextures){let J=Math.max(1,x.width>>ue),Z=Math.max(1,x.height>>ue);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,j,J,Z,x.depth,0,fe,Y,null):t.texImage2D(Q,ue,j,J,Z,0,fe,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),_e(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,Q,C.__webglTexture,0,mt(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,Q,C.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(w,x,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let ne=x.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,ue=y(x.stencilBuffer,Q),fe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(x),ue,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(x),ue,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ue,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,w)}else{let ne=x.textures;for(let Q=0;Q<ne.length;Q++){let ue=ne[Q],fe=r.convert(ue.format,ue.colorSpace),Y=r.convert(ue.type),j=T(ue.internalFormat,fe,Y,ue.normalized,ue.colorSpace);_e(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(x),j,x.width,x.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(x),j,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,j,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(w,x,k){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(x.depthTexture);Q.__renderTarget=x;let ue=ne?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),ne?ye(x.depthTexture,0):le(x.depthTexture,0);let fe=Q.__webglTexture,Y=mt(x),j=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,pe=x.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yi)_e(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,fe,0);else if(x.depthTexture.format===$i)_e(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,j,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,pe,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(w){let x=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ne=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=ne}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)Pe(x.__webglFramebuffer[ne],w,ne);else w.texture.mipmaps.length>0?Pe(x.__webglFramebuffer[0],w,0):Pe(x.__webglFramebuffer,w,0);else if(k){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=n.createRenderbuffer(),qe(x.__webglDepthbuffer[ne],w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ue)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),qe(x.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(w,x,k){let ne=i.get(w);x!==void 0&&ve(ne.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ke(w)}function ct(w){let x=w.texture,k=i.get(w),ne=i.get(x);w.addEventListener("dispose",U),D(w);let Q=w.textures,ue=w.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=x.version,a.memory.textures++),ue){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let j=0;j<x.mipmaps.length;j++)k.__webglFramebuffer[Y][j]=n.createFramebuffer()}else k.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)k.__webglFramebuffer[Y]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Y=0,j=Q.length;Y<j;Y++){let pe=i.get(Q[Y]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&_e(w)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let j=Q[Y];k.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let pe=r.convert(j.format,j.colorSpace),C=r.convert(j.type),J=T(j.internalFormat,pe,C,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),Z=mt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),$e(n.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ve(k.__webglFramebuffer[Y][j],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else ve(k.__webglFramebuffer[Y],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(x)?S(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,j=Q.length;Y<j;Y++){let pe=Q[Y],C=i.get(pe),J=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,C.__webglTexture),$e(J,pe),ve(k.__webglFramebuffer,w,pe,n.COLOR_ATTACHMENT0+Y,J,0),E(pe)&&S(J)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,ne.__webglTexture),$e(Y,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ve(k.__webglFramebuffer[j],w,x,n.COLOR_ATTACHMENT0,Y,j);else ve(k.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,Y,0);E(x)?S(Y):x.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ke(w)}function N(w){let x=w.textures;for(let k=0,ne=x.length;k<ne;k++){let Q=x[k];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ue=R(w),fe=i.get(Q).__webglTexture;t.bindTexture(ue,fe),S(ue),t.unbindTexture()}}}let vt=[];function dt(w){if(w.samples>0){if(_e(w)===!1){let x=w.textures,k=w.width,ne=w.height,Q=n.COLOR_BUFFER_BIT,ue=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(w),Y=x.length>1;if(Y)for(let pe=0;pe<x.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<x.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let C=i.get(x[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,k,ne,0,0,k,ne,Q,n.NEAREST),l===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&vt.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let pe=0;pe<x.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);let C=i.get(x[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function mt(w){return Math.min(s.maxSamples,w.samples)}function _e(w){let x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _t(w){let x=a.render.frame;d.get(w)!==x&&(d.set(w,x),w.update())}function Ne(w,x){let k=w.colorSpace,ne=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Sa&&k!==cn&&(xt.getTransfer(k)===Rt?(ne!==Mi||Q!==Wn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",k)),x}function Qe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=$,this.getTextureUnits=K,this.setTextureUnits=Ce,this.setTexture2D=le,this.setTexture2DArray=Ae,this.setTexture3D=Le,this.setTextureCube=ye,this.rebindTextures=pt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=_e,this.dispose=B}function qb(n,e){function t(i,s=cn){let r,a=xt.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ru)return n.BYTE;if(i===Au)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===Mi)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===Du)return n.RED;if(i===tc)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===nc)return n.RG_INTEGER;if(i===ic)return n.RGBA_INTEGER;if(i===Qa||i===eo||i===to||i===no)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===rc||i===ac||i===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===cc||i===dc||i===uc||i===hc||i===io||i===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lc||i===cc)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uc)return r.COMPRESSED_R11_EAC;if(i===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pc||i===mc||i===gc||i===yc||i===xc||i===vc||i===_c||i===bc||i===Sc||i===Mc||i===Ec||i===Tc||i===wc||i===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Cc||i===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Lc||i===so||i===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zb=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ii({vertexShader:Yb,fragmentShader:Zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Ai{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new oh,p={},v=t.getContextAttributes(),E=null,S=null,R=[],T=[],y=new de,M=null,D=null,A=new pn;A.viewport=new Ot;let L=new pn;L.viewport=new Ot;let U=[A,L],H=new Yl,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=R[q];return le===void 0&&(le=new Cr,R[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=R[q];return le===void 0&&(le=new Cr,R[q]=le),le.getGripSpace()},this.getHand=function(q){let le=R[q];return le===void 0&&(le=new Cr,R[q]=le),le.getHandSpace()};function V(q){let le=T.indexOf(q.inputSource);if(le===-1)return;let Ae=R[le];Ae!==void 0&&(Ae.update(q.inputSource,q.frame,c||a),Ae.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",ie);for(let q=0;q<R.length;q++){let le=T[q];le!==null&&(T[q]=null,R[q].disconnect(le))}I=null,B=null,m.reset();for(let q in p)delete p[q];if(e.setRenderTarget(E),f=null,h=null,u=null,s=null,S=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Le=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?$i:Yi,Le=v.stencil?Vs:_i);let De={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(De),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Jn(h.textureWidth,h.textureHeight,{format:Mi,type:Wn,depthTexture:new Zi(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Jn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(q){for(let le=0;le<q.removed.length;le++){let Ae=q.removed[le],Le=T.indexOf(Ae);Le>=0&&(T[Le]=null,R[Le].disconnect(Ae))}for(let le=0;le<q.added.length;le++){let Ae=q.added[le],Le=T.indexOf(Ae);if(Le===-1){for(let De=0;De<R.length;De++)if(De>=T.length){T.push(Ae),Le=De;break}else if(T[De]===null){T[De]=Ae,Le=De;break}if(Le===-1)break}let ye=R[Le];ye&&ye.connect(Ae)}}function W(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let le=q.near,Ae=q.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),H.near=L.near=A.near=le,H.far=L.far=A.far=Ae,(I!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,B=H.far),H.layers.mask=q.layers.mask|6,A.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let Le=q.parent,ye=H.cameras;W(H,Le);for(let De=0;De<ye.length;De++)W(ye[De],Le);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),$(q,H,Le)};function $(q,le,Ae){Ae===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(Ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(q){return p[q]};let K=null;function Ce(q,le){if(d=le.getViewerPose(c||a),g=le,d!==null){let Ae=d.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Le=!1;Ae.length!==H.cameras.length&&(H.cameras.length=0,Le=!0);for(let ze=0;ze<Ae.length;ze++){let $e=Ae[ze],je=null;if(f!==null)je=f.getViewport($e);else{let he=u.getViewSubImage(h,$e);je=he.viewport,ze===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let te=U[ze];te===void 0&&(te=new pn,te.layers.enable(ze),te.viewport=new Ot,U[ze]=te),te.matrix.fromArray($e.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray($e.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(je.x,je.y,je.width,je.height),ze===0&&(H.matrix.copy(te.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Le===!0&&H.cameras.push(te)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let ze=u.getDepthInformation(Ae[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let ze=0;ze<Ae.length;ze++){let $e=Ae[ze].camera;if($e){let je=p[$e];je||(je=new Na,p[$e]=je);let te=u.getCameraImage($e);je.sourceTexture=te}}}}for(let Ae=0;Ae<R.length;Ae++){let Le=T[Ae],ye=R[Ae];Le!==null&&ye!==void 0&&ye.update(Le,le,c||a)}K&&K(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let Ue=new im;Ue.setAnimationLoop(Ce),this.setAnimationLoop=function(q){K=q},this.dispose=function(){}}},Jb=new Pt,fm=new st;fm.set(-1,0,0,0,1,0,0,0,1);function $b(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Wu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,E,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),E=v.envMap,S=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jb(n,e,t,i){let s={},r={};function a(v,E){let S=E.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,E){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));let R=E.program;i.updateUBOMapping(v,R);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let E=n.createBuffer(),S=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],S=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,y=S.length;T<y;T++){let M=S[T];if(Array.isArray(M))for(let D=0,A=M.length;D<A;D++)d(M[D],T,D,R);else d(M,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,E,S,R){if(h(v,E,S,R)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let D=0;D<y.length;D++){let A=y[D],L=_(A,!0);u(A,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function u(v,E,S){typeof v=="number"||typeof v=="boolean"?E[S]=v:v.isMatrix3?(E[S]=v.elements[0],E[S+1]=v.elements[1],E[S+2]=v.elements[2],E[S+3]=0,E[S+4]=v.elements[3],E[S+5]=v.elements[4],E[S+6]=v.elements[5],E[S+7]=0,E[S+8]=v.elements[6],E[S+9]=v.elements[7],E[S+10]=v.elements[8],E[S+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-S),S):v.toArray(E,S)}function h(v,E,S,R){let T=v.value,y=E+"_"+S;if(Array.isArray(T)){R[y]===void 0&&(R[y]=[]);let M=R[y],D=!1;for(let A=0;A<T.length;A++)f(T[A],M,A)===!0&&(D=!0);return D}return f(T,R,y)}function f(v,E,S){if(E[S]===void 0)return typeof v=="number"||typeof v=="boolean"?E[S]=v:ArrayBuffer.isView(v)?E[S]=v.slice():E[S]=v.clone(),!0;{let R=E[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let E=v.uniforms,S=0,R=16;for(let y=0,M=E.length;y<M;y++){let D=Array.isArray(E[y])?E[y]:[E[y]];for(let A=0,L=D.length;A<L;A++){let U=D[A],H=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(E[y])||Array.isArray(U.value),B=S;for(let O=0,ie=H.length;O<ie;O++){let W=H[O],$=_(W,I),K=S%R,Ce=K%$.boundary,Ue=K+Ce;S+=Ce,Ue!==0&&R-Ue<$.storage&&(S+=R-Ue),O===0&&(B=S),S+=$.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let T=S%R;return T>0&&(S+=R-T),v.__size=S,v.__cache={},this}function _(v,E){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let E=v.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Qb(){return Fi===null&&(Fi=new Tl(Kb,16,16,gs,Si),Fi.name="DFG_LUT",Fi.minFilter=Dn,Fi.magFilter=Dn,Fi.wrapS=Ri,Fi.wrapT=Ri,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Vr=class{constructor(e={}){let{canvas:t=Mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Wn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([ic,nc,tc]),p=new Set([Wn,_i,zr,Vs,Ql,ec]),v=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},R=null,T=null,y=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,H=null,I=null,B=null;this._outputColorSpace=zt;let V=0,O=0,ie=null,W=-1,$=null,K=new Ot,Ce=new Ot,Ue=null,q=new Be(0),le=0,Ae=t.width,Le=t.height,ye=1,De=null,Ct=null,ze=new Ot(0,0,Ae,Le),$e=new Ot(0,0,Ae,Le),je=!1,te=new ls,he=new wl,ce=!1,Se=!1,ve=new Pt,qe=new P,Pe=new Ot,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function ct(){return ie===null?ye:1}let N=i;function vt(b,F){return t.getContext(b,F)}let dt,mt,_e,_t,Ne,Qe,w,x,k,ne,Q,ue,fe,Y,j,pe,C,J,Z,me,ae,oe,Ge;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",xe,!1),N===null){let F="webgl2";if(N=vt(F,b),N===null)throw vt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(b){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),et("WebGLRenderer: "+b.message),b}function nt(){dt=new d_(N),dt.init(),ae=new qb(N,dt),mt=new Qv(N,dt,e,ae),_e=new Wb(N,dt),mt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),H=N.createFramebuffer(),I=N.createFramebuffer(),B=N.createFramebuffer(),_t=new f_(N),Ne=new Pb,Qe=new Xb(N,dt,_e,Ne,mt,ae,_t),w=new c_(A),x=new my(N),oe=new jv(N,x),k=new u_(N,x,_t,oe),ne=new m_(N,k,x,oe,_t),J=new p_(N,mt,Qe),j=new e_(Ne),Q=new Cb(A,w,dt,mt,oe,j),ue=new $b(A,Ne),fe=new Lb,Y=new Ob(dt),C=new $v(A,w,_e,ne,g,l),pe=new Vb(A,ne,mt),Ge=new jb(N,_t,mt,_e),Z=new Kv(N,dt,_t),me=new h_(N,dt,_t),_t.programs=Q.programs,A.capabilities=mt,A.extensions=dt,A.properties=Ne,A.renderLists=fe,A.shadowMap=pe,A.state=_e,A.info=_t}_!==Wn&&(D=new y_(_,t.width,t.height,o,s,r));let se=new lh(A,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=dt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=dt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(b){b!==void 0&&(ye=b,this.setSize(Ae,Le,!1))},this.getSize=function(b){return b.set(Ae,Le)},this.setSize=function(b,F,X=!0){if(se.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=b,Le=F,t.width=Math.floor(b*ye),t.height=Math.floor(F*ye),X===!0&&(t.style.width=b+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Ae*ye,Le*ye).floor()},this.setDrawingBufferSize=function(b,F,X){Ae=b,Le=F,ye=X,t.width=Math.floor(b*X),t.height=Math.floor(F*X),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===Wn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(K)},this.getViewport=function(b){return b.copy(ze)},this.setViewport=function(b,F,X,z){b.isVector4?ze.set(b.x,b.y,b.z,b.w):ze.set(b,F,X,z),_e.viewport(K.copy(ze).multiplyScalar(ct()).round())},this.getScissor=function(b){return b.copy($e)},this.setScissor=function(b,F,X,z){b.isVector4?$e.set(b.x,b.y,b.z,b.w):$e.set(b,F,X,z),_e.scissor(Ce.copy($e).multiplyScalar(ct()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(b){_e.setScissorTest(je=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){Ct=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,X=!0){let z=0;if(b){let G=!1;if(ie!==null){let Me=ie.texture.format;G=m.has(Me)}if(G){let Me=ie.texture.type,Fe=p.has(Me),be=C.getClearColor(),Re=C.getClearAlpha(),Ve=be.r,at=be.g,gt=be.b;Fe?(v[0]=Ve,v[1]=at,v[2]=gt,v[3]=Re,N.clearBufferuiv(N.COLOR,0,v)):(E[0]=Ve,E[1]=at,E[2]=gt,E[3]=Re,N.clearBufferiv(N.COLOR,0,E))}else z|=N.COLOR_BUFFER_BIT}F&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),C.dispose(),fe.dispose(),Y.dispose(),Qe.dispose(),Ne.dispose(),w.dispose(),ne.dispose(),k.dispose(),oe.dispose(),Ge.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",sa),se.removeEventListener("sessionend",ui),tn.stop()};function Ie(b){b.preventDefault(),Ea("WebGLRenderer: Context Lost."),L=!0}function rt(){Ea("WebGLRenderer: Context Restored."),L=!1;let b=_t.autoReset,F=pe.enabled,X=pe.autoUpdate,z=pe.needsUpdate,G=pe.type;nt(),_t.autoReset=b,pe.enabled=F,pe.autoUpdate=X,pe.needsUpdate=z,pe.type=G}function xe(b){et("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ut(b){let F=b.target;F.removeEventListener("dispose",ut),Mt(F)}function Mt(b){ci(b),Ne.remove(b)}function ci(b){let F=Ne.get(b).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,z,G,Me){F===null&&(F=Ke);let Fe=G.isMesh&&G.matrixWorld.determinantAffine()<0,be=Ti(b,F,X,z,G);_e.setMaterial(z,Fe);let Re=X.index,Ve=1;if(z.wireframe===!0){if(Re=k.getWireframeAttribute(X),Re===void 0)return;Ve=2}let at=X.drawRange,gt=X.attributes.position,ke=at.start*Ve,yt=(at.start+at.count)*Ve;Me!==null&&(ke=Math.max(ke,Me.start*Ve),yt=Math.min(yt,(Me.start+Me.count)*Ve)),Re!==null?(ke=Math.max(ke,0),yt=Math.min(yt,Re.count)):gt!=null&&(ke=Math.max(ke,0),yt=Math.min(yt,gt.count));let $t=yt-ke;if($t<0||$t===1/0)return;oe.setup(G,z,be,X,Re);let Nt,Lt=Z;if(Re!==null&&(Nt=x.get(Re),Lt=me,Lt.setIndex(Nt)),G.isMesh)z.wireframe===!0?(_e.setLineWidth(z.wireframeLinewidth*ct()),Lt.setMode(N.LINES)):Lt.setMode(N.TRIANGLES);else if(G.isLine){let vn=z.linewidth;vn===void 0&&(vn=1),_e.setLineWidth(vn*ct()),G.isLineSegments?Lt.setMode(N.LINES):G.isLineLoop?Lt.setMode(N.LINE_LOOP):Lt.setMode(N.LINE_STRIP)}else G.isPoints?Lt.setMode(N.POINTS):G.isSprite&&Lt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let vn=G._multiDrawStarts,Oe=G._multiDrawCounts,Pn=G._multiDrawCount,Et=Re?x.get(Re).bytesPerElement:1,Rs=Ne.get(z).currentProgram.getUniforms();for(let _n=0;_n<Pn;_n++)Rs.setValue(N,"_gl_DrawID",_n),Lt.render(vn[_n]/Et,Oe[_n])}else if(G.isInstancedMesh)Lt.renderInstances(ke,$t,G.count);else if(X.isInstancedBufferGeometry){let vn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Oe=Math.min(X.instanceCount,vn);Lt.renderInstances(ke,$t,Oe)}else Lt.render(ke,$t)};function di(b,F,X,z){U!==null&&b.isNodeMaterial&&U.setObject(z,b),ce===!0&&j.setState(b,X,!1),b.transparent===!0&&b.side===Gn&&b.forceSinglePass===!1?(b.side=mn,b.needsUpdate=!0,Bn(b,F,z),b.side=Di,b.needsUpdate=!0,Bn(b,F,z),b.side=Gn):Bn(b,F,z)}this.compile=function(b,F,X=null){X===null&&(X=b),U!==null&&U.renderStart(b,F,X),T=Y.get(X),T.init(F),M.push(T),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Se=this.localClippingEnabled,ce=j.init(this.clippingPlanes,Se),ce===!0&&j.setGlobalState(this.clippingPlanes,F),U!==null&&pe.render(T.state.shadowsArray,X,F);let z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Me=G.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let be=Me[Fe];di(be,X,F,G),z.add(be)}else di(Me,X,F,G),z.add(Me)}),T=M.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(b,F,X=null){let z=this.compile(b,F,X);return new Promise(G=>{function Me(){if(z.forEach(function(Fe){let Re=Ne.get(Fe).currentProgram;(Re===void 0||Re.isReady())&&z.delete(Fe)}),z.size===0){G(b);return}setTimeout(Me,10)}dt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let kn=null;function On(b){kn&&kn(b)}function sa(){tn.stop()}function ui(){tn.start()}let tn=new im;tn.setAnimationLoop(On),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(b){kn=b,se.setAnimationLoop(b),b===null?tn.stop():tn.start()},se.addEventListener("sessionstart",sa),se.addEventListener("sessionend",ui),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(b,F);let X=se.enabled===!0&&se.isPresenting===!0,z=D!==null&&(ie===null||X)&&D.begin(A,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,F,ie),T=Y.get(b,M.length),T.init(F),T.state.textureUnits=Qe.getTextureUnits(),M.push(T),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?he.setFromArrayCamera(F):te.setFromProjectionMatrix(ve,ii,F.reversedDepth),Se=this.localClippingEnabled,ce=j.init(this.clippingPlanes,Se),R=fe.get(b,y.length),R.init(),y.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();Fe!==null&&xn(Fe,F,-1/0,A.sortObjects)}xn(b,F,0,A.sortObjects),R.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&R.sort(De,Ct),pt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,pt&&C.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&j.beginShadows();let G=T.state.shadowsArray;if(pe.render(G,b,F),ce===!0&&j.endShadows(),(z&&D.hasRenderPass())===!1){let Fe=R.opaque,be=R.transmissive;if(T.setupLights(),F.isArrayCamera){let Re=F.cameras;if(be.length>0)for(let Ve=0,at=Re.length;Ve<at;Ve++){let gt=Re[Ve];hi(Fe,be,b,gt)}pt&&C.render(b);for(let Ve=0,at=Re.length;Ve<at;Ve++){let gt=Re[Ve];ra(R,b,gt,gt.viewport)}}else be.length>0&&hi(Fe,be,b,F),pt&&C.render(b),ra(R,b,F)}ie!==null&&O===0&&(Qe.updateMultisampleRenderTarget(ie),Qe.updateRenderTargetMipmap(ie)),z&&D.end(A),b.isScene===!0&&b.onAfterRender(A,b,F),oe.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(T=M[M.length-1],Qe.setTextureUnits(T.state.textureUnits),ce===!0&&j.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,U!==null&&U.renderEnd()};function xn(b,F,X,z){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Fe=F.isArrayCamera?he:te;if(!b.frustumCulled||b.intersectsFrustum(Fe)){z&&Pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ve);let be=ne.update(b),Re=b.material;Re.visible&&R.push(b,be,Re,X,Pe.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Fe=F.isArrayCamera?he:te;if(!b.frustumCulled||b.intersectsFrustum(Fe)){let be=ne.update(b),Re=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Pe.copy(be.boundingSphere.center)),Pe.applyMatrix4(b.matrixWorld).applyMatrix4(ve)),Array.isArray(Re)){let Ve=be.groups;for(let at=0,gt=Ve.length;at<gt;at++){let ke=Ve[at],yt=Re[ke.materialIndex];yt&&yt.visible&&R.push(b,be,yt,X,Pe.z,ke,F)}}else Re.visible&&R.push(b,be,Re,X,Pe.z,null,F)}}}let Me=b.children;for(let Fe=0,be=Me.length;Fe<be;Fe++)xn(Me[Fe],F,X,z)}function ra(b,F,X,z){let{opaque:G,transmissive:Me,transparent:Fe}=b;T.setupLightsView(X),ce===!0&&j.setGlobalState(A.clippingPlanes,X),z&&_e.viewport(K.copy(z)),G.length>0&&Rn(G,F,X),Me.length>0&&Rn(Me,F,X),Fe.length>0&&Rn(Fe,F,X),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function hi(b,F,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let ke=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Jn(1,1,{generateMipmaps:!0,type:ke?Si:Wn,minFilter:Ji,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Me=T.state.transmissionRenderTarget[z.id],Fe=z.viewport||K;Me.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),Re=A.getActiveCubeFace(),Ve=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(q),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),pt&&C.render(X);let at=A.toneMapping;A.toneMapping=Ni;let gt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ce===!0&&j.setGlobalState(A.clippingPlanes,z),Rn(b,X,z),Qe.updateMultisampleRenderTarget(Me),Qe.updateRenderTargetMipmap(Me),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let yt=0,$t=F.length;yt<$t;yt++){let Nt=F[yt],{object:Lt,geometry:vn,material:Oe,group:Pn}=Nt;if(Oe.side===Gn&&Lt.layers.test(z.layers)){let Et=Oe.side;Oe.side=mn,Oe.needsUpdate=!0,An(Lt,X,z,vn,Oe,Pn),Oe.side=Et,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(Qe.updateMultisampleRenderTarget(Me),Qe.updateRenderTargetMipmap(Me))}A.setRenderTarget(be,Re,Ve),A.setClearColor(q,le),gt!==void 0&&(z.viewport=gt),A.toneMapping=at}function Rn(b,F,X){let z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,Me=b.length;G<Me;G++){let Fe=b[G],{object:be,geometry:Re,group:Ve}=Fe,at=Fe.material;at.allowOverride===!0&&z!==null&&(at=z),be.layers.test(X.layers)&&An(be,F,X,Re,at,Ve)}}function An(b,F,X,z,G,Me){U!==null&&G.isNodeMaterial&&U.setObject(b,G),b.onBeforeRender(A,F,X,z,G,Me),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(A,F,X,z,b,Me),G.transparent===!0&&G.side===Gn&&G.forceSinglePass===!1?(G.side=mn,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Me),G.side=Di,G.needsUpdate=!0,A.renderBufferDirect(X,F,z,G,b,Me),G.side=Gn):A.renderBufferDirect(X,F,z,G,b,Me),b.onAfterRender(A,F,X,z,G,Me)}function aa(b){let F=0;for(let X of b)X.texture!==null&&F++;return F}function Bn(b,F,X){F.isScene!==!0&&(F=Ke);let z=Ne.get(b),G=T.state.lights,Me=T.state.shadowsArray,Fe=G.state.version,be=Q.getParameters(b,G.state,Me,F,X,T.state.lightProbeGridArray),Re=Q.getProgramCacheKey(be),Ve=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let at=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=w.get(b.envMap||z.environment,at),z.envMapRotation=z.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ve===void 0&&(b.addEventListener("dispose",ut),Ve=new Map,z.programs=Ve,z.programVariants=new Map);let gt=Ve.get(Re);if(gt!==void 0){if(z.currentProgram===gt&&z.lightsStateVersion===Fe)return oa(b,be),gt}else be.uniforms=Q.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,X,be),b.onBeforeCompile(be,A),gt=Q.acquireProgram(be,Re),Ve.set(Re,gt),z.uniforms=be.uniforms;let ke=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=j.uniform),oa(b,be),z.needsLights=Hn(b),z.lightsStateVersion=Fe,z.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.lightProbe.value=G.state.probe,ke.sunLights.value=G.state.sun,ke.sunLightShadows.value=G.state.sunShadow,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.sunShadowMatrix.value=G.state.sunShadowMatrix,ke.sunShadowCascade.value=G.state.sunShadowCascade,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=aa(T.state.lightProbeGridArray),z.currentProgram=gt,z.uniformsList=null,gt}function ei(b,F,X,z,G){let Me=Ne.get(b),Fe=Me.currentProgram.id+","+z+","+G,be=Me.programVariants.get(Fe);return be===void 0?(be=Bn(b,F,X),Me.programVariants.set(Fe,be)):(Me.currentProgram=be,Me.uniformsList=null,Me.outputColorSpace=z,Me.toneMapping=G),be}function Cn(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Gr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function oa(b,F){let X=Ne.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Ti(b,F,X,z,G){F.isScene!==!0&&(F=Ke),Qe.resetTextureUnits();let Me=F.fog,Fe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,be=ie===null?A.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:xt.workingColorSpace,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ve=w.get(z.envMap||Fe,Re),at=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,gt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ke=!!X.morphAttributes.position,yt=!!X.morphAttributes.normal,$t=!!X.morphAttributes.color,Nt=Ni;z.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vn=Lt!==void 0?Lt.length:0,Oe=Ne.get(z),Pn=T.state.lights;if(ce===!0&&(Se===!0||b!==$)){let Ht=b===$&&z.id===W;j.setState(z,b,Ht)}let Et=!1,Rs=!1;z.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Pn.state.version||G.isBatchedMesh&&Oe.batching===!1||!G.isBatchedMesh&&Oe.batching===!0||G.isBatchedMesh&&Oe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Oe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Oe.instancing===!1||!G.isInstancedMesh&&Oe.instancing===!0||G.isSkinnedMesh&&Oe.skinning===!1||!G.isSkinnedMesh&&Oe.skinning===!0||G.isInstancedMesh&&Oe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Oe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Oe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Oe.instancingMorph===!1&&G.morphTexture!==null||Oe.envMap!==Ve||z.fog===!0&&Oe.fog!==Me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==j.numPlanes||Oe.numIntersection!==j.numIntersection)||Oe.vertexAlphas!==at||Oe.vertexTangents!==gt||Oe.morphTargets!==ke||Oe.morphNormals!==yt||Oe.morphColors!==$t||Oe.morphTargetsCount!==vn||Oe.numLightProbeGrids!==aa(T.state.lightProbeGridArray)?Et=!0:(Oe.outputColorSpace!==be||Oe.toneMapping!==Nt)&&(Rs=!0):(Et=!0,Oe.__version=z.version);let _n=Oe.currentProgram;(Et===!0||Rs===!0)&&(_n=Rs===!0?ei(z,F,G,be,Nt):Bn(z,F,G),U&&z.isNodeMaterial&&U.onUpdateProgram(z,_n,Oe));let Fo=!1,ns=!1,As=!1,bt=_n.getUniforms(),fn=Oe.uniforms;if(_e.useProgram(_n.program)&&(Fo=!0,ns=!0,As=!0),z.id!==W&&(W=z.id,ns=!0),Fo||$!==b){_e.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),bt.setValue(N,"projectionMatrix",b.projectionMatrix),bt.setValue(N,"viewMatrix",b.matrixWorldInverse);let nn=bt.map.cameraPosition;nn!==void 0&&nn.setValue(N,qe.setFromMatrixPosition(b.matrixWorld)),mt.logarithmicDepthBuffer&&bt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&bt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,ns=!0,As=!0)}if(Oe.needsLights&&(Pn.state.sunShadowMap.length>0&&bt.setValue(N,"sunShadowMap",Pn.state.sunShadowMap,Qe),Pn.state.directionalShadowMap.length>0&&bt.setValue(N,"directionalShadowMap",Pn.state.directionalShadowMap,Qe),Pn.state.spotShadowMap.length>0&&bt.setValue(N,"spotShadowMap",Pn.state.spotShadowMap,Qe),Pn.state.pointShadowMap.length>0&&bt.setValue(N,"pointShadowMap",Pn.state.pointShadowMap,Qe)),G.isSkinnedMesh){bt.setOptional(N,G,"bindMatrix"),bt.setOptional(N,G,"bindMatrixInverse");let Ht=G.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),bt.setValue(N,"boneTexture",Ht.boneTexture,Qe))}G.isBatchedMesh&&(bt.setOptional(N,G,"batchingTexture"),bt.setValue(N,"batchingTexture",G._matricesTexture,Qe),bt.setOptional(N,G,"batchingIdTexture"),bt.setValue(N,"batchingIdTexture",G._indirectTexture,Qe),bt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(N,"batchingColorTexture",G._colorsTexture,Qe));let fi=X.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&J.update(G,X,_n),(ns||Oe.receiveShadow!==G.receiveShadow)&&(Oe.receiveShadow=G.receiveShadow,bt.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(fn.envMapIntensity.value=F.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Qb()),ns){if(bt.setValue(N,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights&&ti(fn,As),Me&&z.fog===!0&&ue.refreshFogUniforms(fn,Me),ue.refreshMaterialUniforms(fn,z,ye,Le,T.state.transmissionRenderTarget[b.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ht=S,nn=0;for(let Bi of T.state.lightProbeGridArray)Bi.texture!==null&&(Ht.textures[nn]=Bi.texture,Ht.min[nn]=Bi.boundingBox.min,Ht.max[nn]=Bi.boundingBox.max,Ht.resolution[nn]=Bi.resolution,nn++);for(let Bi in Ht)Ht[Bi].length=nn;fn.probesSH.value=Ht.textures,fn.probesMin.value=Ht.min,fn.probesMax.value=Ht.max,fn.probesResolution.value=Ht.resolution}Gr.upload(N,Cn(Oe),fn,Qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Gr.upload(N,Cn(Oe),fn,Qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&bt.setValue(N,"center",G.center),bt.setValue(N,"modelViewMatrix",G.modelViewMatrix),bt.setValue(N,"normalMatrix",G.normalMatrix),bt.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Ht=z.uniformsGroups;for(let nn=0,Bi=Ht.length;nn<Bi;nn++){let af=Ht[nn];Ge.update(af,_n),Ge.bind(af,_n)}}return _n}function ti(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Hn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,F,X){let z=Ne.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ne.get(b.texture).__webglTexture=F,Ne.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let X=Ne.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){ie=b,V=F,O=X;let z=null,G=!1,Me=!1;if(b){let be=Ne.get(b);if(be.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),K.copy(b.viewport),Ce.copy(b.scissor),Ue=b.scissorTest,_e.viewport(K),_e.scissor(Ce),_e.setScissorTest(Ue),W=-1;return}else if(be.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(be.__hasExternalTextures)Qe.rebindTextures(b,Ne.get(b.texture).__webglTexture,Ne.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let at=b.depthTexture;if(be.__boundDepthTexture!==at){if(at!==null&&Ne.has(at)&&(b.width!==at.image.width||b.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}let Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);let Ve=Ne.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?z=Ve[F][X]:z=Ve[F],G=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?z=Ne.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?z=Ve[X]:z=Ve,K.copy(b.viewport),Ce.copy(b.scissor),Ue=b.scissorTest}else K.copy(ze).multiplyScalar(ye).floor(),Ce.copy($e).multiplyScalar(ye).floor(),Ue=je;if(X!==0&&(z=H),_e.bindFramebuffer(N.FRAMEBUFFER,z)&&_e.drawBuffers(b,z),_e.viewport(K),_e.scissor(Ce),_e.setScissorTest(Ue),G){let be=Ne.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,X)}else if(Me){let be=F;for(let Re=0;Re<b.textures.length;Re++){let Ve=Ne.get(b.textures[Re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Re,Ve.__webglTexture,X,be)}}else if(b!==null&&X!==0){let be=Ne.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,X)}W=-1};function la(b){let F=Ne.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=mt.textureFormatReadable(b.format),F.__typeReadable=mt.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,X,z,G,Me,Fe,be=0){if(!(b&&b.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe],Array.isArray(Re)&&(Re=Re[0])),Re){_e.bindFramebuffer(N.FRAMEBUFFER,Re);try{let Ve=b.textures[be],at=Ve.format,gt=Ve.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let ke=la(Ve);if(ke.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G&&N.readPixels(F,X,z,G,ae.convert(at),ae.convert(gt),Me)}finally{let Ve=ie!==null?Ne.get(ie).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,z,G,Me,Fe,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe],Array.isArray(Re)&&(Re=Re[0])),Re)if(F>=0&&F<=b.width-z&&X>=0&&X<=b.height-G){_e.bindFramebuffer(N.FRAMEBUFFER,Re);let Ve=b.textures[be],at=Ve.format,gt=Ve.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be);let ke=la(Ve);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.bufferData(N.PIXEL_PACK_BUFFER,Me.byteLength,N.STREAM_READ),N.readPixels(F,X,z,G,ae.convert(at),ae.convert(gt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let $t=ie!==null?Ne.get(ie).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,$t);let Nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Tp(N,Nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Me),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(yt),N.deleteSync(Nt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,X=0){let z=Math.pow(2,-X),G=Math.floor(b.image.width*z),Me=Math.floor(b.image.height*z),Fe=F!==null?F.x:0,be=F!==null?F.y:0;Qe.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Fe,be,G,Me),_e.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,z=null,G=0,Me=0){let Fe,be,Re,Ve,at,gt,ke,yt,$t,Nt=b.isCompressedTexture?b.mipmaps[Me]:b.image;if(X!==null)Fe=X.max.x-X.min.x,be=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,at=X.min.y,gt=X.isBox3?X.min.z:0;else{let bt=Math.pow(2,-G);Fe=Math.floor(Nt.width*bt),be=Math.floor(Nt.height*bt),b.isDataArrayTexture?Re=Nt.depth:b.isData3DTexture?Re=Math.floor(Nt.depth*bt):Re=1,Ve=0,at=0,gt=0}z!==null?(ke=z.x,yt=z.y,$t=z.z):(ke=0,yt=0,$t=0);let Lt=ae.convert(F.format),vn=ae.convert(F.type),Oe;F.isData3DTexture?(Qe.setTexture3D(F,0),Oe=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Qe.setTexture2DArray(F,0),Oe=N.TEXTURE_2D_ARRAY):(Qe.setTexture2D(F,0),Oe=N.TEXTURE_2D),_e.activeTexture(N.TEXTURE0),_e.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),_e.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_e.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let Pn=_e.getParameter(N.UNPACK_ROW_LENGTH),Et=_e.getParameter(N.UNPACK_IMAGE_HEIGHT),Rs=_e.getParameter(N.UNPACK_SKIP_PIXELS),_n=_e.getParameter(N.UNPACK_SKIP_ROWS),Fo=_e.getParameter(N.UNPACK_SKIP_IMAGES);_e.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),_e.pixelStorei(N.UNPACK_SKIP_ROWS,at),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,gt);let ns=b.isDataArrayTexture||b.isData3DTexture,As=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let bt=Ne.get(b),fn=Ne.get(F),fi=Ne.get(bt.__renderTarget),Ht=Ne.get(fn.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,fi.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let nn=0;nn<Re;nn++)ns&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(b).__webglTexture,G,gt+nn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(F).__webglTexture,Me,$t+nn)),N.blitFramebuffer(Ve,at,Ve+Fe,at+be,ke,yt,ke+Fe,yt+be,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Ne.has(b)){let bt=Ne.get(b),fn=Ne.get(F);_e.bindFramebuffer(N.READ_FRAMEBUFFER,I),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let fi=0;fi<Re;fi++)ns?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.__webglTexture,G,gt+fi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bt.__webglTexture,G),As?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,Me,$t+fi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,Me),G!==0?N.blitFramebuffer(Ve,at,Ve+Fe,at+be,ke,yt,ke+Fe,yt+be,N.COLOR_BUFFER_BIT,N.NEAREST):As?N.copyTexSubImage3D(Oe,Me,ke,yt,$t+fi,Ve,at,Fe,be):N.copyTexSubImage2D(Oe,Me,ke,yt,Ve,at,Fe,be);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else As?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Oe,Me,ke,yt,$t,Fe,be,Re,Lt,vn,Nt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Oe,Me,ke,yt,$t,Fe,be,Re,Lt,Nt.data):N.texSubImage3D(Oe,Me,ke,yt,$t,Fe,be,Re,Lt,vn,Nt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Me,ke,yt,Fe,be,Lt,vn,Nt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Me,ke,yt,Nt.width,Nt.height,Lt,Nt.data):N.texSubImage2D(N.TEXTURE_2D,Me,ke,yt,Fe,be,Lt,vn,Nt);_e.pixelStorei(N.UNPACK_ROW_LENGTH,Pn),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Et),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,Rs),_e.pixelStorei(N.UNPACK_SKIP_ROWS,_n),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,Fo),Me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Oe),_e.unbindTexture()},this.initRenderTarget=function(b){Ne.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){V=0,O=0,ie=null,_e.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function eS(n,e,t){if(e<=n)return t<e?0:1;let i=(t-n)/(e-n);return i=i<0?0:i>1?1:i,i*i*(3-2*i)}function tS(n,e,t,i){if(n.kind==="axis-band"){let v=n.axis==="x"?e:n.axis==="z"?i:t,E=n.min,S=n.max;return v<E?E-v:v>S?v-S:-Math.min(v-E,S-v)}if(n.kind==="ellipsoid"){let[v,E,S]=n.center,[R,T,y]=n.radii;return(Math.sqrt(((e-v)/R)**2+((t-E)/T)**2+((i-S)/y)**2)-1)*Math.min(R,T,y)}let[s,r,a]=n.start,[o,l,c]=n.end,d=o-s,u=l-r,h=c-a,f=d*d+u*u+h*h,g=f>0?((e-s)*d+(t-r)*u+(i-a)*h)/f:0;g=g<0?0:g>1?1:g;let _=Math.sqrt((e-(s+d*g))**2+(t-(r+u*g))**2+(i-(a+h*g))**2),m=n.startRadius,p=n.endRadius;return _-(m+(p-m)*g)}function nS(n,e,t,i){let s=tS(n,e,t,i);return n.softness<=0?s<=0?1:0:1-eS(-n.softness*.5,n.softness*.5,s)}function iS(n,e,t){let i=n.getAttribute("position"),s=new Float32Array(i.count*3),r=new Be(e),a=new Be,o=new Be,l=t.map(c=>new Be(c.color));for(let c=0;c<i.count;c+=1){let d=i.getX(c),u=i.getY(c),h=i.getZ(c);o.copy(r);for(let f=0;f<t.length;f+=1){let g=nS(t[f],d,u,h);g<=0||(a.copy(l[f]),o.lerp(a,g))}s[c*3]=o.r,s[c*3+1]=o.g,s[c*3+2]=o.b}n.setAttribute("color",new Ln(s,3))}function sS(n,e){let t=new Nr;if(n.length>0){t.moveTo(n[0][0],n[0][1]);for(let i=1;i<n.length;i+=1)t.lineTo(n[i][0],n[i][1])}for(let i of e??[]){if(i.length<3)continue;let s=new Os;s.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r+=1)s.lineTo(i[r][0],i[r][1]);s.closePath(),t.holes.push(s)}return t}function rS(n,e,t,i,s=24){let r=[];for(let a=0;a<s;a+=1){let o=a/s*Math.PI*2;r.push([n+Math.cos(o)*t,e+Math.sin(o)*i])}return r}function ys(n){let e=[...n.holes??[],...(n.ovalHoles??[]).map(i=>rS(i.cx,i.cy,i.rx,i.ry))],t=sS(n.points,e);return new Ga(t,{depth:n.depth,bevelEnabled:!1,steps:1})}function aS(n){let e=n.points.map(([t,i])=>new de(Math.max(1e-4,t),i));return new Va(e,n.segments??24)}function oS(n){let e=2166136261;for(let t=0;t<n.length;t+=1)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Tt(n,e,t){if(typeof n=="number")return n;if(n&&typeof n=="object"){let i=n;for(let s of e)if(typeof i[s]=="number")return i[s]}return t}function lS(n){let e=/^#[0-9a-f]{3}$/i.test(n)?"#"+n.slice(1).split("").map(i=>i+i).join(""):n,t=/^#[0-9a-f]{6}$/i.test(e)?Number.parseInt(e.slice(1),16):9075295;return[Xr(t>>16&255),Xr(t>>8&255),Xr(t&255)]}function cS(n){let e=n.colorVariation?.palette;if(Array.isArray(e)&&e.length>0)return e.filter(s=>typeof s=="string");let t=n.albedo?.secondary;return[n.baseColor??n.color??n.albedo?.dominant,...Array.isArray(t)?t:[]].filter(s=>typeof s=="string"&&s.startsWith("#"))}function Yt(n){return Math.max(0,Math.min(1,n))}function Xr(n){return Math.max(30,Math.min(240,Math.round(n)))}function dS(n){return Math.max(.02,Math.min(1,n))}function pm(n){return Math.max(1,Math.min(2.5,n))}function uS(n){return n>=.5?1:0}function hS(n){let e=typeof n.baseColor=="string"?n.baseColor:"#8A7A5F";return new Be().setStyle(e,zt)}function mm(n){return n*n*(3-2*n)}function Hc(n,e,t,i,s){let r=(n%i+i)%i,a=(e%s+s)%s,o=Math.imul(r+t*17,374761393)^Math.imul(a+t*31,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967295}function fS(n,e,t,i,s){let r=n*i,a=e*s,o=Math.floor(r),l=Math.floor(a),c=mm(r-o),d=mm(a-l),u=Hc(o,l,t,i,s),h=Hc(o+1,l,t,i,s),f=Hc(o,l+1,t,i,s),g=Hc(o+1,l+1,t,i,s);return kt.lerp(kt.lerp(u,h,c),kt.lerp(f,g,c),d)}function pS(n){let t=(Array.isArray(n.surfaceFrequencyBands)?n.surfaceFrequencyBands:[]).flatMap(i=>{if(!i||typeof i!="object")return[];let s=i,r=typeof s.frequency=="number"?s.frequency:0,a=typeof s.amplitude=="number"?s.amplitude:0;if(r<=0||a<=0)return[];let o=Array.isArray(s.stretch)?s.stretch:[1,1],l=`${String(s.pattern??"")} ${String(s.role??"")}`.toLowerCase();return[{frequency:r,amplitude:a,stretchX:typeof o[0]=="number"?Math.max(.1,o[0]):1,stretchY:typeof o[1]=="number"?Math.max(.1,o[1]):1,ridge:/(ridge|groove|grain|fiber|striated|crack)/.test(l)}]});return t.length>0?t:[{frequency:2,amplitude:.42,stretchX:1,stretchY:1,ridge:!1},{frequency:12,amplitude:.22,stretchX:1,stretchY:1,ridge:!1},{frequency:56,amplitude:.08,stretchX:1,stretchY:1,ridge:!1}]}function ch(n,e,t,i){let s=0,r=0;for(let a=0;a<t.length;a+=1){let o=t[a],l=Math.max(1,Math.round(o.frequency*o.stretchX)),c=Math.max(1,Math.round(o.frequency*o.stretchY)),d=fS(n,e,i+a*1013,l,c);o.ridge&&(d=1-Math.abs(d*2-1)),s+=d*o.amplitude,r+=o.amplitude}return r>0?Yt(s/r):.5}function mS(n,e){if(n.length===1)return n[0];let t=Yt(e)*(n.length-1),i=Math.min(n.length-2,Math.floor(t)),s=t-i,r=n[i],a=n[i+1];return[Math.round(kt.lerp(r[0],a[0],s)),Math.round(kt.lerp(r[1],a[1],s)),Math.round(kt.lerp(r[2],a[2],s))]}function gm(n){let e=/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);return e?[Xr(Number(e[1])),Xr(Number(e[2])),Xr(Number(e[3]))]:[138,122,95]}function gS(n,e,t){let i=n.stops.length>=2?n.stops:[{offset:0,color:"rgba(138,122,95,1)"},{offset:1,color:"rgba(138,122,95,1)"}],s;if(n.type==="radial"){let[d,u]=n.axis,h=e-d,f=t-u,g=Math.max(.001,Math.hypot(Math.max(d,1-d),Math.max(u,1-u)));s=Yt(Math.hypot(h,f)/g)}else{let[d,u]=n.axis,h=(e-.5)*d+(t-.5)*u,f=.5*(Math.abs(d)+Math.abs(u))||.5;s=Yt(h/f+.5)}let r=s*(i.length-1),a=Math.min(i.length-2,Math.max(0,Math.floor(r))),o=r-a,l=gm(i[a].color),c=gm(i[a+1].color);return[kt.lerp(l[0],c[0],o),kt.lerp(l[1],c[1],o),kt.lerp(l[2],c[2],o)]}function ho(n,e,t,i,s){n[e]=Math.max(0,Math.min(255,Math.round(t))),n[e+1]=Math.max(0,Math.min(255,Math.round(i))),n[e+2]=Math.max(0,Math.min(255,Math.round(s))),n[e+3]=255}function fo(n){let e=document.createElement("canvas");return e.width=n,e.height=n,e}function po(n,e,t,i){let s=new Fn(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[2,2];return s.colorSpace=e,s.wrapS=Zn,s.wrapT=Zn,s.repeat.set(typeof a[0]=="number"?a[0]:2,typeof a[1]=="number"?a[1]:2),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function mo(n,e){let t=n.referencePbr;if(!t||typeof t!="object"||t.usable===!1)return null;let i=typeof t.confidence=="number"?t.confidence:typeof t.estimatedFidelity=="number"?t.estimatedFidelity:0,s=typeof t.targetThreshold=="number"?t.targetThreshold:.7;if(i<s)return null;let r=t.maps;if(!r||typeof r!="object")return null;let a=r[e];if(!a||typeof a!="object")return null;let o=a,l=typeof o.url=="string"&&o.url.trim()?o.url:o.path;return typeof l=="string"&&l.trim()?l:null}function go(n,e,t,i){let s=new qa().load(n),r=t.textureProjection&&typeof t.textureProjection=="object"?t.textureProjection:{},a=Array.isArray(r.repeat)?r.repeat:[1,1];return s.colorSpace=e,s.wrapS=Zn,s.wrapT=Zn,s.repeat.set(typeof a[0]=="number"?a[0]:1,typeof a[1]=="number"?a[1]:1),s.anisotropy=Math.max(1,Math.round(i.textureAnisotropy??r.anisotropy??8)),s.needsUpdate=!0,s}function yS(n,e){let t=mo(n,"albedo"),i=mo(n,"roughness"),s=mo(n,"height"),r=mo(n,"normal"),a=mo(n,"ao");return!t||!i||!s||!r||!a?null:{albedo:go(t,zt,n,e),roughness:go(i,cn,n,e),height:go(s,cn,n,e),normal:go(r,cn,n,e),ao:go(a,cn,n,e),source:"reference-pixel-extraction"}}function xS(n,e,t){if(typeof document>"u")return null;let i=(t.qualityPriority??"reference-fidelity")==="reference-fidelity",s=t.textureSize??e.textureResolution,r=typeof s=="number"&&Number.isFinite(s)?s:i?1024:512,a=Math.max(256,Math.min(2048,2**Math.round(Math.log2(r)))),o={albedo:fo(a),roughness:fo(a),height:fo(a),normal:fo(a),ao:fo(a)},l={albedo:o.albedo.getContext("2d"),roughness:o.roughness.getContext("2d"),height:o.height.getContext("2d"),normal:o.normal.getContext("2d"),ao:o.ao.getContext("2d")};if(!l.albedo||!l.roughness||!l.height||!l.normal||!l.ao)return null;let c={albedo:l.albedo.createImageData(a,a),roughness:l.roughness.createImageData(a,a),height:l.height.createImageData(a,a),normal:l.normal.createImageData(a,a),ao:l.ao.createImageData(a,a)},d=oS(n),u=pS(e),h=new Float32Array(a*a),f=new Float32Array(a*a),g=cS(e),_=typeof e.baseColor=="string"?e.baseColor:"#8A7A5F",m=(g.length>=2?g:[_,"#6E614B","#A08F70"]).map(lS),p=Yt(Tt(e.roughness,["base"],.76)),v=Yt(Tt(e.roughness,["variation"],.18)),E=Yt(Tt(e.colorVariation,["amplitude","variation"],.18)),S=Yt(Tt(e.colorVariation,["heightCorrelation"],.3)),R=e.colorGradient;for(let M=0;M<a;M+=1){let D=M/a;for(let A=0;A<a;A+=1){let L=A/a,U=M*a+A,H=ch(L,D,u,d+101),I=ch(L,D,u,d+7001),B=ch(L,D,u,d+15013);h[U]=H,f[U]=Yt(p+(I-.5)*v*2);let V;if(R)V=gS(R,L,D);else{let O=Yt(.5+(B-.5)*E*2+(H-.5)*S);V=mS(m,O)}ho(c.albedo.data,U*4,V[0],V[1],V[2])}}let T=Math.max(.05,Tt(e.normal,["strength","amplitude"],.35)),y=Yt(Tt(e.ambientOcclusion,["cavityStrength","strength"],.35));for(let M=0;M<a;M+=1){let D=(M-1+a)%a*a,A=(M+1)%a*a;for(let L=0;L<a;L+=1){let U=(L-1+a)%a,H=(L+1)%a,I=M*a+L,B=h[I],V=(h[M*a+H]-h[M*a+U])*T*6,O=(h[A+L]-h[D+L])*T*6,ie=1/Math.sqrt(V*V+O*O+1),W=-V*ie,$=-O*ie,K=ie,Ce=(h[M*a+U]+h[M*a+H]+h[D+L]+h[A+L])*.25,Ue=Math.max(0,Ce-B),q=Yt(1-y*(Ue*12+(1-B)*.16)),le=I*4,Ae=B*255,Le=f[I]*255;ho(c.height.data,le,Ae,Ae,Ae),ho(c.roughness.data,le,Le,Le,Le),ho(c.normal.data,le,(W*.5+.5)*255,($*.5+.5)*255,(K*.5+.5)*255),ho(c.ao.data,le,q*255,q*255,q*255)}}return l.albedo.putImageData(c.albedo,0,0),l.roughness.putImageData(c.roughness,0,0),l.height.putImageData(c.height,0,0),l.normal.putImageData(c.normal,0,0),l.ao.putImageData(c.ao,0,0),{albedo:po(o.albedo,zt,e,t),roughness:po(o.roughness,cn,e,t),height:po(o.height,cn,e,t),normal:po(o.normal,cn,e,t),ao:po(o.ao,cn,e,t),source:"procedural"}}function Xs(n,e,t,i=!1){let r=e.textureless?.declared===!0?null:yS(e,t)??xS(n,e,t),a=new Wa({color:r?16777215:hS(e),roughness:r?1:Yt(Tt(e.roughness,["base"],.76)),metalness:uS(Tt(e.metalness,["base"],0)),clearcoat:Yt(Tt(e.clearcoat,["base","amount"],0)),clearcoatRoughness:Yt(Tt(e.clearcoatRoughness,["base"],.25)),transmission:Yt(Tt(e.transmission,["base","amount"],0)),ior:pm(Tt(e.ior,["base","value"],1.5)),thickness:Math.max(0,Tt(e.thickness,["base","amount"],0)),attenuationDistance:Math.max(.001,Tt(e.attenuationDistance,["base","value"],1/0)),attenuationColor:new Be(typeof e.attenuationColor=="string"?e.attenuationColor:"#ffffff"),sheen:Yt(Tt(e.sheen,["base","amount"],0)),sheenColor:new Be(typeof e.sheenColor=="string"?e.sheenColor:"#ffffff"),sheenRoughness:Yt(Tt(e.sheenRoughness,["base"],1)),iridescence:Yt(Tt(e.iridescence,["base","amount"],0)),iridescenceIOR:pm(Tt(e.iridescenceIOR,["base","value"],1.3)),anisotropy:Yt(Tt(e.anisotropy,["base","amount"],0)),anisotropyRotation:Tt(e.anisotropy,["rotation"],0),specularIntensity:dS(Tt(e.specularF0??e.f0??e.specularIntensity,["base","value"],1)),specularColor:new Be(typeof e.specularColor=="string"?e.specularColor:"#ffffff"),emissive:new Be(typeof e.emissive=="string"?e.emissive:"#000000"),emissiveIntensity:Math.max(0,Tt(e.emissiveIntensity,["base"],1)),opacity:Yt(Tt(e.opacity,["base"],1)),transparent:Tt(e.transmission,["base","amount"],0)>0||Tt(e.opacity,["base"],1)<1,alphaTest:Math.max(0,Tt(e.alpha,["cutoff","alphaTest"],0)),wireframe:t.wireframe??!1,side:e.doubleSided===!0?Gn:Di,flatShading:e.flatShading===!0});if(r){a.map=r.albedo,a.roughnessMap=r.roughness,a.normalMap=r.normal,a.normalScale.setScalar(Math.max(.05,Tt(e.normal,["strength","amplitude"],.35))),a.aoMap=r.ao,a.aoMap.channel=0,a.aoMapIntensity=Tt(e.ambientOcclusion,["cavityStrength","strength"],.35);let o=i||e.denseMesh===!0||e.geometryDensity==="dense"||e.topologyClass==="dense",l=Math.max(0,Tt(e.bump,["amplitude","strength"],0)),c=o?Math.max(.05,l):l;c>0&&(a.bumpMap=r.height,a.bumpScale=c);let d=Math.max(0,Tt(e.displacement,["amplitude","strength"],0)),u=o?Math.max(.005,d):d;u>0&&(a.displacementMap=r.height,a.displacementScale=u,a.displacementBias=-u*.5)}return a.envMapIntensity=Tt(e,["envMapIntensity"],.8),a.userData.sculptMaterial=e,a.userData.proceduralMapsIndependent=!0,a.userData.pbrConstraints={albedoRange:[30,240],binaryMetalness:!0,f0Range:[.02,1],iorRange:[1,2.5]},a.userData.pbrTextureSource=r?.source??"flat-fallback",a.userData.referencePbr=e.referencePbr??null,a.userData.referenceMaterialId=e.referenceMaterialId??e.materialReference?.profileId??null,a.userData.materialEvidence=e.materialEvidence??null,a.userData.validationViews=e.materialReference?.validationViews??[],a.needsUpdate=!0,a}function ym(n,e){return Array.isArray(n)&&n.length===3&&n.every(t=>typeof t=="number")?new P(n[0],n[1],n[2]):new P(e[0],e[1],e[2])}function xm(n,e){return typeof n=="number"&&Number.isFinite(n)?n:e}function Ft(n){if(!n||typeof n!="object")return null;let e=n,t=ym(e.localStart,[0,0,0]),s=ym(e.localEnd,[0,1,0]).clone().sub(t),r=s.length();if(r<=1e-4)return null;let a=s.clone().normalize(),o=new Nn().setFromUnitVectors(new P(0,1,0),a),l=Math.max(.005,xm(e.baseRadius,.06)),c=Math.max(.003,xm(e.endRadius,l*.55));return{start:t,midpoint:s.multiplyScalar(.5),quaternion:o,length:r,baseRadius:l,endRadius:c}}function vm(n={}){let e=new Ye;e.name="Atlantic Salmon",e.userData.reconstructionEvidence={itemFamily:null,subtype:null,componentAdapter:null,route:null,exactnessTier:null,referenceCamera:{solved:!1,fovDegrees:40,aspect:1,orientation:{yaw:0,pitch:0,roll:0},positionHint:[0,0,3],note:"For likeness work, solve the reference camera (forge/stage1_intake/solve_camera_pose.py) so the review render aligns with the photo and the reference can be projected. Confirm by overlay review."},approximationNotes:[]},e.userData.materialPipeline={},e.userData.materialReferenceRegistry=null;let t={};t.skin=Xs("skin",{id:"skin",name:"Wet salmon skin (vertex-painted countershade)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#ffffff",color:"#ffffff",albedo:{dominant:"#3A5851",secondary:["#4A665C","#617C6F","#2F4A41"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#3A5851","#4A665C","#617C6F","#2F4A41","#7C998D"],pattern:"reference-derived pixel palette",amplitude:.13,heightCorrelation:.42},roughness:{base:.69,variation:.107,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"dorsal-speckles",region:"dorsal-flank",kind:"spot-pattern",color:"#1d2622"},{id:"lateral-line",region:"mid-flank",kind:"line",color:"#6f817b"},{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#ADBAB8","#405B4F","#9AAFAA","#A3AFAF","#979C9A"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["salmon_ref_iso.png: scale pattern period is 1-2 px at 640x480 source resolution (below texel evidence threshold)","identity is the dorsal/ventral countershade boundary, carried by vertexPaint (vertex_region_gate)","extract_pbr_evidence confidence 0.86 recorded in material-evidence/skin-report.json (maps not used)"]}},n),t.fin=Xs("fin",{id:"fin",name:"Fin membrane",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#575b4b",color:"#575b4b",albedo:{dominant:"#565C49",secondary:["#646A56","#484D3C","#36382E"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#565C49","#646A56","#484D3C","#36382E","#757C67"],pattern:"reference-derived pixel palette",amplitude:.098,heightCorrelation:.42},roughness:{base:.702,variation:.065,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#585A4C","#626855","#616653","#4A4D40","#393935"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-fin.png: fin rays ~1 px wide at source resolution; crop bleeds background at edges","extract_pbr_evidence confidence 0.847 recorded in material-evidence/fin-report.json (maps not used)"]}},n),t.eye=Xs("eye",{id:"eye",name:"Eye (amber iris)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#6e7a6a",color:"#6e7a6a",albedo:{dominant:"#556758",secondary:["#2D3D31","#405244","#131712"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#556758","#2D3D31","#405244","#131712","#6D7C68"],pattern:"reference-derived pixel palette",amplitude:.176,heightCorrelation:.42},roughness:{base:.69,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#4C5F55","#596957","#4B5548","#4C544E","#4A5B51"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-eye.png: 28x20 px crop, iris reads as flat pale ring","extract_pbr_evidence confidence 0.86 recorded in material-evidence/eye-report.json (maps not used)"]}},n),t.pupil=Xs("pupil",{id:"pupil",name:"Pupil",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#1c231a",color:"#1c231a",albedo:{dominant:"#0E120D",secondary:["#171E16","#2A3227","#5D6B56"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0E120D","#171E16","#2A3227","#5D6B56","#43503E"],pattern:"reference-derived pixel palette",amplitude:.161,heightCorrelation:.42},roughness:{base:.686,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#5F6D57","#525F4E","#21291F","#151914","#111210"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-pupil.png: 8x7 px flat dark disc","extract_pbr_evidence confidence 0.847 recorded in material-evidence/pupil-report.json (maps not used)"]}},n),t.mouth=Xs("mouth",{id:"mouth",name:"Mouth slit",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#2b3733",color:"#2b3733",albedo:{dominant:"#14191A",secondary:["#546B63","#060C0C","#3B4F47"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#14191A","#546B63","#060C0C","#3B4F47","#293230"],pattern:"reference-derived pixel palette",amplitude:.169,heightCorrelation:.42},roughness:{base:.691,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"painted-metal",texturePalette:["#1D2726","#2C3832","#3A4C46","#272F2E","#404147"],proceduralTexture:"flat-clearcoat",clearcoat:{base:1,variation:0},clearcoatRoughness:{base:.05,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:1,textureless:{declared:!0,evidence:["mat-mouth.png: 1-2 px dark line","extract_pbr_evidence confidence 0.86 recorded in material-evidence/mouth-report.json (maps not used)"]}},n),t.louse=Xs("louse",{id:"louse",name:"Sea louse carapace",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#726753",color:"#726753",albedo:{dominant:"#B1BAB5",secondary:["#989F99","#717872","#47453D"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#B1BAB5","#989F99","#717872","#47453D","#D4D5CE"],pattern:"reference-derived pixel palette",amplitude:.194,heightCorrelation:.42},roughness:{base:.697,variation:.055,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:.05,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"plastic",texturePalette:["#91A5A3","#ABB8B3","#B2B2AD","#A1A7A1","#B0B9B4"],proceduralTexture:"flat-clearcoat",clearcoat:{base:.2,variation:0},clearcoatRoughness:{base:.3,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.7,textureless:{declared:!0,evidence:["warm-pixel sample: lice are 3-6 px blobs, no internal detail","extract_pbr_evidence confidence 0.86 recorded in material-evidence/louse-report.json (maps not used)"]}},n),t.jaw=Xs("jaw",{id:"jaw",name:"Lower jaw skin (pale)",type:"standard",shaderModel:"MeshStandardMaterial / PBR approximation",baseColor:"#c3ccca",color:"#c3ccca",albedo:{dominant:"#0C0C0F",secondary:["#151418","#050508","#202A2A"],samplingNotes:"Reference-derived from foreground pixels; de-lit to reduce baked shadows/highlights."},colorVariation:{palette:["#0C0C0F","#151418","#050508","#202A2A","#3E4F4F"],pattern:"reference-derived pixel palette",amplitude:.082,heightCorrelation:.42},roughness:{base:.68,variation:.05,localResponse:"reference-derived roughness estimate; cavities and textured zones trend rougher, bright highlights trend smoother"},metalness:{base:0,variation:0},ambientOcclusion:{cavityStrength:.38,contactShadowBias:.35,notes:"Reference-derived cavity estimate from local height minima; verify against grazing-light screenshot."},wear:{edgeWear:0,scratches:[],chips:[]},dirt:{amount:0,cavityBias:0,color:"#2F2A22"},localOverrides:[{id:"reference-pbr-pixel-evidence",type:"material-map-evidence",evidenceRefs:["full-object"],channels:["albedo","roughness","height","normal","ambient-occlusion"],notes:"Use generated maps as material evidence, then refine after browser screenshot comparison."}],shaderNotes:["Prefer MeshPhysicalMaterial when clearcoat, sheen, transmission, or thin-surface response is observed; otherwise use MeshStandardMaterial-compatible PBR channels.","Generate albedo, roughness, height/normal, and AO independently; never alias albedo into roughness.","Use normal/bump/displacement only when they map to observed surface relief.","Use displacement geometry when the observed relief changes the close-up silhouette; texture-only relief is insufficient there.","Reference-derived maps are estimates from image pixels; verify with neutral, grazing, and reference-matched renders.","Do not treat baked image shadows as final albedo; rerun extraction with a tighter material crop if highlights/shadows pollute the maps."],notes:"Replace with image-derived color, roughness, noise, and edge-wear notes.",finishClass:"worn-composite",texturePalette:["#212527","#3F4441","#646968","#646A69","#919997"],proceduralTexture:"mottle",clearcoat:{base:0,variation:0},clearcoatRoughness:{base:0,variation:0},transmission:{base:0,variation:0},ior:{base:1.5,value:1.5},envMapIntensity:.5,textureless:{declared:!0,evidence:["mat-jaw.png: flat pale region, no visible grain","extract_pbr_evidence confidence 0.838 recorded in material-evidence/jaw-report.json (maps not used)"]}},n);let i={root:e},s={},r={},a={},o={},l=Ft(null),c=new Ye;c.name="Salmon body__pivot",c.scale.set(1,1,1),l?(c.position.copy(l.start),c.rotation.set(1.5707963267948966,0,0)):(c.position.set(0,0,0),c.rotation.set(1.5707963267948966,0,0)),c.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},c.userData.actionProfile={animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},(i.root??e).add(c),i.root=c;let d=l?new ot(l.endRadius,l.baseRadius,l.length,8,4):aS({points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28});l||d.scale(.55,1,1),iS(d,"#c3ccca",[{id:"dorsal-dark",kind:"axis-band",color:"#305049",softness:.04,axis:"z",min:-.2,max:-.035},{id:"flank-mid",kind:"axis-band",color:"#8fa39d",softness:.03,axis:"z",min:-.035,max:.02},{id:"head-teal",kind:"ellipsoid",color:"#4f6e66",softness:.04,center:[0,.38,-.01],radii:[.08,.12,.1]},{id:"lower-jaw-pale",kind:"ellipsoid",color:"#e6e8e2",softness:.015,center:[0,.44,.045],radii:[.04,.06,.03]}]);let u=new Ee(d,t.skin??new Xe({color:8947848}));u.name="Salmon body",u.material=u.material.clone(),u.material.vertexColors=!0,u.material.color.setRGB(1,1,1),l&&(u.position.copy(l.midpoint),u.quaternion.copy(l.quaternion)),u.castShadow=n.castShadow??!0,u.receiveShadow=n.receiveShadow??!0,u.userData.sculptComponent={id:"root",name:"Salmon body",level:"macro",role:"body",importance:.9,confidence:.8,primitive:"lathe",topologyClass:"continuous-sculpt",topologyRationale:"Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",latheProfile:{points:[[5e-4,-.43],[.03,-.405],[.047,-.37],[.083,-.27],[.118,-.13],[.138,.02],[.14,.14],[.132,.25],[.112,.34],[.085,.41],[.055,.46],[.022,.485],[5e-4,.495]],segments:28}},parent:null,attachment:null,dimensions:{width:.55,height:1,depth:1,units:"relative",confidence:.8},transform:{position:[0,0,0],rotation:[1.5707963267948966,0,0],scale:[.55,1,1]},actionProfile:{animationRole:"root",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"root",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"skin"}},material:"skin",materialLayers:["skin"],deformations:[],joints:[],seams:[],localFeatures:[{id:"operculum-groove",kind:"groove",description:"crescent gill-cover edge at 0.70 of length",evidenceRefs:["head-posterior"]},{id:"lateral-line",kind:"line",description:"faint mid-flank line",evidenceRefs:["mid-flank"]},{id:"dorsal-speckles",kind:"spot-pattern",description:"x-shaped dark spots above the lateral line",evidenceRefs:["dorsal-flank"]}],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["full-object"],details:[],fidelityTier:"form",vertexPaint:{baseColor:"#c3ccca",regions:[{id:"dorsal-dark",kind:"axis-band",axis:"z",min:-.2,max:-.035,softness:.04,color:"#305049"},{id:"flank-mid",kind:"axis-band",axis:"z",min:-.035,max:.02,softness:.03,color:"#8fa39d"},{id:"head-teal",kind:"ellipsoid",center:[0,.38,-.01],radii:[.08,.12,.1],softness:.04,color:"#4f6e66"},{id:"lower-jaw-pale",kind:"ellipsoid",center:[0,.44,.045],radii:[.04,.06,.03],softness:.015,color:"#e6e8e2"}]},colorMaterialRecipe:{dominantAlbedo:"rgba(48, 80, 73, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.85,evidenceRefs:["full-object"],colorGradient:{type:"linear",axis:"dorsal-to-ventral",stops:[{position:0,color:"rgba(48, 80, 73, 1.0)"},{position:1,color:"rgba(195, 204, 202, 1.0)"}]}}},c.add(u),s.root=u,a.root={type:"capsule",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o.root??(o.root=[]),o.root.push(c);let h=Ft(null),f=new Ye;f.name="Caudal fin__pivot",f.scale.set(1,1,1),h?(f.position.copy(h.start),f.rotation.set(-1.5708,-1.5708,0)):(f.position.set(.004,-.415,0),f.rotation.set(-1.5708,-1.5708,0)),f.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.userData.actionProfile={animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(f),i["caudal-fin"]=f;let g=h?new ot(h.endRadius,h.baseRadius,h.length,8,4):ys({points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008});h||g.scale(1,1,1);let _=new Ee(g,t.fin??new Xe({color:8947848}));_.name="Caudal fin",h&&(_.position.copy(h.midpoint),_.quaternion.copy(h.quaternion)),_.castShadow=n.castShadow??!0,_.receiveShadow=n.receiveShadow??!0,_.userData.sculptComponent={id:"caudal-fin",name:"Caudal fin",level:"macro",role:"tail",importance:.9,confidence:.45,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,.03],[-.06,.07],[-.15,.13],[-.13,.04],[-.1,0],[-.13,-.04],[-.15,-.12],[-.06,-.065],[0,-.03]],depth:.008}},parent:"root",attachment:{parentSocket:"root:peduncle",contactType:"butt",embedDepth:.01,localStart:[.004,-.415,0],localEnd:[.004,-.405,0],gapTolerance:.004,overlap:.01},dimensions:{width:.15,height:.25,depth:.008,units:"relative",confidence:.45},transform:{position:[.004,-.415,0],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"tail-beat",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"caudal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},f.add(_),s["caudal-fin"]=_,a["caudal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["caudal-fin"]??(o["caudal-fin"]=[]),o["caudal-fin"].push(f);let m=Ft(null),p=new Ye;p.name="Dorsal fin__pivot",p.scale.set(1,1,1),m?(p.position.copy(m.start),p.rotation.set(-1.5708,-1.5708,0)):(p.position.set(.003,-.2,-.105),p.rotation.set(-1.5708,-1.5708,0)),p.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(p),i["dorsal-fin"]=p;let v=m?new ot(m.endRadius,m.baseRadius,m.length,8,4):ys({points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006});m||v.scale(1,1,1);let E=new Ee(v,t.fin??new Xe({color:8947848}));E.name="Dorsal fin",m&&(E.position.copy(m.midpoint),E.quaternion.copy(m.quaternion)),E.castShadow=n.castShadow??!0,E.receiveShadow=n.receiveShadow??!0,E.userData.sculptComponent={id:"dorsal-fin",name:"Dorsal fin",level:"macro",role:"fin",importance:.9,confidence:.55,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.035,.068],[.075,.062],[.1,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.01,localStart:[.003,-.2,-.105],localEnd:[.003,-.19,-.105],gapTolerance:.004,overlap:.01},dimensions:{width:.1,height:.09,depth:.006,units:"relative",confidence:.55},transform:{position:[.003,-.2,-.105],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"dorsal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["dorsal-flank"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["dorsal-flank"]}},p.add(E),s["dorsal-fin"]=E,a["dorsal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["dorsal-fin"]??(o["dorsal-fin"]=[]),o["dorsal-fin"].push(p);let S=Ft(null),R=new Ye;R.name="Adipose fin__pivot",R.scale.set(1,1,1),S?(R.position.copy(S.start),R.rotation.set(-1.5708,-1.5708,0)):(R.position.set(.003,-.3,-.058),R.rotation.set(-1.5708,-1.5708,0)),R.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},R.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(R),i["adipose-fin"]=R;let T=S?new ot(S.endRadius,S.baseRadius,S.length,8,4):ys({points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006});S||T.scale(1,1,1);let y=new Ee(T,t.fin??new Xe({color:8947848}));y.name="Adipose fin",S&&(y.position.copy(S.midpoint),y.quaternion.copy(S.quaternion)),y.castShadow=n.castShadow??!0,y.receiveShadow=n.receiveShadow??!0,y.userData.sculptComponent={id:"adipose-fin",name:"Adipose fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.015,.03],[.04,.025],[.045,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:dorsal-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.3,-.058],localEnd:[.003,-.29,-.058],gapTolerance:.004,overlap:.008},dimensions:{width:.045,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.3,-.058],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"adipose-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},R.add(y),s["adipose-fin"]=y,a["adipose-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["adipose-fin"]??(o["adipose-fin"]=[]),o["adipose-fin"].push(R);let M=Ft(null),D=new Ye;D.name="Anal fin__pivot",D.scale.set(1,1,1),M?(D.position.copy(M.start),D.rotation.set(-1.5708,-1.5708,0)):(D.position.set(.003,-.27,.06),D.rotation.set(-1.5708,-1.5708,0)),D.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},D.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(D),i["anal-fin"]=D;let A=M?new ot(M.endRadius,M.baseRadius,M.length,8,4):ys({points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006});M||A.scale(1,1,1);let L=new Ee(A,t.fin??new Xe({color:8947848}));L.name="Anal fin",M&&(L.position.copy(M.midpoint),L.quaternion.copy(M.quaternion)),L.castShadow=n.castShadow??!0,L.receiveShadow=n.receiveShadow??!0,L.userData.sculptComponent={id:"anal-fin",name:"Anal fin",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[.02,-.055],[.06,-.045],[.075,0]],depth:.006}},parent:"root",attachment:{parentSocket:"root:ventral-midline",contactType:"embed",embedDepth:.008,localStart:[.003,-.27,.06],localEnd:[.003,-.26,.06],gapTolerance:.004,overlap:.008},dimensions:{width:.075,height:.055,depth:.006,units:"relative",confidence:.4},transform:{position:[.003,-.27,.06],rotation:[-1.5708,-1.5708,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"anal-fin",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},D.add(L),s["anal-fin"]=L,a["anal-fin"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["anal-fin"]??(o["anal-fin"]=[]),o["anal-fin"].push(D);let U=Ft(null),H=new Ye;H.name="Pectoral fin L__pivot",H.scale.set(1,1,1),U?(H.position.copy(U.start),H.rotation.set(-0,-1.4208,1.5708)):(H.position.set(.062,.19,.085),H.rotation.set(-0,-1.4208,1.5708)),H.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(H),i["pectoral-fin-l"]=H;let I=U?new ot(U.endRadius,U.baseRadius,U.length,8,4):ys({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});U||I.scale(1,1,1);let B=new Ee(I,t.fin??new Xe({color:8947848}));B.name="Pectoral fin L",U&&(B.position.copy(U.midpoint),B.quaternion.copy(U.quaternion)),B.castShadow=n.castShadow??!0,B.receiveShadow=n.receiveShadow??!0,B.userData.sculptComponent={id:"pectoral-fin-l",name:"Pectoral fin L",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[.062,.19,.085],localEnd:[.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[.062,.19,.085],rotation:[-0,-1.4208,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},H.add(B),s["pectoral-fin-l"]=B,a["pectoral-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-l"]??(o["pectoral-fin-l"]=[]),o["pectoral-fin-l"].push(H);let V=Ft(null),O=new Ye;O.name="Pelvic fin L__pivot",O.scale.set(1,1,1),V?(O.position.copy(V.start),O.rotation.set(-0,-1.4808,1.5708)):(O.position.set(.0434,-.06,.1),O.rotation.set(-0,-1.4808,1.5708)),O.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},O.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(O),i["pelvic-fin-l"]=O;let ie=V?new ot(V.endRadius,V.baseRadius,V.length,8,4):ys({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});V||ie.scale(1,1,1);let W=new Ee(ie,t.fin??new Xe({color:8947848}));W.name="Pelvic fin L",V&&(W.position.copy(V.midpoint),W.quaternion.copy(V.quaternion)),W.castShadow=n.castShadow??!0,W.receiveShadow=n.receiveShadow??!0,W.userData.sculptComponent={id:"pelvic-fin-l",name:"Pelvic fin L",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[.0434,-.06,.1],localEnd:[.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[.0434,-.06,.1],rotation:[-0,-1.4808,1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},O.add(W),s["pelvic-fin-l"]=W,a["pelvic-fin-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-l"]??(o["pelvic-fin-l"]=[]),o["pelvic-fin-l"].push(O);let $=Ft(null),K=new Ye;K.name="Eye L__pivot",K.scale.set(1,1,1),$?(K.position.copy($.start),K.rotation.set(0,0,0)):(K.position.set(.0446,.385,-.03),K.rotation.set(0,0,0)),K.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(K),i["eye-l"]=K;let Ce=$?new ot($.endRadius,$.baseRadius,$.length,8,4):new At(.5,16,10);$||Ce.scale(.024,.042,.042);let Ue=new Ee(Ce,t.eye??new Xe({color:8947848}));Ue.name="Eye L",$&&(Ue.position.copy($.midpoint),Ue.quaternion.copy($.quaternion)),Ue.castShadow=n.castShadow??!0,Ue.receiveShadow=n.receiveShadow??!0,Ue.userData.sculptComponent={id:"eye-l",name:"Eye L",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[.0446,.385,-.03],localEnd:[.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},K.add(Ue),s["eye-l"]=Ue,a["eye-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-l"]??(o["eye-l"]=[]),o["eye-l"].push(K);let q=Ft(null),le=new Ye;le.name="Pupil L__pivot",le.scale.set(1,1,1),q?(le.position.copy(q.start),le.rotation.set(0,0,0)):(le.position.set(.0536,.389,-.03),le.rotation.set(0,0,0)),le.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},le.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(le),i["pupil-l"]=le;let Ae=q?new ot(q.endRadius,q.baseRadius,q.length,8,4):new At(.5,16,10);q||Ae.scale(.012,.022,.022);let Le=new Ee(Ae,t.pupil??new Xe({color:8947848}));Le.name="Pupil L",q&&(Le.position.copy(q.midpoint),Le.quaternion.copy(q.quaternion)),Le.castShadow=n.castShadow??!0,Le.receiveShadow=n.receiveShadow??!0,Le.userData.sculptComponent={id:"pupil-l",name:"Pupil L",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[.0536,.389,-.03],localEnd:[.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},le.add(Le),s["pupil-l"]=Le,a["pupil-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-l"]??(o["pupil-l"]=[]),o["pupil-l"].push(le);let ye=Ft(null),De=new Ye;De.name="Pectoral fin R__pivot",De.scale.set(1,1,1),ye?(De.position.copy(ye.start),De.rotation.set(-3.14159,-1.4208,-1.5708)):(De.position.set(-.062,.19,.085),De.rotation.set(-3.14159,-1.4208,-1.5708)),De.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},De.userData.actionProfile={animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(De),i["pectoral-fin-r"]=De;let Ct=ye?new ot(ye.endRadius,ye.baseRadius,ye.length,8,4):ys({points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006});ye||Ct.scale(1,1,1);let ze=new Ee(Ct,t.fin??new Xe({color:8947848}));ze.name="Pectoral fin R",ye&&(ze.position.copy(ye.midpoint),ze.quaternion.copy(ye.quaternion)),ze.castShadow=n.castShadow??!0,ze.receiveShadow=n.receiveShadow??!0,ze.userData.sculptComponent={id:"pectoral-fin-r",name:"Pectoral fin R",level:"macro",role:"fin",importance:.9,confidence:.7,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.13,-.075],[-.165,-.055],[-.15,-.03],[-.03,.014]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pectoral-girdle",contactType:"socket",embedDepth:.01,localStart:[-.062,.19,.085],localEnd:[-.062,.2,.085],gapTolerance:.004,overlap:.01},dimensions:{width:.165,height:.075,depth:.006,units:"relative",confidence:.7},transform:{position:[-.062,.19,.085],rotation:[-3.14159,-1.4208,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"flutter",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pectoral-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["ventral-anterior"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["ventral-anterior"]}},De.add(ze),s["pectoral-fin-r"]=ze,a["pectoral-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pectoral-fin-r"]??(o["pectoral-fin-r"]=[]),o["pectoral-fin-r"].push(De);let $e=Ft(null),je=new Ye;je.name="Pelvic fin R__pivot",je.scale.set(1,1,1),$e?(je.position.copy($e.start),je.rotation.set(-3.14159,-1.4808,-1.5708)):(je.position.set(-.0434,-.06,.1),je.rotation.set(-3.14159,-1.4808,-1.5708)),je.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},je.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},(i.root??e).add(je),i["pelvic-fin-r"]=je;let te=$e?new ot($e.endRadius,$e.baseRadius,$e.length,8,4):ys({points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006});$e||te.scale(1,1,1);let he=new Ee(te,t.fin??new Xe({color:8947848}));he.name="Pelvic fin R",$e&&(he.position.copy($e.midpoint),he.quaternion.copy($e.quaternion)),he.castShadow=n.castShadow??!0,he.receiveShadow=n.receiveShadow??!0,he.userData.sculptComponent={id:"pelvic-fin-r",name:"Pelvic fin R",level:"meso",role:"fin",importance:.6,confidence:.4,primitive:"extrude",topologyClass:"assembled-solid",topologyRationale:"Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry",profile2D:{points:[[0,0],[-.065,-.028],[-.07,-.01],[-.01,.008]],depth:.006}},parent:"root",attachment:{parentSocket:"root:pelvic-girdle",contactType:"socket",embedDepth:.008,localStart:[-.0434,-.06,.1],localEnd:[-.0434,-.05,.1],gapTolerance:.004,overlap:.008},dimensions:{width:.07,height:.03,depth:.006,units:"relative",confidence:.4},transform:{position:[-.0434,-.06,.1],rotation:[-3.14159,-1.4808,-1.5708],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pelvic-fin-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"fin"}},material:"fin",materialLayers:["fin"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["inferred-canonical"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(87, 91, 75, 1.0)",secondaryAlbedo:"rgba(87, 91, 75, 1.0)",materialClass:"skin",materialClassConfidence:.6,evidenceRefs:["inferred-canonical"]}},je.add(he),s["pelvic-fin-r"]=he,a["pelvic-fin-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pelvic-fin-r"]??(o["pelvic-fin-r"]=[]),o["pelvic-fin-r"].push(je);let ce=Ft(null),Se=new Ye;Se.name="Eye R__pivot",Se.scale.set(1,1,1),ce?(Se.position.copy(ce.start),Se.rotation.set(0,0,0)):(Se.position.set(-.0446,.385,-.03),Se.rotation.set(0,0,0)),Se.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Se.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},(i.root??e).add(Se),i["eye-r"]=Se;let ve=ce?new ot(ce.endRadius,ce.baseRadius,ce.length,8,4):new At(.5,16,10);ce||ve.scale(.024,.042,.042);let qe=new Ee(ve,t.eye??new Xe({color:8947848}));qe.name="Eye R",ce&&(qe.position.copy(ce.midpoint),qe.quaternion.copy(ce.quaternion)),qe.castShadow=n.castShadow??!0,qe.receiveShadow=n.receiveShadow??!0,qe.userData.sculptComponent={id:"eye-r",name:"Eye R",level:"meso",role:"eye",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Eyeball is a closed convex blob partially embedded in the head surface.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:orbit",contactType:"embed",embedDepth:.006,localStart:[-.0446,.385,-.03],localEnd:[-.0446,.395,-.03],gapTolerance:.004,overlap:.006},dimensions:{width:.024,height:.042,depth:.042,units:"relative",confidence:.8},transform:{position:[-.0446,.385,-.03],rotation:[0,0,0],scale:[.024,.042,.042]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"eye-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"eye"}},material:"eye",materialLayers:["eye"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(110, 122, 106, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Se.add(qe),s["eye-r"]=qe,a["eye-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["eye-r"]??(o["eye-r"]=[]),o["eye-r"].push(Se);let Pe=Ft(null),Ke=new Ye;Ke.name="Pupil R__pivot",Ke.scale.set(1,1,1),Pe?(Ke.position.copy(Pe.start),Ke.rotation.set(0,0,0)):(Ke.position.set(-.0536,.389,-.03),Ke.rotation.set(0,0,0)),Ke.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Ke.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},(i.root??e).add(Ke),i["pupil-r"]=Ke;let pt=Pe?new ot(Pe.endRadius,Pe.baseRadius,Pe.length,8,4):new At(.5,16,10);Pe||pt.scale(.012,.022,.022);let ct=new Ee(pt,t.pupil??new Xe({color:8947848}));ct.name="Pupil R",Pe&&(ct.position.copy(Pe.midpoint),ct.quaternion.copy(Pe.quaternion)),ct.castShadow=n.castShadow??!0,ct.receiveShadow=n.receiveShadow??!0,ct.userData.sculptComponent={id:"pupil-r",name:"Pupil R",level:"micro",role:"eye-detail",importance:.6,confidence:.8,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Pupil is a small dark convex cap proud of the eyeball.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"eye:front",contactType:"overlap",embedDepth:.002,localStart:[-.0536,.389,-.03],localEnd:[-.0536,.399,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.012,height:.022,depth:.022,units:"relative",confidence:.8},transform:{position:[-.0536,.389,-.03],rotation:[0,0,0],scale:[.012,.022,.022]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"pupil-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"pupil"}},material:"pupil",materialLayers:["pupil"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["head-lateral"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(28, 35, 26, 1.0)",secondaryAlbedo:"rgba(28, 35, 26, 1.0)",materialClass:"glass",materialClassConfidence:.5,evidenceRefs:["head-lateral"]}},Ke.add(ct),s["pupil-r"]=ct,a["pupil-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["pupil-r"]??(o["pupil-r"]=[]),o["pupil-r"].push(Ke);let N=Ft(null),vt=new Ye;vt.name="Lower jaw (pale, hooked)__pivot",vt.scale.set(1,1,1),N?(vt.position.copy(N.start),vt.rotation.set(.1,0,0)):(vt.position.set(0,.405,.042),vt.rotation.set(.1,0,0)),vt.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},vt.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},(i.root??e).add(vt),i["lower-jaw"]=vt;let dt=N?new ot(N.endRadius,N.baseRadius,N.length,8,4):new At(.5,16,10);N||dt.scale(.082,.17,.05);let mt=new Ee(dt,t.jaw??new Xe({color:8947848}));mt.name="Lower jaw (pale, hooked)",N&&(mt.position.copy(N.midpoint),mt.quaternion.copy(N.quaternion)),mt.castShadow=n.castShadow??!0,mt.receiveShadow=n.receiveShadow??!0,mt.userData.sculptComponent={id:"lower-jaw",name:"Lower jaw (pale, hooked)",level:"meso",role:"jaw",importance:.6,confidence:.7,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"embed",embedDepth:.02,localStart:[0,.405,.042],localEnd:[0,.415,.042],gapTolerance:.004,overlap:.02},dimensions:{width:.082,height:.17,depth:.05,units:"relative",confidence:.7},transform:{position:[0,.405,.042],rotation:[.1,0,0],scale:[.082,.17,.05]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"lower-jaw",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"jaw"}},material:"jaw",materialLayers:["jaw"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(195, 204, 202, 1.0)",secondaryAlbedo:"rgba(195, 204, 202, 1.0)",materialClass:"skin",materialClassConfidence:.7,evidenceRefs:["snout"]}},vt.add(mt),s["lower-jaw"]=mt,a["lower-jaw"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["lower-jaw"]??(o["lower-jaw"]=[]),o["lower-jaw"].push(vt);let _t=Ft({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),Ne=new Ye;Ne.name="Mouth line L__pivot",Ne.scale.set(1,1,1),_t?(Ne.position.copy(_t.start),Ne.rotation.set(0,0,0)):(Ne.position.set(.0568,.35,.05),Ne.rotation.set(0,0,0)),Ne.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},Ne.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(Ne),i["mouth-line-l"]=Ne;let Qe=_t?new ot(_t.endRadius,_t.baseRadius,_t.length,8,4):new ot(.5,.5,1,10,4);_t||Qe.scale(1,1,1);let w=new Ee(Qe,t.mouth??new Xe({color:8947848}));w.name="Mouth line L",_t&&(w.position.copy(_t.midpoint),w.quaternion.copy(_t.quaternion)),w.castShadow=n.castShadow??!0,w.receiveShadow=n.receiveShadow??!0,w.userData.sculptComponent={id:"mouth-line-l",name:"Mouth line L",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[.0568,.35,.05],localEnd:[.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-l",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},Ne.add(w),s["mouth-line-l"]=w,a["mouth-line-l"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-l"]??(o["mouth-line-l"]=[]),o["mouth-line-l"].push(Ne);let k=Ft({parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002}),ne=new Ye;ne.name="Mouth line R__pivot",ne.scale.set(1,1,1),k?(ne.position.copy(k.start),ne.rotation.set(0,0,0)):(ne.position.set(-.0568,.35,.05),ne.rotation.set(0,0,0)),ne.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},ne.userData.actionProfile={animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},(i.root??e).add(ne),i["mouth-line-r"]=ne;let Q=k?new ot(k.endRadius,k.baseRadius,k.length,8,4):new ot(.5,.5,1,10,4);k||Q.scale(1,1,1);let ue=new Ee(Q,t.mouth??new Xe({color:8947848}));ue.name="Mouth line R",k&&(ue.position.copy(k.midpoint),ue.quaternion.copy(k.quaternion)),ue.castShadow=n.castShadow??!0,ue.receiveShadow=n.receiveShadow??!0,ue.userData.sculptComponent={id:"mouth-line-r",name:"Mouth line R",level:"micro",role:"mouth",importance:.6,confidence:.7,primitive:"cylinder",topologyClass:"surface-relief",topologyRationale:"Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.",geometryDescriptor:{topologyIntent:"low-poly real-time organic",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:jaw",contactType:"overlap",embedDepth:.002,localStart:[-.0568,.35,.05],localEnd:[-.029,.478,.03],baseRadius:.0065,endRadius:.005,gapTolerance:.004,overlap:.002},dimensions:{width:.006,height:.13,depth:.006,units:"relative",confidence:.7},transform:{position:[-.0568,.35,.05],rotation:[0,0,0],scale:[1,1,1]},actionProfile:{animationRole:"static",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!1,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!1,fractureGroup:"mouth-line-r",seamRefs:[],detachableFragments:[],breakImpulse:0,debrisMaterial:"mouth"}},material:"mouth",materialLayers:["mouth"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["snout"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(43, 55, 51, 1.0)",secondaryAlbedo:"rgba(43, 55, 51, 1.0)",materialClass:"skin",materialClassConfidence:.5,evidenceRefs:["snout"]}},ne.add(ue),s["mouth-line-r"]=ue,a["mouth-line-r"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["mouth-line-r"]??(o["mouth-line-r"]=[]),o["mouth-line-r"].push(ne);let fe=Ft(null),Y=new Ye;Y.name="Sea louse 1__pivot",Y.scale.set(1,1,1),fe?(Y.position.copy(fe.start),Y.rotation.set(0,0,0)):(Y.position.set(.071,.08,-.06),Y.rotation.set(0,0,0)),Y.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Y),i["louse-01"]=Y;let j=fe?new ot(fe.endRadius,fe.baseRadius,fe.length,8,4):new At(.5,16,10);fe||j.scale(.008,.024,.015);let pe=new Ee(j,t.louse??new Xe({color:8947848}));pe.name="Sea louse 1",fe&&(pe.position.copy(fe.midpoint),pe.quaternion.copy(fe.quaternion)),pe.castShadow=n.castShadow??!0,pe.receiveShadow=n.receiveShadow??!0,pe.userData.sculptComponent={id:"louse-01",name:"Sea louse 1",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.071,.08,-.06],localEnd:[.071,.09,-.06],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.071,.08,-.06],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-01",seamRefs:[],detachableFragments:["louse-01"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Y.add(pe),s["louse-01"]=pe,a["louse-01"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-01"]??(o["louse-01"]=[]),o["louse-01"].push(Y);let C=Ft(null),J=new Ye;J.name="Sea louse 2__pivot",J.scale.set(1,1,1),C?(J.position.copy(C.start),J.rotation.set(0,0,0)):(J.position.set(.0708,-.05,-.03),J.rotation.set(0,0,0)),J.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},J.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(J),i["louse-02"]=J;let Z=C?new ot(C.endRadius,C.baseRadius,C.length,8,4):new At(.5,16,10);C||Z.scale(.008,.024,.015);let me=new Ee(Z,t.louse??new Xe({color:8947848}));me.name="Sea louse 2",C&&(me.position.copy(C.midpoint),me.quaternion.copy(C.quaternion)),me.castShadow=n.castShadow??!0,me.receiveShadow=n.receiveShadow??!0,me.userData.sculptComponent={id:"louse-02",name:"Sea louse 2",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0708,-.05,-.03],localEnd:[.0708,-.04,-.03],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0708,-.05,-.03],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-02",seamRefs:[],detachableFragments:["louse-02"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},J.add(me),s["louse-02"]=me,a["louse-02"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-02"]??(o["louse-02"]=[]),o["louse-02"].push(J);let ae=Ft(null),oe=new Ye;oe.name="Sea louse 3__pivot",oe.scale.set(1,1,1),ae?(oe.position.copy(ae.start),oe.rotation.set(0,0,0)):(oe.position.set(.0771,.02,.02),oe.rotation.set(0,0,0)),oe.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},oe.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(oe),i["louse-03"]=oe;let Ge=ae?new ot(ae.endRadius,ae.baseRadius,ae.length,8,4):new At(.5,16,10);ae||Ge.scale(.008,.024,.015);let nt=new Ee(Ge,t.louse??new Xe({color:8947848}));nt.name="Sea louse 3",ae&&(nt.position.copy(ae.midpoint),nt.quaternion.copy(ae.quaternion)),nt.castShadow=n.castShadow??!0,nt.receiveShadow=n.receiveShadow??!0,nt.userData.sculptComponent={id:"louse-03",name:"Sea louse 3",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0771,.02,.02],localEnd:[.0771,.03,.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0771,.02,.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-03",seamRefs:[],detachableFragments:["louse-03"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},oe.add(nt),s["louse-03"]=nt,a["louse-03"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-03"]??(o["louse-03"]=[]),o["louse-03"].push(oe);let se=Ft(null),Ie=new Ye;Ie.name="Sea louse 4__pivot",Ie.scale.set(1,1,1),se?(Ie.position.copy(se.start),Ie.rotation.set(0,0,0)):(Ie.position.set(.0674,-.12,-.01),Ie.rotation.set(0,0,0)),Ie.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Ie.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Ie),i["louse-04"]=Ie;let rt=se?new ot(se.endRadius,se.baseRadius,se.length,8,4):new At(.5,16,10);se||rt.scale(.008,.024,.015);let xe=new Ee(rt,t.louse??new Xe({color:8947848}));xe.name="Sea louse 4",se&&(xe.position.copy(se.midpoint),xe.quaternion.copy(se.quaternion)),xe.castShadow=n.castShadow??!0,xe.receiveShadow=n.receiveShadow??!0,xe.userData.sculptComponent={id:"louse-04",name:"Sea louse 4",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0674,-.12,-.01],localEnd:[.0674,-.11,-.01],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0674,-.12,-.01],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-04",seamRefs:[],detachableFragments:["louse-04"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Ie.add(xe),s["louse-04"]=xe,a["louse-04"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-04"]??(o["louse-04"]=[]),o["louse-04"].push(Ie);let ut=Ft(null),Mt=new Ye;Mt.name="Sea louse 5__pivot",Mt.scale.set(1,1,1),ut?(Mt.position.copy(ut.start),Mt.rotation.set(0,0,0)):(Mt.position.set(.0713,.2,-.05),Mt.rotation.set(0,0,0)),Mt.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Mt.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Mt),i["louse-05"]=Mt;let ci=ut?new ot(ut.endRadius,ut.baseRadius,ut.length,8,4):new At(.5,16,10);ut||ci.scale(.008,.024,.015);let di=new Ee(ci,t.louse??new Xe({color:8947848}));di.name="Sea louse 5",ut&&(di.position.copy(ut.midpoint),di.quaternion.copy(ut.quaternion)),di.castShadow=n.castShadow??!0,di.receiveShadow=n.receiveShadow??!0,di.userData.sculptComponent={id:"louse-05",name:"Sea louse 5",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0713,.2,-.05],localEnd:[.0713,.21,-.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0713,.2,-.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-05",seamRefs:[],detachableFragments:["louse-05"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Mt.add(di),s["louse-05"]=di,a["louse-05"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-05"]??(o["louse-05"]=[]),o["louse-05"].push(Mt);let kn=Ft(null),On=new Ye;On.name="Sea louse 6__pivot",On.scale.set(1,1,1),kn?(On.position.copy(kn.start),On.rotation.set(0,0,0)):(On.position.set(.0735,.1,.05),On.rotation.set(0,0,0)),On.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},On.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(On),i["louse-06"]=On;let sa=kn?new ot(kn.endRadius,kn.baseRadius,kn.length,8,4):new At(.5,16,10);kn||sa.scale(.008,.024,.015);let ui=new Ee(sa,t.louse??new Xe({color:8947848}));ui.name="Sea louse 6",kn&&(ui.position.copy(kn.midpoint),ui.quaternion.copy(kn.quaternion)),ui.castShadow=n.castShadow??!0,ui.receiveShadow=n.receiveShadow??!0,ui.userData.sculptComponent={id:"louse-06",name:"Sea louse 6",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[.0735,.1,.05],localEnd:[.0735,.11,.05],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[.0735,.1,.05],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-06",seamRefs:[],detachableFragments:["louse-06"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},On.add(ui),s["louse-06"]=ui,a["louse-06"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-06"]??(o["louse-06"]=[]),o["louse-06"].push(On);let tn=Ft(null),xn=new Ye;xn.name="Sea louse 7__pivot",xn.scale.set(1,1,1),tn?(xn.position.copy(tn.start),xn.rotation.set(0,0,0)):(xn.position.set(-.064,-.02,-.07),xn.rotation.set(0,0,0)),xn.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},xn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(xn),i["louse-07"]=xn;let ra=tn?new ot(tn.endRadius,tn.baseRadius,tn.length,8,4):new At(.5,16,10);tn||ra.scale(.008,.024,.015);let hi=new Ee(ra,t.louse??new Xe({color:8947848}));hi.name="Sea louse 7",tn&&(hi.position.copy(tn.midpoint),hi.quaternion.copy(tn.quaternion)),hi.castShadow=n.castShadow??!0,hi.receiveShadow=n.receiveShadow??!0,hi.userData.sculptComponent={id:"louse-07",name:"Sea louse 7",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.064,-.02,-.07],localEnd:[-.064,-.01,-.07],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.064,-.02,-.07],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-07",seamRefs:[],detachableFragments:["louse-07"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},xn.add(hi),s["louse-07"]=hi,a["louse-07"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-07"]??(o["louse-07"]=[]),o["louse-07"].push(xn);let Rn=Ft(null),An=new Ye;An.name="Sea louse 8__pivot",An.scale.set(1,1,1),Rn?(An.position.copy(Rn.start),An.rotation.set(0,0,0)):(An.position.set(-.0788,.12,-0),An.rotation.set(0,0,0)),An.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},An.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(An),i["louse-08"]=An;let aa=Rn?new ot(Rn.endRadius,Rn.baseRadius,Rn.length,8,4):new At(.5,16,10);Rn||aa.scale(.008,.024,.015);let Bn=new Ee(aa,t.louse??new Xe({color:8947848}));Bn.name="Sea louse 8",Rn&&(Bn.position.copy(Rn.midpoint),Bn.quaternion.copy(Rn.quaternion)),Bn.castShadow=n.castShadow??!0,Bn.receiveShadow=n.receiveShadow??!0,Bn.userData.sculptComponent={id:"louse-08",name:"Sea louse 8",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0788,.12,-0],localEnd:[-.0788,.13,-0],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0788,.12,-0],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-08",seamRefs:[],detachableFragments:["louse-08"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},An.add(Bn),s["louse-08"]=Bn,a["louse-08"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-08"]??(o["louse-08"]=[]),o["louse-08"].push(An);let ei=Ft(null),Cn=new Ye;Cn.name="Sea louse 9__pivot",Cn.scale.set(1,1,1),ei?(Cn.position.copy(ei.start),Cn.rotation.set(0,0,0)):(Cn.position.set(-.0601,-.15,-.04),Cn.rotation.set(0,0,0)),Cn.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Cn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Cn),i["louse-09"]=Cn;let oa=ei?new ot(ei.endRadius,ei.baseRadius,ei.length,8,4):new At(.5,16,10);ei||oa.scale(.008,.024,.015);let Ti=new Ee(oa,t.louse??new Xe({color:8947848}));Ti.name="Sea louse 9",ei&&(Ti.position.copy(ei.midpoint),Ti.quaternion.copy(ei.quaternion)),Ti.castShadow=n.castShadow??!0,Ti.receiveShadow=n.receiveShadow??!0,Ti.userData.sculptComponent={id:"louse-09",name:"Sea louse 9",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0601,-.15,-.04],localEnd:[-.0601,-.14,-.04],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0601,-.15,-.04],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-09",seamRefs:[],detachableFragments:["louse-09"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Cn.add(Ti),s["louse-09"]=Ti,a["louse-09"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-09"]??(o["louse-09"]=[]),o["louse-09"].push(Cn);let ti=Ft(null),Hn=new Ye;Hn.name="Sea louse 10__pivot",Hn.scale.set(1,1,1),ti?(Hn.position.copy(ti.start),Hn.rotation.set(0,0,0)):(Hn.position.set(-.0713,.27,-.02),Hn.rotation.set(0,0,0)),Hn.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Hn.userData.actionProfile={animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},(i.root??e).add(Hn),i["louse-10"]=Hn;let la=ti?new ot(ti.endRadius,ti.baseRadius,ti.length,8,4):new At(.5,16,10);ti||la.scale(.008,.024,.015);let b=new Ee(la,t.louse??new Xe({color:8947848}));return b.name="Sea louse 10",ti&&(b.position.copy(ti.midpoint),b.quaternion.copy(ti.quaternion)),b.castShadow=n.castShadow??!0,b.receiveShadow=n.receiveShadow??!0,b.userData.sculptComponent={id:"louse-10",name:"Sea louse 10",level:"micro",role:"parasite",importance:.6,confidence:.65,primitive:"ellipsoid",topologyClass:"assembled-solid",topologyRationale:"Louse carapace is a small flattened convex blob sitting proud of the skin.",geometryDescriptor:{topologyIntent:"low-poly blockout",edgeTreatment:{type:"none",bevelRadius:0,segments:1},deformationStack:[],uvStrategy:"generated procedural coordinates",normalStrategy:"vertex normals from generated geometry"},parent:"root",attachment:{parentSocket:"root:skin",contactType:"overlap",embedDepth:.002,localStart:[-.0713,.27,-.02],localEnd:[-.0713,.28,-.02],gapTolerance:.004,overlap:.002},dimensions:{width:.008,height:.024,depth:.015,units:"relative",confidence:.65},transform:{position:[-.0713,.27,-.02],rotation:[0,0,0],scale:[.008,.024,.015]},actionProfile:{animationRole:"detach",pivot:{mode:"center",localPosition:[0,0,0],axis:[0,1,0],confidence:.5},transformChannels:{translate:!0,rotate:!0,scale:!0,bend:!1,twist:!1,detach:!0,visibility:!0,materialState:!0},sockets:[],collider:{type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},constraints:[],destruction:{breakable:!0,fractureGroup:"louse-10",seamRefs:[],detachableFragments:["louse-10"],breakImpulse:.4,debrisMaterial:"louse"}},material:"louse",materialLayers:["louse"],deformations:[],joints:[],seams:[],localFeatures:[],surfaceDetail:{macroRoughness:0,microRoughness:0,bumpAmplitude:0,normalPattern:"",displacementPattern:"",occlusionPattern:"",edgeWearPattern:"",notes:""},evidenceRefs:["flank+head"],details:[],fidelityTier:"form",colorMaterialRecipe:{dominantAlbedo:"rgba(114, 103, 83, 1.0)",secondaryAlbedo:"rgba(114, 103, 83, 1.0)",materialClass:"skin",materialClassConfidence:.55,evidenceRefs:["flank+head"]}},Hn.add(b),s["louse-10"]=b,a["louse-10"]={type:"sphere",offset:[0,0,0],scale:[1,1,1],isTrigger:!1,notes:"proxy for game hit-tests"},o["louse-10"]??(o["louse-10"]=[]),o["louse-10"].push(Hn),e.userData.sculptRuntime={nodes:i,meshes:s,sockets:r,colliders:a,destructionGroups:o},e.userData.lookDevTargets={qualityPriority:"reference-fidelity",materialPass:{albedoPaletteRequired:!0,roughnessVariationRequired:!0,normalOrBumpRequired:!0,localOverridesRequired:!0,minimumTextureResolution:1024,preferredTextureResolution:2048,independentMapChannels:["albedo","roughness","height","normal","ambient-occlusion"],requiredSurfaceFrequencyBands:["macro","meso","micro"],geometryReliefRequiredWhenSilhouetteAffected:!0,referencePbrExtraction:{requiredWhenSourceImagePresent:!0,targetThreshold:.7,stopOnLowConfidence:!0,script:"forge/stage1_intake/extract_pbr_evidence.py",acceptedLimitation:"single-image extraction is reference-derived inference, not exact photogrammetry"},mustAvoid:["single flat albedo per material","uniform roughness","albedo texture reused as roughness/height/normal/AO","single-frequency random noise","plastic-looking smooth bark, stone, cloth, foliage, or aged material","local color/detail described only in prose without material masks","claiming exact PBR recovery when confidence is below the target threshold"]},lightingPass:{requiredTerms:["key light","fill light","rim or environment light","exposure","tone mapping","background","contact shadow"],mustAvoid:["ambient-only lighting","flat value range","missing contact shadow","reference lighting copied without separating material readability"]},screenshotReview:["Compare albedo palette and local color zones.","Compare roughness/normal/bump response under light.","Compare cavity dirt, edge wear, stains, moss, scratches, or other local masks.","Compare key/fill/rim structure, exposure, tone mapping, background, and contact shadows.","Capture a neutral-light render to verify material readability without reference lighting.","Capture a grazing-light close-up to expose flat normals, uniform roughness, tiling, and plastic highlights.","Capture a reference-matched render from the same camera framing as the source."]},e.userData.actionReadiness={note:"Use root.userData.sculptRuntime.nodes for transforms, sockets for attachments, colliders for physics proxies, and destructionGroups for breakable sets."},e}function _m(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,n),s.addColorStop(.45,e),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new Fn(t)}function bm(){let n=new Ye;n.name="laser-robot";let e=new Xe({color:1382427,metalness:.35,roughness:.55}),t=new Xe({color:3817800,metalness:.5,roughness:.4}),i=new Xe({color:5989484,metalness:.7,roughness:.3}),s=.2,r=.9,a=new vi(new si({map:_m("rgba(90,170,255,.85)","rgba(40,110,255,.35)"),blending:Vn,transparent:!0,depthWrite:!1,opacity:.55}));a.scale.set(.95,1.85,1),a.position.z=-.25,a.name="halo",n.add(a),n.add(new Ee(new cs(s,r,8,24),e));for(let p of[-1,1]){let v=new Ee(new ln(.035,r+.1,.07),t);v.position.set(p*(s-.004),0,.03),n.add(v)}let o=new Ee(new ln(.012,r*.95,.01),t);o.position.set(0,-.08,s-.002),n.add(o);let l=new Ee(new ot(.05,.065,.1,16),i);l.position.y=r/2+s+.03,n.add(l);let c=new Ee(new ot(.009,.009,12,6),new Xe({color:657930}));c.position.y=r/2+s+6,n.add(c);let d=new Ye;d.name="leds";let u=new on({color:14676479});for(let p=0;p<3;p++)for(let v of[-1,1]){let E=new Ee(new At(.026,12,8),u);E.position.set(v*.048,.42-p*.085,s-.01),d.add(E)}n.add(d);let h=new Ee(new ds(.058,.014,10,24),i);h.position.set(0,.07,s-.005),n.add(h);let f=new Ee(new At(.042,16,12),new on({color:2779964}));f.position.set(0,.07,s-.012),f.name="lens",n.add(f);let g=new vi(new si({map:_m("rgba(220,255,230,1)","rgba(70,255,120,.6)"),blending:Vn,transparent:!0,depthWrite:!1,opacity:0}));g.scale.setScalar(.26),g.position.set(0,.07,s+.03),g.name="lensGlow",n.add(g);let _=new Ee(new ds(.07,.016,10,24),i);_.position.set(0,-.3,s-.005),n.add(_);let m=new Ee(new ks(.06,20),new Xe({color:660504,roughness:.1,metalness:.2}));return m.position.set(0,-.3,s-.012),n.add(m),n}var vS=7,ph=3,Sm=3.2,Am=1,_S=34,Jr=2.6,bs=-2.8,Dt=n=>document.getElementById(n),gn=Dt("scene"),ri={score:Dt("score"),wave:Dt("wave"),bar:Dt("liceBar"),level:Dt("liceLevel"),start:Dt("start"),over:Dt("over"),overScore:Dt("overScore"),overWhy:Dt("overWhy"),welfare:Dt("welfare")},$r=new Vr({canvas:gn,antialias:!0,powerPreference:"high-performance"});$r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));$r.toneMapping=ms;$r.toneMappingExposure=1.05;$r.outputColorSpace=zt;var Wt=new Fs,Cm=new Be("#0d4a57");Wt.background=Cm;Wt.fog=new wa(Cm,.085);var Vt=new pn(52,1,.05,60);Vt.position.set(0,0,6.2);Vt.lookAt(0,0,0);var mh=new P(0,0,6.2),gh=new P(0,0,0),Tn={pos:mh.clone(),look:gh.clone(),tPos:mh.clone(),tLook:gh.clone(),ease:2.2,shake:0};Wt.add(new ps(10479342,666163,1.5));var Pm=new Li(14285823,2);Pm.position.set(-2,8,4);Wt.add(Pm);var _h=new Li(16777215,.55);_h.position.copy(Vt.position);Wt.add(_h);function bS(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="rgba(190,230,230,0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(0,64),e.lineTo(64,0),e.lineTo(128,64),e.lineTo(64,128),e.closePath(),e.stroke();let t=new Fn(n);return t.wrapS=t.wrapT=Zn,t.repeat.set(26,8),t.colorSpace=zt,t}var Im=new Ee(new ot(11,11,14,48,1,!0),new on({map:bS(),transparent:!0,side:mn,depthWrite:!1,fog:!0}));Im.position.set(0,0,-2);Wt.add(Im);function SS(){let n=document.createElement("canvas");n.width=64,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(220,255,255,0.55)"),t.addColorStop(1,"rgba(220,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,256);let i=e.createLinearGradient(0,0,64,0);return i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.5,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=i,e.fillRect(0,0,64,256),new Fn(n)}var MS=SS(),Lm=[];for(let n=0;n<6;n++){let e=new Ee(new Pi(1.2+Math.random(),9),new on({map:MS,transparent:!0,blending:Vn,depthWrite:!1,opacity:.25,fog:!1}));e.position.set(-5+n*2+Math.random(),2.5,-4-Math.random()*3),e.rotation.z=-.25+Math.random()*.1,e.userData.phase=Math.random()*10,Lm.push(e),Wt.add(e)}var bh=500,Sh=new Kt,Wc=new Float32Array(bh*3);for(let n=0;n<bh;n++)Wc[n*3]=(Math.random()-.5)*16,Wc[n*3+1]=(Math.random()-.5)*10,Wc[n*3+2]=-9+Math.random()*13;Sh.setAttribute("position",new Ln(Wc,3));var ES=new Ia(Sh,new Ir({color:13627376,size:.03,transparent:!0,opacity:.6,depthWrite:!1}));Wt.add(ES);var qt=bm(),vs=1,Yr=1.1;qt.position.set(vs,0,Yr);qt.scale.setScalar(.85);Wt.add(qt);var Mo=qt.getObjectByName("lens"),TS=qt.getObjectByName("lensGlow"),Dm=qt.getObjectByName("leds"),dh=Dm.children.map(n=>{let e=n.material.clone();return n.material=e,e}),Mm=new Be(14676479),wS=new Be(2901074),RS=new Be(8380671),yo=0,Mh=new Ee(new Pi(40,Am*2),new on({color:4652922,transparent:!0,opacity:.035,depthWrite:!1,blending:Vn}));Mh.position.set(-1.5,0,-1.5);Wt.add(Mh);var Eh=vm({}),AS=Eh.userData.sculptRuntime,CS=Object.keys(AS.nodes).filter(n=>n.startsWith("louse-")).sort(),Nm=new Xe({color:16747050,emissive:5905920,roughness:.55});function zc(n,e){let t=null;return n.traverse(i=>{!t&&i.name===e&&(t=i)}),t}var dn=[];function PS(n){let e=Eh.clone(!0);e.scale.setScalar(1.75);let t=new Ye;t.add(e),Wt.add(t);let i=[];for(let r of CS){let a=zc(e,`Sea louse ${Number(r.split("-")[1])}__pivot`);if(!a)continue;let o=a.children.find(l=>l.isMesh);o&&(o.material=Nm,o.scale.multiplyScalar(2.3),a.visible=!1,i.push({mesh:o,node:a,on:!1,pop:0,side:Math.sign(a.position.x)||1,baseZ:o.rotation.z,seed:Math.random()*10}))}let s={root:t,model:e,tail:zc(e,"Caudal fin__pivot"),pects:[zc(e,"Pectoral fin L__pivot"),zc(e,"Pectoral fin R__pivot")].filter(Boolean),lice:i,dir:n%2?1:-1,speed:.6+Math.random()*.5,y:0,z:0,phase:Math.random()*10,scorch:0};return ed(s,!0),s}function ed(n,e){n.y=bs+.4+Math.random()*(Jr-bs-.8),n.z=-2.4+Math.random()*2.2,n.speed=(.55+Math.random()*.55)*FS();let t=Th(n.z)+1.2,i=e?(Math.random()*2-1)*t:-n.dir*t;n.root.position.set(i,n.y,n.z),n.root.rotation.set(0,n.dir>0?Math.PI/2:-Math.PI/2,0)}function Th(n){let e=Vt.position.z-n;return 2*Math.tan(kt.degToRad(Vt.fov/2))*e*Vt.aspect/2}function Ss(n){return n.dir>0?-1:1}var Xc=new on({color:6160268,transparent:!0,opacity:0,blending:Vn,depthWrite:!1}),_s=new Ee(new ot(.045,.045,1,10,1,!0),Xc),yh=new on({color:15400943,transparent:!0,opacity:0,blending:Vn,depthWrite:!1});_s.add(new Ee(new ot(.014,.014,1,6,1,!0),yh));Wt.add(_s);var Fm=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.3,"rgba(120,255,160,0.8)"),t.addColorStop(1,"rgba(0,255,90,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Fn(n)})(),Eo=new vi(new si({map:Fm,blending:Vn,depthWrite:!1,transparent:!0,opacity:0}));Eo.scale.setScalar(.9);Wt.add(Eo);var IS=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");return e.strokeStyle="rgba(170,255,200,1)",e.lineWidth=7,e.shadowColor="rgba(90,255,140,1)",e.shadowBlur=12,e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.stroke(),new Fn(n)})(),qc=[];function Gc(n,e=.9,t=16777215){let i=new vi(new si({map:IS,color:t,blending:Vn,transparent:!0,depthWrite:!1}));i.position.copy(n),Wt.add(i),qc.push({s:i,life:.38,max:.38,size:e})}var _o=new vi(new si({map:Fm,blending:Vn,depthWrite:!1,transparent:!0,opacity:0}));_o.scale.setScalar(.35);Wt.add(_o);var Um=new P,km=new P,LS=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let e=n.getContext("2d");return e.strokeStyle="rgba(220,255,255,.9)",e.lineWidth=2,e.beginPath(),e.arc(16,16,12,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,255,255,.8)",e.beginPath(),e.arc(12,11,3,0,Math.PI*2),e.fill(),new Fn(n)})(),bo=[];function Em(n,e=.05){if(bo.length>70)return;let t=new vi(new si({map:LS,transparent:!0,depthWrite:!1,opacity:.8}));t.position.copy(n).add(new P((Math.random()-.5)*.1,0,(Math.random()-.5)*.1)),t.scale.setScalar(e*(.6+Math.random()*.8)),Wt.add(t),bo.push({s:t,life:2+Math.random(),vy:.45+Math.random()*.35,seed:Math.random()*10})}var Yc=[];function qr(n,e,t="#b8ffcf",i=20){Yc.push({text:n,at:e.clone(),born:performance.now()/1e3,t:0,color:t,size:i})}var Zc=[],DS=new At(.025,6,4),NS=new on({color:16765562}),Jc=[];function uh(n,e=16765562,t=10){for(let i=0;i<t;i++){let s=new Ee(DS,e===16765562?NS:new on({color:e}));s.position.copy(n),Wt.add(s),Zc.push({p:s,v:new P((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2),life:.5+Math.random()*.3})}}var Kn=null;function Zr(n,e,t,i="sine",s=.12){if(!Kn)return;let r=Kn.createOscillator(),a=Kn.createGain();r.type=i,r.frequency.setValueAtTime(n,Kn.currentTime),r.frequency.exponentialRampToValueAtTime(e,Kn.currentTime+t),a.gain.setValueAtTime(s,Kn.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,Kn.currentTime+t),r.connect(a).connect(Kn.destination),r.start(),r.stop(Kn.currentTime+t)}var jc=n=>{try{navigator.vibrate?.(n)}catch{}},re={running:!1,score:0,best:Number(localStorage.getItem("penPatrolBest")||0),wave:1,elapsed:0,spawnTimer:0,robotTargetY:0,pending:null,beamT:0,welfare:100,combo:0,mode:"arcade",paused:!1},It={progress:0,resting:!0,target:null};function FS(){return 1+(re.wave-1)*.12}function US(){return Math.max(.45,2.1-(re.wave-1)*.22)}function td(){let n=0;for(let e of dn)for(let t of e.lice)t.on&&n++;return n}function nd(){let n=[...dn].sort(()=>Math.random()-.5);for(let e of n){let t=Ss(e),i=e.lice.filter(r=>!r.on&&(r.side===t||Math.random()<.25));if(!i.length)continue;let s=i[Math.random()*i.length|0];s.on=!0,s.pop=0,s.node.visible=!0;return}}function Ys(){ri.score.textContent=String(re.score),ri.wave.textContent=String(re.wave);let n=td()/dn.length,e=Math.min(1,n/ph);ri.bar.style.width=`${(e*100).toFixed(1)}%`,ri.bar.style.background=e<.5?"#46ff7a":e<.8?"#ffd23f":"#ff5a3c",ri.level.textContent=n.toFixed(2),ri.welfare.textContent=`${Math.round(re.welfare)}%`,ri.welfare.parentElement.hidden=re.welfare>=100,id(),kS.style.setProperty("--d",re.running&&re.mode==="arcade"?String(Math.max(0,(e-.6)/.4)):"0")}function id(){let n=document.body.classList;n.toggle("playing",re.running&&re.mode==="arcade"&&!re.paused),n.toggle("paused",re.running&&re.paused)}var kS=Dt("danger"),xo=Dt("banner");function wh(n,e=""){xo.querySelector("b").textContent=n,xo.querySelector("span").textContent=e,xo.classList.remove("go"),xo.offsetWidth,xo.classList.add("go")}var Kc=new de,Zt=new P;function qs(n){return n.getWorldPosition(Zt),Zt.project(Vt),{x:(Zt.x*.5+.5)*gn.clientWidth,y:(-Zt.y*.5+.5)*gn.clientHeight,behind:Zt.z>1}}var So=new $a;function Om(n,e){if(!re.running||re.mode!=="arcade")return;let t=gn.getBoundingClientRect(),i=n-t.left,s=e-t.top,r=null;for(let c of dn){let d=Ss(c);for(let u of c.lice){if(!u.on||u.side!==d)continue;let h=qs(u.mesh);if(h.behind)continue;let f=Math.hypot(h.x-i,h.y-s);f<_S&&(!r||f<r.d)&&(r={f:c,l:u,d:f})}}if(r){r.l.mesh.getWorldPosition(Zt),Tm({fish:r.f,louse:r.l,point:Zt.clone()});return}Kc.set(i/t.width*2-1,-(s/t.height)*2+1),So.setFromCamera(Kc,Vt);let a=So.intersectObjects(dn.map(c=>c.root),!0);if(a.length){let c=dn.find(d=>{let u=a[0].object;for(;u;){if(u===d.root)return!0;u=u.parent}return!1});Tm({fish:c,louse:null,point:a[0].point.clone(),local:c.root.worldToLocal(a[0].point.clone())});return}let o=new zn(new P(0,0,1),-Yr),l=new P;So.ray.intersectPlane(o,l),re.robotTargetY=kt.clamp(l.y,bs,Jr)}function Tm(n){re.pending=n,re.robotTargetY=kt.clamp(n.point.y,bs,Jr),Zr(520,600,.05,"triangle",.05)}function Rh(n){let e=new P;Mo.getWorldPosition(e);let t=n.louse?n.louse.mesh.getWorldPosition(new P):n.local?n.fish.root.localToWorld(n.local.clone()):n.point,i=e.distanceTo(t);if(_s.scale.set(1,i,1),_s.position.copy(e).add(t).multiplyScalar(.5),_s.quaternion.setFromUnitVectors(new P(0,1,0),t.clone().sub(e).normalize()),re.beamT=.3,Eo.position.copy(t),Um.copy(e),km.copy(t),Gc(e,.35,10354619),n.louse&&n.louse.on){n.louse.on=!1,n.louse.node.visible=!1;let s=new Ee(n.louse.mesh.geometry,Nm);n.louse.mesh.getWorldQuaternion(s.quaternion),n.louse.mesh.getWorldScale(s.scale),s.position.copy(t),Wt.add(s),Jc.push({o:s,v:new P((Math.random()-.5)*.4,.3,.6),life:1.2}),uh(t),Gc(t,.9),re.combo++;let r=10*Math.min(5,re.combo);if(re.score+=r,qr(re.combo>1?`+${r} \xD7${Math.min(5,re.combo)}`:`+${r}`,t,"#b8ffcf",re.combo>1?24:20),document.body.classList.remove("show-hint"),n.fish.lice.every(a=>!a.on)){let a=n.fish.root.position.clone().add(new P(0,.35,.3));qr("CLEAN \u2713",a,"#7dffb0",18),uh(n.fish.root.position,8257456,14),Gc(n.fish.root.position,1.8,8257456)}Zr(1800,240,.18,"sawtooth",.07),jc(18)}else re.combo=0,re.welfare=Math.max(0,re.welfare-12),n.fish.scorch=1,uh(t,16734780,6),Gc(t,.7,16738890),Tn.shake=.12,qr("\u221212% welfare",t,"#ff8f78",16),Zr(180,90,.25,"square",.08),jc([40,40,40]),re.welfare<=0&&Ah("Fish welfare reached 0%. A laser that hurts the salmon is worse than the lice.");Ys()}var To=!1,xh={x:0,y:0,t:0};gn.addEventListener("pointerdown",n=>{gn.setPointerCapture(n.pointerId),To=!1,xh={x:n.clientX,y:n.clientY,t:performance.now()}});gn.addEventListener("pointermove",n=>{if(!(!(n.buttons&1)&&n.pointerType==="mouse")&&(Math.hypot(n.clientX-xh.x,n.clientY-xh.y)>14&&(To=!0),To&&re.running&&re.mode==="arcade")){let e=gn.getBoundingClientRect();Kc.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),So.setFromCamera(Kc,Vt);let t=new P;So.ray.intersectPlane(new zn(new P(0,0,1),-Yr),t),re.robotTargetY=kt.clamp(t.y,bs,Jr),re.pending=null}});gn.addEventListener("pointerup",n=>{To||Om(n.clientX,n.clientY),To=!1});function sd(n="arcade"){if(!Kn)try{Kn=new(window.AudioContext||window.webkitAudioContext)}catch{Kn=null}Kn?.resume(),Object.assign(re,{running:!0,paused:!1,score:0,wave:1,elapsed:0,spawnTimer:.6,pending:null,welfare:100,combo:0,robotTargetY:0,mode:n}),document.body.classList.toggle("show-hint",n==="arcade"),Dt("pause").classList.add("hidden"),It.target=null,It.progress=0,document.body.classList.toggle("therapy",n==="therapy");for(let e of dn){for(let t of e.lice)t.on=!1,t.node.visible=!1;ed(e,!0)}for(let e=0;e<3;e++)nd();ri.start.classList.add("hidden"),ri.over.classList.add("hidden"),Ys(),wh(n==="therapy"?"Therapy":"Wave 1",n==="therapy"?"Each repetition fires the laser":"Tap the orange lice")}function Ah(n){if(!re.running)return;re.running=!1,re.paused=!1,Dt("pause").classList.add("hidden"),document.body.classList.remove("show-hint");let e=re.score>re.best;e&&(re.best=re.score,localStorage.setItem("penPatrolBest",String(re.best))),ri.overScore.textContent=String(re.score),Dt("overBestBox").textContent=e?"New best":re.best>0?`Best ${re.best}`:"",Hm(),ri.overWhy.textContent=n,Dt("overTrace").textContent="",Dt("overTitle").textContent="Round over",Dt("overScoreLabel").textContent="Score",ri.over.classList.remove("hidden"),Ys(),Zr(400,80,.6,"triangle",.1),jc([80,60,160])}Dt("play").addEventListener("click",()=>sd("arcade"));Dt("again").addEventListener("click",()=>sd("arcade"));function Bm(){!re.running||re.mode!=="arcade"||re.paused||(re.paused=!0,re.pending=null,Dt("pause").classList.remove("hidden"),id())}function OS(){re.paused&&(re.paused=!1,Dt("pause").classList.add("hidden"),id())}Dt("pauseBtn").addEventListener("click",Bm);Dt("resume").addEventListener("click",OS);Dt("quit").addEventListener("click",()=>{re.paused=!1,Ah("You ended the round.")});document.addEventListener("visibilitychange",()=>{document.hidden&&($c=0,Bm())});function Hm(){let n=Dt("startBest");n.hidden=re.best<=0,n.textContent=`Best ${re.best}`}Hm();function Qc(n,e){if(!n.on||n.side!==Ss(e))return!1;let t=qs(n.mesh);return!t.behind&&t.x>24&&t.x<gn.clientWidth-60&&t.y>90&&t.y<gn.clientHeight-150}function vh(){let n=null;for(let e of dn)for(let t of e.lice){if(!Qc(t,e))continue;let i=Math.abs(t.mesh.getWorldPosition(Zt).y-qt.position.y)+Math.abs(e.root.position.x-vs)*.15;(!n||i<n.d)&&(n={fish:e,louse:t,d:i})}return n&&{fish:n.fish,louse:n.louse}}function BS(n){if(!It.resting){re.spawnTimer-=n;let t=0;for(let i of dn)for(let s of i.lice)Qc(s,i)&&t++;re.spawnTimer<=0&&(t<3||td()<dn.length)&&(re.spawnTimer=2.5,nd())}let e=It.target;(!e||!Qc(e.louse,e.fish))&&(It.target=vh()),It.target&&(re.robotTargetY=kt.clamp(It.target.louse.mesh.getWorldPosition(Zt).y,bs,Jr))}function HS(){if(!re.running)return!1;if((!It.target||!Qc(It.target.louse,It.target.fish))&&(It.target=vh()),!It.target){let t=gn.clientWidth,i=gn.clientHeight,s=dn.filter(r=>{let a=qs(r.root);return!a.behind&&a.x>40&&a.x<t-80&&a.y>110&&a.y<i-170}).sort((r,a)=>Math.abs(r.root.position.y-qt.position.y)-Math.abs(a.root.position.y-qt.position.y));for(let r of s){let a=r.lice.find(o=>!o.on&&o.side===Ss(r));if(a){a.on=!0,a.pop=1,a.node.visible=!0,a.node.scale.setScalar(1);break}}It.target=vh()}if(!It.target)return qr("Rep counted",Mo.getWorldPosition(new P),"#b8ffcf",18),!1;let{fish:n,louse:e}=It.target;return Rh({fish:n,louse:e,point:e.mesh.getWorldPosition(new P)}),It.target=null,!0}function zm(){re.running=!1,re.paused=!1,re.pending=null,It.target=null,document.body.classList.remove("show-hint"),id()}var Bt={active:!1,boxes:0,aim:null,hero:null};function wm(){for(let n of dn)for(let e of n.lice)e.on=!1,e.node.visible=!1}var Gm={begin(){zm(),Object.assign(re,{score:0,combo:0,welfare:100,wave:1}),Bt.active=!0,Bt.boxes=0,Bt.aim=null,document.body.classList.add("demo"),wm();let n=dn[0];n.dir=1,n.root.rotation.set(0,Math.PI/2,0),n.hold=new P(vs-2.1,.15,-.1),n.root.position.set(vs-6,.15,-.1),n.y=.15,Bt.hero=n,re.robotTargetY=.9,Ys()},end(){Bt.active=!1,Bt.aim=null,Bt.boxes=0,document.body.classList.remove("demo"),Bt.hero&&(Bt.hero.hold=void 0,ed(Bt.hero,!0),Bt.hero=null),wm(),Gm.cam(mh,gh,2.2),re.robotTargetY=0},cam(n,e,t=2.2){Tn.tPos.copy(n),Tn.tLook.copy(e),Tn.ease=t},infest(n){let e=Bt.hero,t=Ss(e),s=e.lice.filter(r=>!r.on&&r.side===t).slice(0,n);for(let r of s)r.on=!0,r.pop=0,r.node.visible=!0;return s},liceOn(){return Bt.hero?Bt.hero.lice.filter(n=>n.on&&n.side===Ss(Bt.hero)):[]},zap(n){let e=Bt.hero;Rh({fish:e,louse:n,point:n.mesh.getWorldPosition(new P)})},robotY(n){re.robotTargetY=n},world(n){return n.getWorldPosition(new P)},screen(n){return Zt.copy(n).project(Vt),{x:(Zt.x*.5+.5)*gn.clientWidth,y:(-Zt.y*.5+.5)*gn.clientHeight}},robot:qt,lens:Mo,leds:Dm,demo:Bt,ROBOT_Z:Yr,robotX:()=>vs,pop:qr},vo=Dt("fx"),tt=vo.getContext("2d"),xs=new xi().setFromObject(Eh);xs.min.multiplyScalar(1.75);xs.max.multiplyScalar(1.75);var hh=new P,zS=1.8,Vc=new Map,Rm=null,fh=0;function GS(n,e,t){for(let i=Yc.length-1;i>=0;i--){let s=Yc[i];if(s.t=t-s.born,s.t>1.1){Yc.splice(i,1);continue}Zt.copy(s.at).project(Vt);let r=(Zt.x*.5+.5)*n,a=(-Zt.y*.5+.5)*e-s.t*46,o=s.t<.12?Vm(s.t/.12):1;tt.globalAlpha=Math.min(1,(1.1-s.t)*3),tt.font=`900 ${Math.round(s.size*o)}px system-ui, sans-serif`,tt.textAlign="center",tt.lineWidth=4,tt.strokeStyle="rgba(0,30,30,.7)",tt.strokeText(s.text,r,a),tt.fillStyle=s.color,tt.fillText(s.text,r,a)}tt.globalAlpha=1}function Vm(n){return 1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2)}function VS(n){let e=Math.min(window.devicePixelRatio||1,2),t=gn.clientWidth,i=gn.clientHeight;if((vo.width!==Math.round(t*e)||vo.height!==Math.round(i*e))&&(vo.width=Math.round(t*e),vo.height=Math.round(i*e)),tt.setTransform(e,0,0,e,0,0),tt.clearRect(0,0,t,i),GS(t,i,n),!re.running&&!Bt.active)return;if(Bt.boxes>0){tt.lineWidth=1.6,tt.strokeStyle="rgba(255,74,74,.92)";let p=0;for(let v of dn){if(!Bt.active&&Math.abs(v.root.position.y-qt.position.y)>zS)continue;let E=Ss(v);for(let S of v.lice){if(!S.on||S.side!==E)continue;let R=qs(S.mesh);if(R.behind)continue;let T=Math.min(1,Math.max(0,Bt.boxes*6-p++));if(T<=0)continue;let y=Vc.get(S)??n;Vc.set(S,y);let M=Math.min(1,(n-y)/.25)*T,D=9+(1-M)*10;tt.globalAlpha=M,tt.strokeRect(R.x-D,R.y-D,D*2,D*2),tt.globalAlpha=1}}}for(let[p]of Vc)p.on||Vc.delete(p);let s=Bt.active?Bt.aim:re.pending?{fish:re.pending.fish,louse:re.pending.louse}:It.target,r=s?s.louse||s.fish:null;if(r!==Rm&&(Rm=r,fh=n),!s)return;let a=Math.min(1,(n-fh)/.22),o=1/0,l=1/0,c=-1/0,d=-1/0;s.fish.root.updateMatrixWorld();for(let p=0;p<8;p++){hh.set(p&1?xs.max.x:xs.min.x,p&2?xs.max.y:xs.min.y,p&4?xs.max.z:xs.min.z).applyMatrix4(s.fish.root.matrixWorld).project(Vt);let v=(hh.x*.5+.5)*t,E=(-hh.y*.5+.5)*i;o=Math.min(o,v),c=Math.max(c,v),l=Math.min(l,E),d=Math.max(d,E)}let u=8+(1-a)*40,h=Math.min(18,(c-o)/4);o-=u,l-=u,c+=u,d+=u,tt.globalAlpha=a,tt.strokeStyle="rgba(255,255,255,.92)",tt.lineWidth=2.5,tt.beginPath();for(let[p,v,E,S]of[[o,l,1,1],[c,l,-1,1],[o,d,1,-1],[c,d,-1,-1]])tt.moveTo(p+E*h,v),tt.lineTo(p,v),tt.lineTo(p,v+S*h);tt.stroke();let f=qs(Mo),g=s.louse?qs(s.louse.mesh):{x:(o+c)/2,y:(l+d)/2,behind:!1},_=Mo.getWorldPosition(new P).distanceTo(s.louse?s.louse.mesh.getWorldPosition(Zt):s.fish.root.position),m=Math.min(1,Math.max(0,(n-fh-.1)/.35));tt.globalAlpha=1,tt.setLineDash([4,5]),tt.lineDashOffset=-n*30,tt.lineWidth=1.2,tt.strokeStyle="rgba(255,255,255,.6)",tt.beginPath(),tt.moveTo(f.x,f.y),tt.lineTo(f.x+(g.x-f.x)*m,f.y+(g.y-f.y)*m),tt.stroke(),tt.setLineDash([]),tt.globalAlpha=m,tt.fillStyle="#fff",tt.font="700 15px system-ui, sans-serif",tt.textAlign="center",tt.fillText(`${_.toFixed(1)}m`,(f.x+g.x)/2,(f.y+g.y)/2-8),tt.globalAlpha=1,re.mode==="therapy"&&s.louse&&!Bt.active&&(tt.strokeStyle=It.resting?"rgba(255,255,255,.35)":"#5dff8c",tt.lineWidth=4,tt.beginPath(),tt.arc(g.x,g.y,17,-Math.PI/2,-Math.PI/2+Math.max(.001,It.progress)*Math.PI*2),tt.stroke(),!It.resting&&It.progress>.84&&(tt.strokeStyle=`rgba(93,255,140,${.4+.4*Math.sin(n*14)})`,tt.lineWidth=2,tt.beginPath(),tt.arc(g.x,g.y,24,0,Math.PI*2),tt.stroke()))}function Wm(){let n=window.innerWidth,e=window.innerHeight;$r.setSize(n,e,!1),Vt.aspect=n/e,Vt.fov=n<e?62:50,Vt.updateProjectionMatrix();let t=e/(2*Math.tan(kt.degToRad(Vt.fov/2))*(Vt.position.z-Yr));vs=Th(Yr)-Math.max(.32,36/t),qt.position.x=vs}window.addEventListener("resize",Wm);Wm();for(let n=0;n<vS;n++)dn.push(PS(n));var $c=0;function Xm(n){requestAnimationFrame(Xm);let e=n/1e3,t=$c&&!re.paused?Math.min(.05,e-$c):0;$c=e;for(let l of Lm)l.material.opacity=.16+.1*Math.sin(e*.7+l.userData.phase);let i=Sh.attributes.position;for(let l=0;l<bh;l++){let c=i.getY(l)-t*.08;c<-5&&(c=5),i.setY(l,c),i.setX(l,i.getX(l)+Math.sin(e*.5+l)*t*.03)}i.needsUpdate=!0;for(let l of dn){l.phase+=t*(4+l.speed*3);let c=Th(l.z)+1.4;l.hold?(l.root.position.x+=(l.hold.x+Math.sin(e*.35)*.08-l.root.position.x)*Math.min(1,t*2),l.root.position.z+=(l.hold.z-l.root.position.z)*Math.min(1,t*2),l.y=l.hold.y):l.root.position.x+=l.dir*l.speed*t,l.root.position.y=l.y+Math.sin(l.phase*.25)*.12,l.root.rotation.y=(l.dir>0?Math.PI/2:-Math.PI/2)+Math.sin(l.phase)*.06,l.tail&&(l.tail.rotation.y=Math.sin(l.phase)*.45);for(let d of l.pects)d.rotation.x=Math.sin(l.phase*.8)*.15;for(let d of l.lice)d.on&&(d.pop<1&&(d.pop=Math.min(1,d.pop+t*3),d.node.scale.setScalar(Math.max(.05,Vm(d.pop)))),d.mesh.rotation.z=d.baseZ+Math.sin(e*7+d.seed)*.28);l.scorch>0&&(l.scorch=Math.max(0,l.scorch-t*1.5),l.model.position.x=Math.sin(e*60)*.03*l.scorch),!l.hold&&l.dir*l.root.position.x>c&&(l.dir*=-1,ed(l,!1))}let s=re.robotTargetY-qt.position.y,r=kt.clamp(s*7,-Sm,Sm);yo+=(r-yo)*Math.min(1,t*9),qt.position.y+=kt.clamp(yo*t,-Math.abs(s),Math.abs(s)),qt.rotation.z=kt.clamp(yo*.05,-.12,.12)+Math.sin(e*.9)*.015,qt.position.x=vs+Math.sin(e*1.3)*.02,Mh.position.y=qt.position.y,Math.abs(yo)>.4&&Math.random()<t*14&&Em(Zt.set(qt.position.x,qt.position.y+.7,qt.position.z),.05),Math.random()<t*.8&&Em(Zt.set((Math.random()-.5)*6,bs,-1-Math.random()*2),.04);let a=1-Math.exp(-t*Tn.ease);if(Tn.pos.lerp(Tn.tPos,a),Tn.look.lerp(Tn.tLook,a),Tn.shake=Math.max(0,Tn.shake-t*.6),Vt.position.copy(Tn.pos),Tn.shake>0&&Vt.position.add(Zt.set(Math.sin(e*71)*Tn.shake,Math.sin(e*53)*Tn.shake,0)),Vt.lookAt(Tn.look),Vt.updateMatrixWorld(),_h.position.copy(Vt.position),re.running&&re.mode==="therapy")BS(t);else if(re.running){re.elapsed+=t;let l=1+Math.floor(re.elapsed/25);if(l!==re.wave&&(re.wave=l,wh(`Wave ${l}`,"The lice are breeding faster"),Zr(300,900,.3,"triangle",.06),Ys()),re.spawnTimer-=t,re.spawnTimer<=0&&(re.spawnTimer=US()*(.7+Math.random()*.6),nd(),Ys()),re.pending){let c=re.pending,d=c.louse?c.louse.mesh.getWorldPosition(Zt).y:c.local?c.fish.root.localToWorld(Zt.copy(c.local)).y:c.point.y;re.robotTargetY=kt.clamp(d,bs,Jr),Math.abs(qt.position.y-d)<Am*.35&&(re.pending=null,c.louse&&(!c.louse.on||c.louse.side!==Ss(c.fish))?(qr("It got away",c.fish.root.position,"#ffd38f",16),re.combo=0):Rh(c))}td()/dn.length>=ph&&Ah(`The pen passed ${ph.toFixed(1)} lice per fish. In Norway the legal limit is far lower \u2014 0.5 adult female lice per fish.`)}if(re.beamT>0){let l=1-re.beamT/.3;_s.scale.x=_s.scale.z=1.8-1.4*l,_o.material.opacity=l<.35?1:0,_o.position.lerpVectors(Um,km,Math.min(1,l/.3)),re.beamT-=t,Xc.opacity=Math.max(0,re.beamT/.3)*.8,yh.opacity=Math.max(0,re.beamT/.3),Eo.material.opacity=Xc.opacity}else Xc.opacity=0,yh.opacity=0,Eo.material.opacity=0,_o.material.opacity=0;for(let l=qc.length-1;l>=0;l--){let c=qc[l];c.life-=t;let d=1-c.life/c.max;c.s.scale.setScalar(c.size*(.15+.85*(1-(1-d)*(1-d)))),c.s.material.opacity=Math.max(0,1-d),c.life<=0&&(Wt.remove(c.s),c.s.material.dispose(),qc.splice(l,1))}for(let l=bo.length-1;l>=0;l--){let c=bo[l];c.life-=t,c.s.position.y+=c.vy*t,c.s.position.x+=Math.sin(e*3+c.seed)*t*.08,c.s.material.opacity=Math.min(.8,c.life),c.life<=0&&(Wt.remove(c.s),c.s.material.dispose(),bo.splice(l,1))}for(let l=Zc.length-1;l>=0;l--){let c=Zc[l];c.life-=t,c.v.y-=t*1.5,c.p.position.addScaledVector(c.v,t),c.p.scale.setScalar(Math.max(.01,c.life*2)),c.life<=0&&(Wt.remove(c.p),Zc.splice(l,1))}for(let l=Jc.length-1;l>=0;l--){let c=Jc[l];c.life-=t,c.v.y-=t*.9,c.o.position.addScaledVector(c.v,t),c.o.rotation.x+=t*6,c.o.scale.multiplyScalar(1-t*.6),c.life<=0&&(Wt.remove(c.o),Jc.splice(l,1))}let o=!!re.pending||re.mode==="therapy"&&re.running&&It.progress>.05&&!It.resting;for(let l=0;l<dh.length;l++)o?dh[l].color.copy(Math.sin(e*30)>0?Mm:RS):dh[l].color.lerpColors(wS,Mm,.35+.65*Math.max(0,Math.sin(e*3.2-l*.9)));TS.material.opacity=Math.max(re.beamT/.3,re.mode==="therapy"&&!It.resting?It.progress*.8:0),VS(e),$r.render(Wt,Vt)}requestAnimationFrame(Xm);Ys();var Xn={startRound:sd,stopRound:zm,therapy:It,therapyFire:HS,tone:Zr,buzz:jc,banner:wh,demo:Gm,get score(){return re.score},get running(){return re.running}};window.__penPatrol={beam:_s,robot:qt,state:re,therapy:It,fishes:dn,spawnLouse:nd,startRound:sd,screenOf:qs,onTap:Om,liceTotal:td};var ai=Object.freeze({knee:{label:"Seated knee extension",view:"Side view",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Extend within approved range",back:"Return to start"},slide:{label:"Heel slide",view:"Side view of bed",joints:[23,25,27],jointNames:["Hip","Knee","Ankle"],out:"Slide within approved range",back:"Slide back to start"},march:{label:"Seated hip flexion",view:"Side view",joints:[11,23,25],jointNames:["Shoulder","Hip","Knee"],out:"Move within approved range",back:"Return to start"},ankle:{label:"Ankle movement",view:"Side view of lower leg and foot",joints:[25,27,31],jointNames:["Knee","Ankle","Foot"],out:"Move ankle within approved range",back:"Return to start"}}),Jt=Object.freeze({maxReps:30,maxHoldMs:1e4,maxGapMs:500,confirmMs:240,minDelta:6,margin:.025,minVisibility:.65,maxSamples:12,minSamples:6,maxSpread:7}),Qn=Number.isFinite,qm=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function Ch(n){return!!n&&Qn(n.x)&&Qn(n.y)&&Qn(n.visibility)&&n.visibility>=Jt.minVisibility&&n.x>Jt.margin&&n.x<1-Jt.margin&&n.y>Jt.margin&&n.y<1-Jt.margin}function Ph(n,e){let t=ai[n];return!t||e!=="left"&&e!=="right"?[]:t.joints.map(i=>i+(e==="right"?1:0))}function WS(n,e,t,i,s){if(!n||!e||!t||!Qn(i)||!Qn(s)||i<=0||s<=0)return null;let r=(n.x-e.x)*i,a=(n.y-e.y)*s,o=(t.x-e.x)*i,l=(t.y-e.y)*s,c=Math.hypot(r,a),d=Math.hypot(o,l);return c<4||d<4?null:Math.acos(qm((r*o+a*l)/(c*d),-1,1))*180/Math.PI}function Ym(n,e,t,i,s){let r=Ph(e,t);if(r.length!==3||!Array.isArray(n)||n.length<33)return{valid:!1,reason:"joints",ids:r,visible:r.map(()=>!1)};let a=r.map(u=>n[u]),o=a.map(Ch);if(!o.every(Boolean))return{valid:!1,reason:"joints",ids:r,visible:o};let l=Math.max(...a.map(u=>u.x))-Math.min(...a.map(u=>u.x)),c=Math.max(...a.map(u=>u.y))-Math.min(...a.map(u=>u.y));if(Math.hypot(l,c)<.105)return{valid:!1,reason:"small",ids:r,visible:o};let d=WS(a[0],a[1],a[2],i,s);return{valid:Qn(d),reason:Qn(d)?"":"geometry",value:d??void 0,ids:r,visible:o,anchor:{x:a[0].x,y:a[0].y}}}function Ih(n){if(!Array.isArray(n)||n.length<Jt.minSamples||n.length>Jt.maxSamples||!n.every(Qn))return null;let e=n.slice().sort((i,s)=>i-s),t=e[e.length-1]-e[0];return t>Jt.maxSpread?null:{value:e[Math.floor(e.length/2)],spread:t}}function Zm(n,e){if(!n||!e||![n.value,e.value,n.spread,e.spread].every(Qn))return null;let t=e.value-n.value;return Math.abs(t)<Math.max(Jt.minDelta,n.spread*2.5,e.spread*2.5)?null:{start:n.value,delta:t}}function Lh(n,e,t,i){return!(n in ai)||e!=="left"&&e!=="right"||!Number.isInteger(t)||t<1||t>Jt.maxReps||!Number.isInteger(i)||i<0||i>Jt.maxHoldMs?null:{exercise:n,side:e,reps:t,holdMs:i}}function Jm(n,e){return!n||!e||!Qn(e.start)||!Qn(e.delta)||Math.abs(e.delta)<Jt.minDelta||!Lh(n.exercise,n.side,n.reps,n.holdMs)?null:{phase:"START",count:0,limit:n.reps,holdMs:n.holdMs,start:e.start,delta:e.delta,since:null,last:null,progress:0,reason:""}}function Ki(n,e){return{...n,phase:"START",since:null,last:null,progress:0,reason:e}}function $m(n,e,t,i=!0){if(!n||n.phase==="DONE")return{state:n,event:"none"};if(!i||!Qn(e)||!Qn(t))return{state:Ki(n,"tracking"),event:"lost"};if(n.last!==null&&(t<=n.last||t-n.last>Jt.maxGapMs))return{state:{...Ki(n,"gap"),last:t},event:"lost"};let s=(e-n.start)/n.delta,r={...n,last:t,progress:qm(s),reason:""},a="none";if(s>1.28||s<-.35)return{state:{...Ki(r,"range"),last:t},event:"reset"};let o=s>=-.22&&s<=.22,l=s>=.84&&s<=1.18,c=(d,u)=>d?(r.since===null&&(r.since=t),t-r.since>=u):(r.since=null,!1);if(r.phase==="START")c(o,Jt.confirmMs)&&(r.phase="OUT",r.since=null,a="ready");else if(r.phase==="OUT")c(l,Jt.confirmMs)&&(r.phase=r.holdMs>0?"HOLD":"RETURN",r.since=r.holdMs>0?t:null,a="endpoint");else if(r.phase==="HOLD"){if(!l)return{state:{...Ki(r,"hold-interrupted"),last:t},event:"hold-interrupted"};c(!0,r.holdMs)&&(r.phase="RETURN",r.since=null,a="return")}else if(r.phase==="RETURN")c(o,Jt.confirmMs)&&(r.count++,r.since=null,r.phase=r.count>=r.limit?"DONE":"OUT",a=r.phase==="DONE"?"complete":"rep");else return{state:Ki(r,"state"),event:"reset"};return{state:r,event:a}}var qS="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21",YS="https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",Dh=new URLSearchParams(location.search),Js=Dh.get("sim")==="1",wo=null,Zs=null;function rd(n,e,t){let i=0;return Promise.race([n,new Promise((s,r)=>{i=window.setTimeout(()=>r(new Error(t)),e)})]).finally(()=>clearTimeout(i))}var ZS=new Function("u","return import(u)");function JS(){if(wo)return Promise.resolve(wo);if(Zs)return Zs;let n=Dh.get("mpbase")||qS;return Zs=(async()=>{let t=await ZS(n+"/vision_bundle.mjs");if(!t.FilesetResolver||!t.PoseLandmarker)throw new Error("Pose SDK unavailable");let i=await t.FilesetResolver.forVisionTasks(n+"/wasm"),s=r=>({baseOptions:{modelAssetPath:Dh.get("mpmodel")||YS,delegate:r},runningMode:"VIDEO",numPoses:1,minPoseDetectionConfidence:.6,minPosePresenceConfidence:.6,minTrackingConfidence:.6,outputSegmentationMasks:!1});try{return await t.PoseLandmarker.createFromOptions(i,s("GPU"))}catch{return await t.PoseLandmarker.createFromOptions(i,s("CPU"))}})().then(t=>(wo=t,Zs=null,t),t=>{throw Zs=null,t}),Zs.catch(()=>{}),Zs}function Km(n){return{video:n,stream:null,mirror:!0,generation:0}}function Nh(n){n.generation++;let e=n.stream;if(n.stream=null,e)for(let t of e.getTracks())try{t.stop()}catch{}n.video.srcObject=null}async function Qm(n,e,t){Nh(n);let i=n.generation;if(Js){n.mirror=!1,await rd($S(),1e3,"sim");return}if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw new Error("Open the game over HTTPS in Chrome or Safari to use the camera.");let s;try{let a=navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:e},width:{ideal:640},height:{ideal:480},frameRate:{ideal:20,max:24}}});a.then(o=>{i!==n.generation&&o.getTracks().forEach(l=>l.stop())},()=>{}),s=await rd(a,3e4,"Camera permission timed out.")}catch(a){throw new Error(a?.name==="NotAllowedError"?"Camera permission denied. Allow it in the browser settings, then retry.":a?.name==="NotFoundError"?"No camera found on this device.":String(a?.message||"The camera could not start."))}if(i!==n.generation){s.getTracks().forEach(a=>a.stop());return}n.stream=s;let r=s.getVideoTracks()[0];if(!r)throw new Error("No video track was returned.");n.mirror=(r.getSettings?.().facingMode||e)!=="environment",n.video.classList.toggle("mirror",n.mirror),n.video.muted=!0,n.video.srcObject=s,r.addEventListener("ended",()=>{i===n.generation&&t()}),await rd(n.video.play(),7e3,"The camera preview could not start."),await rd(JS(),45e3,"Body tracking did not load. Check the connection and retry, or play by touch.")}var Xt={pose:"start",exercise:"knee",side:"left",t0:performance.now()};async function $S(){}var jS={knee:[95,160],slide:[170,105],march:[95,65],ankle:[95,125]};function KS(n){let e=Array.from({length:33},()=>({x:.5,y:.5,visibility:.2})),[t,i,s]=Ph(Xt.exercise,Xt.side),[r,a]=jS[Xt.exercise],o=0;if(Xt.pose==="end")o=1;else if(Xt.pose==="cycle"){let g=(n-Xt.t0)/1e3%5.2,_=m=>m*m*(3-2*m);o=g<1.2?0:g<2?_((g-1.2)/.8):g<3.6?1:g<4.4?1-_((g-3.6)/.8):0}let l=r+(a-r)*o+(Math.random()-.5)*.8,c={x:.5,y:.52},d=-150*Math.PI/180,u={x:c.x+Math.cos(d)*.2*.75,y:c.y+Math.sin(d)*.2},h=d+l*Math.PI/180,f={x:c.x+Math.cos(h)*.22*.75,y:c.y+Math.sin(h)*.22};for(let[g,_]of[[t,u],[i,c],[s,f]])e[g]={x:_.x,y:_.y,visibility:.99};return e}var jm=-1;function e0(n,e){if(Js)return{landmarks:KS(e),w:640,h:480};let t=n.video;return!n.stream||!wo||t.readyState<2||t.currentTime===jm?null:(jm=t.currentTime,{landmarks:wo.detectForVideo(t,e)?.landmarks?.[0]||null,w:t.videoWidth||640,h:t.videoHeight||480})}var QS=[[11,12],[11,23],[12,24],[23,24],[11,13],[13,15],[12,14],[14,16],[23,25],[25,27],[24,26],[26,28],[27,31],[28,32]];function t0(n,e,t,i,s,r,a){if(n.clearRect(0,0,e,t),!i)return;let o=c=>(r?1-c.x:c.x)*e,l=(c,d,u)=>{!a(i[c])||!a(i[d])||(n.strokeStyle=u?"#5dff8c":"rgba(210,240,230,.45)",n.lineWidth=u?Math.max(4,e/100):Math.max(2,e/220),n.lineCap="round",n.beginPath(),n.moveTo(o(i[c]),i[c].y*t),n.lineTo(o(i[d]),i[d].y*t),n.stroke())};for(let[c,d]of QS)l(c,d,!1);for(let c=1;c<s.length;c++)l(s[c-1],s[c],!0);for(let c of s){let d=i[c];a(d)&&(n.fillStyle="#eafff0",n.beginPath(),n.arc(o(d),d.y*t,Math.max(4,e/115),0,Math.PI*2),n.fill())}}var Uh=n=>n*Math.PI/180,jr=(n,e,t)=>({x:n.x+Math.cos(Uh(e))*t,y:n.y+Math.sin(Uh(e))*t}),ad=(n,e,t)=>n+(e-n)*t;function Fh(n,e){if(n==="slide"){let m={x:44,y:56},p=ad(175,100,e),v=Math.sqrt(1301-1300*Math.cos(Uh(p))),E=Math.acos(Math.min(1,(676+v*v-625)/(52*v))),S={x:m.x+Math.cos(-E)*26,y:m.y+Math.sin(-E)*26},R={x:m.x+v,y:m.y},T={x:m.x-30,y:m.y};return{pts:{head:{x:T.x-9,y:T.y-2},sh:T,hip:m,knee:S,ankle:R,toe:jr(R,-80,9)},tracked:["hip","knee","ankle"],bed:!0}}let r={x:40,y:44},a=jr(r,-95,27),o=jr(a,-95,9),l=0,c=90,d=0;n==="knee"&&(c=ad(90,165,e)),n==="march"&&(l=ad(0,-28,e)),n==="ankle"&&(d=ad(0,-28,e));let u=jr(r,l,26),h=l+180-c,f=jr(u,h,25),g=jr(f,h-90+d,9);return{pts:{head:o,sh:a,hip:r,knee:u,ankle:f,toe:g},tracked:n==="march"?["sh","hip","knee"]:n==="ankle"?["knee","ankle","toe"]:["hip","knee","ankle"]}}var eM=[["sh","hip"],["hip","knee"],["knee","ankle"],["ankle","toe"]];function od(n,e,t,i,s,r,a,o={}){let l=Math.min(i/100,s/75),c=e+(i-100*l)/2,d=t+(s-75*l)/2,u=T=>c+T.x*l,h=T=>d+T.y*l,f=Math.max(1.5,2.6*l);n.save(),n.lineCap="round",n.lineJoin="round";let g=Fh(r,a);n.strokeStyle="rgba(200,235,235,.28)",n.lineWidth=f,n.beginPath(),g.bed?(n.moveTo(c+4*l,d+60*l),n.lineTo(c+96*l,d+60*l)):(n.moveTo(c+22*l,d+49*l),n.lineTo(c+52*l,d+49*l),n.moveTo(c+24*l,d+49*l),n.lineTo(c+24*l,d+18*l),n.moveTo(c+26*l,d+49*l),n.lineTo(c+26*l,d+72*l),n.moveTo(c+50*l,d+49*l),n.lineTo(c+50*l,d+72*l)),n.stroke();let _=(T,y,M,D)=>{for(let[A,L]of eM){let U=T.tracked.includes(A)&&T.tracked.includes(L);n.strokeStyle=U&&D?D:y,n.lineWidth=M,n.beginPath(),n.moveTo(u(T.pts[A]),h(T.pts[A])),n.lineTo(u(T.pts[L]),h(T.pts[L])),n.stroke()}};o.ghosts!==!1&&(n.setLineDash([3*l,3*l]),_(Fh(r,0),"rgba(234,252,255,.22)",f*.7),_(Fh(r,1),"rgba(93,255,140,.35)",f*.7),n.setLineDash([])),n.fillStyle="#eafcff",n.beginPath(),n.arc(u(g.pts.head),h(g.pts.head),6*l,0,Math.PI*2),n.fill(),n.strokeStyle="#eafcff",n.lineWidth=f*1.3,n.beginPath(),n.moveTo(u(g.pts.head),h(g.pts.head)),n.lineTo(u(g.pts.sh),h(g.pts.sh)),n.stroke(),_(g,"#eafcff",f*1.3,o.color||"#5dff8c");let[m,p,v]=g.tracked.map(T=>g.pts[T]),E=Math.atan2(m.y-p.y,m.x-p.x),R=Math.atan2(v.y-p.y,v.x-p.x)-E;for(;R>Math.PI;)R-=2*Math.PI;for(;R<-Math.PI;)R+=2*Math.PI;n.strokeStyle="rgba(93,255,140,.75)",n.lineWidth=f*.8,n.beginPath(),n.arc(u(p),h(p),9*l,E,E+R,R<0),n.stroke(),n.fillStyle="#ffffff";for(let T of[m,p,v])n.beginPath(),n.arc(u(T),h(T),2.6*l,0,Math.PI*2),n.fill();n.restore()}function Ro(n,e=1){let s=Math.max(.5,e),r=.9,a=1.1+.9+s+r,o=Math.floor(n/a),l=n-o*a,c=d=>d*d*(3-2*d);return l<1.1?{k:0,phase:"START",cycle:o,len:a}:l<1.1+.9?{k:c((l-1.1)/.9),phase:"OUT",cycle:o,len:a}:l<1.1+.9+s?{k:1,phase:"HOLD",cycle:o,len:a}:{k:1-c((l-1.1-.9-s)/r),phase:"RETURN",cycle:o,len:a}}function n0(n,e,t,i,s,r){n.save(),n.strokeStyle="rgba(255,255,255,.18)",n.lineWidth=i*.22,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.stroke(),n.strokeStyle=r?"#b8ffcf":"#5dff8c",n.beginPath(),n.arc(e,t,i,-Math.PI/2,-Math.PI/2+Math.max(.001,s)*Math.PI*2),n.stroke(),n.restore()}var ki=document.createElement("canvas");ki.className="coachcv";ki.setAttribute("aria-hidden","true");var Ms=null;function tM(){return Ms||(Ms=new Vr({canvas:ki,antialias:!0,alpha:!1,powerPreference:"high-performance"}),Ms.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Ms.toneMapping=ms,Ms.toneMappingExposure=1,Ms.outputColorSpace=zt,Ms)}var un=new Fs,u0=new Be("#1b5566");un.background=u0;un.fog=new Ra(u0,6,22);var Es=new pn(38,1,.05,60);un.add(new ps(13496306,2438202,1.6));var h0=new Li(16773596,2.4);h0.position.set(2.5,5,3);un.add(h0);var f0=new Li(9430783,1.2);f0.position.set(-3,2.5,-3);un.add(f0);function nM(){let n=document.createElement("canvas");n.width=256,n.height=256;let e=n.getContext("2d");for(let i=0;i<8;i++){let s=92+i*37%23;e.fillStyle=`rgb(${s+20},${s},${s-22})`,e.fillRect(0,i*32,256,30),e.fillStyle="rgba(40,28,18,.55)",e.fillRect(0,i*32+30,256,2);for(let r=0;r<40;r++)e.fillStyle=`rgba(60,40,25,${.05+Math.random()*.08})`,e.fillRect(Math.random()*256,i*32+Math.random()*30,20+Math.random()*60,1)}let t=new Fn(n);return t.wrapS=t.wrapT=Zn,t.repeat.set(2,2),t.colorSpace=zt,t}var p0=new Ee(new ln(4.2,.12,4.2),new Xe({map:nM(),roughness:.9}));p0.position.y=-.06;un.add(p0);var pd=new Ee(new ks(30,48),new Xe({color:870999,roughness:.25,metalness:.1}));pd.rotation.x=-Math.PI/2;pd.position.y=-.35;un.add(pd);var Bh=new Ee(new ds(4.5,.12,8,48),new Xe({color:2830390,roughness:.6}));Bh.rotation.x=Math.PI/2;Bh.position.set(-1.5,-.25,-9);un.add(Bh);for(let n=0;n<12;n++){let e=n/12*Math.PI*2,t=new Ee(new ot(.04,.04,.9,6),new Xe({color:3817800}));t.position.set(-1.5+Math.cos(e)*4.5,.15,-9+Math.sin(e)*4.5),un.add(t)}for(let[n,e,t,i]of[[-9,-18,7,6],[-2,-21,9,7],[7,-19,6.5,6],[13,-15,5,5]]){let s=new Ee(new Lr(i,t,7),new Xe({color:1456706,roughness:1,flatShading:!0}));s.position.set(n,t/2-.4,e),un.add(s)}var dd=new Xe({color:9071178,roughness:.7}),Po=new Ye;{let n=new Ee(new ln(.46,.05,.44),dd);n.position.set(0,.45,-.02),Po.add(n);let e=new Ee(new ln(.46,.5,.04),dd);e.position.set(0,.72,-.24),Po.add(e);for(let[t,i]of[[-.2,-.22],[.2,-.22],[-.2,.18],[.2,.18]]){let s=new Ee(new ln(.04,.45,.04),dd);s.position.set(t,.225,i),Po.add(s)}}un.add(Po);var ud=new Ye;{let n=new Ee(new ln(.62,.1,1.9),new Xe({color:4157299,roughness:.8}));n.position.set(0,.45,.15),ud.add(n);for(let e of[-.7,1]){let t=new Ee(new ln(.5,.4,.06),dd);t.position.set(0,.2,e),ud.add(t)}}un.add(ud);var Lo=new Xe({color:14274500,roughness:.65}),md=new Xe({color:3042168,roughness:.8}),Kr=new Xe({color:3227722,roughness:.85}),Hh=new Xe({color:1909544,roughness:.6}),zh=n=>{let e=n.clone();return e.emissive=new Be(2948980),e.emissiveIntensity=.55,e},ld=zh(Kr),UT=zh(md),iM=zh(Hh);function hd(n,e,t){let i=new Ee(new cs(e,Math.max(.01,n-2*e),6,14),t);return i.position.y=-n/2,i}var i0=.43,s0=.42;function r0(n){let e=new Ye;e.position.set(n,-.02,.02);let t=hd(i0,.078,Kr);e.add(t);let i=new Ye;i.position.y=-i0,e.add(i);let s=hd(s0,.06,Kr);i.add(s);let r=new Ye;r.position.y=-s0,i.add(r);let a=new Ee(new ln(.1,.07,.24),Hh);return a.position.set(0,-.03,.07),r.add(a),{hip:e,knee:i,ankle:r,thigh:t,shin:s,foot:a}}var Ts=new Ye,Ks=new Ye;Ts.add(Ks);var gd=new Ee(new cs(.15,.3,6,16),md);gd.scale.set(1,1,.72);gd.position.y=.28;Ks.add(gd);var m0=new Ee(new At(.105,20,14),Lo);m0.position.y=.7;Ks.add(m0);var g0=new Ee(new ot(.045,.05,.08,10),Lo);g0.position.y=.6;Ks.add(g0);var y0=new Ee(new At(.15,16,12),Kr);y0.scale.set(1.08,.62,.78);Ts.add(y0);var Qs={left:r0(.1),right:r0(-.1)};Ts.add(Qs.left.hip,Qs.right.hip);function a0(n){let e=new Ye;e.position.set(n,.5,0),e.add(hd(.28,.048,md));let t=new Ye;t.position.y=-.28,e.add(t),t.add(hd(.25,.04,Lo));let i=new Ee(new At(.045,10,8),Lo);return i.position.y=-.26,t.add(i),Ks.add(e),{sh:e,el:t}}var $s={left:a0(.2),right:a0(-.2)};un.add(Ts);var Un=new Ye;{let n=new Ee(new ln(.075,.155,.009),new Xe({color:1382427,roughness:.4}));Un.add(n);let e=new Ee(new Pi(.066,.142),new on({color:4652922}));e.position.z=.0051,Un.add(e)}Un.scale.setScalar(1.35);un.add(Un);var fd=new Ye;for(let n of[0,2.1,4.2]){let e=new Ee(new ot(.01,.01,.8,6),new Xe({color:546}));e.position.set(Math.cos(n)*.12,.38,Math.sin(n)*.12),e.rotation.set(Math.sin(n)*.3,0,-Math.cos(n)*.3),fd.add(e)}un.add(fd);var Io=new Ee(new At(.05,12,8),Lo);Io.scale.set(1,1.3,.7);un.add(Io);var Ao=new Ee(new Lr(.42,1,24,1,!0),new on({color:10354619,transparent:!0,opacity:.08,side:Gn,depthWrite:!1}));un.add(Ao);var kh=kt.degToRad,cd=kt.lerp,o0={march:28,slide:75};function l0(n,e,t){if(n==="slide"){let i=t!==null?2*t:cd(4,4+o0.slide,e);return{hip:i/2,knee:i,ankle:0}}if(n==="march"){let i=90+(t!==null?t:cd(0,o0.march,e));return{hip:i,knee:i,ankle:0}}return n==="knee"?{hip:90,knee:cd(90,18,e),ankle:0}:{hip:90,knee:90,ankle:cd(0,24,e)}}function c0(n,e){n.hip.rotation.x=-kh(e.hip),n.knee.rotation.x=kh(e.knee),n.ankle.rotation.x=-kh(e.ankle)}var lt={exercise:"knee",side:"left",highlight:!0,holdS:1,place:null,mode:"demo",pose:0,live:null,t0:performance.now(),phase:"START",cycle:0,orbit:0},js=null,Co=0,x0=[];function ws(){return lt.exercise==="slide"}function v0(){let n=ws();if(Po.visible=!n,ud.visible=n,n){Ts.position.set(0,.62,-.55),Ts.rotation.set(-Math.PI/2,0,0),Ks.rotation.set(0,0,0);for(let s of Object.values($s))s.sh.rotation.set(0,0,0),s.el.rotation.set(0,0,0);$s.left.sh.rotation.z=.12,$s.right.sh.rotation.z=-.12}else Ts.position.set(0,.56,0),Ts.rotation.set(0,0,0),Ks.rotation.set(-.06,0,0),$s.left.sh.rotation.set(-.25,0,.12),$s.right.sh.rotation.set(-.25,0,-.12),$s.left.el.rotation.set(-.9,0,0),$s.right.el.rotation.set(-.9,0,0);let e=Qs[lt.side],t=Qs[lt.side==="left"?"right":"left"],i=lt.highlight;for(let s of[e,t])s.thigh.material=Kr,s.shin.material=Kr,s.foot.material=Hh;gd.material=md,i&&((lt.exercise==="knee"||lt.exercise==="slide")&&(e.thigh.material=ld,e.shin.material=ld),lt.exercise==="march"&&(e.thigh.material=ld),lt.exercise==="ankle"&&(e.shin.material=ld,e.foot.material=iM))}var Oh=new P,d0=new Nn;function sM(n){let e=lt.place,t=lt.side==="left"?1:-1;if(Un.visible=!!e,fd.visible=e==="prop",Io.visible=e==="help"||e==="leg",Ao.visible=e==="prop"||e==="help",!e)return;if(e==="leg"){let r=Qs[lt.side].hip;r.updateMatrixWorld(!0),Un.position.copy(Oh.set(0,-.24,.09).applyMatrix4(r.matrixWorld)),r.getWorldQuaternion(d0),Un.quaternion.copy(d0).multiply(new Nn().setFromEuler(new yi(0,0,0))),Io.position.copy(Oh.set(-.1*t,-.26,.05).applyMatrix4(r.matrixWorld));return}let i=new P(0,ws()?.6:.55,ws()?.25:.15);e==="prop"?(fd.position.set(t*2,0,ws()?.4:.6),Un.position.set(t*2,.86,ws()?.4:.6)):(Un.position.set(t*1.55+Math.sin(n*.7)*.01,1.05+Math.sin(n*1.1)*.01,.9),Io.position.copy(Un.position).add(Oh.set(0,-.07,-.02))),Un.lookAt(i),Un.rotateY(Math.PI);let s=Un.position.distanceTo(i);Ao.scale.set(1,s,1),Ao.position.copy(Un.position).lerp(i,.5),Ao.quaternion.setFromUnitVectors(new P(0,-1,0),i.clone().sub(Un.position).normalize())}function rM(n){let e=lt.side==="left"?1:-1,t=ki.clientWidth||1,i=ki.clientHeight||1;Es.aspect=t/i;let s=lt.place==="prop"||lt.place==="help",r=t<i,a=(s?4.4:ws()?3:2.5)*(r?1.25:1);lt.orbit=Math.sin(n*.18)*.12;let o=.95+lt.orbit,l=new P(s?e*.7:0,ws()?.6:.5,ws()?.2:.25);Es.position.set(l.x+e*Math.sin(o)*a,l.y+.55,l.z+Math.cos(o)*a),Es.lookAt(l),Es.fov=r?46:t>i*1.6?44:36,!r&&t>i*1.6&&js?.id==="obView"?Es.setViewOffset(t,i,t*.24,0,t,i):Es.clearViewOffset(),Es.updateProjectionMatrix()}function _0(n){if(Co=requestAnimationFrame(_0),!js||!js.isConnected||js.offsetParent===null)return;let e=tM(),t=js.clientWidth,i=js.clientHeight;(ki.width!==Math.round(t*e.getPixelRatio())||ki.height!==Math.round(i*e.getPixelRatio()))&&e.setSize(t,i,!1);let s=n/1e3,r=0;if(lt.mode==="demo"){let o=Ro((n-lt.t0)/1e3,lt.holdS);if(r=o.k,o.phase!==lt.phase||o.cycle!==lt.cycle){lt.phase=o.phase,lt.cycle=o.cycle;for(let l of x0)l(o.phase,o.cycle)}}else lt.mode==="pose"&&(r=lt.pose);let a=lt.side==="left"?"right":"left";c0(Qs[lt.side],l0(lt.exercise,r,lt.mode==="live"?lt.live??0:null)),c0(Qs[a],l0(lt.exercise,0,null)),sM(s),rM(s),pd.position.y=-.35+Math.sin(s*.8)*.015,e.render(un,Es)}var hn={mount(n){if(js=n,!n){cancelAnimationFrame(Co),Co=0,ki.remove();return}ki.parentElement!==n&&n.appendChild(ki),Co||(Co=requestAnimationFrame(_0))},set(n){let e=n.exercise&&n.exercise!==lt.exercise||n.mode&&n.mode!==lt.mode||n.holdS!==void 0&&n.holdS!==lt.holdS;Object.assign(lt,n),e&&(lt.t0=performance.now(),lt.cycle=0,lt.phase="START"),v0()},restart(){lt.t0=performance.now(),lt.cycle=0},onPhase(n){x0.push(n)},get phase(){return lt.phase},get cycle(){return lt.cycle}};v0();window.__coach={st:lt,api:hn};var aM=new URLSearchParams(location.search),M0=aM.get("sim")==="1",b0=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},E0=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],oM=(n,e)=>Math.acos(Math.max(-1,Math.min(1,E0(n,e))))*180/Math.PI,wt={g:null,t:-1,on:!1,denied:!1,ref:null,end:null},S0=!1;function lM(n){let e=n.accelerationIncludingGravity;if(!e||e.x==null||e.y==null||e.z==null)return;let t=b0([e.x,e.y,e.z]);wt.g=wt.g?b0(wt.g.map((i,s)=>i+(t[s]-i)*.25)):t,wt.t=performance.now()}async function T0(){if(M0)return wt.on=!0,!0;if(wt.on)return!0;try{let n=window.DeviceMotionEvent;if(!n)throw new Error("none");if(typeof n.requestPermission=="function"&&await n.requestPermission()==="denied")throw new Error("denied")}catch{return wt.denied=!0,!1}return S0||(addEventListener("devicemotion",lM),S0=!0),wt.on=!0,!0}function Gh(){wt.ref=null,wt.end=null}var cM={march:20,slide:30,knee:0,ankle:0};function dM(n){let e=0;if(Xt.pose==="end")e=1;else if(Xt.pose==="cycle"){let i=(n-Xt.t0)/1e3%5.2,s=r=>r*r*(3-2*r);e=i<1.2?0:i<2?s((i-1.2)/.8):i<3.6?1:i<4.4?1-s((i-3.6)/.8):0}let t=((cM[Xt.exercise]||20)*e+(Math.random()-.5)*.4)*Math.PI/180;return[0,Math.sin(t),Math.cos(t)]}function w0(n){M0&&(wt.g=dM(n),wt.t=n);let e=wt.g;if(!wt.on||!e||n-wt.t>500)return{valid:!1,deg:0,reason:"sensor"};wt.ref||(wt.ref=e.slice());let t=oM(e,wt.ref);if(wt.end){let i=wt.end.map((s,r)=>s-wt.ref[r]);E0(e.map((s,r)=>s-wt.ref[r]),i)<0&&(t=-t)}return{valid:!0,deg:t,reason:""}}function Vh(n){wt.g&&(n==="start"?(wt.ref=wt.g.slice(),wt.end=null):wt.end=wt.g.slice())}var R0=["march","slide"];var uM=115,hM=1800*1e3,fM=300*1e3,We=n=>document.getElementById(n),er=new URLSearchParams(location.search),L0=We("video"),tr=We("poseCv"),D0=tr.getContext("2d"),Qi=Km(L0),it={screen:"none",calStage:"start",voice:!1,preserve:0,notice:""},ee={config:null,start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,lastInfer:-1,started:0,lastActivity:0,lastSpeech:-1e9,background:null,bgCheckAt:0,anchor:null,modelReady:!1},Do=0;function Ze(n,e){let t=We(n);t.textContent!==e&&(t.textContent=e)}function wn(n,e=!1){if(!(!e&&!it.voice)&&!(!e&&performance.now()-ee.lastSpeech<2500))try{let t=window.speechSynthesis;if(!t||!window.SpeechSynthesisUtterance)return;if(e)t.cancel();else if(t.speaking)return;let i=new SpeechSynthesisUtterance(n);i.lang="en-US",i.rate=.86,i.volume=.8,t.speak(i),ee.lastSpeech=performance.now()}catch{}}function bd(){try{window.speechSynthesis?.cancel()}catch{}}var N0=["start","ob","cal","over"];function ea(n){it.screen=n;let e=n==="ob"?"ob":n==="cal"?"cal":n==="done"?"over":"";for(let s of N0)We(s).classList.toggle("hidden",s!==e);We("tbar").classList.toggle("hidden",n!=="play"),We("dock").classList.toggle("hidden",n!=="play"||Js||yn()),hn.mount(n==="ob"?We("obView"):n==="cal"?We("calCoach"):null);let t=We("camStage"),i=We(n==="play"?"dock":"calStageHome");t.parentElement!==i&&i.appendChild(t)}var _d=null;async function qh(){try{!_d&&navigator.wakeLock?.request&&!document.hidden&&(_d=await navigator.wakeLock.request("screen"))}catch{}}function es(){Nh(Qi),cancelAnimationFrame(Do),Do=0,ee.modelReady=!1,ee.lastInfer=-1,D0.clearRect(0,0,tr.width,tr.height),_d?.release().catch(()=>{}),_d=null}var Wh=["move","side","dose","place"],yd=["knee","march","slide","ankle"],A0={knee:"Sitting. Straighten the knee, hold if prescribed, lower it.",march:"Sitting. Lift the thigh off the chair, hold if prescribed, lower it.",slide:"Lying on your back. Slide the heel in, then back out.",ankle:"Sitting. Lift the toes, hold if prescribed, lower them."},pM={knee:["Rest","Straighten the knee","Hold","Lower it"],march:["Rest","Lift the thigh","Hold","Lower it"],slide:["Rest","Slide the heel in","Hold","Slide it back out"],ankle:["Rest","Lift the toes","Hold","Lower them"]},mM={START:0,OUT:1,HOLD:2,RETURN:3},vd=[{id:"leg",title:"On my leg",text:"Hold it flat on your thigh. It feels your leg move. No camera."},{id:"prop",title:"Propped up",text:"Lean it up about three big steps away, side-on. The front camera watches."},{id:"help",title:"Someone holds it",text:"A helper points the back camera at you from the side."}],ge={step:"move",exercise:"knee",side:null,reps:0,hold:0,ok:!1,place:null};function yn(){return ge.place==="leg"}function gM(n){return vd.filter(e=>e.id!=="leg"||R0.includes(n))}function F0(){Xn.stopRound(),es(),ea("ob"),Oi(ge.step)}function Oi(n){ge.step=n;for(let t of document.querySelectorAll("#ob [data-step]"))t.hidden=t.dataset.step!==n;[...We("obSteps").children].forEach((t,i)=>t.classList.toggle("on",i<=Wh.indexOf(n)));let e=ai[ge.exercise];if(n==="move")Ze("obTitle","Which movement was prescribed?"),Ze("exName",e.label),Ze("exHow",A0[ge.exercise]),hn.set({exercise:ge.exercise,side:ge.side||"left",holdS:1,place:null,mode:"demo",highlight:!0}),wn(`${e.label}. ${A0[ge.exercise]}`);else if(n==="side"){Ze("obTitle","Which leg?"),hn.set({exercise:ge.exercise,side:ge.side||"left",place:null,mode:"demo"});for(let t of document.querySelectorAll("[data-side]"))t.classList.toggle("sel",t.dataset.side===ge.side);wn("Which leg?")}else if(n==="dose")Ze("obTitle","How many, and how long a hold?"),hn.set({exercise:ge.exercise,side:ge.side,holdS:Math.max(.5,ge.hold),place:null,mode:"demo"}),ta(),wn("Set the repetitions and hold your clinician prescribed.");else{Ze("obTitle","Where will the phone be?");let t=gM(ge.exercise);(!ge.place||!t.some(i=>i.id===ge.place))&&(ge.place=t[0].id),We("places").replaceChildren(...t.map(i=>{let s=document.createElement("button");return s.className="placecard"+(i.id===ge.place?" sel":""),s.dataset.place=i.id,s.setAttribute("aria-pressed",String(i.id===ge.place)),s.innerHTML="<b></b>",s.querySelector("b").textContent=i.title,s.setAttribute("aria-label",`${i.title}. ${i.text}`),s.addEventListener("click",()=>{ge.place=i.id,Oi("place")}),s})),Ze("placeHow",vd.find(i=>i.id===ge.place).text),Ze("placeNote",t.length<vd.length?`${e.label} doesn\u2019t move the thigh, so it needs a camera.`:""),Ze("placeErr",""),hn.set({exercise:ge.exercise,side:ge.side,holdS:Math.max(.5,ge.hold),place:ge.place,mode:"demo"}),wn(vd.find(i=>i.id===ge.place).text)}Sd()}function ta(){Ze("repsVal",ge.reps?String(ge.reps):"\u2013"),Ze("holdVal",ge.hold?`${ge.hold} s`:"None"),We("repsDown").disabled=ge.reps<=1,We("repsUp").disabled=ge.reps>=Jt.maxReps,We("holdDown").disabled=ge.hold<=0,We("holdUp").disabled=ge.hold>=10,We("okCard").classList.toggle("sel",ge.ok),We("okCard").setAttribute("aria-pressed",String(ge.ok));let n=[!ge.reps&&"repetitions",!ge.ok&&"clinician approval"].filter(Boolean);We("doseGo").disabled=n.length>0,Ze("doseErr",n.length?"Still needed: "+n.join(", ")+".":"")}function Sd(){if(it.screen!=="ob")return;let n=mM[hn.phase],e=pM[ge.exercise][n];n===2&&ge.step==="dose"&&(e=ge.hold?`Hold ${ge.hold} s`:"No hold"),ge.step==="dose"&&ge.reps&&(e+=` \xB7 rep ${Math.min(ge.reps,hn.cycle+1)} of ${ge.reps}`),ge.step==="side"&&!ge.side&&(e=(hn.cycle%2?"Right leg":"Left leg")+" \xB7 "+e),Ze("obCue",e)}hn.onPhase((n,e)=>{it.screen==="ob"&&ge.step==="side"&&!ge.side&&hn.set({side:e%2?"right":"left"}),Sd()});function Md(n,e){let t=We(n),i=0,s=0,r=()=>{clearTimeout(i),i=0};t.addEventListener("pointerdown",a=>{a.preventDefault(),e(),s=420;let o=()=>{i=window.setTimeout(()=>{e(),s=Math.max(70,s*.7),o()},s)};o()});for(let a of["pointerup","pointerleave","pointercancel"])t.addEventListener(a,r);t.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),e())})}Md("repsUp",()=>{ge.reps=Math.min(Jt.maxReps,ge.reps+1),ta(),Sd()});Md("repsDown",()=>{ge.reps=Math.max(1,ge.reps-1),ta(),Sd()});Md("holdUp",()=>{ge.hold=Math.min(10,ge.hold+1),hn.set({holdS:Math.max(.5,ge.hold)}),ta()});Md("holdDown",()=>{ge.hold=Math.max(0,ge.hold-1),hn.set({holdS:Math.max(.5,ge.hold)}),ta()});We("okCard").addEventListener("click",()=>{ge.ok=!ge.ok,ta()});function Yh(n){let e=(yd.indexOf(ge.exercise)+n+yd.length)%yd.length;ge.exercise=yd[e],Oi("move")}We("exPrev").addEventListener("click",()=>Yh(-1));We("exNext").addEventListener("click",()=>Yh(1));{let n=0;We("obView").addEventListener("pointerdown",e=>{n=e.clientX}),We("obView").addEventListener("pointerup",e=>{ge.step==="move"&&Math.abs(e.clientX-n)>50&&Yh(e.clientX<n?1:-1)})}We("moveGo").addEventListener("click",()=>Oi("side"));for(let n of document.querySelectorAll("[data-side]"))n.addEventListener("click",()=>{ge.side=n.dataset.side,hn.set({side:ge.side});for(let e of document.querySelectorAll("[data-side]"))e.classList.toggle("sel",e===n);setTimeout(()=>{ge.step==="side"&&Oi("dose")},350)});We("doseGo").addEventListener("click",()=>{We("doseGo").disabled||Oi("place")});We("obBack").addEventListener("click",()=>{let n=Wh.indexOf(ge.step);n<=0?O0():Oi(Wh[n-1])});We("obVoice").addEventListener("click",()=>{it.voice=!it.voice,We("obVoice").setAttribute("aria-pressed",String(it.voice)),We("obVoice").classList.toggle("sel",it.voice),it.voice?wn(We("obTitle").textContent||"",!0):bd()});We("placeGo").addEventListener("click",async()=>{let n=Lh(ge.exercise,ge.side||"",ge.reps,ge.hold*1e3);if(!n||!ge.ok){Oi("dose");return}if(ge.place==="leg"&&!await T0()){ge.place="prop",Oi("place"),Ze("placeErr","This phone won\u2019t share its motion sensor. Prop it up instead.");return}ee.config=n,Xt.exercise=n.exercise,Xt.side=n.side,it.preserve=0,Zh(0)});function Zh(n){let e=ee.config;it.preserve=n,it.calStage="start",Xt.pose="start",Object.assign(ee,{start:null,cycle:null,samples:[],measure:null,manualRest:!1,needsReframe:!1,background:null,anchor:null}),We("calRec").disabled=!0,We("calRetry").hidden=!0;let t=yn();We("cal").classList.toggle("leg",t),Ze("calTitle",t?"Rest your leg, phone flat on your thigh.":"Show the coach\u2019s start position."),Ze("calText",t?"Hold the phone with one hand, screen up. The coach moves with your leg. Then record the start.":`Helper: aim at the ${ai[e.exercise].jointNames.join(", ").toLowerCase()}. ${ai[e.exercise].view}. Then record the start.`),Ze("calRec","Record start"),Ze("calErr",""),k0(null),ea("cal"),hn.set({exercise:e.exercise,side:e.side,place:ge.place,mode:t?"live":"pose",pose:0,live:0,highlight:!0}),t?(Gh(),ee.modelReady=!0,ee.started=performance.now(),ee.lastActivity=ee.started,qh(),Xh()):ee.modelReady?Xh():U0()}async function U0(){let n=Qi.generation+1;Ze("camLabel",Js?"Simulated body":"Allow camera"),Ze("calErr",""),We("calRetry").hidden=!0,ee.started=performance.now(),ee.lastActivity=ee.started;try{let e=ge.place==="help"?"environment":"user";if(Ze("camLabel",Js?"Simulated body":"Live camera \xB7 loading tracking"),await Qm(Qi,e,()=>{it.screen==="play"?(Ed("Camera disconnected."),es()):No("Camera disconnected. Retry with your helper.")}),n!==Qi.generation)return;ee.modelReady=!0,Ze("camLabel","Find the required joints"),wn("Camera on. Ask your helper to aim the phone at the required joints."),qh(),Xh()}catch(e){No(String(e?.message||"The camera could not start."))}}function No(n){es(),Ze("camLabel","Camera off"),Ze("calErr",n),We("calRetry").hidden=!1,We("calRec").disabled=!0,it.screen!=="cal"&&ea("cal"),wn("The camera is unavailable. Ask your helper to check the setup.")}function k0(n){let e=yn()?["Motion sensor"]:ee.config?ai[ee.config.exercise].jointNames:[],t=We("joints"),i=e.map((s,r)=>s+String(!!n?.visible?.[r])).join("|");t.dataset.key!==i&&(t.dataset.key=i,t.replaceChildren(...e.map((s,r)=>{let a=document.createElement("span");return a.className="joint"+(n?.visible?.[r]?" ok":""),a.textContent=(n?.visible?.[r]?"\u2713 ":"")+s,a})))}function yM(){if(it.screen!=="cal"||!ee.measure?.valid||performance.now()-ee.lastInfer>350)return;let n=Ih(ee.samples);if(!n){Ze("calErr","Wait for a stable view.");return}if(it.calStage==="start"){yn()?(Vh("start"),ee.start={value:0,spread:n.spread}):ee.start=n,it.calStage="end",Xt.pose="end",ee.samples=[],We("calRec").disabled=!0,yn()||hn.set({pose:1}),Ze("calTitle",yn()?"Now move to your prescribed end point.":"Now the coach\u2019s end position."),Ze("calText","Only as far as prescribed. Never farther to satisfy the game."),Ze("calRec","Record endpoint"),wn("Record the approved endpoint. Do not move farther for the camera.");return}yn()&&Vh("end");let e=Zm(ee.start,n);if(!e){yn()&&(Gh(),it.calStage="start",Xt.pose="start",ee.start=null,ee.samples=[],Ze("calRec","Record start"),Ze("calTitle","Rest your leg, phone flat on your thigh.")),Ze("calErr",yn()?"The phone barely tilted between the two positions. Keep it flat on the thigh and record again; do not increase the range.":"The two positions look the same to the camera. Reposition the camera or play by touch; do not increase the range.");return}let t=Jm(ee.config,e);if(!t){Ze("calErr","The prescription or calibration is invalid.");return}t.count=it.preserve,ee.cycle=t,ee.samples=[],ee.lastActivity=performance.now(),Xt.pose="cycle",Xt.t0=performance.now(),it.preserve===0&&Xn.startRound("therapy"),Xn.therapy.resting=!1,ea("play"),Qr(),wn("Return to your recorded starting position. The robot fires each time you finish a repetition.")}function Ed(n){ee.cycle&&(ee.cycle=Ki(ee.cycle,"camera"),ee.needsReframe=!0,ee.manualRest=!0,it.notice=n+(yn()?" Record the start and end positions again.":" Ask your helper to reframe and record the positions again."),Qr())}function Qr(){if(it.screen!=="play"||!ee.cycle||!ee.config)return;let n=ee.cycle,e=ai[ee.config.exercise],t=ee.needsReframe?yn()?"Record the positions again":"Camera needs adjustment":ee.manualRest?"Resting":n.phase==="START"?"Return to start":n.phase==="OUT"?e.out:n.phase==="HOLD"?"Hold as prescribed":n.phase==="RETURN"?e.back:"Session complete";Ze("tTitle",t),Ze("tCount",`${n.count} / ${n.limit}`),Ze("tText",it.notice||(ee.manualRest?"Completed repetitions are saved.":"Move only within your approved range. Rest whenever you need."));let i=["START","OUT","HOLD","RETURN"],s=We("phases").children;for(let l=0;l<4;l++)s[l].classList.toggle("active",!ee.manualRest&&i[l]===n.phase),s[l].classList.toggle("past",i.indexOf(n.phase)>l),l===2&&(s[l].hidden=n.holdMs===0);Ze("tRest",ee.needsReframe?yn()?"Record again":"Reframe camera":ee.manualRest?"Resume":"Rest");let r=We("tFig"),a=Math.min(devicePixelRatio||1,2);r.width!==r.clientWidth*a&&(r.width=r.clientWidth*a,r.height=r.clientHeight*a);let o=r.getContext("2d");o.setTransform(a,0,0,a,0,0),o.clearRect(0,0,r.clientWidth,r.clientHeight),od(o,0,0,r.clientWidth,r.clientHeight,ee.config.exercise,ee.manualRest?0:n.progress,{color:n.phase==="HOLD"?"#b8ffcf":"#5dff8c"}),Xn.therapy.resting=ee.manualRest||ee.needsReframe||!ee.measure?.valid,Xn.therapy.progress=Xn.therapy.resting?0:n.progress}function C0(n,e,t){if(!ee.cycle||ee.needsReframe||ee.manualRest){Qr();return}if(t){Ed("The camera view or lighting changed.");return}let i=$m(ee.cycle,n.value,e,n.valid);ee.cycle=i.state,i.event==="lost"?it.notice="Tracking paused. Start again from the recorded position.":i.event==="reset"?it.notice="Return to your recorded start. Do not increase the movement.":i.event==="hold-interrupted"?it.notice="Hold interrupted. Rest, or return to your starting position.":(i.event!=="none"||n.valid)&&(it.notice="");let s=ai[ee.config.exercise];i.event==="ready"&&wn(s.out),i.event==="endpoint"&&(ee.lastActivity=e,Xn.tone(700,900,.12,"sine",.05),wn(ee.cycle.phase==="HOLD"?"Hold only as prescribed.":"Return to your starting position.")),i.event==="return"&&wn("Return to your starting position."),(i.event==="rep"||i.event==="complete")&&(ee.lastActivity=e,Xn.therapyFire(),wn(i.event==="complete"?"Session complete. Rest comfortably.":`${ee.cycle.count}.`)),Qr(),i.event==="complete"&&Td(!0)}var Jh=document.createElement("canvas");Jh.width=32;Jh.height=24;var P0=Jh.getContext("2d",{willReadFrequently:!0});function xM(n){if(Js||n-ee.bgCheckAt<300)return!1;ee.bgCheckAt=n;try{P0.drawImage(L0,0,0,32,24);let e=P0.getImageData(0,0,32,24).data,t=[];for(let r=0;r<24;r++)for(let a=0;a<32;a++){if(a>3&&a<28&&r>3&&r<20)continue;let o=(r*32+a)*4;t.push(e[o]*.299+e[o+1]*.587+e[o+2]*.114|0)}let i=ee.background;if(ee.background=t,!i||i.length!==t.length)return!1;let s=0;for(let r=0;r<t.length;r++)Math.abs(t[r]-i[r])>32&&s++;return s/t.length>.48}catch{return!1}}function I0(n,e){k0(n);let t=n.valid&&!e;if(We("camStage").classList.toggle("ready",t),!t){ee.samples=[],We("calRec").disabled=!0,Ze("camLabel",e?"Camera view changed":n.reason==="small"?"Move phone closer":"Show required joints"),Ze("calErr",e?"Keep the phone stationary.":n.reason==="small"?"Ask the helper to bring the phone closer.":"Adjust the phone, not your body."),e&&it.calStage==="end"&&(ee.start=null,it.calStage="start",Xt.pose="start",Ze("calRec","Record start"),Ze("calTitle","Record the starting position."));return}ee.samples.push(n.value),ee.samples.length>Jt.maxSamples&&ee.samples.shift();let i=Ih(ee.samples);We("calRec").disabled=!i,Ze("camLabel",i?"Steady \xB7 ready to record":"Hold the position comfortably"),Ze("calErr","")}function vM(n){if(!ee.modelReady||!ee.config||n-ee.lastInfer<uM)return;if(yn()){let s=w0(n);ee.lastInfer=n;let r={valid:s.valid,reason:s.valid?"":"sensor",ids:[],visible:[s.valid],value:s.valid?s.deg:void 0};ee.measure=r,s.valid&&Math.abs(s.deg-(ee.anchor?.x??s.deg))>1.5&&(ee.lastActivity=n),ee.anchor=s.valid?{x:s.deg,y:0}:null,it.screen==="cal"?(hn.set({live:Math.max(0,s.deg)}),I0(r,!1),s.valid||Ze("calErr",wt.on?"No motion reading yet. Keep the phone flat on the thigh, or go back and prop it up.":"The motion sensor is off.")):it.screen==="play"&&C0(r,n,!1);return}let e;try{e=e0(Qi,n)}catch{it.screen==="play"?(Ed("Body tracking failed."),es()):No("Body tracking failed. Retry the camera.");return}if(!e)return;ee.lastInfer=n;let t=Ym(e.landmarks,ee.config.exercise,ee.config.side,e.w,e.h),i=xM(n);ee.measure=t,(tr.width!==e.w||tr.height!==e.h)&&(tr.width=e.w,tr.height=e.h),t0(D0,e.w,e.h,e.landmarks,t.ids,Qi.mirror,Ch),t.valid&&t.anchor&&ee.anchor&&Math.hypot(t.anchor.x-ee.anchor.x,t.anchor.y-ee.anchor.y)>.006&&(ee.lastActivity=n),ee.anchor=t.valid?t.anchor:null,it.screen==="cal"?I0(t,i):it.screen==="play"&&(Ze("camLabel",t.valid&&!i?"Joints tracked":i?"View changed":"Tracking lost"),We("camStage").classList.toggle("ready",t.valid&&!i),C0(t,n,i))}function Xh(){cancelAnimationFrame(Do);let n=Qi.generation,e=t=>{if(!(n!==Qi.generation||it.screen!=="cal"&&it.screen!=="play")){if(!document.hidden){if(t-ee.started>hM||t-ee.lastActivity>fM){it.screen==="play"?Td(!1):No(yn()?"Paused after inactivity. Retry when ready.":"The camera turned off after inactivity. Retry when ready.");return}it.screen==="play"&&ee.lastInfer>=0&&t-ee.lastInfer>700&&ee.cycle&&!ee.manualRest&&(ee.cycle=Ki(ee.cycle,"gap"),ee.measure=null,it.notice="Tracking paused. Return to the recorded starting position.",Qr()),vM(t)}Do=requestAnimationFrame(e)}};Do=requestAnimationFrame(e)}function _M(){if(ee.cycle){if(ee.needsReframe){Zh(ee.cycle.count);return}ee.manualRest=!ee.manualRest,ee.cycle=Ki(ee.cycle,"rest"),it.notice="",ee.manualRest?wn("Rest comfortably."):(ee.lastActivity=performance.now(),Xt.t0=performance.now(),wn("Return to your recorded starting position.")),Qr()}}function bM(n){if(ee.config)try{let e=JSON.parse(localStorage.getItem("penPatrolSessions")||"[]");e.push({at:new Date().toISOString(),exercise:ee.config.exercise,side:ee.config.side,done:n,reps:ee.config.reps,place:ge.place}),localStorage.setItem("penPatrolSessions",JSON.stringify(e.slice(-60)))}catch{}}function Td(n){let e=ee.cycle?.count??it.preserve,t=ee.config?.reps??0;es(),Xn.stopRound(),Xn.therapy.resting=!0,bM(e),Ze("overTitle",n?"Pen clear.":"Enough for now."),Ze("overWhy",`${e} / ${t} game-detected repetitions of ${ee.config?ai[ee.config.exercise].label.toLowerCase():"the exercise"}. This is not a medical assessment. Rest comfortably.`),Ze("overTrace","Saved on this phone only: date, exercise, side, phone placement and count."),Ze("overScoreLabel","Repetitions"),Ze("overScore",`${e} / ${t}`),document.body.classList.add("therapy-done"),ea("done"),wn(n?"Session complete. Rest comfortably.":yn()?"Rest comfortably.":"Camera off. Rest comfortably.",it.voice)}function O0(){es(),bd(),Xn.stopRound(),document.body.classList.remove("therapy","therapy-done"),ee.cycle=null;for(let n of N0)We(n).classList.toggle("hidden",n!=="start");We("tbar").classList.add("hidden"),We("dock").classList.add("hidden"),it.screen="none"}We("therapyBtn").addEventListener("click",()=>{ge.step="move",F0()});We("calRec").addEventListener("click",yM);We("calRetry").addEventListener("click",()=>{if(yn()){Zh(it.preserve);return}it.calStage="start",Xt.pose="start",ee.start=null,ee.samples=[],Ze("calRec","Record start"),U0()});We("calBack").addEventListener("click",()=>{it.preserve>0?Td(!1):(es(),ea("ob"),Oi("place"))});We("tRest").addEventListener("click",_M);var xd=0;We("tEnd").addEventListener("click",()=>{if(performance.now()-xd<3e3){xd=0,Td(!1);return}xd=performance.now(),Ze("tEnd","Tap again to end"),setTimeout(()=>{performance.now()-xd>=2900&&Ze("tEnd","End")},3e3)});We("overHome").addEventListener("click",O0);We("again").addEventListener("click",()=>document.body.classList.remove("therapy","therapy-done"));document.addEventListener("visibilitychange",()=>{if(!document.hidden){Qi.stream&&qh();return}bd(),it.screen==="play"?(Ed("The app was interrupted."),es()):it.screen==="cal"&&ee.modelReady&&No(yn()?"The app was interrupted. Record the positions again.":"The app was interrupted. Retry the camera.")});window.addEventListener("pagehide",()=>{bd(),es()});if(er.get("mode")==="therapy"){let n=er.get("exercise"),e=er.get("side"),t=Number(er.get("reps")),i=Number(er.get("hold")),s=er.get("place");n&&n in ai&&(ge.exercise=n),(e==="left"||e==="right")&&(ge.side=e),Number.isInteger(t)&&t>=1&&t<=Jt.maxReps&&(ge.reps=t),Number.isInteger(i)&&i>=0&&i<=10&&(ge.hold=i),(s==="leg"||s==="prop"||s==="help")&&(ge.place=s),ge.step=er.get("exercise")?ge.side?"dose":"side":"move",F0()}window.__therapy={ui:it,session:ee,sim:Xt,ob:ge,tilt:wt};var li=n=>document.getElementById(n),SM=(n,e)=>{let t=li(n);t.textContent!==e&&(t.textContent=e)},V0=li("story"),nr=li("storyCv"),Te=nr.getContext("2d"),He=Xn.demo,ts=(n,e,t)=>new P(n,e,t),Qh=()=>He.demo.hero.root.position;var B0=[],oi=()=>innerWidth>innerHeight;function ef(n,e,t,i,s=1.3){let r=oi()?50:62,a=innerWidth/innerHeight,o=Math.tan(r/2*Math.PI/180),l=oi()?.48:1,c=Math.max(2.4,e/(o*a*l)),d=o*c*a,u=o*c,h=ts(n.x+(.5-t)*2*d,n.y+(i-.5)*2*u,n.z);He.cam(h.clone().add(ts(0,0,c)),h,s)}function $h(n=.45,e=.55){let t=Qh(),i=He.robotX(),s=ts((t.x-.35+i)/2,.35,(t.z+He.ROBOT_Z)/2);ef(s,(i-t.x)/2+1,oi()?.25:.5,oi()?e:n)}var na=[{dur:4.6,kicker:"How it works",title:"A salmon pen in the fjord",body:"Farmed salmon circle inside a floating net pen, up to 200,000 fish in one.",enter(){He.cam(ts(0,2.4,10),ts(0,0,-2),9),setTimeout(()=>He.cam(ts(0,.3,6.6),ts(0,0,0),.7),60),He.robotY(1.2)}},{dur:5.4,kicker:"The problem",title:"Sea lice",body:"Parasites about the size of a grain of rice. They graze on the salmon\u2019s skin, and they breed fast.",enter(){ef(Qh().clone(),1.05,oi()?.25:.5,.42,1.6)},tick(n){let e=He.liceOn().length;e<3&&n>.9+e*.55&&He.infest(1)},callouts:[{at:()=>{let n=He.liceOn()[0];return n?He.world(n.mesh):Qh()},text:"Sea louse \xB7 ~1 cm",dx:.18,dy:-.2,delay:1.4}]},{dur:6.2,kicker:"The machine",title:"An underwater laser robot",body:"It hangs in the pen on a cable and rides up and down. Thousands of them now patrol Norway\u2019s pens.",enter(){He.robotY(.4),ef(ts(He.robotX(),.6,He.ROBOT_Z),.95,oi()?.34:.62,.45,1.4)},callouts:[{at:()=>He.world(He.leds),text:"LEDs light the fish",dx:-.42,dy:-.12,delay:.9},{at:()=>He.world(He.lens),text:"Camera + laser lens",dx:-.42,dy:.05,delay:1.8},{at:()=>He.world(He.robot).add(ts(0,1.3,0)),text:"Cable: moves it up and down",dx:-.36,dy:-.02,delay:2.7}]},{dur:5,kicker:"It looks",title:"It finds every louse",body:"Recognition software scans each passing fish and boxes the lice it can see.",enter(){$h(),He.infest(1)},tick(n){He.demo.boxes=Math.min(1,Math.max(0,(n-.8)/2.2))}},{dur:4.6,kicker:"It aims",title:"It locks on",body:"The robot rides to the louse\u2019s depth and aims from about two metres away.",enter(){B0=He.liceOn();let n=B0[0];n&&(He.robotY(He.world(n.mesh).y),He.demo.aim={fish:He.demo.hero,louse:n})}},{dur:5,kicker:"It fires",title:"A green pulse",body:"A short laser pulse knocks the louse off. The salmon swims on.",enter(){Rd=0},tick(n){let e=He.liceOn();Rd<2&&n>.6+Rd*1.9&&e[0]&&(He.robotY(He.world(e[0].mesh).y),He.zap(e[0]),Rd++,He.demo.aim=e[1]?{fish:He.demo.hero,louse:e[1]}:null)}},{dur:6,kicker:"Arcade",title:"You run the robot: tap",body:"Tap a louse and the robot fires. Miss and hit the fish, and its welfare drops.",enter(){$h(),He.demo.aim=null,He.liceOn().length<2&&He.infest(2-He.liceOn().length)},draw(n,e,t){let i=He.liceOn(),s=i[0]?He.screen(He.world(i[0].mesh)):{x:e/2,y:t/2},r=n%2.2,a=s.x+40*Math.max(0,1-r/.6),o=s.y+55*Math.max(0,1-r/.6)+12;r>.6&&r<1.2&&(Te.strokeStyle=`rgba(255,255,255,${1.2-r})`,Te.lineWidth=2,Te.beginPath(),Te.arc(s.x,s.y,8+(r-.6)*60,0,Math.PI*2),Te.stroke()),MM(a,o,r>.6&&r<.8)},tick(n){let e=n%2.2,t=He.liceOn();e>.65&&!jh&&t[0]&&(jh=!0,He.robotY(He.world(t[0].mesh).y),setTimeout(()=>{let i=He.liceOn()[0];i&&He.zap(i)},350)),e<.3&&(jh=!1,t.length||He.infest(1))}},{dur:9.5,kicker:"Therapy",title:"Or your movement is the trigger",body:"In Therapy mode the camera counts each prescribed repetition. Start, move, hold, return: then it fires.",enter(){$h(.57,.74),wd=-1,He.liceOn().length<2&&He.infest(2)},draw(n,e,t){let i=Ro(n,.8),s=oi()?Math.min(e*.3,220):Math.min(e*.62,260),r=s*.78,a=14,o=oi()?10:Math.max(56,t*.08);Te.fillStyle="rgba(3,22,28,.78)",Kh(a,o,s,r,14),Te.fill(),Te.strokeStyle="rgba(93,255,140,.5)",Te.lineWidth=1.5,Kh(a,o,s,r,14),Te.stroke(),od(Te,a+8,o+8,s-16,r*.62,"knee",i.k);let l=["START","OUT","HOLD","RETURN"],c=["Start","Move","Hold","Return"],d=(s-24)/4;for(let h=0;h<4;h++){let f=l[h]===i.phase,g=a+12+h*d,_=o+r*.7;Te.fillStyle=f?"#5dff8c":"rgba(255,255,255,.08)",Kh(g+2,_,d-4,22,7),Te.fill(),Te.fillStyle=f?"#062a12":"rgba(234,252,255,.8)",Te.font=`${f?800:600} 11px system-ui`,Te.textAlign="center",Te.fillText(c[h],g+d/2,_+15)}Te.fillStyle="#5dff8c",Te.font="900 20px system-ui",Te.textAlign="left",Te.fillText(`${Math.min(3,i.cycle)} / 3`,a+14,o+r-12),Te.fillStyle="rgba(234,252,255,.7)",Te.font="600 11px system-ui",Te.fillText("repetitions",a+62,o+r-14);let u=He.liceOn();if(u[0]){let h=He.screen(He.world(u[0].mesh));n0(Te,h.x,h.y,17,i.k,i.phase==="HOLD")}},tick(n){let e=Ro(n,.8),t=He.liceOn();t[0]&&(He.robotY(He.world(t[0].mesh).y),He.demo.aim={fish:He.demo.hero,louse:t[0]}),e.cycle>wd&&(wd>=0&&t[0]&&He.zap(t[0]),wd=e.cycle,He.liceOn().length<2&&He.infest(1))}}],jh=!1,wd=-1,Rd=0;function Kh(n,e,t,i,s){Te.beginPath(),Te.moveTo(n+s,e),Te.arcTo(n+t,e,n+t,e+i,s),Te.arcTo(n+t,e+i,n,e+i,s),Te.arcTo(n,e+i,n,e,s),Te.arcTo(n,e,n+t,e,s),Te.closePath()}function MM(n,e,t){Te.save(),Te.translate(n,e),Te.scale(t?.9:1,t?.9:1),Te.fillStyle="#ffffff",Te.strokeStyle="rgba(0,30,30,.6)",Te.lineWidth=2,Te.beginPath(),Te.roundRect(-5,-14,10,26,5),Te.fill(),Te.stroke(),Te.beginPath(),Te.roundRect(-9,4,22,22,8),Te.fill(),Te.stroke(),Te.restore()}function EM(n,e,t,i,s){let r=e-n.delay;if(r<=0)return;let a=n.at(),o="isVector3"in a?He.screen(a):a,l=Math.min(oi()?t*.47:t-16,Math.max(16,o.x+n.dx*Math.min(t,i))),c=Math.min(i*(oi()?.85:.62),Math.max(oi()?24:70,o.y+n.dy*i)),d=Math.min(1,r/.45);Te.fillStyle="#ffffff",Te.beginPath(),Te.arc(o.x,o.y,3.5,0,Math.PI*2),Te.fill(),Te.strokeStyle=`rgba(255,255,255,${.7-r*1.4%1*.7})`,Te.lineWidth=1.5,Te.beginPath(),Te.arc(o.x,o.y,4+r*1.4%1*14,0,Math.PI*2),Te.stroke();let u=l,h=c+6;Te.strokeStyle="rgba(255,255,255,.85)",Te.lineWidth=1.4,Te.beginPath(),Te.moveTo(o.x,o.y);let f=Math.min(1,d*2);if(Te.lineTo(o.x+(u-o.x)*f,o.y+(h-o.y)*f),Te.stroke(),d<.5)return;let g=l<o.x;Te.font="700 14px system-ui, sans-serif";let _=n.text,m=_.slice(0,Math.ceil(_.length*Math.min(1,(r-.25)/.6))),p=Te.measureText(_).width,v=g?Math.max(8,u-p-6):Math.min((oi()?t*.48:t)-p-8,u);Te.beginPath(),Te.moveTo(u,h),Te.lineTo(g?v:v+p,h),Te.globalAlpha=(d-.5)*2,Te.stroke(),Te.globalAlpha=1,Te.textAlign="left",Te.lineWidth=4,Te.strokeStyle="rgba(0,30,30,.75)",Te.strokeText(m,v,h-6),Te.fillStyle=s===0?"#ffffff":"#dff8ff",Te.fillText(m,v,h-6)}var Ei=-1,W0=0,Cd=0,tf=0,ia=!1,H0=li("sKick"),z0=li("sTitle"),G0=li("sBody"),nf=li("sDots");function TM(n){H0.textContent=n.kicker,z0.replaceChildren(...n.title.split(" ").flatMap((e,t)=>{let i=document.createElement("span");return i.textContent=e,i.style.animationDelay=`${.12+t*.07}s`,t?[document.createTextNode(" "),i]:[i]})),G0.textContent=n.body;for(let e of[H0,z0,G0])e.classList.remove("in"),e.offsetWidth,e.classList.add("in");[...nf.children].forEach((e,t)=>{e.classList.toggle("on",t<Ei),e.style.setProperty("--p",t<Ei?"1":"0")}),SM("sNext",Ei===na.length-1?"Done":"Next")}function Pd(n){if(n>=na.length){rf();return}Ei=n,W0=performance.now()/1e3,TM(na[Ei]),na[Ei].enter?.()}function X0(n){if(!ia)return;tf=requestAnimationFrame(X0);let e=n/1e3,t=Cd?Math.min(.05,e-Cd):0;Cd=e;let i=na[Ei],s=e-W0;i.tick?.(s,t);let r=Math.min(window.devicePixelRatio||1,2),a=innerWidth,o=innerHeight;(nr.width!==Math.round(a*r)||nr.height!==Math.round(o*r))&&(nr.width=Math.round(a*r),nr.height=Math.round(o*r)),Te.setTransform(r,0,0,r,0,0),Te.clearRect(0,0,a,o),i.callouts?.forEach((l,c)=>EM(l,s,a,o,c)),i.draw?.(s,a,o),nf.children[Ei]?.style.setProperty("--p",String(Math.min(1,s/i.dur))),s>=i.dur&&Pd(Ei+1)}function sf(){if(!ia){ia=!0;try{localStorage.setItem("penPatrolIntroSeen","1")}catch{}for(let n of["start","over"])li(n).classList.add("hidden");V0.classList.remove("hidden"),nf.replaceChildren(...na.map(()=>document.createElement("i"))),He.begin(),Cd=0,Pd(0),tf=requestAnimationFrame(X0)}}function rf(){ia&&(ia=!1,cancelAnimationFrame(tf),V0.classList.add("hidden"),Te.clearRect(0,0,nr.width,nr.height),He.end(),li("start").classList.remove("hidden"))}li("howBtn").addEventListener("click",sf);li("sSkip").addEventListener("click",n=>{n.stopPropagation(),rf()});li("sNext").addEventListener("click",()=>Pd(Ei+1));var Ad=new URLSearchParams(location.search),q0=!1;try{q0=!!localStorage.getItem("penPatrolIntroSeen")}catch{}(Ad.get("intro")==="1"||!q0&&Ad.get("intro")!=="0"&&!Ad.get("mode")&&Ad.get("sim")!=="1")&&setTimeout(sf,400);window.__explainer={play:sf,stop:rf,go:n=>Pd(n),get scene(){return Ei},get playing(){return ia}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
